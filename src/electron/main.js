import { app, BrowserWindow, Menu } from "electron";
import path from "path";

const isDev = !app.isPackaged;

// Enforce single instance
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    // focus existing window
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
}

const createWindow = () => {
  const preloadPath = path.join(
    app.getAppPath(),
    "src",
    "electron",
    "preload.cjs"
  );
  const win = new BrowserWindow({
    fullscreen: true,
    kiosk: !isDev, // in dev allow easy escape
    backgroundColor: "#111316",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: preloadPath,
    },
  });

  Menu.setApplicationMenu(null); // remove menu for exam environment

  const finalPath = path.join(app.getAppPath(), "/dist-react/index.html");
  win.loadFile(finalPath);

  if (isDev) {
    win.webContents.openDevTools({ mode: "detach" });
  }
};

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
