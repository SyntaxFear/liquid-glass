const F = 'src/components/liquid-glass/glass-message-scroller.tsx'
module.exports = [
  ['src/components/liquid-glass/glass-audio-player.tsx', `    for (let at = Math.floor(i * size); at < (i + 1) * size; at++) most = Math.max(most, Math.abs(data[at]))`, `    // (The last share may end a hair past the last sample, by rounding: what is not there is silence.)
    for (let at = Math.floor(i * size); at < (i + 1) * size; at++) most = Math.max(most, Math.abs(data[at] || 0))`],
  [F, `    jump: (byKey: boolean) => (byKey ? goTo(messages.at(-1)) : toEnd()),`, `    jump: (byKey: boolean) => (byKey ? goTo(messages.at(-1)) : toEnd()),
    /** A turn of the wheel over the button, which stands beside the box and not in it: the box goes on all the same. At its ends the page has it, as anywhere else. */
    wheel: (event: WheelEvent) => {
      const by = event.deltaY * (event.deltaMode ? 16 : 1)
      if (!by || event.ctrlKey || (by < 0 ? box.scrollTop <= 0 : gap() < 1)) return
      event.preventDefault()
      stopped()
      move()
      box.scrollBy({ top: by, behavior: 'instant' })
    },`],
  [F, `function Jump({ shown, count, words, label, onJump }: { shown: boolean; count: number; words: string; label: string; onJump: (byKey: boolean) => void }) {`, `function Jump({ shown, count, words, label, onJump, onTurn }: { shown: boolean; count: number; words: string; label: string; onJump: (byKey: boolean) => void; onTurn: (event: WheelEvent) => void }) {`],
  [F, `  if (!there) return null
  return (
    <div ref={place} data-glass-skip=""`, `  // (By hand: React's own cannot keep the page from scrolling too.)
  const turn = useRef(onTurn)
  turn.current = onTurn
  useEffect(() => {
    const el = place.current
    if (!el) return
    const hear = (event: WheelEvent) => turn.current(event)
    el.addEventListener('wheel', hear, { passive: false })
    return () => el.removeEventListener('wheel', hear)
  }, [there])
  if (!there) return null
  return (
    <div ref={place} data-glass-skip=""`],
  [F, `onJump={(byKey) => keeper.current?.jump(byKey)} />`, `onJump={(byKey) => keeper.current?.jump(byKey)} onTurn={(event) => keeper.current?.wheel(event)} />`],
]
