const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 1440,
        height: 750,
        minWidth: 1000,
        minHeight: 650,
        title: "RSC Ma'at",
        icon: path.join(__dirname, 'assets', 'maat.png'),
        backgroundColor: '#050a0f',
        autoHideMenuBar: true,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true
        }
    });

    win.removeMenu();
    win.maximize();
    win.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    app.quit();
});
