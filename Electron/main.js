const { app, BrowserWindow, shell } = require('electron/main')

const APP_URL = process.env.APP_URL || 'http://localhost:5173/'
const appOrigin = new URL(APP_URL).origin
// Razorpay opens its bank and 3-D Secure pages in a popup; everything else opens in the real browser
const POPUP_ALLOWED = /^https:\/\/([a-z0-9-]+\.)*razorpay\.com\//

function createWindow () {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 360,
    webPreferences: {
      // the web page gets no access to Node.js or Electron internals
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  })

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (POPUP_ALLOWED.test(url)) return { action: 'allow' }
    if (/^https?:\/\//.test(url)) shell.openExternal(url)
    return { action: 'deny' }
  })
  // the app window itself never navigates away from the store
  win.webContents.on('will-navigate', (event, url) => {
    if (new URL(url).origin !== appOrigin) {
      event.preventDefault()
      if (/^https?:\/\//.test(url)) shell.openExternal(url)
    }
  })

  win.loadURL(APP_URL)
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
