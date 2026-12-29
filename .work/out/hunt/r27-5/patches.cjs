module.exports = [
  // 1 leaderboard: only hand the focus on where nobody has taken it
  ['glass-item.tsx', 'if (el.contains(had) && next) handOn(next, had)', 'if (el.contains(had) && next && document.activeElement === document.body) handOn(next, had)'],
  // 2-4 seat-picker: only a seat that was picked before it was taken is lost
  ['glass-seat-picker.tsx', 'const before = useRef(gone)\n', 'const before = useRef(gone)\n  const had = useRef(value)\n'],
  ['glass-seat-picker.tsx', "const lost = at.filter((id) => gone.has(id) && !was.has(id))", "const lost = at.filter((id) => gone.has(id) && !was.has(id) && had.current.includes(id))"],
  ['glass-seat-picker.tsx', '  }, [gone, goneLabel])\n', '  }, [gone, goneLabel])\n  useEffect(() => void (had.current = value))\n'],
  // 5-7 address-input: the apartment is written beside the answer, not in place of it
  ['glass-address-input.tsx', "(text: string) => {\n    stop()\n    change({ [part]: text })", "(text: string) => {\n    if (part !== 'line2') stop()\n    change({ [part]: text })"],
  ['glass-address-input.tsx', '    const mine = new AbortController()\n', '    const mine = new AbortController()\n    const { line2 } = now.current\n'],
  ['glass-address-input.tsx', '          fill(option, found)\n', '          fill(option, now.current.line2 === line2 ? found : { ...found, line2: undefined })\n'],
]
