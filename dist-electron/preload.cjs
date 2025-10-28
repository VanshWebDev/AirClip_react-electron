"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
electron_1.contextBridge.exposeInMainWorld('electronAPI', {
    // Example: Expose a function to send a message to the main process
    sendMessage: (channel, data) => electron_1.ipcRenderer.send(channel, data),
    // Example: Expose a function to receive messages from the main process
    onMessage: (channel, func) => {
        const subscription = (_event, ...args) => func(...args);
        electron_1.ipcRenderer.on(channel, subscription);
        // Return a cleanup function
        return () => electron_1.ipcRenderer.removeListener(channel, subscription);
    }
    // Add other APIs you want to expose here
});
console.log('Preload script loaded.');
