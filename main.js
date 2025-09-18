const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const sudo = require('@expo/sudo-prompt');

let win;

const taskName = 'StartupApp';

function createWindow() {
  const isStartupLaunch = process.argv.includes('startup');

  win = new BrowserWindow({
    width: 400,
    height: 600,
    autoHideMenuBar: true,
    show: !isStartupLaunch,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  win.setMenuBarVisibility(false);
  win.loadFile('index.html');

  win.on('close', () => {
    app.quit();
  });
}

const execSudo = (command) => {
  return new Promise((resolve, reject) => {
    sudo.exec(command, { name: 'StartupApp' }, (error, stdout) => {
      if (error) {
        reject(error);
      } else {
        resolve(stdout);
      }
    });
  });
};

ipcMain.handle('admin:enable', async () => {
    const programFilesPath = process.env['ProgramFiles'] || 'C:\\Program Files';
    const exePath = path.join(programFilesPath, 'StartupApp', 'StartupApp.exe');
    const command = `schtasks /Create /TN "${taskName}" /SC ONSTART /RU SYSTEM /RL HIGHEST /TR "'${exePath}' startup" /F`;
    return execSudo(command);
});

ipcMain.handle('admin:disable', async () => {
    const command = `schtasks /Delete /TN "${taskName}" /F`;
    return execSudo(command);
});

app.whenReady().then(() => {
  createWindow();
  Menu.setApplicationMenu(null);
});

app.on('window-all-closed', () => {
    app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});