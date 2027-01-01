const {app, BrowserWindow, Menu, shell, dialog} = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL, fileURLToPath} = require('node:url');

const root = app.isPackaged ? process.resourcesPath : path.resolve(__dirname, '..');
const home = pathToFileURL(path.join(root, 'canvas.html')).href;
const sources = path.join(root, 'SOURCES.md');
const boundsFile = () => path.join(app.getPath('userData'), 'window.json');
let win;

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

function savedBounds() {
  try { return JSON.parse(fs.readFileSync(boundsFile(), 'utf8')); }
  catch { return {width: 1280, height: 860}; }
}

function go(hash) {
  if (win) win.loadURL(home + hash);
}

function createWindow() {
  const bounds = savedBounds();
  win = new BrowserWindow({
    ...bounds,
    minWidth: 390,
    minHeight: 640,
    backgroundColor: '#11171c',
    title: 'Security+ Study',
    autoHideMenuBar: process.platform !== 'darwin',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadURL(home);
  win.on('close', () => {
    if (!win.isMinimized()) fs.writeFileSync(boundsFile(), JSON.stringify(win.getBounds()));
  });
  win.webContents.setWindowOpenHandler(({url}) => {
    openSafe(url);
    return {action: 'deny'};
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (url === home || url.startsWith(home + '#')) return;
    event.preventDefault();
    openSafe(url);
  });
  win.webContents.on('did-fail-load', (_event, _code, desc) => {
    dialog.showErrorBox('Security+ Study', 'The study bank failed to load. ' + desc);
  });
}

function setMenu() {
  const study = [
    {label: 'Learn', accelerator: 'CmdOrCtrl+1', click: () => go('#learn')},
    {label: 'Practice', accelerator: 'CmdOrCtrl+2', click: () => go('#practice')},
    {label: 'Field lab', accelerator: 'CmdOrCtrl+3', click: () => go('#lab')},
    {label: 'Glossary', accelerator: 'CmdOrCtrl+4', click: () => go('#glossary')},
    {label: 'Recall practice', accelerator: 'CmdOrCtrl+5', click: () => go('#memory')},
    {type: 'separator'},
    {role: 'reload'},
    {role: 'togglefullscreen'}
  ];
  const template = process.platform === 'darwin'
    ? [{label: app.name, submenu: [{role: 'about'}, {type: 'separator'}, {role: 'quit'}]}, {label: 'Study', submenu: study}, {role: 'editMenu'}, {role: 'windowMenu'}]
    : [{label: 'Study', submenu: [...study, {type: 'separator'}, {role: 'quit'}]}, {role: 'editMenu'}, {role: 'windowMenu'}];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });
  app.whenReady().then(() => {
    setMenu();
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
