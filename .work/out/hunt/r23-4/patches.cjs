module.exports = [
  // Playlist: the same song with another address goes on where it is.
  ['glass-playlist.tsx', `  const list = useRef<HTMLDivElement>(null)

  const again`, `  const list = useRef<HTMLDivElement>(null)
  /** The address it is read from. (Signed anew each time the list is fetched, it is still the same song: it goes on, and the new one is taken when it begins or the old one no longer comes.) */
  const file = useRef(track)
  if (file.current.id !== track.id || !audio.current?.currentTime || audio.current.error) file.current = track

  const again`],
  ['glass-playlist.tsx', `        src={track.src}
        title`, `        src={file.current.src}
        title`],
  // PDF Viewer: what a late parent answers is no way to go.
  ['glass-pdf-viewer.tsx', `  const [page, setPage] = useValue(givenPage, defaultPage, onPageChange)
`, `  const [page, putPage] = useValue(givenPage, defaultPage, onPageChange)
  /** The sheets that were told and not answered yet: a parent that is late says one of them, and that is no place to go to. */
  const told = useRef<{ page: number; until: number }[]>([])
  const setPage = (to: number) => {
    // (What the parent has said itself needs no answer.)
    if (to !== asked.current || told.current.length) told.current.push({ page: to, until: performance.now() + LATE })
    putPage(to)
  }
`],
  ['glass-pdf-viewer.tsx', `const ANSWER = 300
`, `const ANSWER = 300
/** And of a sheet that has gone by meanwhile it may still speak so long (ms). */
const LATE = 3000
`],
  ['glass-pdf-viewer.tsx', `    if (first) at.current = 1
    if (to !== at.current && Number.isFinite(to)) return goTo(to, 0, !first)`, `    if (first) at.current = 1
    const echo = first ? -1 : told.current.findIndex((one) => one.page === to && performance.now() < one.until)
    told.current = first ? [] : told.current.slice(echo + 1)
    if (echo < 0 && to !== at.current && Number.isFinite(to)) return goTo(to, 0, !first)`],
  // Code Editor: Page Up and Page Down take the caret along. (The text area is as tall as its text: to the browser it has no pages.)
  ['glass-code-editor.tsx', `    if (still) return
    const el = event.currentTarget
    const [start, end] = [el.selectionStart, el.selectionEnd]
`, `    if ((event.key === 'PageDown' || event.key === 'PageUp') && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault()
      return turn(event.key === 'PageDown' ? 1 : -1, event.shiftKey)
    }
    if (still) return
    const el = event.currentTarget
    const [start, end] = [el.selectionStart, el.selectionEnd]
`],
  ['glass-code-editor.tsx', `  const still = off || readOnly
`, `  /** A page up or down, with the caret. The browser does not: to it the text area, as tall as its text, has only one. */
  const turn = (way: 1 | -1, marks: boolean) => {
    const [el, scroller, rows] = [area.current, box.current, code.current?.children as HTMLCollectionOf<HTMLElement> | undefined]
    if (!el || !scroller || !rows?.length) return
    const back = el.selectionDirection === 'backward'
    const [fixed, at] = back ? [el.selectionEnd, el.selectionStart] : [el.selectionStart, el.selectionEnd]
    const from = lineAt(at)
    const far = scroller.clientHeight - rows[from].offsetHeight * 2
    let to = from
    while (rows[to + way] && Math.abs(rows[to].offsetTop - rows[from].offsetTop) < far) to += way
    const next = Math.min(begins[to] + at - begins[from], (begins[to + 1] ?? text.length + 1) - 1)
    const [start, end] = marks ? [Math.min(fixed, next), Math.max(fixed, next)] : [next, next]
    el.setSelectionRange(start, end, marks && next < fixed ? 'backward' : 'forward')
    scroller.scrollTop += rows[to].offsetTop - rows[from].offsetTop
    byKey.current = true
    setAt({ start, end })
  }
  const still = off || readOnly
`],
  // Icon Picker: a panel that was hidden as it came shows the chosen one once it is seen.
  ['glass-picker-board.tsx', `  useLayoutEffect(() => {
    const el = grid.current
    const place = chosen == null ? undefined : held()
    if (!el || !place) return
    const { top } = rows[place.row]
    if (top + CELL > el.clientHeight) el.scrollTop = top - (el.clientHeight - CELL) / 2
    look()
    // (As it opens, and never while somebody looks around.)
  }, [])`, `  useLayoutEffect(() => {
    const el = grid.current
    const place = chosen == null ? undefined : held()
    if (!el || !place) return
    const { top } = rows[place.row]
    const show = () => {
      if (top + CELL > el.clientHeight) el.scrollTop = top - (el.clientHeight - CELL) / 2
      look()
    }
    if (el.clientHeight) return show()
    // (In a tab that is not shown it has no height yet.)
    const seen = new ResizeObserver(() => {
      if (!el.clientHeight) return
      seen.disconnect()
      show()
    })
    seen.observe(el)
    return () => seen.disconnect()
    // (As it opens, and never while somebody looks around.)
  }, [])`],
]
