// oxlint-disable eslint-plugin-unicorn/no-empty-file
// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from 'electron';
import { EApi } from './types/EApi';

const api: Record<string, (args: unknown) => Promise<unknown>> = {};
for (const key in EApi) {
  api[key] = (args) => ipcRenderer.invoke(key, args);
}
contextBridge.exposeInMainWorld('api', api);
