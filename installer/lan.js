// LAN host server for CinderGear co-op. Plain Node, no dependencies.
// One friend at a time, protected by a password. Runs in the Electron main process.
const http = require('http');
const crypto = require('crypto');
const os = require('os');

const PORT = 47800;
const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const MAX_FRAME = 1 << 20;

function lanAddresses() {
  const out = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const n of nets[name] || []) {
      if (n.family !== 'IPv4' || n.internal) continue;
      const p = n.address.split('.').map(Number);
      const priv = p[0] === 10 || (p[0] === 172 && p[1] >= 16 && p[1] <= 31) || (p[0] === 192 && p[1] === 168);
      out.push({ ip: n.address, priv });
    }
  }
  out.sort((a, b) => b.priv - a.priv);
  return out.map(o => o.ip);
}

function frame(text, op) {
  const b = Buffer.from(text, 'utf8');
  const n = b.length;
  let h;
  if (n < 126) h = Buffer.from([0x80 | (op || 1), n]);
  else if (n < 65536) { h = Buffer.alloc(4); h[0] = 0x80 | (op || 1); h[1] = 126; h.writeUInt16BE(n, 2); }
  else { h = Buffer.alloc(10); h[0] = 0x80 | (op || 1); h[1] = 127; h.writeBigUInt64BE(BigInt(n), 2); }
  return Buffer.concat([h, b]);
}

function start(password, emit) {
  const pw = String(password || '');
  let guest = null;      // the authenticated socket
  const server = http.createServer((req, res) => { res.writeHead(426); res.end('CinderGear LAN'); });

  server.on('upgrade', (req, socket) => {
    const key = req.headers['sec-websocket-key'];
    if (!key || guest) { socket.end('HTTP/1.1 409 Conflict\r\n\r\n'); return; }
    const acc = crypto.createHash('sha1').update(key + GUID).digest('base64');
    socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + acc + '\r\n\r\n');
    socket.setNoDelay(true);
    const nonce = crypto.randomBytes(12).toString('hex');
    let authed = false, buf = Buffer.alloc(0), dead = false;
    const kill = () => {
      if (dead) return; dead = true;
      try { socket.destroy(); } catch (e) {}
      if (authed && guest === socket) { guest = null; emit({ t: 'close' }); }
    };
    const send = (obj) => { try { socket.write(frame(JSON.stringify(obj))); } catch (e) {} };
    const authTimer = setTimeout(() => { if (!authed) kill(); }, 8000);
    socket.on('error', kill);
    socket.on('close', () => { clearTimeout(authTimer); kill(); });
    send({ t: 'auth', n: nonce });

    socket.on('data', (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      while (buf.length >= 2) {
        const op = buf[0] & 15, masked = (buf[1] & 128) !== 0;
        let len = buf[1] & 127, off = 2;
        if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
        else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
        if (len > MAX_FRAME || !masked) return kill();
        if (buf.length < off + 4 + len) return;
        const mask = buf.subarray(off, off + 4);
        const data = Buffer.from(buf.subarray(off + 4, off + 4 + len));
        for (let i = 0; i < len; i++) data[i] ^= mask[i & 3];
        buf = buf.subarray(off + 4 + len);
        if (op === 8) return kill();
        if (op === 9) { try { socket.write(frame(data.toString('latin1'), 10)); } catch (e) {} continue; }
        if (op !== 1) continue;
        const text = data.toString('utf8');
        if (!authed) {
          let m; try { m = JSON.parse(text); } catch (e) { return kill(); }
          const want = crypto.createHash('sha256').update(nonce + ':' + pw).digest('hex');
          if (m && m.t === 'auth' && m.h === want && !guest) {
            authed = true; guest = socket; clearTimeout(authTimer);
            send({ t: 'ok' }); emit({ t: 'open' });
          } else { send({ t: 'bad' }); setTimeout(kill, 100); return; }
        } else {
          emit({ t: 'msg', d: text });
        }
      }
    });
  });

  return new Promise((resolve) => {
    server.once('error', (e) => resolve({ ok: false, error: e.code === 'EADDRINUSE' ? 'Port ' + PORT + ' is already in use. Close other hosted games.' : String(e.message || e) }));
    server.listen(PORT, '0.0.0.0', () => {
      resolve({
        ok: true, port: PORT, ips: lanAddresses(),
        send(text) {
          if (!guest) return;
          if (guest.writableLength > 96000 && text.startsWith('{"t":"s"')) return;
          try { guest.write(frame(text)); } catch (e) {}
        },
        stop() { try { if (guest) guest.destroy(); } catch (e) {} guest = null; try { server.close(); } catch (e) {} }
      });
    });
  });
}

module.exports = { start, lanAddresses, PORT };
