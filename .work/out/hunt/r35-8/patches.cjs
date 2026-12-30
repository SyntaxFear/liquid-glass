module.exports = [
  // What the server writes shows the plain look until the renderer has drawn.
  ['controls/glass/useGlassCanvas.ts', "import { createElement, useCallback, useEffect, useRef, useState, type ComponentProps } from 'react'", "import { createElement, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react'"],
  ['controls/glass/useGlassCanvas.ts', "  const [failed, setFailed] = useState(false)\n", "  const [failed, setFailed] = useState(false)\n  // (A page from a server is read before the renderer is there: until it has drawn, the plain CSS look stands in its place.)\n  const written = useSyncExternalStore(never, () => false, () => true)\n  const [waits, setWaits] = useState(written)\n"],
  ['controls/glass/useGlassCanvas.ts', "        else handle.current = view\n", "        else {\n          handle.current = view\n          requestAnimationFrame(() => requestAnimationFrame(() => disposed || setWaits(false)))\n        }\n"],
  ['controls/glass/useGlassCanvas.ts', "  return { canvasRef, invalidate, stats, failed }", "  return { canvasRef, invalidate, stats, failed: failed || waits }"],
  ['controls/glass/useGlassCanvas.ts', "/**\n * Registers a canvas", "const never = () => () => {}\n\n/**\n * Registers a canvas"],
  // (It is drawn on a server now: its numbers must be the same in every engine.)
  ['glass-knob.tsx', '[Math.cos(START + part * SWEEP) * radius, Math.sin(START + part * SWEEP) * radius] as const', '[Math.round(Math.cos(START + part * SWEEP) * radius * 1000) / 1000, Math.round(Math.sin(START + part * SWEEP) * radius * 1000) / 1000] as const'],
  ['glass-viewer-360.tsx', 'left: rx + Math.sin(turn) * rx, top: RING.ry + Math.cos(turn) * RING.ry, width: size, height: size', 'left: +(rx + Math.sin(turn) * rx).toFixed(2), top: +(RING.ry + Math.cos(turn) * RING.ry).toFixed(2), width: +size.toFixed(2), height: +size.toFixed(2)'],
  // B: Compare Slider from the server: the line and the lens where they will be.
  ['glass-compare-slider.tsx', "fills, still, useValue }", "fills, still, useValue, useWritten }"],
  ['glass-compare-slider.tsx', "  const [current, setCurrent] = useValue(value, defaultValue, onValueChange)\n", "  const [current, setCurrent] = useValue(value, defaultValue, onValueChange)\n  // (Until a script moves them, the line and the lens stand where the server says.)\n  const written = useWritten()\n"],
  ['glass-compare-slider.tsx', "<div className={FILL}>{before}</div>", "<div className={FILL} style={written ? { clipPath: vertical ? `inset(0 0 ${100 - shown}% 0)` : `inset(0 ${100 - shown}% 0 0)` } : undefined}>{before}</div>"],
  ['glass-compare-slider.tsx', "<span ref={line} aria-hidden", "<span ref={line} aria-hidden style={written ? { [vertical ? 'top' : 'left']: `${shown}%` } : undefined}"],
  ['glass-compare-slider.tsx', "<span ref={handle} aria-hidden", "<span ref={handle} aria-hidden style={written ? (vertical ? { left: '50%', top: `${shown}%` } : { left: `${shown}%`, top: '50%' }) : undefined}"],
]
