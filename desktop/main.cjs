const {app, BrowserWindow, shell} = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL, fileURLToPath} = require('node:url');

const root = app.isPackaged ? process.resourcesPath : path.resolve(__dirname, '..');
const home = pathToFileURL(path.join(root, 'canvas.html')).href;
const sources = path.join(root, 'SOURCES.md');

function localPath(url) {
  try { return fileURLToPath(url.split('#')[0]); }
  catch { return ''; }
}

function openSafe(url) {
  if (/^https?:\/\//i.test(url)) return shell.openExternal(url);
  if (!url.startsWith('file:')) return;
  const file = localPath(url);
  if (file && fs.existsSync(file)) return shell.openPath(file);
  if (fs.existsSync(sources)) return shell.openPath(sources);
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 390,
    minHeight: 640,
    backgroundColor: '#0b1020',
    title: 'Security+ Study',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadURL(home);
  win.webContents.setWindowOpenHandler(({url}) => {
    openSafe(url);
    return {action: 'deny'};
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (url === home || url.startsWith(home + '#')) return;
    event.preventDefault();
    openSafe(url);
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
