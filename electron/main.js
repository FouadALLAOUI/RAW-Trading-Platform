/* eslint-disable @typescript-eslint/no-require-imports */
const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
const fs = require("fs");
const { fork } = require("child_process");
const net = require("net");

const isDev = process.env.NODE_ENV === "development";
const devServerURL = process.env.NEXT_DEV_SERVER_URL ?? "http://localhost:3000";
const remoteProdURL = process.env.NEXT_PROD_SERVER_URL;

const HTTP_HOST = "127.0.0.1";

let standaloneProcess;
let standaloneURL;
let standaloneReadyPromise;

function getStandaloneRoot() {
  if (!isDev) {
    const packaged = path.join(process.resourcesPath, "standalone");
    if (fs.existsSync(packaged)) {
      return packaged;
    }
  }

  return path.join(process.cwd(), ".next", "standalone");
}

function ensureStaticAssets(root) {
  const expected = path.join(root, ".next", "static");
  if (fs.existsSync(expected)) {
    return;
  }

  const projectStatic = path.join(process.cwd(), ".next", "static");
  if (fs.existsSync(projectStatic)) {
    fs.mkdirSync(path.dirname(expected), { recursive: true });
    fs.cpSync(projectStatic, expected, { recursive: true });
  }
}

function findAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.listen(0, HTTP_HOST, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
    server.on("error", (error) => {
      server.close();
      reject(error);
    });
  });
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(url, attempts = 50) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const response = await fetch(url, { method: "HEAD" });
      if (response.ok) {
        return;
      }
    } catch {
      // swallow and retry
    }
    await delay(200);
  }

  throw new Error("Standalone Next server failed to start");
}

async function startStandaloneServer() {
  const root = getStandaloneRoot();
  const serverPath = path.join(root, "server.js");
  if (!fs.existsSync(serverPath)) {
    throw new Error("Missing Next standalone bundle. Run `npm run build` first.");
  }

  ensureStaticAssets(root);
  const port = await findAvailablePort();

  standaloneProcess = fork(serverPath, {
    cwd: root,
    env: {
      ...process.env,
      NODE_ENV: "production",
      PORT: String(port),
      HOSTNAME: HTTP_HOST,
    },
    stdio: "ignore",
  });

  const url = `http://${HTTP_HOST}:${port}`;
  await waitForServer(url);
  standaloneURL = url;
  return standaloneURL;
}

async function ensureStandaloneServer() {
  if (standaloneURL) {
    return standaloneURL;
  }

  if (!standaloneReadyPromise) {
    standaloneReadyPromise = startStandaloneServer().catch((error) => {
      standaloneReadyPromise = undefined;
      throw error;
    });
  }

  return standaloneReadyPromise;
}

async function resolveAppURL() {
  if (isDev) {
    return devServerURL;
  }

  if (remoteProdURL) {
    return remoteProdURL;
  }

  return ensureStandaloneServer();
}

async function createMainWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    backgroundColor: "#0a0a0a",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
    if (isDev) {
      mainWindow.webContents.openDevTools({ mode: "detach" });
    }
  });

  if (!isDev && remoteProdURL) {
    let hasFallenBack = false;
    mainWindow.webContents.on(
      "did-fail-load",
      async (_event, errorCode, errorDescription, validatedURL, isMainFrame) => {
        if (hasFallenBack || !isMainFrame) {
          return;
        }

        const failedRemote = validatedURL?.startsWith(remoteProdURL);
        if (!failedRemote) {
          return;
        }

        hasFallenBack = true;
        console.warn(
          "Remote URL load failed, falling back to bundled server",
          errorCode,
          errorDescription
        );
        try {
          const fallbackURL = await ensureStandaloneServer();
          await mainWindow.loadURL(fallbackURL);
        } catch (error) {
          console.error("Failed to start standalone server", error);
        }
      }
    );
  }

  const appURL = await resolveAppURL();
  await mainWindow.loadURL(appURL);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });
}

app.whenReady().then(async () => {
  await createMainWindow();

  app.on("activate", async () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      await createMainWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("will-quit", () => {
  if (standaloneProcess) {
    standaloneProcess.kill();
    standaloneProcess = undefined;
  }
});
