import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GAMES_CATALOG } from "./games-data.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "data");
const GAMES_FILE = path.join(DATA_DIR, "games.json");
const PORT = process.env.PORT || 8080;

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(GAMES_FILE)) {
  fs.writeFileSync(GAMES_FILE, JSON.stringify(GAMES_CATALOG, null, 2));
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

function readGames() {
  try {
    return JSON.parse(fs.readFileSync(GAMES_FILE, "utf8"));
  } catch {
    return GAMES_CATALOG;
  }
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/games" && req.method === "GET") {
    const page = Math.max(1, Number(url.searchParams.get("page") || 1));
    const limit = Math.max(1, Math.min(5000, Number(url.searchParams.get("limit") || 10)));
    const category = (url.searchParams.get("category") || "all").toLowerCase();
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();

    let list = readGames();
    if (category !== "all" && category !== "favorites") {
      list = list.filter((g) => g.category.toLowerCase() === category);
    }
    if (q) {
      list = list.filter(
        (g) => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
      );
    }

    const total = list.length;
    const start = (page - 1) * limit;
    const items = list.slice(start, start + limit);
    return sendJson(res, 200, { items, total, page, limit });
  }

  if (url.pathname === "/api/games" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const payload = JSON.parse(body);
        const incoming = Array.isArray(payload) ? payload : [payload];
        const current = readGames();
        const existingIds = new Set(current.map((g) => g.id));
        const added = [];
        for (const g of incoming) {
          if (g && g.id && g.title && !existingIds.has(g.id)) {
            current.push(g);
            existingIds.add(g.id);
            added.push(g);
          }
        }
        fs.writeFileSync(GAMES_FILE, JSON.stringify(current, null, 2));
        sendJson(res, 201, { added: added.length, total: current.length });
      } catch {
        sendJson(res, 400, { error: "Invalid JSON payload" });
      }
    });
    return;
  }

  let filePath = path.join(__dirname, url.pathname === "/" ? "index.html" : url.pathname);
  if (!filePath.startsWith(__dirname) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(__dirname, "index.html");
  }

  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Candy Game Zone server running at http://localhost:${PORT}`);
});
