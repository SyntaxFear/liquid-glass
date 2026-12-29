module.exports = [
  ['glass-card-input.tsx', "() => latest.current.mine && setCard(latest.current.mine),", "() => {\n      const { mine } = latest.current\n      if (!mine) return\n      setCard(mine)\n      // (What was shown as wrong may be right in yours.)\n      blame([], mine)\n    },"],
  ['glass-back-to-top.tsx', "      box.current = found\n", "      if (box.current !== found || !heard) {\n        // (Taken out of the page, or hidden with its tab, it scrolls no more and says nothing: its size does.)\n        size.disconnect()\n        size.observe(found)\n        heard = true\n      }\n      box.current = found\n"],
  ['glass-back-to-top.tsx', "    const read = (from: Element | null) => {\n", "    let heard = false\n    const size = new ResizeObserver(() => read(box.current))\n    const read = (from: Element | null) => {\n"],
  ['glass-back-to-top.tsx', "      removeEventListener('scroll', hear, { capture: true })\n", "      size.disconnect()\n      removeEventListener('scroll', hear, { capture: true })\n"],
  ['glass-browser-tabs.tsx', `  // The one that is seen at first is in sight. (Later ones UI SDK brings there.)
  useLayoutEffect(() => {
    const [row, tab] = [list.current, list.current?.querySelector<HTMLElement>('[role=tab][aria-selected=true]')?.closest<HTMLElement>('[data-sortable-row]')]
    if (row && tab && row.scrollWidth > row.clientWidth) row.scrollLeft = tab.offsetLeft + tab.offsetWidth / 2 - row.clientWidth / 2
  }, [])
`, `  // The one that is seen at first is in sight, also where the tabs come later, and where the row is shown later or gets another width. (Later ones UI SDK brings there.)
  const there = items.some((item) => item.value === value)
  useLayoutEffect(() => {
    const row = list.current
    if (!row || !there) return
    let wide = -1
    const sight = () => {
      if (row.clientWidth === wide) return
      wide = row.clientWidth
      const tab = row.querySelector<HTMLElement>('[role=tab][aria-selected=true]')?.closest<HTMLElement>('[data-sortable-row]')
      if (tab && row.scrollWidth > wide) row.scrollLeft = tab.offsetLeft + tab.offsetWidth / 2 - wide / 2
    }
    sight()
    const watch = new ResizeObserver(sight)
    watch.observe(row)
    return () => watch.disconnect()
  }, [there])
`],
  ['glass-gauge.tsx', ", 'text-3xl'],\n", ", 'text-[30px]'],\n"],
  ['glass-gauge.tsx', ", 'text-2xl'],\n", ", 'text-[24px]'],\n"],
  ['glass-gauge.tsx', ", 'text-xl'],\n", ", 'text-[20px]'],\n"],
  ['glass-gauge.tsx', ", 'text-xs'],\n", ", 'text-[12px]'],\n"],
  ['glass-wheel-picker.tsx', "dark:text-neutral-400\" style={fade}>", "dark:text-neutral-400\" style={index < 0 ? fade : { ...fade, maskImage: BESIDE }}>"],
  ['glass-wheel-picker.tsx', "/** More than four wheels", "/** The drum but for the band, where the sharp row stands: that one is heavier, so a long word is wider, and the quiet one would look out beside its letters. (A mask, so it needs no colour of the page behind it. gradient-ok.) */\nconst BESIDE = `linear-gradient(#000 calc(50% - ${DATE_REEL.row / 2}px),transparent 0 calc(50% + ${DATE_REEL.row / 2}px),#000 0)`\n/** More than four wheels"],
]
