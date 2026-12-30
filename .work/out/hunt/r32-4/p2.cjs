module.exports = [
  ['glass-browser-tabs.tsx', 'share(was.current !== what)', '// (Many at once are another row, as of a session that comes back: they are there at once, or what is brought into sight is measured half way.)\n    share(was.current !== what && parseInt(what) - parseInt(was.current) < 2)'],
  ['glass-browser-tabs.tsx', '  // (Right to left a row scrolls below nought', `  // (Many that come at once put the same one somewhere else.)
  const count = useRef(items.length)
  useLayoutEffect(() => {
    const [row, more] = [list.current, items.length - count.current > 1]
    count.current = items.length
    const tab = more && row?.querySelector<HTMLElement>('[role=tab][aria-selected=true]')?.closest<HTMLElement>('[data-sortable-row]')
    if (row && tab && row.scrollWidth > row.clientWidth) row.scrollLeft = tab.offsetLeft + tab.offsetWidth / 2 - row.clientWidth / 2
  }, [items.length])
  // (Right to left a row scrolls below nought`],
]
