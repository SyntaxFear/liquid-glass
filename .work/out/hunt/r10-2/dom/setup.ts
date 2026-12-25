// what people put in vitest.setup.ts for Radix and shadcn already
class RO { observe() {} unobserve() {} disconnect() {} }
const g: any = globalThis; g.ResizeObserver ??= RO; g.IntersectionObserver ??= class extends RO { takeRecords() { return [] } }
window.matchMedia ??= ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false })) as any
Element.prototype.scrollIntoView ??= () => {}; Element.prototype.hasPointerCapture ??= () => false; Element.prototype.setPointerCapture ??= () => {}; Element.prototype.releasePointerCapture ??= () => {}
if (process.env.STUB === '2') {
  // UI SDK's own four (its docs, "Testing in a Framework")
  HTMLElement.prototype.showPopover ??= function () {}; HTMLElement.prototype.hidePopover ??= function () {}; Element.prototype.getAnimations ??= () => []
  document.head.append(Object.assign(document.createElement('style'), { textContent: '[popover] { display: block !important }' }))
  // and what the kit asks of a browser besides
  Element.prototype.animate ??= () => ({ finished: Promise.resolve(), ready: Promise.resolve(), cancel() {}, play() {}, pause() {}, finish() {}, reverse() {}, commitStyles() {}, addEventListener() {}, removeEventListener() {}, effect: null, currentTime: 0 }) as any
  if (globalThis.Animation) (Animation.prototype as any).commitStyles ??= () => {}
  Element.prototype.scrollTo ??= () => {}
  ;(document as any).timeline ??= { currentTime: 0 }; (document as any).fonts ??= Object.assign(new EventTarget(), { status: 'loaded', ready: Promise.resolve() })
}
