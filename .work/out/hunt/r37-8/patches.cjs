module.exports = [
  ['glass-counter.tsx', String.raw`text.split(/(\p{Nd}+(?:`, String.raw`text.split(/((?:\u200e[-+−])?\p{Nd}+(?:`],
  ['glass-lens.tsx', '(e.clientX - root.getBoundingClientRect().left) / zoomOf(root)', 'e.clientX - root.getBoundingClientRect().left'],
  ['glass-lens.tsx', '(e.clientY - root.getBoundingClientRect().top) / zoomOf(root)', 'e.clientY - root.getBoundingClientRect().top'],
  ['glass-lens.tsx', "import { zoomOf } from './controls/shared'\n", ''],
  ['glass-gantt-chart.tsx', '(scale.rtl ? box.right - x : x - box.left) - scale.start', '(scale.rtl ? box.right - x : x - box.left) / zoomOf(room.current!) - scale.start'],
]
