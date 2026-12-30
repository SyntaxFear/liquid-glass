module.exports = [
  // B1 lyrics: a line taller than its place begins in sight (32 px: the scroll area's fade), and does not hang by its middle
  ['glass-lyrics.tsx', "box.scrollTop + b.top + b.height / 2 - a.top - a.height * EYE))", "box.scrollTop + b.top - a.top + Math.min(b.height / 2 - a.height * EYE, -32)))"],
  // B2 dynamic-island: news that opened by itself stays as the visitor goes on to the next field
  ['glass-dynamic-island.tsx', "onOpenChange={(next) => {\n        setByHand(next)", "onOpenChange={(next, details) => {\n        if (!next && !byHand && details.reason === 'focus-out') return details.cancel()\n        setByHand(next)"],
]
