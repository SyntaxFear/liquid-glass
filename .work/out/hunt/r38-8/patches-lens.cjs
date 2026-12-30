// B1: the lens in a box that is drawn smaller or larger: all in the px of its root
const f = 'glass-lens.tsx'
module.exports = [
  [f, "import { useEffect, useRef } from 'react'\n", "import { useEffect, useRef } from 'react'\nimport { zoomOf } from './controls/shared'\n"],
  [f, "export function paintOptions(", "/** A box in the px of `root`, which may be drawn smaller or larger than it is. */\nconst boxIn = (root: HTMLElement) => {\n  const by = zoomOf(root)\n  return (el: Element | Range) => {\n    const r = el.getBoundingClientRect()\n    return new DOMRect(r.x / by, r.y / by, r.width / by, r.height / by)\n  }\n}\n\nexport function paintOptions("],
  [f, "  const o = root.getBoundingClientRect()\n", "  const boxOf = boxIn(root)\n  const o = boxOf(root)\n"],
  [f, "    const r = el.getBoundingClientRect()\n    const x = r.left - o.left", "    const r = boxOf(el)\n    const x = r.left - o.left"],
  [f, "const m = range.getBoundingClientRect()", "const m = boxOf(range)"],
  [f, "        const a = root.getBoundingClientRect()\n        const b = el.getBoundingClientRect()\n        return { el", "        const [a, b] = [root, el].map(boxIn(root))\n        return { el"],
  [f, "      const a = root.getBoundingClientRect()\n      const b = el.getBoundingClientRect()\n      if (b.width < 2", "      const [a, b] = [root, el].map(boxIn(root))\n      if (b.width < 2"],
  [f, "e.clientX - root.getBoundingClientRect().left", "(e.clientX - root.getBoundingClientRect().left) / zoomOf(root)"],
  [f, "e.clientY - root.getBoundingClientRect().top", "(e.clientY - root.getBoundingClientRect().top) / zoomOf(root)"],
]
