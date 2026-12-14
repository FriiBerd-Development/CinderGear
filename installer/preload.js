// Keeps the game's browser save and the player's .cindergear file in step.
const { ipcRenderer } = require('electron');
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
