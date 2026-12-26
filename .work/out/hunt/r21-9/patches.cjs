// 1-8: src/docs/content.ts. 9: Audio Player (A). 10-13: Message Scroller (B, one repair).
module.exports = [
  [`src/docs/content.ts`, `Every native audio prop goes to the audio: \`preload\` (\`metadata\` by default), \`loop\`, \`crossOrigin\`, \`onPlay\`, \`onEnded\`, \`ref\`…`, `Every native audio prop goes to the audio: \`preload\` (\`metadata\` by default; with \`none\` nothing is fetched and the bars lie flat until it is played, unless you give \`peaks\` and \`duration\`), \`loop\`, \`crossOrigin\`, \`onPlay\`, \`onEnded\`, \`ref\`…`],
  [`src/docs/content.ts`, `Return a promise, and a spinner turns until it settles; it is not asked twice for the same ones.`, `Return a promise, and a spinner turns until it settles; it is not asked twice for the same ones, unless the promise fails: then it is asked again at the next scroll.`],
  [`src/docs/content.ts`, `description: 'What can be done with it: two or three \`GlassMessageAction\`,`, `description: 'What can be done with it, beside the bubble while the pointer or the focus is on it, or after a tap, and always under a plain answer: two or three \`GlassMessageAction\`,`],
  [`src/docs/content.ts`, `description: 'Whether a press on a picture opens it.'`, `description: 'Whether a press on a picture opens it. Only a tile does, not a \`row\`, and not before it is there.'`],
  [`src/docs/content.ts`, `each is on its way as soon as it is there, and sending waits until all have arrived.`, `each is on its way as soon as it is there, and nothing can be sent until all have arrived: one that failed has to be tried again or taken away first.`],
  [`src/docs/content.ts`, `{ name: 'GlassPromptModel label', type: 'string', default: "'Model'", description: 'What a screen reader says before its name.' },`, `{ name: 'GlassPromptModel label', type: 'string', default: "'Model'", description: 'What a screen reader says before its name.' },
          { name: 'GlassPromptModel disabled', type: 'boolean', default: 'false', description: 'The model cannot be changed.' },`],
  [`src/docs/content.ts`, `afterwards the card stays, as a record of what was said.`, `afterwards the card stays, as a record of what was said. To ask anew, give it another \`key\`.`],
  [`src/docs/content.ts`, `With \`defaultOpen\` nothing folds by itself.`, `With \`defaultOpen\` the list of steps does not fold by itself; the detail of a step that was running still does, once that step is done.`],
  [`src/components/liquid-glass/glass-audio-player.tsx`, `    for (let at = Math.floor(i * size); at < (i + 1) * size; at++) most = Math.max(most, Math.abs(data[at]))`, `    // (The last share may end a hair past the last sample, by rounding: what is not there is silence.)
    for (let at = Math.floor(i * size); at < (i + 1) * size; at++) most = Math.max(most, Math.abs(data[at] || 0))`],
  [`src/components/liquid-glass/glass-message-scroller.tsx`, `    jump: (byKey: boolean) => (byKey ? goTo(messages.at(-1)) : toEnd()),`, `    jump: (byKey: boolean) => (byKey ? goTo(messages.at(-1)) : toEnd()),
    /** A turn of the wheel over the button, which stands beside the box and not in it: the box goes on all the same. At its ends the page has it, as anywhere else. */
    wheel: (event: WheelEvent) => {
      const by = event.deltaY * (event.deltaMode ? 16 : 1)
      if (!by || event.ctrlKey || (by < 0 ? box.scrollTop <= 0 : gap() < 1)) return
      event.preventDefault()
      stopped()
      move()
      box.scrollBy({ top: by, behavior: 'instant' })
    },`],
  [`src/components/liquid-glass/glass-message-scroller.tsx`, `function Jump({ shown, count, words, label, onJump }: { shown: boolean; count: number; words: string; label: string; onJump: (byKey: boolean) => void }) {`, `function Jump({ shown, count, words, label, onJump, onTurn }: { shown: boolean; count: number; words: string; label: string; onJump: (byKey: boolean) => void; onTurn: (event: WheelEvent) => void }) {`],
  [`src/components/liquid-glass/glass-message-scroller.tsx`, `  if (!there) return null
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
  [`src/components/liquid-glass/glass-message-scroller.tsx`, `onJump={(byKey) => keeper.current?.jump(byKey)} />`, `onJump={(byKey) => keeper.current?.jump(byKey)} onTurn={(event) => keeper.current?.wheel(event)} />`],
]
