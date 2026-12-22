import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GAMES_FILE = path.join(__dirname, "data", "games.json");
const source = process.argv[2];

if (!source) {
  console.log("Usage: node import-games.mjs <json-url-or-file-path>");
  process.exit(1);
}

async function run() {
  const raw = source.startsWith("http")
    ? await (await fetch(source)).text()
    : fs.readFileSync(source, "utf8");

  const parsed = JSON.parse(raw);
  const list = Array.isArray(parsed) ? parsed : parsed.games || parsed.items || [];
  const existing = fs.existsSync(GAMES_FILE) ? JSON.parse(fs.readFileSync(GAMES_FILE, "utf8")) : [];
  const seen = new Set(existing.map((g) => g.id));

  let added = 0;
  for (const g of list) {
    const id = String(g.id || g.slug || g.title || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const url = g.url || g.game_url || g.embed;
    if (!id || !g.title || !url || seen.has(id)) continue;
    existing.push({
      id,
      title: g.title,
      category: (g.category || "arcade").toLowerCase(),
      type: "iframe",
      url,
      thumb: g.thumb || "",
      emoji: "🎮",
      gradient: "linear-gradient(135deg, #2ce6ff, #ff4d8d)"
    });
    seen.add(id);
    added++;
  }

  fs.mkdirSync(path.dirname(GAMES_FILE), { recursive: true });
  fs.writeFileSync(GAMES_FILE, JSON.stringify(existing, null, 2));
  console.log(`Imported ${added} new games. Total games: ${existing.length}`);
}

run().catch((err) => {
  console.error("Import failed:", err.message);
  process.exit(1);
});
