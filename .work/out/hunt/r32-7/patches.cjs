// B1: the song that is on comes into sight as soon as the list has a size (a tab or an accordion that opens later).
module.exports=[
 ['src/components/liquid-glass/glass-playlist.tsx',`    if (!el || !row || el.matches(':hover, :focus-within')) return
    const a = el.getBoundingClientRect()
    const b = row.getBoundingClientRect()
    const by = b.top < a.top ? b.top - a.top - 6 : b.bottom > a.bottom ? b.bottom - a.bottom + 6 : 0
    if (by) el.scrollBy({ top: by, behavior: once || still() ? 'instant' : 'smooth' })
`,`    if (!el || !row) return
    const bring = (jump: boolean) => {
      const a = el.getBoundingClientRect()
      const b = row.getBoundingClientRect()
      const by = b.top < a.top ? b.top - a.top - 6 : b.bottom > a.bottom ? b.bottom - a.bottom + 6 : 0
      if (by) el.scrollBy({ top: by, behavior: jump || still() ? 'instant' : 'smooth' })
    }
    if (!el.matches(':hover, :focus-within')) bring(once)
    // In a tab that opens later the list has no size yet: the song comes into sight when it has one.
    let shut = !el.clientHeight
    const sized = new ResizeObserver(() => {
      if (shut && el.clientHeight) bring(true)
      shut = !el.clientHeight
    })
    sized.observe(el)
    return () => sized.disconnect()
`],
]
