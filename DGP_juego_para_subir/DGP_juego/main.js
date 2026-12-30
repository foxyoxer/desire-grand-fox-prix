const { app, BrowserWindow } = require("electron");
const path = require("path");
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1100, height: 800, autoHideMenuBar: true,
    icon: path.join(__dirname, "build", "icon.ico") });
  win.loadFile("juego.html");
});
app.on("window-all-closed", () => app.quit());
