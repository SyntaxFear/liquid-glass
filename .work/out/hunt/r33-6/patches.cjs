// B candlestick-chart (in glass-chart.tsx, for every chart with `active`): two charts read together
module.exports = [
  ['glass-chart.tsx', "if (!root.current?.contains(event.target as Node)) close.current(null)", "if (!root.current?.contains(event.target as Node) && (here.current || !(event.target as Element).closest('[role=slider]'))) close.current(null)"],
  ['glass-chart.tsx', "onBlur: () => set(null),", "onBlur: (event) => (here.current || !event.relatedTarget?.closest('[role=slider]')) && set(null),"],
]
