module.exports = [
  ['glass-lyrics.tsx', "for (const end of ['pointerup', 'pointercancel']) addEventListener(end, () => list.current && free.current === Infinity && byHand(), { once: true })", "const over = new AbortController()\n    const done = () => {\n      over.abort()\n      if (list.current && free.current === Infinity) byHand()\n    }\n    for (const end of ['pointerup', 'pointercancel']) addEventListener(end, done, { signal: over.signal })"],
]
