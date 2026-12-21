const { app, BrowserWindow, Menu, ipcMain, dialog, net, Notification } = require('electron');
const fs = require('fs');
const path = require('path');

let savePath, defaultPath, booted = false;
let IS_DEV = false;
try { IS_DEV = /DEV$/.test(require('./package.json').productName || ''); } catch {}

// Linux: AppImage and .deb builds cannot use Chromium's SUID sandbox helper on many distros
// (for example Ubuntu 23.10+ blocks it), so the app would not start. The window only ever loads CinderGear's own game page.
if (process.platform === 'linux') app.commandLine.appendSwitch('no-sandbox');

// The installer writes the chosen save file's path here (UTF-16 with BOM).
function chosenPath() {
  try {
    const b = fs.readFileSync(path.join(app.getPath('userData'), 'save-path.txt'));
    const s = b[0] === 0xff && b[1] === 0xfe ? b.toString('utf16le', 2) : b.toString('utf8');
    return s.trim() || null;
  } catch { return null; }
}

function readSave(file) {
  const o = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''));
  if (o && o.kind !== 'maps') {
    if (o.game === 'cindergear' && o.save) return JSON.stringify(o.save);
    if ('bank' in o || 'unlocked' in o || 'checkpoints' in o) return JSON.stringify(o);
  }
  throw new Error('not a CinderGear save');
}

// Setting returnValue sends the reply at once, so it is set exactly one time.
function bootSave() {
  if (booted) return null; // in-game reloads keep what the game just stored
  booted = true;
  if (!fs.existsSync(savePath)) return null;
  try {
    const save = readSave(savePath);
    const backup = savePath + '.backup';
    if (savePath !== defaultPath && !fs.existsSync(backup)) fs.copyFileSync(savePath, backup);
    return save;
  } catch {
    dialog.showMessageBoxSync({ type: 'warning', title: 'CinderGear',
      message: 'This save file could not be read, so it was left untouched:\n' + savePath });
    savePath = defaultPath;
    try { return readSave(defaultPath); } catch { return null; }
  }
}
// ---- LAN co-op host ----
const lan = require('./lan.js');
let lanHost = null;
ipcMain.handle('lan-start', async (e, password) => {
  if (lanHost) { lanHost.stop(); lanHost = null; }
  const sender = e.sender;
  const r = await lan.start(password, (ev) => { if (!sender.isDestroyed()) sender.send('lan-event', ev); });
  if (!r.ok) return r;
  lanHost = r;
  return { ok: true, port: r.port, ips: r.ips };
});
ipcMain.handle('lan-stop', () => { if (lanHost) { lanHost.stop(); lanHost = null; } return true; });
ipcMain.on('lan-send', (e, text) => { if (lanHost && typeof text === 'string') lanHost.send(text); });
app.on('before-quit', () => { if (lanHost) lanHost.stop(); });

ipcMain.on('cg-boot', (e) => { e.returnValue = bootSave(); });

ipcMain.on('cg-write', (e, raw) => {
  try {
    const data = { game: 'cindergear', version: 1, exported: new Date().toISOString(), save: JSON.parse(raw) };
    fs.mkdirSync(path.dirname(savePath), { recursive: true });
    fs.writeFileSync(savePath + '.tmp', JSON.stringify(data));
    fs.renameSync(savePath + '.tmp', savePath);
    e.returnValue = true;
  } catch { e.returnValue = false; }
});

// Auto-update: get the game from the latest GitHub Release; offline, use the last copy or the bundled one.
const GAME_URL = 'https://github.com/FriiBerd-Development/CinderGear/releases/latest/download/index.html';
const verOf = (html) => { const m = /const VER='([^']+)'/.exec(html || ''); return m ? m[1] : null; };
const nameOf = (html) => { const m = /const PATCH=\{title:'([^']+)'/.exec(html || ''); return m ? m[1] : null; };
let updatedTo = null; // set when the game file on disk just changed to a newer version
async function latestGame() {
  const cached = path.join(app.getPath('userData'), 'game.html');
  let before = null;
  try { before = fs.readFileSync(cached, 'utf8'); } catch {}
  try {
    const res = await net.fetch(GAME_URL, { cache: 'no-store', signal: AbortSignal.timeout(5000) });
    const html = res.ok ? await res.text() : '';
    if (html.includes('<title>CINDERGEAR') && html.trimEnd().endsWith('</html>')) {
      fs.mkdirSync(path.dirname(cached), { recursive: true });
      fs.writeFileSync(cached + '.tmp', html);
      fs.renameSync(cached + '.tmp', cached);
      if (before && verOf(before) && verOf(html) && verOf(before) !== verOf(html)) updatedTo = { ver: verOf(html), name: nameOf(html) };
    }
  } catch {}
  return fs.existsSync(cached) ? cached : path.join(__dirname, 'index.html');
}

// The normal app opens one window (opening it again just focuses it). The DEV app can open several at once, for example a
// LAN host and a guest on the same PC. A window cannot share its profile folder with another one, so each extra window
// takes the next free slot and gets its own profile folder, which also means its own save.
let slot = 0;
function claimSlot() {
  const dir = path.join(require('os').tmpdir(), 'cindergear-dev-slots');
  try { fs.mkdirSync(dir, { recursive: true }); } catch {}
  for (let n = 0; n < 16; n++) {
    const f = path.join(dir, 'slot' + n);
    for (let tries = 0; tries < 2; tries++) {
      try {
        fs.writeFileSync(f, String(process.pid), { flag: 'wx' });
        const free = () => { try { if (fs.readFileSync(f, 'utf8') === String(process.pid)) fs.unlinkSync(f); } catch {} };
        process.on('exit', free); app.on('quit', free);
        return n;
      } catch {
        let alive = true; // a slot file left by a window that crashed does not count
        try { process.kill(parseInt(fs.readFileSync(f, 'utf8'), 10), 0); } catch (e) { alive = e.code === 'EPERM'; }
        if (alive) break;
        try { fs.unlinkSync(f); } catch { break; }
      }
    }
  }
  return 0;
}
let gotLock = true;
if (IS_DEV) {
  slot = claimSlot();
  if (slot > 0) app.setPath('userData', app.getPath('userData') + ' ' + (slot + 1));
} else gotLock = app.requestSingleInstanceLock();

if (!gotLock) app.quit();
else app.whenReady().then(async () => {
  defaultPath = path.join(app.getPath('userData'), 'save.cindergear');
  savePath = chosenPath() || defaultPath;
  Menu.setApplicationMenu(null);
  const game = await latestGame();
  const win = new BrowserWindow({
    width: 1280, height: 800, backgroundColor: '#000000', title: IS_DEV ? 'CinderGear DEV' + (slot ? ' ' + (slot + 1) : '') : 'CinderGear',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), sandbox: false }
  });
  win.loadFile(game);
  if (IS_DEV) win.on('page-title-updated', (e) => e.preventDefault());
  if (updatedTo && Notification.isSupported()) {
    if (process.platform === 'win32') app.setAppUserModelId('com.friiberd.cindergear');
    const n = new Notification({ title: 'CinderGear was updated', body: 'Now on ' + (updatedTo.name ? 'CinderGear ' + updatedTo.name : updatedTo.ver) + '. See what is new when the game opens.' });
    n.on('click', () => { if (win.isMinimized()) win.restore(); win.focus(); });
    n.show();
  }
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') win.setFullScreen(!win.isFullScreen());
  });
  app.on('second-instance', () => { if (win.isMinimized()) win.restore(); win.focus(); });
});

app.on('window-all-closed', () => app.quit());
