"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
const url_1 = __importDefault(require("url"));
function createWindow() {
    // Create the browser window.
    const mainWindow = new electron_1.BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path_1.default.join(__dirname, 'preload.cjs'), // Use preload script
            contextIsolation: true, // Recommended for security
            nodeIntegration: false, // Disable Node.js integration in renderer
        },
    });
    // Determine the URL/path to load
    const startUrl = process.env.ELECTRON_START_URL || url_1.default.format({
        pathname: path_1.default.join(electron_1.app.getAppPath(), 'dist/index.html'), // Path to production build
        protocol: 'file:',
        slashes: true,
    });
    console.log('Loading URL:', startUrl); // Log the URL being loaded
    // Load the index.html of the app.
    mainWindow.loadURL(startUrl);
    // Open the DevTools optionally.
    // mainWindow.webContents.openDevTools();
}
// Ensure the app is ready before creating the window
electron_1.app.whenReady().then(() => {
    // --- This is important for loading local files in production ---
    electron_1.protocol.registerFileProtocol('file', (request, callback) => {
        const pathname = decodeURI(request.url.replace('file:///', ''));
        callback(pathname);
    });
    // --- End of local file loading setup ---
    createWindow();
    electron_1.app.on('activate', function () {
        // On macOS it's common to re-create a window in the app when the
        // dock icon is clicked and there are no other windows open.
        if (electron_1.BrowserWindow.getAllWindows().length === 0)
            createWindow();
    });
});
// Quit when all windows are closed, except on macOS.
electron_1.app.on('window-all-closed', function () {
    if (process.platform !== 'darwin')
        electron_1.app.quit();
});
// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
