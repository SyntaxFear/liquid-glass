// A 1: GlassItem's press is spread over its row by a ::before; a `translate` on the title it stands in makes that its box.
module.exports = [
  ['glass-popup.tsx', "[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item],[data-glass-part]){--glass-in", "[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]:where(:not([data-glass-item-press])),[data-glass-part]){--glass-in"],
  ['glass-wheel-picker.tsx', 'className={`relative flex min-w-11 grow justify-center rounded-xl', 'className={`relative flex min-w-11 grow justify-center overflow-y-clip rounded-xl'],
  ['glass-org-chart.tsx', '[[role=treeitem]:focus-visible>&]:outline-offset-2', '[[role=treeitem]:focus-visible>&]:outline-offset-2 [[role=treeitem][aria-selected=true]:focus-visible>&]:outline-offset-6'],
]
