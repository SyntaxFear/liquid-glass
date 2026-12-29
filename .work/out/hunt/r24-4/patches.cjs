module.exports = [
  ['glass-counter.tsx', "raf: number }>({ text", "raf: number; go?: () => void }>({ text"],
  ['glass-counter.tsx', "    tick()\n  }, [text", "    s.go = tick\n    tick()\n  }, [text"],
  ['glass-counter.tsx', "  useEffect(() => () => cancelAnimationFrame(state.current.raf), [])", "  // (Taken out and put back, as StrictMode does with what has moved in a list, or an <Activity> that hides it: what was turning goes on.)\n  useEffect(() => {\n    const s = state.current\n    cancelAnimationFrame(s.raf)\n    if (s.cols?.some((c) => !c.done)) s.go?.()\n    return () => cancelAnimationFrame(s.raf)\n  }, [])"],
]
