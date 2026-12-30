const W = '[:where(&)]:'
module.exports = [
  // 1. `absolute top-4 right-4`, `fixed`: ours is only the default (GlassSoftButton, Bell and Workspace Switcher `plain`, Page Header's back). 2. `hidden sm:flex`: the same for the display.
  ['glass-parts.tsx', "'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full whitespace-nowrap", `'${W}relative ${W}inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full whitespace-nowrap`],
  ['glass-workspace-switcher.tsx', '`relative inline-flex shrink-0', `\`${W}relative ${W}inline-flex shrink-0`],
  ['glass-wheel-picker.tsx', '`relative isolate inline-flex min-w-0', `\`${W}relative isolate ${W}inline-flex min-w-0`],
  ['glass-sankey-chart.tsx', '`not-prose relative min-w-0', `\`not-prose ${W}relative min-w-0`],
  ['glass-popover.tsx', "'h-12 px-5')} inline-flex", `'h-12 px-5')} ${W}inline-flex`],
  ['glass-menu.tsx', "'h-12 px-5')} inline-flex", `'h-12 px-5')} ${W}inline-flex`],
  ['glass-gradient-picker.tsx', ': `inline-flex ${noWider(className)}', `: \`${W}inline-flex \${noWider(className)}`],
  ['glass-button.tsx', '`inline-flex shrink-0 cursor-pointer', `\`${W}inline-flex shrink-0 cursor-pointer`],
  // 3. `fixed bottom-4 inset-x-4`: what fills its place goes by both its sides there, and not by the window's whole width (16 px of it were cut off at the right).
  ['glass-parts.tsx', "export const placed = (className: string) => `${ownWidth(className) ? '' : 'w-full'}", "/** Laid over a box by both its sides (`fixed inset-x-4`): that says how wide it is, and `w-full` would push it out at the far one. */\nexport const bySides = (className: string) => /(^|\\s)!?(absolute|fixed)(\\s|$)/.test(className) && /(^|\\s)!?inset-(x-)?[\\d[(p]/.test(className)\nexport const placed = (className: string) => `${ownWidth(className) || bySides(className) ? '' : 'w-full'}"],
  ['glass-parts.tsx', "export const fills = (className: string) => `${ownWidth(className) ? '' : 'w-full'}", "export const fills = (className: string) => `${ownWidth(className) || bySides(className) ? '' : 'w-full'}"],
  ['glass-item.tsx', "const width = ownWidth(className) ? '' : 'w-full'", "const width = ownWidth(className) || bySides(className) ? '' : 'w-full'"],
  ['glass-item.tsx', 'still, TONE, ownWidth,', 'still, TONE, bySides, ownWidth,'],
  ['glass-field.tsx', "=> (ownWidth(className) ? '' : 'w-full')", "=> (ownWidth(className) || bySides(className) ? '' : 'w-full')"],
  ['glass-field.tsx', "import { EASE, INK, LABEL, ownWidth,", "import { bySides, EASE, INK, LABEL, ownWidth,"],
  ['glass-browser-tabs.tsx', "`relative flex min-w-0 items-center rounded-full select-none ${ownWidth(className) ? '' : 'w-full'}", "`[:where(&)]:relative flex min-w-0 items-center rounded-full select-none ${ownWidth(className) || bySides(className) ? '' : 'w-full'}"],
  ['glass-browser-tabs.tsx', "import { EASE, FRAMED, Glyph, noWider, ownWidth,", "import { bySides, EASE, FRAMED, Glyph, noWider, ownWidth,"],
  ['glass-page-header.tsx', ": 'relative'} ${giveWay(own, 'pb-6')}", ": '[:where(&)]:relative'} ${giveWay(own, 'pb-6')}"],
]
