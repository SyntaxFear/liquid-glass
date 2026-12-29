module.exports = [
  // 1. A PDF Viewer: src and page that change together
  ['glass-pdf-viewer.tsx', `      setSizes({ 1: { w: width, h: height } })
      setDoc(next)`, `      setSizes({ 1: { w: width, h: height } })
      shownOf.current = src
      setDoc(next)`],
  ['glass-pdf-viewer.tsx', `  const locked = useRef<{ src: typeof src }>({ src })`, `  const locked = useRef<{ src: typeof src }>({ src })
  /** Whose document it is that stands there: a \`page\` that comes with another \`src\` is one of that, not of this. */
  const shownOf = useRef(src)`],
  ['glass-pdf-viewer.tsx', `  useLayoutEffect(() => {
    if (!doc) return
    const first = begun.current !== doc`, `  useLayoutEffect(() => {
    if (!doc || shownOf.current !== src) return
    const first = begun.current !== doc`],
]
