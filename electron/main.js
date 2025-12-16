/* eslint-disable @typescript-eslint/no-require-imports */
const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
const fs = require("fs");
const fsp = require("fs/promises");
const { createServer } = require("http");
const mime = require("mime-types");

const isDev = process.env.NODE_ENV === "development";
const devServerURL = process.env.NEXT_DEV_SERVER_URL ?? "http://localhost:3000";
const remoteProdURL = process.env.NEXT_PROD_SERVER_URL;
let localServer;

const HTTP_HOST = "127.0.0.1";

/**
 * Returns the folder that contains the statically exported Next.js files.
 */
function getRendererRoot() {
  const packaged = path.join(process.resourcesPath, "renderer");
  if (fs.existsSync(packaged)) {
    return packaged;
  }
  return path.resolve(__dirname, "..", "out");
}

function safeJoin(root, target) {
  const resolvedPath = path.normalize(path.join(root, target));
  if (!resolvedPath.startsWith(root)) {
    throw new Error("Attempted to read outside of renderer root");
  }
  return resolvedPath;
}

function resolveCandidates(pathname) {
  const cleanPath = pathname === "/" ? "/index.html" : pathname;
  const candidates = [cleanPath];

  if (!path.extname(cleanPath)) {
    const withSlash = cleanPath.endsWith("/") ? cleanPath : `${cleanPath}/`;
    candidates.push(`${withSlash}index.html`);
  }

  if (!candidates.includes("/index.html")) {
    candidates.push("/index.html");
  }

  return [...new Set(candidates)].map((candidate) => candidate.replace(/^\/+/, ""));
}

async function startStaticServer(root) {
  const normalizedRoot = path.resolve(root);

  const server = createServer(async (req, res) => {
    try {
      const requestUrl = new URL(req.url ?? "/", "http://localhost");
      const candidates = resolveCandidates(requestUrl.pathname);

      for (const candidate of candidates) {
        const filePath = safeJoin(normalizedRoot, candidate);
        try {
          const stats = await fsp.stat(filePath);
          if (stats.isDirectory()) {
            continue;
          }

          const data = await fsp.readFile(filePath);
          const contentType = mime.lookup(filePath) || "application/octet-stream";
          res.writeHead(200, {
            "Content-Type": contentType,
            "Cache-Control": "public, max-age=31536000",
          });
          res.end(data);
          return;
        } catch {
          continue;
        }
      }

      res.writeHead(404).end("Not found");
    } catch (error) {
      res.writeHead(500).end("Server error");
      console.error("Static server failure", error);
    }
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, HTTP_HOST, resolve);
  });

  const { port } = server.address();
  return {
    server,
    url: `http://${HTTP_HOST}:${port}`,
  };
}

async function ensureLocalServer() {
  if (!localServer) {
    localServer = await startStaticServer(getRendererRoot());
  }
  return localServer.url;
}

async function resolveAppURL() {
  if (isDev) {
    return devServerURL;
  }

  if (remoteProdURL) {
    return remoteProdURL;
  }

  return ensureLocalServer();
}

/**
 * Creates the main browser window for both dev and production.
 */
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

  const appURL = await resolveAppURL();
  await mainWindow.loadURL(appURL);

  if (!isDev && remoteProdURL) {
    mainWindow.webContents.on(
      "did-fail-load",
      async (_event, errorCode, errorDescription, validatedURL, isMainFrame) => {
        if (!isMainFrame) {
          return;
        }

        const failedRemote = validatedURL?.startsWith(remoteProdURL);
        if (failedRemote) {
          console.warn(
            "Remote URL load failed, falling back to offline bundle",
            errorCode,
            errorDescription
          );
          const fallbackURL = await ensureLocalServer();
          mainWindow.loadURL(fallbackURL);
        }
      }
    );
  }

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
  if (localServer?.server) {
    localServer.server.close();
  }
});
