class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return [] }
}
const animation = { finished: Promise.resolve(), ready: Promise.resolve(), cancel() {}, play() {}, pause() {}, finish() {}, reverse() {}, commitStyles() {}, addEventListener() {}, removeEventListener() {} }

Object.assign(globalThis, { ResizeObserver: Observer, IntersectionObserver: Observer })
window.matchMedia = ((media: string) => ({ matches: false, media, addEventListener() {}, removeEventListener() {} })) as never
Object.assign(document, { timeline: { currentTime: 0 }, fonts: Object.assign(new EventTarget(), { ready: Promise.resolve() }) })
Object.assign(Element.prototype, {
  animate: () => ({ ...animation }),
  getAnimations: () => [],
  scrollTo() {},
  scrollIntoView() {},
  hasPointerCapture: () => false,
  setPointerCapture() {},
  releasePointerCapture() {},
  showPopover() {},
  hidePopover() {},
})
Object.assign(SVGElement.prototype, { getTotalLength: () => 0 })
document.head.append(Object.assign(document.createElement('style'), { textContent: '[popover] { display: block !important }' }))
