import { GAMES_CATALOG } from "./games-data.js";
import { mountGame } from "./games-engine.js";

const gamesGrid = document.getElementById("gamesGrid");
const searchInput = document.getElementById("searchInput");
const categoryBar = document.getElementById("categoryBar");
const catPrevBtn = document.getElementById("catPrevBtn");
const catNextBtn = document.getElementById("catNextBtn");
const gridTitle = document.getElementById("gridTitle");
const resultCount = document.getElementById("resultCount");
const playableCount = document.getElementById("playableCount");
const loadMoreBtn = document.getElementById("loadMoreBtn");

const playerModal = document.getElementById("playerModal");
const playerTitle = document.getElementById("playerTitle");
const playerEmoji = document.getElementById("playerEmoji");
const gameStage = document.getElementById("gameStage");
const favToggleBtn = document.getElementById("favToggleBtn");
const restartGameBtn = document.getElementById("restartGameBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const closePlayerBtn = document.getElementById("closePlayerBtn");
const aboutBtn = document.getElementById("aboutBtn");
const aboutModal = document.getElementById("aboutModal");
const closeAboutBtn = document.getElementById("closeAboutBtn");

let allGames = [...GAMES_CATALOG];
const PAGE_SIZE = 10;
let currentPage = 1;
let activeCategory = "all";
let searchQuery = "";
let activeGame = null;
let cleanupActiveGame = null;
let favorites = new Set(JSON.parse(localStorage.getItem("cgz_favorites") || "[]"));

playableCount.textContent = String(GAMES_CATALOG.length);

function saveFavorites() {
  localStorage.setItem("cgz_favorites", JSON.stringify([...favorites]));
}

function getFilteredGames() {
  return allGames.filter((game) => {
    const cat = (game.category || "").toLowerCase();
    const title = (game.title || "").toLowerCase();
    const hay = `${title} ${cat}`;
    const term = activeCategory.replace(/-/g, " ");
    const matchesCategory =
      activeCategory === "all" ||
      (activeCategory === "favorites"
        ? favorites.has(game.id)
        : activeCategory === "talking-tom"
        ? /tom|talking|angela|ginger|hank|ben|cat|pet/i.test(hay)
        : activeCategory === "board"
        ? cat.includes("board") || cat.includes("card") || cat.includes("mahjong") || title.includes("chess")
        : activeCategory === "running"
        ? /run|runner|dash|subway|parkour/i.test(hay)
        : activeCategory === "jumping"
        ? /jump|hop|bounce|leap/i.test(hay)
        : activeCategory === "flying"
        ? /fly|flight|plane|bird|jet|wing/i.test(hay)
        : activeCategory === "dress-up"
        ? /dress|fashion|outfit|princess|bride/i.test(hay)
        : activeCategory === "match-3"
        ? /match|jewel|gem|candy|swap/i.test(hay)
        : activeCategory === "2-player"
        ? /2 player|two player|multiplayer|vs|duel/i.test(hay)
        : cat.includes(activeCategory) || hay.includes(term));
    const matchesQuery =
      !searchQuery ||
      game.title.toLowerCase().includes(searchQuery) ||
      game.category.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesQuery;
  });
}

function renderGames() {
  const list = getFilteredGames();
  resultCount.textContent = `${list.length} game${list.length === 1 ? "" : "s"}`;
  gamesGrid.innerHTML = "";

  if (!list.length) {
    gamesGrid.innerHTML = `<p style="color:#a6add4;grid-column:1/-1;">No games found. Try another search or category.</p>`;
    loadMoreBtn.classList.add("hidden");
    return;
  }

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;
  const start = (currentPage - 1) * PAGE_SIZE;
  const slice = list.slice(start, start + PAGE_SIZE);
  slice.forEach((game) => {
    const card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = `
      <div class="game-thumb" style="background:${game.gradient}">
        ${game.thumb ? `<img src="${game.thumb}" alt="${game.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover;" />` : (game.logoSvg || `<span>${game.emoji}</span>`)}
        <span class="play-pill">▶ Play</span>
      </div>
      <div class="game-meta">
        <h4>${game.title}</h4>
        <p>${game.category}${favorites.has(game.id) ? " • ❤️" : ""}</p>
      </div>
    `;
    card.addEventListener("click", () => openGame(game));
    gamesGrid.appendChild(card);
  });

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const wrap = document.querySelector(".load-more-wrap");
  if (!wrap) return;
  wrap.innerHTML = "";
  if (totalPages <= 1) return;

  const mkBtn = (label, page, disabled = false, active = false) => {
    const btn = document.createElement("button");
    btn.className = `page-btn${active ? " active" : ""}`;
    btn.textContent = label;
    btn.disabled = disabled;
    btn.addEventListener("click", () => {
      currentPage = page;
      renderGames();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    return btn;
  };

  wrap.appendChild(mkBtn("← Prev", currentPage - 1, currentPage === 1));
  const startP = Math.max(1, currentPage - 2);
  const endP = Math.min(totalPages, startP + 4);
  for (let p = startP; p <= endP; p++) {
    wrap.appendChild(mkBtn(String(p), p, false, p === currentPage));
  }
  wrap.appendChild(mkBtn("Next →", currentPage + 1, currentPage === totalPages));
}

function updateFavButton() {
  if (!activeGame) return;
  const isFav = favorites.has(activeGame.id);
  favToggleBtn.textContent = isFav ? "❤️ Favorited" : "🤍 Favorite";
}

function openGame(game) {
  if (cleanupActiveGame) cleanupActiveGame();
  activeGame = game;
  playerEmoji.textContent = game.emoji;
  playerTitle.textContent = game.title;
  updateFavButton();
  playerModal.classList.remove("hidden");
  cleanupActiveGame = mountGame(game, gameStage);
}

function closeGame() {
  if (cleanupActiveGame) {
    cleanupActiveGame();
    cleanupActiveGame = null;
  }
  activeGame = null;
  gameStage.innerHTML = "";
  playerModal.classList.add("hidden");
}

categoryBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;
  categoryBar.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.category;
  currentPage = 1;
  gridTitle.textContent = btn.textContent.trim();
  renderGames();
});

catPrevBtn?.addEventListener("click", () => {
  categoryBar.scrollBy({ left: -280, behavior: "smooth" });
});

catNextBtn?.addEventListener("click", () => {
  categoryBar.scrollBy({ left: 280, behavior: "smooth" });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  currentPage = 1;
  renderGames();
});

fetch("/api/games?limit=5000")
  .then((r) => {
    if (!r.ok) throw new Error("No API");
    return r.json();
  })
  .then((data) => {
    if (Array.isArray(data.items) && data.items.length) {
      allGames = data.items;
      playableCount.textContent = String(data.total || allGames.length);
      renderGames();
    }
  })
  .catch(() =>
    fetch("./data/games.json")
      .then((r) => r.json())
      .then((list) => {
        if (Array.isArray(list) && list.length) {
          allGames = list;
          playableCount.textContent = String(list.length);
          renderGames();
        }
      })
      .catch(() => renderGames())
  );

renderGames();

favToggleBtn.addEventListener("click", () => {
  if (!activeGame) return;
  if (favorites.has(activeGame.id)) favorites.delete(activeGame.id);
  else favorites.add(activeGame.id);
  saveFavorites();
  updateFavButton();
  renderGames();
});

restartGameBtn.addEventListener("click", () => {
  if (activeGame) openGame(activeGame);
});

fullscreenBtn.addEventListener("click", () => {
  const shell = playerModal.querySelector(".player-shell");
  if (!document.fullscreenElement) shell.requestFullscreen?.();
  else document.exitFullscreen?.();
});

closePlayerBtn.addEventListener("click", closeGame);
playerModal.addEventListener("click", (e) => {
  if (e.target === playerModal) closeGame();
});

aboutBtn?.addEventListener("click", () => aboutModal?.classList.remove("hidden"));
closeAboutBtn?.addEventListener("click", () => aboutModal?.classList.add("hidden"));
aboutModal?.addEventListener("click", (e) => {
  if (e.target === aboutModal) aboutModal.classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

fetch("/api/games?limit=5000")
  .then((r) => {
    if (!r.ok) throw new Error("No API");
    return r.json();
  })
  .then((data) => {
    if (Array.isArray(data.items) && data.items.length) {
      allGames = data.items;
      playableCount.textContent = String(data.total || allGames.length);
      renderGames();
    }
  })
  .catch(() =>
    fetch("./data/games.json")
      .then((r) => r.json())
      .then((list) => {
        if (Array.isArray(list) && list.length) {
          allGames = list;
          playableCount.textContent = String(list.length);
          renderGames();
        }
      })
      .catch(() => renderGames())
  );

renderGames();
