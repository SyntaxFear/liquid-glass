module.exports = [
  // B1: Page Down goes on where the down arrow goes on (Treemap, Funnel Chart, Gantt, bars lying in rows)
  ['glass-chart.tsx', 'PageUp: tenth, PageDown: -tenth,', 'PageUp: down ? -tenth : tenth, PageDown: down ? tenth : -tenth,'],
  // B2: the red line of today is seen through the lens (the glass's picture of the page passes over a box with no width, and all in it)
  ['glass-gantt-chart.tsx', '<div aria-hidden className="absolute bottom-0 w-0" style', '<div aria-hidden className="absolute bottom-0 w-px" style'],
  ['glass-gradient-picker.tsx', "const own = { ...(maker.field ? maker.field.props(maker.rest) : maker.rest), ref: both(ref, root) }", "const rest = { ...maker.rest, 'data-slot': 'color-picker' }\n  const own = { ...(maker.field ? maker.field.props(rest) : rest), ref: both(ref, root) }"],
]
