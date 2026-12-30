module.exports=[
['engine.ts',"  // A radial bend scales with the viewport.\n",`  // Something over a glass comes, goes or grows, and pushes it over another piece of what lies behind:
  // nobody tells the glass. Once that has rested, glass that has gone elsewhere on the page looks again.
  const SHIFT_REST = 80
  const stood = new WeakMap<Element, string>()
  const spanned = new WeakSet<Element>()
  let shiftTimer = 0
  const lookMoved = () => {
    for (const v of views) {
      const host = hostOf(v)
      if (!host) continue
      const { left, top } = host.getBoundingClientRect()
      const at = \`\${Math.round(left + scrollX)} \${Math.round(top + scrollY)}\`
      const was = stood.get(host)
      stood.set(host, at)
      if (was !== undefined && was !== at) v.dirty = true
    }
    wake()
  }
  const shifted = () => {
    clearTimeout(shiftTimer)
    shiftTimer = window.setTimeout(lookMoved, SHIFT_REST)
  }
  const spans = new ResizeObserver(shifted)
  const comings = new MutationObserver(shifted)
  watchShifts = (host) => {
    for (let el = host.parentElement; el && !spanned.has(el); el = el.parentElement) {
      spanned.add(el)
      spans.observe(el)
      comings.observe(el, { childList: true })
    }
    shifted()
  }
  // A radial bend scales with the viewport.
`],
['engine.ts',"let watchGround: ((el: Element) => void) | undefined\n","let watchGround: ((el: Element) => void) | undefined\n/** Glass under these is looked at again once something in them has come, gone or grown. */\nlet watchShifts: ((host: Element) => void) | undefined\n"],
['engine.ts',"      views.add(v)\n      for (const o of inside) {","      views.add(v)\n      if (host) watchShifts?.(host)\n      for (const o of inside) {"],
]
