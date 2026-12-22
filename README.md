# Candy Game Zone 🎮

A free, fast, cross-device browser gaming portal inspired by Poki.com where anyone can play thousands of HTML5 games directly in the browser without downloading apps.

## Features
- **5,000+ Games Catalog** (`data/games.json`) with original titles and thumbnails
- **Built-in Offline HTML5 Games** (Snake Classic, 2048, Brick Breaker, Flappy Bird, Memory Match, Tic-Tac-Toe, Minesweeper, Space Shooter, Whack-a-Mole, Color Match)
- **Poki-Style Bento Grid UI** with mint-aqua theme, floating white pill navbar, Times New Roman typography, and smooth animations
- **45+ Scrollable Categories** with left/right arrow buttons (`‹` / `›`) including **Talking Tom**, Arcade, Action, Puzzle, Racing, Sports, Board, Shooting, and more
- **Real-time Search & Favorites** saved in `localStorage`
- **Page-wise Pagination** (`← Prev`, `1`, `2`, `3`, ..., `Next →`) showing **10 games per page**
- **Fullscreen Game Player Modal** with Restart, Favorite, and touch/keyboard controls
- **About Modal** with website & developer details
- **Zero-Dependency Node.js Backend** (`server.js`) with `/api/games` endpoint
- **PWA & Service Worker** (`manifest.json`, `sw.js`) for offline-ready support

## Run Locally
```bash
node server.js
```
Then open `http://localhost:8080`.

## Developer
- **Developer Name:** MD. Nayim Hossain
- **E-mail:** md.nayimhossain.me.bd@gmail.com
