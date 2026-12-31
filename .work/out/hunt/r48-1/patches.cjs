module.exports = [
  // A1: Back to Top over a Virtual List: the list writes scrollTop as its rows find their height, which ends the browser's glide
  ['glass-back-to-top.tsx', "                box.current.scrollTo({ top: 0, behavior: still() ? 'instant' : 'smooth' })\n", "                rise(box.current)\n"],
  ['glass-back-to-top.tsx', "const Shown = createContext", `/** The way up. A list whose rows find their height on the way (GlassVirtualList) ends the browser's glide: where it has stood still for \`RESTS\` ms it is there at once. Whoever takes hold of it meanwhile stays where they are. */
const RESTS = 150
function rise(box: Element) {
  box.scrollTo({ top: 0, behavior: still() ? 'instant' : 'smooth' })
  const off = new AbortController()
  let timer = 0
  const wait = () => {
    clearTimeout(timer)
    timer = window.setTimeout(() => {
      off.abort()
      if (box.scrollTop > 0) box.scrollTo({ top: 0, behavior: 'instant' })
    }, RESTS)
  }
  const stop = () => {
    clearTimeout(timer)
    off.abort()
  }
  for (const type of ['wheel', 'pointerdown', 'touchstart', 'keydown']) addEventListener(type, stop, { signal: off.signal, capture: true, passive: true })
  addEventListener('scroll', wait, { signal: off.signal, capture: true, passive: true })
  wait()
}

const Shown = createContext`],
  // B1
  ['glass-virtual-keyboard.tsx', "else if (!isField(el) || el.dispatchEvent(new InputEvent('beforeinput', { bubbles: true, cancelable: true, inputType: key === DELETE ? 'deleteContentBackward' : key === ENTER ? 'insertLineBreak' :", "else if (el.dispatchEvent(new InputEvent('beforeinput', { bubbles: true, cancelable: true, inputType: key === DELETE ? 'deleteContentBackward' : key === ENTER ? (isField(el) ? 'insertLineBreak' : 'insertParagraph') :"],
]
