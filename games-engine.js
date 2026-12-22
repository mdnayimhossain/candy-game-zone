export function mountGame(game, stageEl) {
  stageEl.innerHTML = "";
  let cleanup = () => {};

  if (game.type === "iframe" && game.url) {
    const iframe = document.createElement("iframe");
    iframe.src = game.url;
    iframe.title = game.title;
    iframe.allow = "fullscreen; autoplay; gamepad";
    iframe.style.cssText = "width:100%;height:520px;border:none;border-radius:14px;background:#000;";
    stageEl.appendChild(iframe);
    return () => {
      iframe.src = "about:blank";
    };
  }

  switch (game.id) {
    case "candy-snake":
      cleanup = startSnake(stageEl);
      break;
    case "candy-2048":
      cleanup = start2048(stageEl);
      break;
    case "brick-breaker":
      cleanup = startBrickBreaker(stageEl);
      break;
    case "flappy-candy":
      cleanup = startFlappy(stageEl);
      break;
    case "memory-match":
      cleanup = startMemory(stageEl);
      break;
    case "tic-tac-toe":
      cleanup = startTicTacToe(stageEl);
      break;
    case "minesweeper":
      cleanup = startMinesweeper(stageEl);
      break;
    case "space-shooter":
      cleanup = startSpaceShooter(stageEl);
      break;
    case "whack-a-mole":
      cleanup = startWhackAMole(stageEl);
      break;
    case "color-guess":
      cleanup = startColorMatch(stageEl);
      break;
    default:
      stageEl.innerHTML = `<p>Game not found.</p>`;
  }

  return cleanup;
}

function startSnake(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:10px;font-weight:700;color:#ffd166;";
  hud.textContent = "Score: 0";

  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");

  const pad = document.createElement("div");
  pad.className = "touch-pad";
  pad.innerHTML = `
    <span></span><button data-dir="up">⬆️</button><span></span>
    <button data-dir="left">⬅️</button><button data-dir="down">⬇️</button><button data-dir="right">➡️</button>
  `;

  stage.append(hud, canvas, pad);

  const grid = 18;
  const cells = canvas.width / grid;
  let snake = [{ x: 10, y: 10 }];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 14, y: 10 };
  let score = 0;
  let alive = true;

  const setDir = (d) => {
    if (d === "up" && dir.y === 0) nextDir = { x: 0, y: -1 };
    if (d === "down" && dir.y === 0) nextDir = { x: 0, y: 1 };
    if (d === "left" && dir.x === 0) nextDir = { x: -1, y: 0 };
    if (d === "right" && dir.x === 0) nextDir = { x: 1, y: 0 };
  };

  const onKey = (e) => {
    const map = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right" };
    if (map[e.key]) {
      e.preventDefault();
      setDir(map[e.key]);
    }
  };
  window.addEventListener("keydown", onKey);
  pad.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-dir]");
    if (btn) setDir(btn.dataset.dir);
  });

  const timer = setInterval(() => {
    if (!alive) return;
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

    if (head.x < 0 || head.y < 0 || head.x >= cells || head.y >= cells || snake.some((s) => s.x === head.x && s.y === head.y)) {
      alive = false;
      hud.textContent = `Game Over! Final Score: ${score} (Click Restart)`;
      return;
    }

    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      hud.textContent = `Score: ${score}`;
      food = { x: Math.floor(Math.random() * cells), y: Math.floor(Math.random() * cells) };
    } else {
      snake.pop();
    }

    ctx.fillStyle = "#131733";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff4d8d";
    ctx.beginPath();
    ctx.arc(food.x * grid + grid / 2, food.y * grid + grid / 2, grid / 2.4, 0, Math.PI * 2);
    ctx.fill();

    snake.forEach((seg, i) => {
      ctx.fillStyle = i === 0 ? "#2ce6ff" : "#06d6a0";
      ctx.fillRect(seg.x * grid + 1, seg.y * grid + 1, grid - 2, grid - 2);
    });
  }, 115);

  return () => {
    clearInterval(timer);
    window.removeEventListener("keydown", onKey);
  };
}

function start2048(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:12px;font-weight:700;color:#2ce6ff;";
  const boardEl = document.createElement("div");
  boardEl.style.cssText = "display:grid;grid-template-columns:repeat(4,72px);gap:8px;background:#1f244d;padding:10px;border-radius:14px;";
  const hint = document.createElement("p");
  hint.style.cssText = "margin-top:12px;color:#a6add4;font-size:0.85rem;";
  hint.textContent = "Use Arrow Keys or Swipe/Buttons below to merge tiles.";

  const pad = document.createElement("div");
  pad.className = "touch-pad";
  pad.innerHTML = `
    <span></span><button data-dir="up">⬆️</button><span></span>
    <button data-dir="left">⬅️</button><button data-dir="down">⬇️</button><button data-dir="right">➡️</button>
  `;

  stage.append(hud, boardEl, hint, pad);

  let grid = Array.from({ length: 4 }, () => Array(4).fill(0));
  let score = 0;

  const addTile = () => {
    const empty = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (grid[r][c] === 0) empty.push([r, c]);
      }
    }
    if (!empty.length) return;
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    grid[r][c] = Math.random() < 0.9 ? 2 : 4;
  };

  const colors = {
    0: "#2a3063", 2: "#ff4d8d", 4: "#ff7b54", 8: "#ffd166", 16: "#06d6a0",
    32: "#2ce6ff", 64: "#4361ee", 128: "#8338ec", 256: "#f72585", 512: "#3a86ff", 1024: "#ffbe0b", 2048: "#ffffff"
  };

  const render = () => {
    hud.textContent = `Score: ${score}`;
    boardEl.innerHTML = "";
    grid.flat().forEach((val) => {
      const cell = document.createElement("div");
      cell.style.cssText = `height:72px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.3rem;background:${colors[val] || "#ff006e"};color:${val <= 4 || val === 2048 ? "#111" : "#fff"};`;
      cell.textContent = val || "";
      boardEl.appendChild(cell);
    });
  };

  const slide = (row) => {
    const arr = row.filter(Boolean);
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] === arr[i + 1]) {
        arr[i] *= 2;
        score += arr[i];
        arr[i + 1] = 0;
      }
    }
    const merged = arr.filter(Boolean);
    while (merged.length < 4) merged.push(0);
    return merged;
  };

  const move = (dir) => {
    const before = JSON.stringify(grid);
    if (dir === "left") grid = grid.map(slide);
    if (dir === "right") grid = grid.map((r) => slide([...r].reverse()).reverse());
    if (dir === "up" || dir === "down") {
      for (let c = 0; c < 4; c++) {
        let col = [grid[0][c], grid[1][c], grid[2][c], grid[3][c]];
        if (dir === "down") col.reverse();
        col = slide(col);
        if (dir === "down") col.reverse();
        for (let r = 0; r < 4; r++) grid[r][c] = col[r];
      }
    }
    if (JSON.stringify(grid) !== before) {
      addTile();
      render();
    }
  };

  const onKey = (e) => {
    const map = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
    if (map[e.key]) {
      e.preventDefault();
      move(map[e.key]);
    }
  };
  window.addEventListener("keydown", onKey);
  pad.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-dir]");
    if (btn) move(btn.dataset.dir);
  });

  addTile();
  addTile();
  render();

  return () => window.removeEventListener("keydown", onKey);
}

function startBrickBreaker(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:10px;font-weight:700;color:#06d6a0;";
  hud.textContent = "Score: 0 • Move mouse or touch to control paddle";

  const canvas = document.createElement("canvas");
  canvas.width = 420;
  canvas.height = 340;
  const ctx = canvas.getContext("2d");
  stage.append(hud, canvas);

  let paddleX = 170;
  const paddleW = 80;
  let ball = { x: 210, y: 260, dx: 3, dy: -3, r: 7 };
  let score = 0;
  let running = true;

  const bricks = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      bricks.push({ x: 14 + c * 57, y: 24 + r * 26, w: 50, h: 16, alive: true, color: ["#ff4d8d", "#ffd166", "#2ce6ff", "#06d6a0"][r] });
    }
  }

  const movePaddle = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    paddleX = Math.max(0, Math.min(canvas.width - paddleW, ((clientX - rect.left) / rect.width) * canvas.width - paddleW / 2));
  };

  const onMouse = (e) => movePaddle(e.clientX);
  const onTouch = (e) => {
    if (e.touches[0]) movePaddle(e.touches[0].clientX);
  };
  canvas.addEventListener("mousemove", onMouse);
  canvas.addEventListener("touchmove", onTouch, { passive: true });

  let rafId;
  const loop = () => {
    if (!running) return;
    ctx.fillStyle = "#131733";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ball.x += ball.dx;
    ball.y += ball.dy;

    if (ball.x < ball.r || ball.x > canvas.width - ball.r) ball.dx *= -1;
    if (ball.y < ball.r) ball.dy *= -1;
    if (ball.y > canvas.height - 24 && ball.x > paddleX && ball.x < paddleX + paddleW) {
      ball.dy = -Math.abs(ball.dy);
    } else if (ball.y > canvas.height) {
      running = false;
      hud.textContent = `Game Over! Score: ${score} (Click Restart)`;
      return;
    }

    bricks.forEach((b) => {
      if (!b.alive) return;
      if (ball.x > b.x && ball.x < b.x + b.w && ball.y > b.y && ball.y < b.y + b.h) {
        b.alive = false;
        ball.dy *= -1;
        score += 10;
        hud.textContent = `Score: ${score}`;
      }
      if (b.alive) {
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.w, b.h);
      }
    });

    ctx.fillStyle = "#2ce6ff";
    ctx.fillRect(paddleX, canvas.height - 18, paddleW, 10);

    ctx.fillStyle = "#ffd166";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();

    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  return () => {
    running = false;
    cancelAnimationFrame(rafId);
    canvas.removeEventListener("mousemove", onMouse);
    canvas.removeEventListener("touchmove", onTouch);
  };
}

function startFlappy(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:10px;font-weight:700;color:#ffd166;";
  hud.textContent = "Score: 0 • Click / Tap / Space to Flap";

  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 380;
  const ctx = canvas.getContext("2d");
  stage.append(hud, canvas);

  let y = 180;
  let vy = 0;
  let score = 0;
  let alive = true;
  let pipes = [{ x: 360, gapY: 160 }];

  const flap = () => {
    if (alive) vy = -5.5;
  };
  const onKey = (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      flap();
    }
  };
  canvas.addEventListener("pointerdown", flap);
  window.addEventListener("keydown", onKey);

  let rafId;
  const loop = () => {
    if (!alive) return;
    vy += 0.28;
    y += vy;

    ctx.fillStyle = "#131733";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (pipes[pipes.length - 1].x < 180) {
      pipes.push({ x: 360, gapY: 80 + Math.random() * 180 });
    }

    pipes.forEach((p) => {
      p.x -= 2.2;
      ctx.fillStyle = "#06d6a0";
      ctx.fillRect(p.x, 0, 44, p.gapY - 55);
      ctx.fillRect(p.x, p.gapY + 55, 44, canvas.height - (p.gapY + 55));

      if (p.x + 44 === 90) {
        score++;
        hud.textContent = `Score: ${score}`;
      }
      if (90 + 12 > p.x && 90 - 12 < p.x + 44 && (y - 12 < p.gapY - 55 || y + 12 > p.gapY + 55)) {
        alive = false;
      }
    });
    pipes = pipes.filter((p) => p.x > -50);

    if (y < 0 || y > canvas.height) alive = false;

    ctx.fillStyle = "#ff4d8d";
    ctx.beginPath();
    ctx.arc(90, y, 12, 0, Math.PI * 2);
    ctx.fill();

    if (!alive) {
      hud.textContent = `Game Over! Score: ${score} (Click Restart)`;
      return;
    }
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  return () => {
    alive = false;
    cancelAnimationFrame(rafId);
    canvas.removeEventListener("pointerdown", flap);
    window.removeEventListener("keydown", onKey);
  };
}

function startMemory(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:12px;font-weight:700;color:#ffd166;";
  hud.textContent = "Moves: 0";

  const grid = document.createElement("div");
  grid.style.cssText = "display:grid;grid-template-columns:repeat(4,72px);gap:10px;";
  stage.append(hud, grid);

  const icons = ["🍬", "🍭", "🍫", "🍩", "🍪", "🧁", "🍓", "🍉"];
  const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
  let flipped = [];
  let matched = 0;
  let moves = 0;
  let lock = false;

  deck.forEach((icon) => {
    const card = document.createElement("button");
    card.style.cssText = "height:72px;border-radius:12px;border:1px solid rgba(255,255,255,0.16);background:#222752;font-size:1.8rem;cursor:pointer;color:#fff;";
    card.textContent = "❓";
    card.addEventListener("click", () => {
      if (lock || card.dataset.done || flipped.includes(card)) return;
      card.textContent = icon;
      flipped.push(card);
      if (flipped.length === 2) {
        moves++;
        hud.textContent = `Moves: ${moves}`;
        const [a, b] = flipped;
        if (a.textContent === b.textContent) {
          a.dataset.done = b.dataset.done = "1";
          a.style.background = b.style.background = "#06d6a0";
          matched += 2;
          flipped = [];
          if (matched === deck.length) hud.textContent = `You Won in ${moves} moves! 🎉`;
        } else {
          lock = true;
          setTimeout(() => {
            a.textContent = b.textContent = "❓";
            flipped = [];
            lock = false;
          }, 600);
        }
      }
    });
    grid.appendChild(card);
  });

  return () => {};
}

function startTicTacToe(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:12px;font-weight:700;color:#2ce6ff;";
  hud.textContent = "Your Turn (X)";

  const board = document.createElement("div");
  board.style.cssText = "display:grid;grid-template-columns:repeat(3,90px);gap:10px;";
  stage.append(hud, board);

  const cells = Array(9).fill("");
  let over = false;
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

  const checkWin = (p) => wins.some((w) => w.every((i) => cells[i] === p));

  const render = () => {
    board.innerHTML = "";
    cells.forEach((val, idx) => {
      const btn = document.createElement("button");
      btn.style.cssText = "height:90px;border-radius:14px;border:1px solid rgba(255,255,255,0.16);background:#222752;font-size:2.2rem;font-weight:800;cursor:pointer;color:#fff;";
      btn.textContent = val;
      btn.addEventListener("click", () => {
        if (over || cells[idx]) return;
        cells[idx] = "X";
        if (checkWin("X")) {
          over = true;
          hud.textContent = "You Win! 🎉";
          render();
          return;
        }
        const empty = cells.map((v, i) => (v === "" ? i : -1)).filter((i) => i !== -1);
        if (!empty.length) {
          over = true;
          hud.textContent = "Draw! 🤝";
          render();
          return;
        }
        const cpu = empty[Math.floor(Math.random() * empty.length)];
        cells[cpu] = "O";
        if (checkWin("O")) {
          over = true;
          hud.textContent = "CPU Wins! 🤖";
        }
        render();
      });
      board.appendChild(btn);
    });
  };
  render();

  return () => {};
}

function startMinesweeper(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:10px;font-weight:700;color:#ffd166;";
  hud.textContent = "Find all safe tiles! (5 mines)";
  const grid = document.createElement("div");
  grid.style.cssText = "display:grid;grid-template-columns:repeat(6,44px);gap:6px;";
  stage.append(hud, grid);

  const size = 36;
  const mines = new Set();
  while (mines.size < 5) mines.add(Math.floor(Math.random() * size));
  let over = false;
  let safeLeft = size - 5;

  for (let i = 0; i < size; i++) {
    const btn = document.createElement("button");
    btn.style.cssText = "height:44px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#222752;color:#fff;font-weight:800;cursor:pointer;";
    btn.addEventListener("click", () => {
      if (over || btn.disabled) return;
      btn.disabled = true;
      if (mines.has(i)) {
        btn.textContent = "💣";
        btn.style.background = "#ff4d8d";
        over = true;
        hud.textContent = "Boom! Game Over (Click Restart)";
      } else {
        const r = Math.floor(i / 6), c = i % 6;
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < 6 && nc >= 0 && nc < 6 && mines.has(nr * 6 + nc)) count++;
          }
        }
        btn.textContent = count || "";
        btn.style.background = "#06d6a0";
        btn.style.color = "#111";
        safeLeft--;
        if (safeLeft === 0) {
          over = true;
          hud.textContent = "You Cleared All Mines! 🎉";
        }
      }
    });
    grid.appendChild(btn);
  }
  return () => {};
}

function startSpaceShooter(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:10px;font-weight:700;color:#2ce6ff;";
  hud.textContent = "Score: 0 • Move mouse/touch to dodge & auto-fire";
  const canvas = document.createElement("canvas");
  canvas.width = 380;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");
  stage.append(hud, canvas);

  let shipX = 190;
  let bullets = [];
  let enemies = [];
  let score = 0;
  let alive = true;
  let frame = 0;

  const move = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    shipX = Math.max(20, Math.min(360, ((clientX - rect.left) / rect.width) * 380));
  };
  const onMouse = (e) => move(e.clientX);
  const onTouch = (e) => { if (e.touches[0]) move(e.touches[0].clientX); };
  canvas.addEventListener("mousemove", onMouse);
  canvas.addEventListener("touchmove", onTouch, { passive: true });

  let rafId;
  const loop = () => {
    if (!alive) return;
    frame++;
    ctx.fillStyle = "#0b1021";
    ctx.fillRect(0, 0, 380, 360);

    if (frame % 14 === 0) bullets.push({ x: shipX, y: 315 });
    if (frame % 35 === 0) enemies.push({ x: 20 + Math.random() * 340, y: -15, r: 14 });

    bullets.forEach((b) => (b.y -= 6));
    bullets = bullets.filter((b) => b.y > -10);

    enemies.forEach((e) => {
      e.y += 2.2;
      if (Math.hypot(e.x - shipX, e.y - 330) < e.r + 14) alive = false;
      bullets.forEach((b) => {
        if (Math.hypot(e.x - b.x, e.y - b.y) < e.r + 5) {
          e.hit = true;
          b.y = -99;
          score += 10;
          hud.textContent = `Score: ${score}`;
        }
      });
    });
    enemies = enemies.filter((e) => !e.hit && e.y < 380);

    ctx.fillStyle = "#ff4d8d";
    bullets.forEach((b) => ctx.fillRect(b.x - 2, b.y, 4, 10));

    ctx.fillStyle = "#ffd166";
    enemies.forEach((e) => {
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#2ce6ff";
    ctx.beginPath();
    ctx.moveTo(shipX, 315);
    ctx.lineTo(shipX - 14, 345);
    ctx.lineTo(shipX + 14, 345);
    ctx.closePath();
    ctx.fill();

    if (!alive) {
      hud.textContent = `Game Over! Score: ${score} (Click Restart)`;
      return;
    }
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  return () => {
    alive = false;
    cancelAnimationFrame(rafId);
    canvas.removeEventListener("mousemove", onMouse);
    canvas.removeEventListener("touchmove", onTouch);
  };
}

function startWhackAMole(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:12px;font-weight:700;color:#ffd166;";
  hud.textContent = "Score: 0";
  const grid = document.createElement("div");
  grid.style.cssText = "display:grid;grid-template-columns:repeat(3,86px);gap:10px;";
  stage.append(hud, grid);

  let score = 0;
  let activeIdx = -1;
  const holes = Array.from({ length: 9 }, (_, i) => {
    const btn = document.createElement("button");
    btn.style.cssText = "height:86px;border-radius:16px;border:1px solid rgba(255,255,255,0.16);background:#222752;font-size:2rem;cursor:pointer;";
    btn.textContent = "🕳️";
    btn.addEventListener("click", () => {
      if (i === activeIdx) {
        score += 10;
        hud.textContent = `Score: ${score}`;
        activeIdx = -1;
        btn.textContent = "💥";
      }
    });
    grid.appendChild(btn);
    return btn;
  });

  const timer = setInterval(() => {
    holes.forEach((h) => (h.textContent = "🕳️"));
    activeIdx = Math.floor(Math.random() * 9);
    holes[activeIdx].textContent = "🐹";
  }, 750);

  return () => clearInterval(timer);
}

function startColorMatch(stage) {
  const hud = document.createElement("div");
  hud.style.cssText = "margin-bottom:12px;font-weight:700;color:#2ce6ff;";
  const targetBox = document.createElement("div");
  targetBox.style.cssText = "width:100px;height:48px;border-radius:12px;margin-bottom:14px;border:2px solid #fff;";
  const grid = document.createElement("div");
  grid.style.cssText = "display:grid;grid-template-columns:repeat(3,84px);gap:10px;";
  stage.append(hud, targetBox, grid);

  const palette = ["#ff4d8d", "#2ce6ff", "#ffd166", "#06d6a0", "#8338ec", "#ff9a5a"];
  let score = 0;

  const nextRound = () => {
    hud.textContent = `Score: ${score} • Click the matching color!`;
    const target = palette[Math.floor(Math.random() * palette.length)];
    targetBox.style.background = target;
    grid.innerHTML = "";
    [...palette].sort(() => Math.random() - 0.5).forEach((color) => {
      const btn = document.createElement("button");
      btn.style.cssText = `height:70px;border-radius:12px;border:none;background:${color};cursor:pointer;`;
      btn.addEventListener("click", () => {
        if (color === target) score += 10;
        else score = Math.max(0, score - 5);
        nextRound();
      });
      grid.appendChild(btn);
    });
  };
  nextRound();
  return () => {};
}
