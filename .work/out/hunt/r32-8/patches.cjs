// A1: as many icons (or emoji) in a row as there is room for, eight at the most
const F = 'glass-picker-board.tsx'
module.exports = [
  [F, 'function rowsOf<T>(sections: { id: string | null; list: T[] }[]) {', 'function rowsOf<T>(sections: { id: string | null; list: T[] }[], across: number) {'],
  [F, 'for (let i = 0; i < list.length; i += ACROSS) {', 'for (let i = 0; i < list.length; i += across) {'],
  [F, 'list: list.slice(i, i + ACROSS) })', 'list: list.slice(i, i + across) })'],
  [F, '  const [view, setView] = useState(TALL)\n', '  const [view, setView] = useState(TALL)\n  // (In a narrow place fewer stand in a row, or the last of each would be out of sight.)\n  const [across, setAcross] = useState(ACROSS)\n'],
  [F, 'list }))), [groups, kinds])', 'list })), across), [groups, kinds, across])'],
  [F, 'rowsOf([{ id: null, list: find(query) }])', 'rowsOf([{ id: null, list: find(query) }], across)'],
  [F, "    const size = new ResizeObserver(() => {\n      if (el.clientHeight) setView(el.clientHeight)\n", "    const fit = () => {\n      if (el.clientWidth) setAcross(Math.max(1, Math.min(ACROSS, Math.floor(el.clientWidth / CELL))))\n    }\n    fit()\n    const size = new ResizeObserver(() => {\n      if (el.clientHeight) setView(el.clientHeight)\n      fit()\n"],
  [F, '    // (As it opens, and never while somebody looks around.)\n  }, [])', '    // (As it opens or gets another width, and never while somebody looks around.)\n  }, [across])'],
  [F, 'aria-colcount={ACROSS}', 'aria-colcount={across}'],
  // The row of kinds: it stood out of the pane there (KINDS falls away: at eight it is nine, as before).
  [F, '/** As many kinds stand beside one another; more of them are a row that scrolls sideways. */\nconst KINDS = 9\n', ''],
  [F, '  const strip = useRef<HTMLDivElement>(null)\n', '  const strip = useRef<HTMLDivElement>(null)\n  // (Of 28 px each, with 4 between them: what does not fit scrolls sideways.)\n  const crowded = groups.length * 32 - 4 > across * CELL\n'],
  [F, 'groups.length > KINDS', 'crowded'],
  [F, 'groups.length > KINDS', 'crowded'],
  [F, 'groups.length > KINDS', 'crowded'],
  // B1: a slider of the page that moves the map's zoom
  ['glass-map.tsx', 'Math.abs(to.zoom - at.zoom) < 0.01 && Math.hypot', 'Math.abs(to.zoom - at.zoom) < 0.3 && Math.hypot'],
  // B2: what comes on top while the pointer is on the grid, after a press on a button beside it
  ['glass-masonry-grid.tsx', "lay(isInUse(grid) && (!at || at === document.body || grid.contains(at)))", "lay(isInUse(grid) && (grid.contains(at) || !at?.matches(':focus-visible')))"],
]
