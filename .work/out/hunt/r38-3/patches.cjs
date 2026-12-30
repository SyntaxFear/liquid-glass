module.exports = [
  // Rows in another order with a group each: the same places and numbers of groups, but other groups. (Shapes and the glass's picture stayed the old ones.)
  ['glass-scatter-plot.tsx', "useMoves(goal, born, groupAt.join(),", "useMoves(goal, born, `${groups.map(({ key }) => key)} ${groupAt}`,"],
  // Flat tiles whose own tones come or go: nothing moves, but other paths hold them.
  ['glass-treemap.tsx', "layout ? layout.named.map(({ i }) => i).join() : ''", "layout ? `${layout.named.map(({ i }) => i)} ${drawn.join('|')}` : ''"],
  // How much is done, or a colour, that changes on a bar being read: its glass kept the picture of before.
  ['glass-gantt-chart.tsx', "[reading.active, held])", "[reading.active, held, tasks, tone, color])"],
  // What grows pushes the glass under it along, as large as before: nothing told it that something else lies behind it now.
  ['engine.ts', "  // A radial bend scales with the viewport.\n  window.addEventListener('resize', invalidateAll, { passive: true })", `  // A radial bend scales with the viewport.
  window.addEventListener('resize', invalidateAll, { passive: true })
  // What grows (words that unfold, a picture that has come) pushes the glass under it along, as large as before, and stretches
  // the page's own ground: something else lies behind it then, and nothing tells it. So once the page has its new height all look again.
  let grown = 0
  new ResizeObserver(() => {
    clearTimeout(grown)
    grown = window.setTimeout(invalidateAll, AROUND_REST)
  }).observe(document.body)`],
  // A menu that is open from the start (`defaultOpen`): its button has become the menu before its own glass was ever drawn, and kept the frost it has until then: an empty pill.
  ['glass-popup.tsx', "[data-glass-hold]{position:absolute;", "[data-glass-anchor][data-glass-morphing]:not([data-glass-ready]){background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\n[data-glass-hold]{position:absolute;"],
  // Turned to a language that runs the other way the browser puts the row at its other end, as wide as before: the chosen one is brought into sight again.
  ['glass-browser-tabs.tsx', "    watch.observe(row)\n    return () => watch.disconnect()\n  }, [there])", "    watch.observe(row)\n    // (Turned to a language that runs the other way it begins at its other end, as wide as before.)\n    const turned = new MutationObserver(() => ((wide = -1), sight()))\n    turned.observe(document.documentElement, { subtree: true, attributeFilter: ['dir'] })\n    return () => {\n      watch.disconnect()\n      turned.disconnect()\n    }\n  }, [there])"],
]
