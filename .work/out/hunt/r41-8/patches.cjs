const E = 'engine.ts'
module.exports = [
  // 1. what fades or slides in behind a glass is looked at once it has come, whatever it is made of
  [E, `      else if (pictures.length && !host.contains(what)) {`, `      else if (beneath(what, host) && meets(what.getBoundingClientRect(), host.getBoundingClientRect())) v.dirty = true
      else if (pictures.length && !host.contains(what)) {`],
  [E, `  const come = (what: Element) => {`, `  const meets = (a: DOMRect, b: DOMRect) => a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom
  /** It comes before the glass in the page, and so lies behind it; or in the flow of a page that scrolls under it. */
  const beneath = (el: Element, host: Element) => !host.contains(el) && (!!(el.compareDocumentPosition(host) & Node.DOCUMENT_POSITION_FOLLOWING) || (!/fixed|absolute/.test(getComputedStyle(el).position) && rides(host, el)))
  /** Glass that stays where it is while the page around \`el\` moves: pinned to the window, or outside the box that \`el\` scrolls in. */
  const rides = (host: Element, el: Element) => {
    for (let a: Element | null = host; a; a = a.parentElement) if (/fixed|sticky/.test(getComputedStyle(a).position)) return !a.contains(el)
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) if (/auto|scroll/.test(getComputedStyle(a).overflowY)) return !a.contains(host)
    return false
  }
  const come = (what: Element) => {`],
  // 2. a fold that has opened or shut has pushed what stands below it
  [E, `    if (e.target instanceof Element && (!('propertyName' in e) || /^(opacity`, `    if (e.target instanceof Element && (!('propertyName' in e) || /height|width|grid-template|margin|padding/.test(e.propertyName)) && getComputedStyle(e.target).position !== 'fixed') {
      pushed.add(e.target)
      shifted()
    }
    if (e.target instanceof Element && (!('propertyName' in e) || /^(opacity`],
  [E, `  const added = new Set<Element>()
  let shiftTimer`, `  const added = new Set<Element>()
  const pushed = new Set<Element>()
  let shiftTimer`],
  // 3. what is put in, taken out, shown or hidden: glass over what stands below it looks again
  [E, `!/fixed|absolute/.test(getComputedStyle(el).position)) stretched.add(el)`, `getComputedStyle(el).position !== 'fixed') {
        stretched.add(el)
        if (getComputedStyle(el).position !== 'absolute' && el.parentElement !== document.body) pushed.add(el.parentElement!)
      }
      const below = [...pushed].filter((el) => el.isConnected).map((el) => ({ el, top: el.getBoundingClientRect().top }))`],
  [E, `box.top < at.bottom && !host.contains(el))) v.dirty`, `box.top < at.bottom && !host.contains(el) && (beneath(el, host) || !/absolute/.test(getComputedStyle(el).position))) || below.some(({ el, top }) => box.bottom > top && !host.contains(el) && rides(host, el))) v.dirty`],
  [E, `      added.clear()
      if (moved)`, `      added.clear()
      pushed.clear()
      if (moved)`],
  [E, `    for (const { addedNodes } of changes) for (const el of addedNodes) if (el instanceof HTMLElement && el.localName !== 'glass-canvas') added.add(el)
    if (added.size) shifted()
  }).observe(document.body, { childList: true, subtree: true })`, `    for (const { type, target, addedNodes, removedNodes } of changes) {
      for (const el of addedNodes) if (el instanceof HTMLElement && el.localName !== 'glass-canvas') added.add(el)
      if (target !== document.body && (type === 'attributes' || [...removedNodes].some((el) => el instanceof HTMLElement && el.localName !== 'glass-canvas'))) pushed.add(type === 'attributes' ? target.parentElement! : (target as Element))
    }
    if (added.size || pushed.size) shifted()
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] })`],
  // 4. a photo in a box of its own that grows with the section
  [E, `(target.matches('img,video') || `, `(target.matches('img,video,:has(> img, > video, > picture)') || `],
  // 5. (B) an inline SVG that has become another is drawn anew the next time the glass looks (one that moves on every frame keeps its first)
  ['dom-snapshot.ts', `    svgCache.set(svg, entry)
`, `    if (!svgCache.has(svg)) {
      let rest = 0
      new MutationObserver(() => {
        clearTimeout(rest)
        rest = window.setTimeout(() => {
          const now = svgCache.get(svg)
          if (now) now.key = ''
        }, 60)
      }).observe(svg, { attributes: true, childList: true, characterData: true, subtree: true })
    }
    svgCache.set(svg, entry)
`],
  // 6. (A) laid out by its two sides on a phone and back in its place from a breakpoint on (`fixed inset-x-4 md:static`): as wide as its place there too
  ['glass-parts.tsx', `  ownWidth(className) || bySides(className) ? '' :`, `  /(^|\\s)!?(w-|size-)/.test(className) ? '' : bySides(className) ? sides(className) :`],
  ['glass-parts.tsx', `/** For what fills its place unless you say how wide it is, whatever is in it. */`, `/** By both its sides on a phone, and from a breakpoint on back in its place (\`fixed inset-x-4 md:static\`): as wide as that leaves, in both. */
const sides = (className: string) => (/(^|\\s)[\\w-]+:!?(static|relative|sticky)/.test(className) ? 'supports-[width:-webkit-fill-available]:w-[-webkit-fill-available]' : '')
/** For what fills its place unless you say how wide it is, whatever is in it. */`],
  ['glass-parts.tsx', `\${ownWidth(className) ? '' : onlyMost`, `\${ownWidth(className) ? (bySides(className) ? across(className) : '') : onlyMost`],
  // 7. (A) `md:static` takes the `relative` its canvas is laid out by: it still holds what lies in it
  ['glass-layer.tsx', `          const style = getComputedStyle(host)
          const pxOf`, `          const style = getComputedStyle(host)
          // (In its place from a breakpoint on, \`fixed inset-x-4 md:static\`: what lies over it, the glass itself, is still laid out by it.)
          if (style.position === 'static' && style.transform === 'none') host.style.transform = 'translate(0)'
          const pxOf`],
]
