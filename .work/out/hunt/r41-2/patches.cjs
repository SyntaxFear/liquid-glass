module.exports = [
  // 1 a margin that pulls out (-mx-4), or that begins at a breakpoint (md:mx-8), is a margin too
  ['glass-parts.tsx', "/(^|\\s)!?m[xselr]?-(?!auto|0(\\s|$))/.test(className)", "/(^|\\s)([\\w-]+:)*!?-?m[xselr]?-(?!auto|0(\\s|$))/.test(className)"],
  // 2 a field you put in the middle from a breakpoint on (mx-4 max-w-md md:mx-auto)
  ['glass-parts.tsx', "(/(^|\\s)!?mx?-auto/.test(className) ? `[:where(&)]:${kind}`", "(/(^|\\s)([\\w-]+:)*!?mx?-auto/.test(className) ? `[:where(&)]:${kind}`"],
  // 3, 4 a pane you made wider than eight icons has more of them in a row (Icon Panel, Emoji Panel)
  ['glass-picker-board.tsx', 'Math.max(1, Math.min(ACROSS, Math.floor(el.clientWidth / CELL)))', 'Math.max(1, Math.min(ACROSS, Math.floor(el.clientWidth / CELL)), Math.floor((el.clientWidth - 11) / CELL))'],
  ['glass-picker-board.tsx', 'absolute start-0 flex w-72', 'absolute inset-x-0 flex'],
  // 5 to 7 a chart from edge to edge makes the page no wider (the same words as hunter 3's; Funnel, Sankey, Gantt, Radar, Scatter have the line too)
  ['glass-candlestick-chart.tsx', 'absolute -inset-x-1.5 inset-y-0 touch-pan-y rounded-[14px] select-none [-webkit-touch-callout:none] ${FOCUS}`', 'absolute inset-0 touch-pan-y rounded-lg select-none [-webkit-touch-callout:none] ${FOCUS} focus-visible:outline-offset-8!`'],
  ['glass-word-cloud.tsx', 'absolute -inset-x-1.5 inset-y-0 touch-pan-y rounded-[14px] select-none [-webkit-touch-callout:none] ${FOCUS}`', 'absolute inset-0 touch-pan-y rounded-lg select-none [-webkit-touch-callout:none] ${FOCUS} focus-visible:outline-offset-8!`'],
  ['glass-chart.tsx', 'absolute -inset-x-1.5 inset-y-0 touch-pan-y rounded-[14px] select-none [-webkit-touch-callout:none] ${FOCUS}`', 'absolute inset-0 touch-pan-y rounded-lg select-none [-webkit-touch-callout:none] ${FOCUS} focus-visible:outline-offset-8!`'],
]
