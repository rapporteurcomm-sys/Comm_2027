const { app, BrowserWindow, Menu } = require('electron');
function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({ width: 1280, height: 850, minWidth: 380, title: 'جداول التدريسيين', autoHideMenuBar: true });
  win.loadFile('www/index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
