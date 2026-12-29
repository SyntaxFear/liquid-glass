module.exports = [
  ['glass-cascader.tsx', "  const names = value?.map((step, i) => steps[i]?.label ?? step)\n", `  const names = value?.map((step, i) => steps[i]?.label ?? step)
  // (A way that was kept, of lists that are still to be fetched: they are asked for one after the other, for their names.)
  const asker = useRef(loadChildren)
  asker.current = loadChildren
  const known = keyOf(value?.slice(0, steps.length) ?? [])
  const unknown = !!value && steps.length > 0 && steps.length < value.length && steps.at(-1)!.children?.length === 0 && !fetched[known]
  const last = useRef(steps.at(-1))
  last.current = steps.at(-1)
  useEffect(() => {
    if (!unknown || !asker.current || !last.current) return
    const way = new AbortController()
    asker.current(last.current, { signal: way.signal }).then(
      (come) => way.signal.aborted || onFetched(known, come ?? []),
      () => way.signal.aborted || onFetched(known, 'error'),
    )
    return () => way.abort()
  }, [unknown, known, onFetched])
`],
  // B: an address that the page puts in ("Copy from shipping") tells the form and the messages under its parts, as a suggestion does.
  ['glass-address-input.tsx', `    stop()
    put(whole(value, only))
  })`, `    stop()
    const next = whole(value, only)
    filled.current = PARTS.filter((part) => next[part] !== now.current[part])
    put(next)
  })`],
]
