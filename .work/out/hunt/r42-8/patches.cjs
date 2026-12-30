const E = 'liquid-glass/engine.ts', S = 'liquid-glass/dom-snapshot.ts'
module.exports = [
  // 1. glass pinned inside what is itself pinned: go on and ask for the box that scrolls
  [E, "if (/fixed|sticky/.test(getComputedStyle(a).position)) return !a.contains(el)", "if (/fixed|sticky/.test(getComputedStyle(a).position) && !a.contains(el)) return true"],
  // 2. classes and words: once they have rested
  [E, "  // What is put into the page under glass that stays (the next page of a router", `  let restTimer = 0
  // What a class shows, hides, colours or makes smaller, and words that become others, once they have rested. (A timer of their own: a stopwatch never rests, and must not hold up the rest.)
  new MutationObserver((changes) => {
    if (dead || !views.size) return
    for (const { type, target } of changes) {
      const el = type === 'attributes' ? (target as Element) : target.parentElement
      if (!el) continue
      if (type === 'characterData') stretched.add(el)
      else if (el.parentElement && el !== document.body) pushed.add(el.parentElement)
    }
    if (!pushed.size && !stretched.size) return
    clearTimeout(restTimer)
    restTimer = window.setTimeout(shifted, SHIFT_REST)
  }).observe(document.body, { subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] })
  // What is put into the page under glass that stays (the next page of a router`],
  // 3. a page shorter than the window, with things pinned or laid by their sides past its end
  [S, "  const range = document.createRange()\n", `  const range = document.createRange()
  /** Where a page ends that is shorter than the window: what is pinned in it, or laid by its sides, may lie past that end and all its parents. */
  const foot = region && root === document.body && document.documentElement.scrollHeight <= innerHeight + 1 ? Math.min(region.bottom, innerHeight) : -Infinity
`],
  [S, "(isEmpty(rect) || element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1)", "(isEmpty(rect) || element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1 || element.parentElement!.getBoundingClientRect().bottom < foot)"],
  // 4. a row of a list that scrolls lies under no glass outside of that list
  [E, "      const under = [...stretched].map((el) => ({ el, at: el.getBoundingClientRect() }))", "      const under = [...stretched].map((el) => ({ el, at: shows(el) })).filter(({ at }) => at.width && at.height)"],
  [E, "  const come = (what: Element) => {", `  /** What of it is to be seen: a list that scrolls has rows past its own ends. */
  const shows = (el: Element) => {
    let { left, top, right, bottom } = el.getBoundingClientRect()
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      if (getComputedStyle(a).overflow === 'visible') continue
      const b = a.getBoundingClientRect()
      ;[left, top, right, bottom] = [Math.max(left, b.left), Math.max(top, b.top), Math.min(right, b.right), Math.min(bottom, b.bottom)]
    }
    return new DOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top))
  }
  const come = (what: Element) => {`],
  // 5. what changes in a box that scrolls is nothing to glass that does not lie over that box; and the rows may stand straight in it
  [E, "    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) if (/auto|scroll/.test(getComputedStyle(a).overflowY)) return !a.contains(host)", "    for (let a: Element | null = el; a && a !== document.body; a = a.parentElement) if (/auto|scroll/.test(getComputedStyle(a).overflowY)) return !a.contains(host) && meets(a.getBoundingClientRect(), host.getBoundingClientRect())"],
]
