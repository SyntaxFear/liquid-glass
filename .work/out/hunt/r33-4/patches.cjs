module.exports = [
  // 1. A number out of sight is simply the new one (World Clock with seconds, and every counter of the kit)
  ['glass-counter.tsx', "    if (!before || matchMedia(", "    const at = el.getBoundingClientRect()\n    // (Out of sight nobody sees it turn: it is simply the new one.)\n    if (!before || !at.width || at.bottom < 0 || at.top > innerHeight || matchMedia("],
  // 2. The lock screen's slide shows that it moves for a quarter of a minute, and then rests
  ['glass-lock-screen.tsx', "  const returned = useRef(false)\n", "  const returned = useRef(false)\n  // (It may stay locked for hours: by then nobody is there to be shown that it slides.)\n  const [hints, setHints] = useState(true)\n  useEffect(() => {\n    const timer = setTimeout(() => setHints(false), 15000)\n    return () => clearTimeout(timer)\n  }, [])\n"],
  ['glass-lock-screen.tsx', '<GlassSlideToConfirm size="lg" fill={false}', '<GlassSlideToConfirm size="lg" fill={false} hint={hints}'],
  ['glass-lock-screen.tsx', 'import { useImperativeHandle,', 'import { useEffect, useImperativeHandle,'],
]
