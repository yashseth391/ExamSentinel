const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("examBridge", {
  logEvent: (ev) => {
    // Placeholder: could persist to file or secure storage later.
    // For now just noop or console (not accessible in renderer's global if removed).
    // console.log('[exam event]', ev);
  },
});
