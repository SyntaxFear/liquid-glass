module.exports = [
  ['glass-leaderboard.tsx', 'const sorted = [...items].sort(', "const sorted = items.map((one) => (typeof one.score === 'string' ? { ...one, score: parseFloat(one.score) } : one)).sort("],
  ['glass-storage-meter.tsx', 'const real = (value: number) => (value > 0 && Number.isFinite(value) ? value : 0)', 'const real = (value: number) => (value > 0 && Number.isFinite(+value) ? +value : 0)'],
  ['glass-storage-meter.tsx', '\n  max,\n', '\n  max: given,\n'],
  ['glass-storage-meter.tsx', 'const none = !(max > 0)', 'const max = Number(given)\n  const none = !(max > 0)'],
]
