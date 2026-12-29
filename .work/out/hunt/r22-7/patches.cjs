module.exports = [
  // Map 1: another function of `tiles` is another ground
  ['glass-map.tsx', "    relay: () => {\n", "    /** Whether a tile that lies here has another address by now. */\n    stale: () => {\n      const [tile] = tiles.values()\n      if (!tile) return false\n      const n = 2 ** tile.z\n      return (addressOf({ z: tile.z, x: ((tile.x % n) + n) % n, y: tile.y, dark }) ?? '') !== (tile.img.getAttribute('src') ?? '')\n    },\n    relay: () => {\n"],
  ['glass-map.tsx', "if (laid.current && laid.current !== key) live.current?.relay()", "if (laid.current && (laid.current !== key || live.current?.stale())) live.current?.relay()"],
  // Map 2: goTo and fit before the map has its size
  ['glass-map.tsx', "    live.current?.flyTo(viewFrom(to, live.current.now()), true)", "    const map = live.current\n    if (map?.ready()) map.flyTo(viewFrom(to, map.now()), true)\n    else map?.begin(() => viewFrom(to, viewFrom(value ?? defaultValue, map.viewOf(everything()))))"],
  ['glass-map.tsx', "    if (map?.ready()) map.flyTo(map.viewOf(ids ? pins.filter((pin) => ids.includes(pin.id)) : everything()), true)\n  }", "    const view = () => map!.viewOf(ids ? pins.filter((pin) => ids.includes(pin.id)) : everything())\n    if (map?.ready()) map.flyTo(view(), true)\n    else map?.begin(view)\n  }"],
  // Map 3: a place taken from the list of a disc: its button goes, the focus stays in the map
  ['glass-map.tsx', "onClick={() => select(pin.id)}>", "onClick={() => (stage.current?.focus({ preventScroll: true }), select(pin.id))}>"],
  // PDF 1: another document, with a page nobody keeps, opens at `defaultPage` and not where the last one was read
  ['glass-pdf-viewer.tsx', "    const first = begun.current !== doc\n    begun.current = doc\n    asked.current = page\n    if (first) at.current = 1\n    if (page !== at.current && Number.isFinite(page)) goTo(page, 0, !first)\n    else see()", "    const first = begun.current !== doc\n    if (first && attempt.n && document.activeElement === document.body) box.current?.focus({ preventScroll: true })\n    const to = first && begun.current && givenPage === undefined ? defaultPage : page\n    begun.current = doc\n    asked.current = to\n    if (first) at.current = 1\n    if (to !== at.current && Number.isFinite(to)) return goTo(to, 0, !first)\n    if (to !== page) setPage(to)\n    see()"],
]
