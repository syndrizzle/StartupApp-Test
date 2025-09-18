// preload.js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('admin', {
  enable: () => ipcRenderer.invoke('admin:enable'),
  disable: () => ipcRenderer.invoke('admin:disable'),
});