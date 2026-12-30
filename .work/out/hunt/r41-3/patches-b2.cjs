const RING = '${FOCUS} focus-visible:outline-offset-8!`'
module.exports = [
  ['glass-treemap.tsx', 'absolute -inset-1.5 touch-pan-y rounded-[14px] select-none [-webkit-touch-callout:none] ${FOCUS}`', 'absolute inset-0 touch-pan-y rounded-lg select-none [-webkit-touch-callout:none] ' + RING],
  ['glass-chart.tsx', 'absolute -inset-x-1.5 inset-y-0 touch-pan-y rounded-[14px] select-none [-webkit-touch-callout:none] ${FOCUS}`', 'absolute inset-0 touch-pan-y rounded-lg select-none [-webkit-touch-callout:none] ' + RING],
]
