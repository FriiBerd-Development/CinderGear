// Keeps the game's browser save and the player's .cindergear file in step.
const { ipcRenderer, contextBridge } = require('electron');
const KEY = 'cindergear_save_v50';
const boot = ipcRenderer.sendSync('cg-boot');
let last = null;
if (boot) { localStorage.setItem(KEY, boot); last = boot; }
function flush() {
  const raw = localStorage.getItem(KEY);
  if (raw && raw !== last && ipcRenderer.sendSync('cg-write', raw)) last = raw;
}
setInterval(flush, 2000);
window.addEventListener('pagehide', flush);
window.addEventListener('beforeunload', flush);

// LAN co-op bridge (desktop app only). The game checks for window.cinderLan.
let IS_DEV = false;
try { IS_DEV = /DEV$/.test(require('./package.json').productName || ''); } catch {}
contextBridge.exposeInMainWorld('cinderLan', {
  dev: IS_DEV,
  start: (password) => ipcRenderer.invoke('lan-start', String(password || '')),
  stop: () => ipcRenderer.invoke('lan-stop'),
  send: (text) => ipcRenderer.send('lan-send', String(text)),
  on: (cb) => { ipcRenderer.removeAllListeners('lan-event'); ipcRenderer.on('lan-event', (_e, ev) => cb(ev)); },
});
