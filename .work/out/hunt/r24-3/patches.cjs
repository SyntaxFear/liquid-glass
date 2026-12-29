module.exports = [
  // lyrics in a Sheet opened during the song: first render knows the time, so the tab stop the Sheet focuses is the line that is sung
  ['glass-lyrics.tsx', 'const now = (media ? clock : value) ?? 0', 'const now = (media ? clock || media.current?.currentTime : value) ?? 0'],
  // tree-table: a parent that answers late (< 300 ms, the kit's rule) keeps every tick and every opened row
  ['glass-tree-table.tsx', "useValue } from './glass-parts'", "useHeld, useValue } from './glass-parts'"],
  ['glass-tree-table.tsx', "  const [fetched, setFetched] =", "  // (The next tick, the next row that opens, goes on from what was asked for: a list of yours may come late.)\n  const [, holdOpen, openAsked] = useHeld(givenOpen && JSON.stringify(givenOpen), '[]')\n  const [, holdTicked, tickedAsked] = useHeld(givenTicked && JSON.stringify(givenTicked), '[]')\n  const [fetched, setFetched] ="],
  ['glass-tree-table.tsx', "  now.current = expanded\n", "  now.current = givenOpen ? JSON.parse(openAsked.current) : expanded\n"],
  ['glass-tree-table.tsx', "    setExpanded(now.current)\n", "    if (givenOpen) holdOpen(JSON.stringify(now.current))\n    setExpanded(now.current)\n"],
  ['glass-tree-table.tsx', "    const next = new Set(ticked)\n", "    const was: string[] = givenTicked ? JSON.parse(tickedAsked.current) : selected\n    const next = givenTicked ? tickedOf(tree, new Set(was), false, new Set<string>()) : new Set(ticked)\n"],
  ['glass-tree-table.tsx', "    const away = selected.filter((id) => !byId.has(id))\n    setSelected([...tree.flatMap(endsOf).filter((id) => next.has(id)), ...away])", "    const away = was.filter((id) => !byId.has(id))\n    const all = [...tree.flatMap(endsOf).filter((id) => next.has(id)), ...away]\n    if (givenTicked) holdTicked(JSON.stringify(all))\n    setSelected(all)"],
]
