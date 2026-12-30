module.exports = [
  ['dom-snapshot.ts', "  const walk = (element: Element, parentOpacity: number, isDeferred = false,", `  /**
   * A box outside the region (or with no size) that shows in it all the same, by what it holds: the track of a slider
   * that has gone on, a page of \`height: 100%\` that is scrolled, a plain box, a link or a \`<picture>\` round a picture that fills another.
   */
  const spills = (element: Element, rect: DOMRect, style: CSSStyleDeclaration) =>
    element instanceof HTMLElement && !!element.firstElementChild && (style.overflow === 'visible' || element === document.body) && (isEmpty(rect) || element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1)

  const walk = (element: Element, parentOpacity: number, isDeferred = false,`],
  ['dom-snapshot.ts', "if (isEmpty(rect) || !intersects(rect)) continue", "if ((isEmpty(rect) || !intersects(rect)) && !spills(node, rect, childStyle)) continue"],
  ['dom-snapshot.ts', "if (isEmpty(rect) || !intersects(rect)) return\n    if (found) {", "if ((isEmpty(rect) || !intersects(rect)) && !spills(element, rect, style)) return\n    if (found) {"],
]
