module.exports = [
  ['glass-chart.tsx', "  const here = useRef(false)\n  const set = (index: number | null) => {\n    here.current = index !== null\n", "  const here = useRef(false)\n  const own = useRef<number | null>(null)\n  // (What the page has put there since, with a slider of its own, is not read here.)\n  here.current = own.current !== null && own.current === value\n  const set = (index: number | null) => {\n    own.current = index\n    here.current = index !== null\n"],
  ['glass-chart.tsx', "(event.target as Element).closest?.('[role=slider]')", "(event.target as Element).closest?.(SLIDER)"],
  ['glass-chart.tsx', "event.relatedTarget?.closest('[role=slider]')", "event.relatedTarget?.closest(SLIDER)"],
  ['glass-chart.tsx', "type Reading = {", "/** Another chart, or a slider of the page: what is read may be moved with it. */\nconst SLIDER = '[role=slider],[type=range],[data-slot=slider]'\n\ntype Reading = {"],
  ['glass-flip-card.tsx', '[role=slider],[data-drawer-no-drag]', '[role=slider],[data-slot=input-group],[data-slot=command],[data-drawer-no-drag]'],
]
