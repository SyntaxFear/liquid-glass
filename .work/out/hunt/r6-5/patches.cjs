const down = "drag.current = { id: e.pointerId, startX: x, startFraction: start, before: current, moved: false }\n"
module.exports = [
  // 1 the editor: words that an undo has selected again bring no bubble
  ['glass-editor.ts', "  let step: Step = { doc, selection, before: null }\n", "  let step: Step = { doc, selection, before: null }\n  let stepped = false\n"],
  ['glass-editor.ts', "selected: equal(from, to) ? ''", "selected: stepped || equal(from, to) ? ''"],
  ['glass-editor.ts', "    selection = next\n    pending = null\n    stack.seal()", "    selection = next\n    stepped = false\n    pending = null\n    stack.seal()"],
  ['glass-editor.ts', "    made = now\n    selection = after\n", "    made = now\n    stepped = !record\n    selection = after\n"],
  // 2 Signature Pad: its pad is as wide as what is written on it
  ['glass-signature-pad.tsx', "const { width, height } = place(null)\n      take({ width: was?.width ?? width, height: was?.height ?? height, strokes: [...strokesOf(was), hand.pen.end()] })", "const { width, height } = place(null)\n      const stroke = hand.pen.end()\n      const { k } = place(was)\n      const far = Math.max(...stroke.map((point) => point[0]))\n      take({ width: was ? Math.max(was.width, Math.min(width / k, far + 12)) : width, height: was?.height ?? height, strokes: [...strokesOf(was), stroke] })"],
  // 3 Slider, Compare Slider: the keys go on from the hand
  ['RangeSlider.tsx', down, down + "    e.currentTarget.dataset.byHand = ''\n    e.currentTarget.querySelector<HTMLInputElement>('input[type=range]')?.focus({ preventScroll: true })\n"],
  ['RangeSlider.tsx', "          onPointerDown={onPointerDown}\n", "          onPointerDown={onPointerDown}\n          onKeyDown={(e) => delete e.currentTarget.dataset.byHand}\n          onBlur={(e) => delete e.currentTarget.dataset.byHand}\n"],
  ['RangeSlider.tsx', "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#3291FF]", "not-data-by-hand:has-[:focus-visible]:outline-2 not-data-by-hand:has-[:focus-visible]:outline-offset-4 not-data-by-hand:has-[:focus-visible]:outline-[#3291FF]"],
  ['glass-compare-slider.tsx', "    seam.current?.found()\n    const box = event.currentTarget.getBoundingClientRect()", "    seam.current?.found()\n    root.current?.setAttribute('data-by-hand', '')\n    event.currentTarget.querySelector<HTMLInputElement>('input[type=range]')?.focus({ preventScroll: true })\n    const box = event.currentTarget.getBoundingClientRect()"],
  ['glass-compare-slider.tsx', "        onKeyDownCapture={(event) => {\n", "        onBlur={() => root.current?.removeAttribute('data-by-hand')}\n        onKeyDownCapture={(event) => {\n          root.current?.removeAttribute('data-by-hand')\n"],
  ['glass-compare-slider.tsx', "group-has-[:focus-visible]/compare:outline-2 group-has-[:focus-visible]/compare:outline-solid", "group-has-[:focus-visible]/compare:outline-2 group-has-[:focus-visible]/compare:outline-solid group-data-by-hand/compare:outline-none!"],
]
