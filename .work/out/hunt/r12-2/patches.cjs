const no = 'data-drawer-no-drag="" data-carousel-no-drag="" '
const T = (mine, tail) => `(move) => ${mine} && (move.cancelable && move.preventDefault(), move.stopPropagation()), { signal, capture: true, passive: false })${tail}`
module.exports = [
  ['glass-accordion.tsx', 'px-2.5 py-2.5 text-left text-base', 'px-2.5 py-2.5 text-start text-base'],
  ['glass-search.tsx', "(e.key === 'ArrowRight' && atEnd)", "(e.key === (getComputedStyle(input).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight') && atEnd)"],
  ['glass-sortable.ts', "      if (!hand) return\n      hand.pointer = at\n", "      if (!hand) return\n      move.stopPropagation()\n      hand.pointer = at\n"],
  ['glass-event-calendar.tsx', "      if (!h) return\n      h.pointer = now\n", "      if (!h) return\n      move.stopPropagation()\n      h.pointer = now\n"],
  ['glass-tree-view.tsx', "      if (live) return follow()\n", "      if (live) {\n        move.stopPropagation()\n        return follow()\n      }\n"],
  ['glass-tree-view.tsx', "      else begin()\n    },\n    { signal },\n", "      else begin()\n    },\n    { signal, capture: true },\n"],
  ['glass-sortable.ts', "    on('pointerup', (up) => {\n", `    window.addEventListener('touchmove', ${T('mine()', '\n')}    on('pointerup', (up) => {\n`],
  ['glass-event-calendar.tsx', "    on('pointerup', (up) => {\n", `    window.addEventListener('touchmove', ${T('mine()', '\n')}    on('pointerup', (up) => {\n`],
  ['glass-tree-view.tsx', "window.addEventListener('touchmove', (move) => live && move.preventDefault(), { signal, passive: false })", `window.addEventListener('touchmove', ${T('live', '')}`],
  ['glass-item.tsx', "    box.addEventListener('pointermove', move, { signal, passive: true })\n", "    box.addEventListener('pointermove', move, { signal, passive: true })\n    window.addEventListener('touchmove', (event) => drag?.moves && event.stopPropagation(), { signal, capture: true, passive: true })\n"],
  ['glass-chart.tsx', '<div {...reading.props} aria-label={caption} aria-labelledby={labelledBy} className={`absolute -inset-x', `<div {...reading.props} ${no}aria-label={caption} aria-labelledby={labelledBy} className={\`absolute -inset-x`],
  ['glass-chart.tsx', '<div {...reading.props} aria-label={caption} aria-labelledby={labelledBy} className={`absolute inset-0', `<div {...reading.props} ${no}aria-label={caption} aria-labelledby={labelledBy} className={\`absolute inset-0`],
  ['glass-data-table.tsx', '      onPointerDown={down}\n', `      ${no}\n      onPointerDown={down}\n`],
  ['glass-color-picker.tsx', '<ColorPickerArea onPointerDown', `<ColorPickerArea ${no}onPointerDown`],
  ['glass-color-picker.tsx', '<ColorPickerSlider channel={kind} onPointerDown', `<ColorPickerSlider channel={kind} ${no}onPointerDown`],
  ['glass-resizable-panels.tsx', '      onPointerDown={(event) => {\n        onPointerDown?.(event)', `      ${no}\n      onPointerDown={(event) => {\n        onPointerDown?.(event)`],
]
