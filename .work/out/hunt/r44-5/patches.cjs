// [file, from, to], tried with scenes.cjs PATCH=
module.exports = [
  // A: whether a parent answers at once is read from a render of that very event. (React draws a move of the pointer later, together with what a page sets a frame after it.)
  ['glass-parts.tsx', "const told = useRef({ all: [] as T[], turn: 0, value, prompt: false })", "const told = useRef({ all: [] as T[], turn: 0, value, prompt: false, drawn: true })"],
  ['glass-parts.tsx', "    Object.assign(t, { turn, value })\n    if (value === undefined) return\n    const back", "    Object.assign(t, { turn, value })\n    if (said) t.drawn = true\n    if (value === undefined) return\n    const back"],
  ['glass-parts.tsx', "    told.current.all.push(text)\n    setTurn((n) => n + 1)\n", "    const t = told.current\n    t.all.push(text)\n    t.drawn = false\n    setTurn((n) => n + 1)\n    // (React draws a move of the pointer later, maybe with what you set a frame after it: that would look like an answer at once.)\n    queueMicrotask(() => t.drawn || flushSync(() => setTurn((n) => n + 1)))\n"],
  // B: a key pressed again before the page has answered goes on from what was asked for. (Another value of the page's comes by `answers`.)
  ['glass-viewer-360.tsx', "!turn.current.speed && turn.current.from === null) {", "!turn.current.speed && turn.current.from === null && given === undefined) {"],
  // B: two rows opened before the page has answered the first.
  ['glass-json-viewer.tsx', "  const before = useRef<{ tops:", "  /** The last answer asked of you, which may be on its way. */\n  const asked = useRef<{ at: number; all?: ReadonlySet<string> }>({ at: -Infinity })\n  const before = useRef<{ tops:"],
  ['glass-json-viewer.tsx', "    const now = new Set(yours ?? rows.filter((row) => row.open).map((row) => row.path))\n    for (const path of them) now[to ? 'add' : 'delete'](path)\n", "    const now = new Set((yours && performance.now() - asked.current.at < 300 && asked.current.all) || yours || rows.filter((row) => row.open).map((row) => row.path))\n    for (const path of them) now[to ? 'add' : 'delete'](path)\n    asked.current = { at: performance.now(), all: now }\n"],
]
