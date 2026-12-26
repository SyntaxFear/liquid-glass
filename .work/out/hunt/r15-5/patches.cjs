module.exports = [
  ['glass-message-scroller.tsx', `    const one = (event.target as Element).closest<HTMLElement>(MESSAGE)
    if (one && one !== current) stop(one)
  })`, `    const el = event.target as HTMLElement
    const one = el.closest<HTMLElement>(MESSAGE)
    if (one && one !== current) stop(one)
    // (By Tab to what stands further up, a link or a reaction: the end is let go, or it would keep what has the focus out of sight.)
    if (isWithEnd() && !coming && !pressed && !fingers && el.matches(':focus-visible') && (box.scrollTop < was - 1 || el.getBoundingClientRect().top < top())) {
      letGo()
      stopped()
      move()
      el.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    }
  })`],
  ['glass-message-scroller.tsx', `    one.focus({ preventScroll: true })
    if (one ===`, `    coming = true
    one.focus({ preventScroll: true })
    coming = false
    if (one ===`],
  ['glass-message-scroller.tsx', `  let strayed = false
  /** UI`, `  let strayed = false
  /** Whether the focus is being given by \`goTo\`, which sees to the scrolling itself. */
  let coming = false
  /** UI`],
  ['glass-item.tsx', "Glyph, LINE, ownsTap", "FRAMED, Glyph, LINE, ownsTap"],
  ['glass-item.tsx', "rounded-[inherit] bg-current/10 ${selected", "rounded-[inherit] ${FRAMED} bg-current/10 ${selected"],
  ['glass-table.tsx', "`bg-(--glass-table-wash) hover:transition", "`bg-(--glass-table-wash) data-selected:forced-colors:outline-2 data-selected:forced-colors:outline-solid data-selected:forced-colors:-outline-offset-2 data-selected:forced-colors:outline-[Highlight] hover:transition"],
]
