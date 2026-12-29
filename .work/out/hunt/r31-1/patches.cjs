module.exports = [
  ['glass-lyrics.tsx', "  useLayoutEffect(() => void (free.current = 0), [song])", "  // (One more line at its end, as in a talk that is written down while it is held, is the same one.)\n  const before = useRef(song)\n  useLayoutEffect(() => {\n    if (!song.startsWith(before.current)) free.current = 0\n    before.current = song\n  }, [song])"],
]
