module.exports = [
  // 1 gradient-picker (A): which one is held is known before React has drawn it
  ['glass-gradient-picker.tsx', "    pick(to)\n    // (It takes the place", "    pick((latestPicked.current = to))\n    // (It takes the place"],
  // 2 useAnswers (B): the 300 ms begin once React is through with what waits (a transition, a deferred value), which a slow machine has late
  ['glass-parts.tsx', "useContext, useEffect, useLayoutEffect, useMemo", "useContext, useDeferredValue, useEffect, useLayoutEffect, useMemo"],
  ['glass-parts.tsx', "  const [turn, setTurn] = useState(0)\n  useLayoutEffect(() => {\n    const t = told.current", "  const [turn, setTurn] = useState(0)\n  // (Whether React is through with all that waits, a transition of the parent's too: on a slow machine that is late, and no refusal.)\n  const through = useDeferredValue(turn) === turn\n  useLayoutEffect(() => {\n    const t = told.current"],
  ['glass-parts.tsx', "    const timer = setTimeout(() => flushSync(back), ANSWER)\n    return () => clearTimeout(timer)\n  }, [value, turn])", "    if (!through) return\n    const timer = setTimeout(() => flushSync(back), ANSWER)\n    return () => clearTimeout(timer)\n  }, [value, turn, through])"],
]
