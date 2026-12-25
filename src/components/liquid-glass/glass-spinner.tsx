'use client'

// GlassSpinner — work of unknown length, small: eight strokes that fade round, in the colour of the
// text around them.
//
//   <GlassSpinner />
//   <p className="text-sm"><GlassSpinner size="sm" showLabel label="Looking for flights" /></p>
//   <GlassSpinner delay={400} />                       // nothing at all for work that is quicker than that
//   <GlassSpinner variant="drop" label="Opening the board" showLabel />
//
// `variant="drop"` is for the one large wait of a page: a droplet of glass that runs round a ring,
// gathers at the top, and is drawn out by its own speed on the way down and up again. It bends the
// ring and the page under it. It is drawn on every frame while it is on screen: use one, not many.
// It says "Loading" to a screen reader (`label`), once it shows: a `delay` holds the words back too,
// and its room is kept meanwhile. How far the work has come is a Progress; a button that is busy says
// so itself (GlassActionButton).
// The strokes are CSS alone: one turning layer, so they keep turning while the page is busy. The
// droplet is the kit's engine. With reduced motion both stand still and breathe in opacity. Without
// WebGL2 the droplet is a plain frosted one. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'

import { drawDom } from './dom-snapshot'
import { getGlassEngine, rgbCss, surfaceColorOf, type GlassView, type Rgb } from './engine'
import { GlassStyles } from './glass-layer'
import { noWider } from './glass-parts'

export type GlassSpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export type GlassSpinnerProps = {
  /** `strokes` (default): eight strokes, for a line of text, a field, a row. `drop`: a droplet of glass on a ring, for one large wait. */
  variant?: 'strokes' | 'drop'
  /** The strokes: 12, 16, 20, 24 or 32 px. The ring of the droplet: 32, 48, 64, 80 or 96 px. Default `md`. */
  size?: GlassSpinnerSize
  /** What it says to a screen reader. An empty string leaves it out, where the words are on the page already. Default `'Loading'`. */
  label?: string
  /** Show the label: beside the strokes, under the ring. Default `false`. */
  showLabel?: boolean
  /** Wait this long (ms) before it shows, so quick work shows none. Default 0. */
  delay?: number
  /** On the whole of it: a text colour colours the strokes and the ring. */
  className?: string
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'className'>

const sizes: Record<GlassSpinnerSize, { strokes: number; ring: number }> = {
  xs: { strokes: 12, ring: 32 },
  sm: { strokes: 16, ring: 48 },
  md: { strokes: 20, ring: 64 },
  lg: { strokes: 24, ring: 80 },
  xl: { strokes: 32, ring: 96 },
}

/** The strokes from the first one back, each fainter than the one it follows. */
const FADE = [1, 0.86, 0.72, 0.58, 0.46, 0.36, 0.28, 0.22]

const DROP = {
  /** The droplet's radius and the ring's width, as shares of the ring's size. */
  radius: 0.14,
  ring: 0.06,
  /** One turn (seconds). It runs 1 + `sway` times its mean speed at the bottom and 1 − `sway` at the top. */
  turn: 1.6,
  sway: 0.55,
  /** Its tail: where it was a moment ago, `lag` of a turn between one and the next, each this share of its radius, melted together by `soft` of it. */
  tail: [0.88, 0.74, 0.58, 0.42],
  lag: 0.028,
  soft: 0.5,
  /** Room around the ring for the shadow (px). */
  room: 14,
}

/** The open lens of Tabs, on glass this small: how many of the engine's units tall it is, and its optics at that size. */
const LENS = { units: 108, optics: 0.9 }

/** Where on the ring it is, as an angle, `t` turns in. */
const angleAt = (t: number) => 2 * Math.PI * t - DROP.sway * Math.sin(2 * Math.PI * t) - Math.PI / 2

function Drop({ size }: { size: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [drawn, setDrawn] = useState(false)
  const r = size * DROP.radius
  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    const engine = getGlassEngine()
    if (!canvas || !host || !ctx || !engine) return
    let t = 0
    let surface: Rgb = [1, 1, 1]
    /** The size of the picture of what lies under it that the engine has, and its place on the page; '' for none that is still right. */
    let pictured = ''
    let place = ''
    const path = size / 2 - r
    const width = size + 2 * DROP.room
    const view: GlassView = {
      canvas,
      ctx,
      dirty: true,
      visible: false,
      step: (dt, still) => {
        if (still || !view.visible) return false
        t = (t + dt / DROP.turn) % 1
        return true
      },
      lens: (refresh) => {
        if (refresh) {
          const s = engine.resolveColor(surfaceColorOf(host.parentElement, host))
          surface = [s[0], s[1], s[2]]
          pictured = ''
        }
        // On a dark page clear glass this small is all but unseen: a little white in it, as the kit's buttons have there, and a brighter rim.
        const dark = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2] < 0.5
        const at = (turns: number) => ({ x: Math.cos(angleAt(turns)) * path, y: Math.sin(angleAt(turns)) * path })
        const head = at(t)
        const box = host.getBoundingClientRect()
        return {
          left: -DROP.room,
          top: -DROP.room,
          width,
          height: width,
          unit: (2 * r) / LENS.units,
          cx: width / 2 + head.x,
          cy: width / 2 + head.y,
          hx: r,
          hy: r,
          radius: 999,
          bodyX: 0,
          droplets: DROP.tail.map((share, i) => {
            const was = at(t - (i + 1) * DROP.lag)
            return { x: was.x - head.x, y: was.y - head.y, r: r * share, k: r * DROP.soft }
          }),
          bevel: 62 * LENS.optics,
          shadow: 0.12,
          shadowSoftness: 34 * LENS.optics,
          shadowOffset: 22 * LENS.optics,
          strength: 1,
          color: dark ? [1, 1, 1] : surface,
          surface,
          tune: dark ? { rim: 1.8, rimWidth: 1.2 } : undefined,
          edgeClear: 0,
          cursorLight: true,
          pointerLight: false,
          refraction: {
            // The page and the ring stand still under it: pictured once, and again when the engine says something changed.
            // (One that is pinned over a page that scrolls, or in a pane that rises, has something else under it: again once that has come to rest.)
            paint: (back) => {
              const was = place
              place = `${Math.round(box.left + scrollX)}:${Math.round(box.top + scrollY)}`
              const key = `${back.canvas.width}:${back.canvas.height}:${place}`
              if (pictured === key || (pictured && was !== place)) return false
              pictured = key
              const from = { left: box.left - DROP.room, top: box.top - DROP.room }
              back.fillStyle = rgbCss(surface)
              back.fillRect(0, 0, width, width)
              drawDom(back, document.body, {
                origin: from,
                region: { ...from, right: from.left + width, bottom: from.top + width },
                skip: (el) => el === canvas || el.hasAttribute('data-glass-skip') || el.hasAttribute('data-glass-fallback'),
                onStale: () => {
                  view.dirty = true
                  engine.wake()
                },
              })
            },
            refract: 37 * LENS.optics,
            magnify: 0.12,
            dispersion: 0.12,
            blurCenter: 0.35,
            blurEdge: 2.2,
            frost: dark ? 0.16 : 0,
          },
          screenX: box.left + size / 2 + head.x,
          screenY: box.top + size / 2 + head.y,
        }
      },
      drawn: () => setDrawn(true),
      lost: () => setDrawn(false),
    }
    const seen = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1]
      view.visible = entry.isIntersecting
      engine.wake()
    })
    seen.observe(host)
    engine.add(view)
    return () => {
      seen.disconnect()
      engine.remove(view)
      setDrawn(false)
    }
  }, [size, r])
  return (
    <span aria-hidden className="relative isolate block shrink-0" style={{ width: size, height: size }}>
      <canvas ref={canvasRef} className="pointer-events-none absolute z-10 max-w-none motion-reduce:[animation:glass-breathe_1.6s_ease-in-out_infinite]" style={{ width: 0, height: 0, maxWidth: 'none' }} />
      <span className="absolute rounded-full border-current/15" style={{ inset: r - (size * DROP.ring) / 2, borderWidth: size * DROP.ring }} />
      {/* Before the glass draws, and for good without WebGL2. */}
      {!drawn && (
        <span data-glass-fallback="" data-glass-spin="" className="absolute inset-0 [animation-duration:1.6s]!">
          <span className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full border border-black/10 bg-white/70 shadow-[0_1px_2px_rgb(0_0_0/0.05)] backdrop-blur-md dark:border-white/20 dark:bg-white/25" style={{ width: 2 * r, height: 2 * r }} />
        </span>
      )}
    </span>
  )
}

/** Apple's eight strokes, drawn with the pen of the kit's icons. They step round rather than turn: the fade moves on, each stroke stays in its place. */
function Strokes({ size }: { size: number }) {
  return (
    <svg aria-hidden data-glass-spin="" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" width={size} height={size} className="shrink-0 transition-opacity duration-150 starting:opacity-0 motion-safe:[animation-timing-function:steps(8)]!">
      {FADE.map((opacity, i) => (
        <path key={i} d="M12 2.5v4.25" opacity={opacity} transform={`rotate(${-45 * i} 12 12)`} />
      ))}
    </svg>
  )
}

/** On a GlassButton whose `onClick` may return a Promise: while that runs it keeps its strength, since it is the one at work and not one that is off. */
export const AT_WORK = 'group/work aria-busy:opacity-100!'
/** What such a button says: the spinner comes in the place of its words, which keep their room. (By CSS alone: the button knows by itself that a Promise is running.) */
export function SpinnerOver({ children }: { children?: ReactNode }) {
  return (
    <span className="grid place-items-center gap-[inherit] *:col-start-1 *:row-start-1">
      <span className="inline-flex items-center gap-[inherit] transition-opacity duration-150 group-aria-busy/work:opacity-0">{children}</span>
      <GlassSpinner size="sm" label="" className="hidden! group-aria-busy/work:inline-flex!" />
    </span>
  )
}

export function GlassSpinner({ variant = 'strokes', size = 'md', label = 'Loading', showLabel = false, delay = 0, className = '', style, ...rest }: GlassSpinnerProps) {
  const [waiting, setWaiting] = useState(delay > 0)
  useEffect(() => {
    if (delay <= 0) return waiting ? setWaiting(false) : undefined
    setWaiting(true)
    const timer = setTimeout(() => setWaiting(false), delay)
    return () => clearTimeout(timer)
  }, [delay])
  const drop = variant === 'drop'
  const px = drop ? sizes[size].ring : sizes[size].strokes
  return (
    <span role={label ? 'status' : undefined} aria-hidden={label ? undefined : true} className={`inline-flex ${noWider(className)} items-center justify-center align-middle ${drop ? 'flex-col gap-3' : 'gap-2'} ${className}`} style={{ minWidth: px, minHeight: px, ...style }} {...rest}>
      <GlassStyles />
      {!waiting ? (
        <>
          {drop ? <Drop size={px} /> : <Strokes size={px} />}
          {label && <span className={showLabel ? 'min-w-0' : 'sr-only'}>{label}</span>}
        </>
      ) : (
        // (The room of its words is kept too.)
        label && showLabel && (
          <>
            <span className="shrink-0" style={{ width: px, height: px }} />
            <span aria-hidden className="invisible min-w-0">
              {label}
            </span>
          </>
        )
      )}
    </span>
  )
}

export default GlassSpinner
