export const GAMES_CATALOG = [
  {
    id: "candy-snake",
    title: "Snake Classic",
    category: "arcade",
    emoji: "🐍",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><rect width="80" height="80" rx="20" fill="#131733" opacity="0.25"/><path d="M18 52c0-10 8-14 16-14h12c6 0 10-4 10-10s-4-10-10-10H26" fill="none" stroke="#06d6a0" stroke-width="10" stroke-linecap="round"/><circle cx="24" cy="18" r="5" fill="#2ce6ff"/><circle cx="58" cy="54" r="6" fill="#ff4d8d"/></svg>`,
    gradient: "linear-gradient(135deg, #ff4d8d, #ff9a5a)",
    type: "builtin",
    description: "Eat apples and grow longer without hitting the walls or yourself."
  },
  {
    id: "candy-2048",
    title: "2048",
    category: "puzzle",
    emoji: "🔢",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><rect x="8" y="8" width="64" height="64" rx="16" fill="#edc22e"/><text x="40" y="48" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="22" fill="#fff">2048</text></svg>`,
    gradient: "linear-gradient(135deg, #7209b7, #4cc9f0)",
    type: "builtin",
    description: "Slide and merge matching numbers to reach 2048!"
  },
  {
    id: "brick-breaker",
    title: "Brick Breaker",
    category: "action",
    emoji: "🧱",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><rect x="10" y="14" width="18" height="8" rx="3" fill="#ff4d8d"/><rect x="31" y="14" width="18" height="8" rx="3" fill="#ffd166"/><rect x="52" y="14" width="18" height="8" rx="3" fill="#06d6a0"/><rect x="10" y="26" width="18" height="8" rx="3" fill="#2ce6ff"/><rect x="31" y="26" width="18" height="8" rx="3" fill="#ff4d8d"/><rect x="52" y="26" width="18" height="8" rx="3" fill="#ffd166"/><circle cx="40" cy="48" r="6" fill="#fff"/><rect x="22" y="62" width="36" height="8" rx="4" fill="#2ce6ff"/></svg>`,
    gradient: "linear-gradient(135deg, #f72585, #4361ee)",
    type: "builtin",
    description: "Bounce the ball to smash all colorful bricks."
  },
  {
    id: "flappy-candy",
    title: "Flappy Bird",
    category: "arcade",
    emoji: "🐦",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><rect x="50" y="0" width="14" height="28" rx="3" fill="#06d6a0"/><rect x="50" y="52" width="14" height="28" rx="3" fill="#06d6a0"/><circle cx="30" cy="40" r="14" fill="#ffd166"/><circle cx="35" cy="36" r="4" fill="#fff"/><circle cx="36" cy="36" r="2" fill="#111"/><polygon points="43,40 53,43 43,46" fill="#ff4d8d"/></svg>`,
    gradient: "linear-gradient(135deg, #06d6a0, #118ab2)",
    type: "builtin",
    description: "Tap or press Space to fly through the pipes."
  },
  {
    id: "memory-match",
    title: "Memory Match",
    category: "puzzle",
    emoji: "🃏",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><rect x="12" y="16" width="28" height="38" rx="6" fill="#fff" transform="rotate(-8 26 35)"/><rect x="38" y="22" width="28" height="38" rx="6" fill="#222752" stroke="#fff" stroke-width="3" transform="rotate(8 52 41)"/><text x="52" y="47" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="18" fill="#ffd166">?</text></svg>`,
    gradient: "linear-gradient(135deg, #ffd166, #ef476f)",
    type: "builtin",
    description: "Flip cards and match all pairs in as few moves as possible."
  },
  {
    id: "tic-tac-toe",
    title: "Tic-Tac-Toe",
    category: "board",
    emoji: "❌",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><line x1="30" y1="12" x2="30" y2="68" stroke="#fff" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="12" x2="50" y2="68" stroke="#fff" stroke-width="4" stroke-linecap="round"/><line x1="12" y1="30" x2="68" y2="30" stroke="#fff" stroke-width="4" stroke-linecap="round"/><line x1="12" y1="50" x2="68" y2="50" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M16 16l8 8m0-8l-8 8" stroke="#ff4d8d" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="6" fill="none" stroke="#2ce6ff" stroke-width="4"/></svg>`,
    gradient: "linear-gradient(135deg, #3a86ff, #8338ec)",
    type: "builtin",
    description: "Play classic X vs O against a smart CPU."
  },
  {
    id: "minesweeper",
    title: "Minesweeper",
    category: "puzzle",
    emoji: "💣",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><circle cx="40" cy="44" r="18" fill="#172033"/><path d="M40 16v10M40 62v10M12 44h10M58 44h10M20 24l7 7M53 57l7 7M60 24l-7 7M27 57l-7 7" stroke="#172033" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="38" r="4" fill="#fff" opacity="0.7"/></svg>`,
    gradient: "linear-gradient(135deg, #ffd166, #06d6a0)",
    type: "builtin",
    description: "Uncover safe tiles and avoid hidden mines!"
  },
  {
    id: "space-shooter",
    title: "Space Shooter",
    category: "action",
    emoji: "🚀",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><polygon points="40,12 56,56 40,46 24,56" fill="#2ce6ff"/><polygon points="40,52 46,68 40,62 34,68" fill="#ff4d8d"/><circle cx="20" cy="22" r="2.5" fill="#fff"/><circle cx="62" cy="28" r="2" fill="#fff"/></svg>`,
    gradient: "linear-gradient(135deg, #0f172a, #3a86ff)",
    type: "builtin",
    description: "Move your spaceship and blast incoming asteroids!"
  },
  {
    id: "whack-a-mole",
    title: "Whack-a-Mole",
    category: "arcade",
    emoji: "🔨",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><ellipse cx="40" cy="60" rx="24" ry="8" fill="#172033" opacity="0.35"/><circle cx="40" cy="44" r="16" fill="#a47148"/><circle cx="34" cy="40" r="2.5" fill="#111"/><circle cx="46" cy="40" r="2.5" fill="#111"/><ellipse cx="40" cy="46" rx="4" ry="2.5" fill="#ff4d8d"/></svg>`,
    gradient: "linear-gradient(135deg, #ff9a5a, #ff4d8d)",
    type: "builtin",
    description: "Tap the moles as fast as you can before they hide!"
  },
  {
    id: "color-guess",
    title: "Color Match",
    category: "puzzle",
    emoji: "🎨",
    logoSvg: `<svg viewBox="0 0 80 80" width="76" height="76"><circle cx="28" cy="30" r="14" fill="#ff4d8d"/><circle cx="52" cy="30" r="14" fill="#2ce6ff"/><circle cx="40" cy="50" r="14" fill="#ffd166"/></svg>`,
    gradient: "linear-gradient(135deg, #8338ec, #ff006e)",
    type: "builtin",
    description: "Pick the matching color tile as fast as possible!"
  }
];
