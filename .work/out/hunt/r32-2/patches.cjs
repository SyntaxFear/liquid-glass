module.exports = [
  // 1. A new `src` with a new `page` and `zoom`: nothing is fitted in the paper that is on its way out.
  ['glass-pdf-viewer.tsx', "    if (!doc) return\n    const first = fitted.current !== doc", "    if (!doc || shownOf.current !== src) return\n    const first = fitted.current !== doc"],
]
