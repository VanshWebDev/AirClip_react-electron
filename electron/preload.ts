import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Example: Expose a function to send a message to the main process
  sendMessage: (channel: string, data: unknown) => ipcRenderer.send(channel, data),
  // Example: Expose a function to receive messages from the main process
  onMessage: (channel: string, func: (...args: unknown[]) => void) => {
    const subscription = (_event: Electron.IpcRendererEvent, ...args: unknown[]) => func(...args);
    ipcRenderer.on(channel, subscription);
    // Return a cleanup function
    return () => ipcRenderer.removeListener(channel, subscription);
  }
  // Add other APIs you want to expose here
});

console.log('Preload script loaded.');