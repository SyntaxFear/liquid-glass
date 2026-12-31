module.exports = [
  // a digit typed goes to that number, not to the next one that begins with it; quickly typed ones still make a longer number
  ['glass-wheel-picker.tsx', "const to = find(e.key, list.map((entry) => (entry.disabled ? '' : entry.label)), mod(at, count))", "const whole = find.active() ? -1 : list.findIndex((entry) => !entry.disabled && entry.label === e.key)\n      const next = find(e.key, list.map((entry) => (entry.disabled ? '' : entry.label)), mod(at, count))\n      const to = whole < 0 ? next : whole"],
  // the first word read by the keys is the one that counts most, as the docs say, not the first in `data`
  ['glass-chart.tsx', 'const last = useRef(0)\n  if (active !== null) last.current = active', 'const last = useRef(-1)\n  if (active !== null) last.current = active'],
]
