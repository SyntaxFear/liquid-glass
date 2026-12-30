module.exports = [
  // A gantt-chart, every bar, line and donut chart
  ['glass-chart.tsx', "    const me = own.current\n    if (!goal) return\n    const engine", "    const me = own.current\n    if (!goal) {\n      // (Emptied on the way: the drive ends by itself, and the next plan begins one of its own.)\n      me.release?.()\n      me.release = null\n      return\n    }\n    const engine"],
  // B1 gantt-chart, dragged in a box that is drawn smaller or larger
  ['glass-gantt-chart.tsx', "const along = (scale.rtl ? box.right - x : x - box.left) - scale.start", "const along = (scale.rtl ? box.right - x : x - box.left) / zoomOf(room.current!) - scale.start"],
  // B2 gantt-chart, the days over it in wide letters and capitals
  ['glass-gantt-chart.tsx', "wide: number, locale: string, font: string) {", "wide: number, locale: string, sizeOf: (text: string) => number) {"],
  ['glass-gantt-chart.tsx', "widthOf(write(unit.short ?? unit.long)('2004-09-29'), font)", "sizeOf(write(unit.short ?? unit.long)('2004-09-29'))"],
  ['glass-gantt-chart.tsx', "text, wide: widthOf(text, font) })", "text, wide: sizeOf(text) })"],
  ['glass-gantt-chart.tsx', "scaleOf([first, last], inner, locale, font)", "scaleOf([first, last], inner, locale, (text) => widthOf(written(text), font) + [...text].length * (parseFloat(letterSpacing) || 0))"],
]
