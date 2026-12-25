module.exports = { 1: [['glass-message-scroller.tsx', `      if (!next) continue
`, `      if (!next) {
        // (All that was in it was written anew, as HTML from a string is with every token: it stands where it stood, as long as it still reaches over the edge.)
        const around = marks[i]?.cut && isThere(marks[i].cut!) ? undefined : marks[i - 1]?.cut
        if (around && isThere(around) && around.el.getBoundingClientRect().height > was - around.at) return by(around)
        continue
      }
`]] }
module.exports[2] = [...module.exports[1], ['glass-message-scroller.tsx', `  on(box, 'touchmove', move)
`, `  on(box, 'touchmove', move)
  // (What the finger was put on may be written anew under it, as HTML from a string is. A touch is told to the element it began on alone, and one that is out of the page tells nobody: it is passed on, to UI SDK too.)
  let touch = new AbortController()
  on(box, 'touchstart', ({ target }) => {
    touch.abort()
    touch = new AbortController()
    for (const name of ['touchmove', 'touchend', 'touchcancel'] as const)
      target!.addEventListener(name, (event) => void ((target as Element).isConnected || box.dispatchEvent(Object.assign(new Event(name), { touches: (event as TouchEvent).touches }))), { signal: touch.signal, passive: true })
  })
`]]
module.exports[3] = [['glass-code-block.tsx', `  useLayoutEffect(() => {
    if (box.current) box.current.scrollLeft = box.current.scrollTop = 0
  }, [shown])`, `  // (Not code that only grows: it is being written, and somebody may read on in it.)
  const was = useRef(shown)
  useLayoutEffect(() => {
    if (box.current && !shown.startsWith(was.current)) box.current.scrollLeft = box.current.scrollTop = 0
    was.current = shown
  }, [shown])`]]
module.exports[4] = [...module.exports[2], ...module.exports[3]]
module.exports[5] = [...module.exports[4], ['glass-message.tsx', `    change()
    const watch = new MutationObserver(change)`, `    // (What stood there before it is written on, or as one comes back to it, does not come anew.)
    length = el.textContent?.length ?? 0
    solid = el.textContent?.trimEnd().length ?? 0
    change()
    const watch = new MutationObserver(change)`]]
