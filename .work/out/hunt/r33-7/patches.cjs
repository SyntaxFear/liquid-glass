module.exports = [
  // 1. A: virtual-list, a promise that settles after `onReachEnd` was left out
  ['glass-virtual-list.tsx', "        if (s.gone) return\n        setLoading(false)", "        setLoading(false)"],
  // 2. B: magnifier, the copy of a muted film in the plain window plays aloud
  ['glass-magnifier.tsx', "    const picture = copy.querySelector('img')\n", "    // (React writes `muted` on the element alone: a copy of a film would be heard.)\n    for (const film of copy.querySelectorAll<HTMLMediaElement>('video,audio')) film.muted = true\n    const picture = copy.querySelector('img')\n"],
  // 3. B: a `ref` of yours is called at every render
  ['glass-pdf-viewer.tsx', "useImperativeHandle(ref, () => root.current!)", "useImperativeHandle(ref, () => root.current!, [])"],
  ['glass-duration-picker.tsx', "import { useEffect, useId,", "import { useCallback, useEffect, useId,"],
  ['glass-duration-picker.tsx', "  const root = useRef<HTMLDivElement | null>(null)\n", "  const root = useRef<HTMLDivElement | null>(null)\n  // (The same function from render to render, or a `ref` of yours would be called on each of them.)\n  const hold = useCallback(\n    (el: HTMLDivElement | null) => {\n      root.current = el\n      if (typeof ref === 'function') return ref(el)\n      if (ref) ref.current = el\n    },\n    [ref],\n  )\n"],
  ['glass-duration-picker.tsx', "      ref={(el) => {\n        root.current = el\n        if (typeof ref === 'function') return ref(el)\n        if (ref) ref.current = el\n      }}\n", "      ref={hold}\n"],
  ['glass-magnifier.tsx', "import { useEffect,", "import { useCallback, useEffect,"],
  ['glass-magnifier.tsx', "  const content = useRef<HTMLDivElement>(null)\n", "  // (The same function from render to render, or a `ref` of yours would be called on each of them.)\n  const theirs = others.ref\n  const hold = useCallback(\n    (el: HTMLDivElement | null) => {\n      root.current = el\n      if (typeof theirs === 'function') return theirs(el)\n      if (theirs) theirs.current = el\n    },\n    [theirs],\n  )\n  const content = useRef<HTMLDivElement>(null)\n"],
  ['glass-magnifier.tsx', "      ref={(el) => {\n        root.current = el\n        const theirs = others.ref\n        if (typeof theirs === 'function') return theirs(el)\n        if (theirs) theirs.current = el\n      }}\n", "      ref={hold}\n"],
  // 4. B: pdf-viewer, the same file opened again (React's <Activity>) begins at its first sheet
  ['glass-pdf-viewer.tsx', "  const begun = useRef<GlassPdfDocument | null>(null)\n", "  const begun = useRef<GlassPdfDocument | null>(null)\n  const begunSrc = useRef(src)\n"],
  ['glass-pdf-viewer.tsx', "    const to = first && begun.current && givenPage === undefined ? defaultPage : page\n    begun.current = doc\n", "    // (The same one again, as after React's Activity had it away: it is read on.)\n    const to = first && begunSrc.current !== src && givenPage === undefined ? defaultPage : page\n    begun.current = doc\n    begunSrc.current = src\n"],
]
