// The place in className (STYLE.md 50): the part's own `relative` gives way to `absolute`, `fixed`.
module.exports = [...require('./patches.cjs'),
  ['glass-map.tsx', "not-prose group/map relative isolate", "not-prose group/map [:where(&)]:relative isolate"],
  ['glass-map.tsx', "const height = ownHeight(className) || /(^|\\s)!?aspect-/.test(className)", "const height = ownHeight(className) || /(^|\\s)!?(aspect-|inset-(y-)?[\\d[])/.test(className)"],
  ['glass-pdf-viewer.tsx', "not-prose relative isolate overflow-clip", "not-prose [:where(&)]:relative isolate overflow-clip"],
  ['glass-pdf-viewer.tsx', "const height = ownHeight(className) || /(^|\\s)!?aspect-/.test(className)", "const height = ownHeight(className) || /(^|\\s)!?(aspect-|inset-(y-)?[\\d[])/.test(className)"],
  ['glass-magnifier.tsx', "not-prose group/magnifier relative isolate", "not-prose group/magnifier [:where(&)]:relative isolate"],
  ['glass-product-card.tsx', "not-prose relative isolate flex", "not-prose [:where(&)]:relative isolate flex"],
  ['glass-funnel-chart.tsx', "not-prose relative min-w-0", "not-prose [:where(&)]:relative min-w-0"],
  ['glass-input-group.tsx', "group/glass group/input relative inline-flex", "group/glass group/input [:where(&)]:relative inline-flex"],
]
