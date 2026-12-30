module.exports = [
  // a page swapped under glass that stays
  ['engine.ts', "  // (What stands beside them too: in a box that keeps its height, it is all that grows.)\n  const comings = new MutationObserver((changes) => {\n    for (const { addedNodes } of changes) for (const el of addedNodes) if (el instanceof Element) spans.observe(el)\n    shifted()\n  })",
   `  // (What stands beside them too: in a box that keeps its height, it is all that grows.)
  const comings = new MutationObserver((changes) => {
    for (const { addedNodes } of changes) for (const el of addedNodes) if (el instanceof Element) spans.observe(el)
    shifted()
  })
  // What is put into the page under glass that stays (the next page of a router under a header): that glass looks again.
  // (What lies over the page, a dialog or a menu, is not behind it.)
  new MutationObserver((changes) => {
    if (dead || !views.size) return
    for (const { addedNodes } of changes) for (const el of addedNodes) if (el instanceof HTMLElement && el.localName !== 'glass-canvas') added.add(el)
    if (added.size) shifted()
  }).observe(document.body, { childList: true, subtree: true })`],
  ['engine.ts', "  let shiftTimer = 0\n", "  const added = new Set<Element>()\n  let shiftTimer = 0\n"],
  ['engine.ts', "      let moved = false\n      for (const v of views) {\n        const host = hostOf(v)\n        if (!host) continue\n        const was = stood.get(host)\n        if ((was !== undefined && was !== placeOf(host)) || [...stretched].some((el) => el !== host && el.contains(host))) v.dirty = moved = true\n      }\n      stretched.clear()",
   `      let moved = false
      for (const el of added) if (el.isConnected && !/fixed|absolute/.test(getComputedStyle(el).position)) stretched.add(el)
      const under = [...stretched].map((el) => ({ el, at: el.getBoundingClientRect() }))
      for (const v of views) {
        const host = hostOf(v)
        if (!host) continue
        const was = stood.get(host)
        const box = host.getBoundingClientRect()
        if ((was !== undefined && was !== placeOf(host)) || under.some(({ el, at }) => box.right > at.left && box.left < at.right && box.bottom > at.top && box.top < at.bottom && !host.contains(el))) v.dirty = moved = true
      }
      stretched.clear()
      added.clear()`],
  // a picture or a gradient beside the glass that stretches with the page
  ['engine.ts', "      if (spanned.get(target) && getComputedStyle(target).backgroundImage !== 'none') stretched.add(target)\n      if (spanned.has(target)) spanned.set(target, true)",
   "      if (measured.has(target) && (target.matches('img,video') || getComputedStyle(target).backgroundImage !== 'none')) stretched.add(target)\n      measured.add(target)"],
  ['engine.ts', "  const spanned = new WeakMap<Element, boolean>()", "  const spanned = new WeakSet<Element>()\n  const measured = new WeakSet<Element>()"],
  ['engine.ts', "spanned.set(el, false)", "spanned.add(el)"],
  // where the ground's picture lies
  ['engine.ts', "const { backgroundColor: color, backgroundImage, opacity } = getComputedStyle(a)\n    if (backgroundImage !== 'none') images += backgroundImage", "const { backgroundColor: color, backgroundImage, backgroundPosition, backgroundSize, opacity } = getComputedStyle(a)\n    if (backgroundImage !== 'none') images += backgroundImage + backgroundPosition + backgroundSize"],
]
