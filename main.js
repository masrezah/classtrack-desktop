const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow () {
  // Membuat jendela browser/desktop.
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Memuat index.html ke dalam jendela
  win.loadFile('index.html');
}

// Saat Electron siap, jalankan fungsi createWindow
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Tutup aplikasi jika semua jendela ditutup (kecuali di macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});