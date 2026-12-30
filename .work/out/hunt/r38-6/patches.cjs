module.exports = [
  ['glass-hotspot.tsx',
   "  const measure = (el: HTMLDivElement | null) => {\n    const at = el?.parentElement?.closest<HTMLElement>('[data-glass-hotspot-card]'), from = place.current?.getBoundingClientRect()\n    if (at && from) setUnder(Math.max(from.left, document.documentElement.clientWidth - from.right) < at.offsetWidth + 18)\n  }\n",
   "  const measure = (el: HTMLDivElement) => {\n    const look = () => {\n      const at = el.parentElement?.closest<HTMLElement>('[data-glass-hotspot-card]'), from = place.current?.getBoundingClientRect()\n      if (at && from) setUnder(Math.max(from.left, document.documentElement.clientWidth - from.right) < at.offsetWidth + 18)\n    }\n    look()\n    // (Open from the start, the card is there before the point is; and a phone is turned.)\n    const size = new ResizeObserver(look)\n    size.observe(document.documentElement)\n    return () => size.disconnect()\n  }\n"],
  ['glass-map.tsx', "    live.current = map\n", "    live.current = map\n    // (The names stood by the map before it: they are asked for again.)\n    banded.current.zoom = NaN\n"],
  ['glass-word-cloud.tsx', "useMoves(goal, born, '', place,", "useMoves(goal, born, data.map(({ tone }) => tone).join(), place,"],
  ['glass-flow-diagram.tsx', "useMoves(goal, null, '', place,", "useMoves(goal, null, nodes?.map(({ label, kind, tone, icon }) => `${label} ${kind} ${tone} ${!!icon}`).join('|') ?? '', place,"],
  ['engine.ts', "  // A radial bend scales with the viewport.\n", `  // What comes into sight takes its glass along (a section that fades or slides in): the glass has pictured
  // it on its way, or before it was there at all. Once it has come, all glass in it looks again.
  const come = (what: Element) => {
    for (const v of views) {
      const host = hostOf(v)
      if (host && host !== what && what.contains(host)) v.dirty = true
    }
    wake()
  }
  const comes = (e: TransitionEvent | AnimationEvent) => {
    if (e.target instanceof Element && (!('propertyName' in e) || /^(opacity|transform|translate|scale|rotate|filter)$/.test(e.propertyName))) come(e.target)
  }
  document.addEventListener('transitionend', comes)
  document.addEventListener('animationend', comes)
  // (An animation of a script says nothing to the page: those that run round a new glass are asked.)
  const heard = new WeakSet<Animation>()
  const ask = () => {
    for (const run of document.getAnimations()) {
      const what = (run.effect as KeyframeEffect | null)?.target
      if (!what || heard.has(run) || 'transitionProperty' in run || 'animationName' in run || ![...views].some((v) => what.contains(hostOf(v) ?? null))) continue
      heard.add(run)
      run.finished.then(() => come(what), () => {})
    }
  }
  let [soon, later] = [0, 0]
  comesWith = () => {
    clearTimeout(soon)
    clearTimeout(later)
    soon = window.setTimeout(ask)
    later = window.setTimeout(ask, 100)
  }
  // A radial bend scales with the viewport.
`],
  ['engine.ts', "let watchGround: ((el: Element) => void) | undefined\n", "let watchGround: ((el: Element) => void) | undefined\n/** Asks what new glass is coming in with. */\nlet comesWith: (() => void) | undefined\n"],
  ['engine.ts', "    add: (v) => {\n", "    add: (v) => {\n      comesWith?.()\n"],
]
