const f = 'glass-pdf-viewer.tsx'
module.exports = [
  [f, 'goal: 1, at: { x: 0, y: 0 }, rest: 0, answer: 0 })', 'goal: 1, at: { x: 0, y: 0 }, rest: 0, answer: 0, /** A hand zooms and has not rested yet, and what it said when it last did. */ hand: false, said: NaN })'],
  [f, `    letGo()
    going.current = false
    zoomTo(held(to), at)
    clearTimeout(now.rest)
    now.rest = window.setTimeout(() => {
      setZoom(Math.round(now.goal * 1e3) / 1e3)`, `    letGo()
    going.current = false
    now.hand = true
    zoomTo(held(to), at)
    clearTimeout(now.rest)
    clearTimeout(now.answer)
    now.rest = window.setTimeout(() => {
      now.hand = false
      now.said = Math.round(now.goal * 1e3) / 1e3
      setZoom(now.said)`],
  [f, `      going.current = missed.current = false
      sent.current = NaN
      halt()`, `      going.current = missed.current = live.current.hand = false
      sent.current = NaN
      halt()`],
  [f, `    fitting.current = typeof zoom === 'number' ? null : zoom
`, `    // (The answer to a rest before: the hand has gone on since, and says where to once it rests again.)
    if (live.current.hand && zoom === live.current.said) return
    fitting.current = typeof zoom === 'number' ? null : zoom
`],
]
