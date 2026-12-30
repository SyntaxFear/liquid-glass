'use client'

// GlassCompareSlider — two versions of one thing, one under the other, parted by a line that is moved by a
// round lens of clear glass.
//
//   <GlassCompareSlider
//     before={<img src="/raw.jpg" alt="The bay as it was shot" />}
//     after={<img src="/graded.jpg" alt="The same, graded" />}
//     className="aspect-[3/2]"
//   />
//
// Drag anywhere on it, or, with `follow`, only point. `before` and `after` are pictures or anything else
// that is only looked at (two versions of a page, two maps): they get the same box, and are cut at the
// line, never laid out again. Bring a ratio (`aspect-*`), or leave its height to what is in it.
// Before and After stand in their corners, each on a small frosted strip, and go as the line comes near them. The first time it is seen
// the lens gives one small swing, to say that it can be moved.
// `live` is for what moves by itself under the lens: two videos.
//
// UI SDK's Slider owns the keys and the ARIA; the hand is the kit's, and so is the lens: a view of the
// engine's that bends the two pictures and the line between them. Needs @ui-sdk/core and @ui-sdk/react.
// Under reduced motion the line is where it is put at once, and nothing swings. Without WebGL2 the lens
// is a frosted disc. COPY VERBATIM. MIT, see LICENSE.

import { Slider, SliderThumb, SliderTrack } from '@ui-sdk/react/slider'
import { useEffect, useLayoutEffect, useRef, type ComponentProps, type PointerEvent, type ReactNode } from 'react'

import { drawDom } from './dom-snapshot'
import { SPRINGS, clamp, getGlassEngine, lerp, rgbCss, stepSpring, surfaceColorOf, type GlassView, type Rgb, type Spring } from './engine'
import { GlassStyles } from './glass-layer'
import { FROST_PILL } from './glass-marker'
import { Glyph, INK, fills, still, useValue, useWritten } from './glass-parts'

export type GlassCompareSliderProps = {
  /** What it was: a picture, or anything that is only looked at. It is on the side where the text starts, or on top. */
  before: ReactNode
  /** What it became, in the same box. */
  after: ReactNode
  /** How much of `before` shows, from 0 to 100, when it is yours to keep. */
  value?: number
  /** How much of it shows at first. Default 50. */
  defaultValue?: number
  /** Runs with the new value, all the while it moves. */
  onValueChange?: (value: number) => void
  /** Runs once, with the value it is left at. */
  onValueCommit?: (value: number) => void
  /** `horizontal`: side by side, the line goes left and right. `vertical`: one over the other. Default `horizontal`. */
  orientation?: 'horizontal' | 'vertical'
  /** The line goes with a pointer that is only over it, with nothing pressed. (A finger drags.) Default false. */
  follow?: boolean
  /** The swing the first time it is seen. Default true. */
  nudge?: boolean
  /** What moves under the lens moves in it too: for videos. It is then drawn on every frame. Default false. */
  live?: boolean
  /** The word on `before`; `null` for none. Default `Before`. */
  beforeLabel?: ReactNode
  /** The word on `after`; `null` for none. Default `After`. */
  afterLabel?: ReactNode
  /** What a screen reader says for the lens. Write it in the page's language. Default `Compare`. */
  label?: string
  /** It cannot be moved. Default false. */
  disabled?: boolean
  /** On the whole of it: its shape (`aspect-video`, `h-80`) and its corners (`rounded-3xl` by default). */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'onChange' | 'defaultValue' | 'ref'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** The lens's radius at rest and held (px), and the room round it in its canvas, for its shadow. */
const LENS = { rest: 22, held: 28, room: 26 }
/**
 * Its glass is a dome: the bend runs from the rim to the middle. How far it bends at the rim and how much
 * it magnifies (×), how far it parts the colours, and its line of light.
 */
const GLASS = { bend: 0.62, zoom: 1.12, split: 0.14, shine: 1, blurEdge: 0.6 }
/** The line between the two (px). */
const LINE = 2
/** How it goes after the hand and the keys (RangeSlider's), and how it swings when it is first seen: so far (px), after so long (ms). */
const PACE = { follow: { omega: 30, zeta: 1 }, swing: { omega: 9, zeta: 0.38 } }
const SWING = { px: 26, after: 700 }
/** A label fades out over this many px as the line comes up to it. */
const FADE = 28

type Parts = {
  root: HTMLElement
  before: HTMLElement
  after: HTMLElement
  line: HTMLElement
  handle: HTMLElement
  canvas: HTMLCanvasElement
}
type Rules = { vertical: boolean; live: boolean }

/** The line, the lens on it and what they part: all of it goes after `part`, how much of `before` shows (0–1). */
function createSeam({ root, before, after, line, handle, canvas }: Parts, rules: () => Rules) {
  const engine = getGlassEngine()
  const ctx = canvas.getContext('2d')
  const now: Spring = { x: 0.5, v: 0 }
  const press: Spring = { x: 0, v: 0 }
  let goal = 0.5
  let held = false
  let pace: { omega: number; zeta: number } = PACE.follow
  let started = false
  let size = { w: 0, h: 0 }
  let rtl = false
  let labels: { el: HTMLElement; from: number; to: number }[] = []
  let release: (() => void) | null = null
  let ground: Rgb = [0, 0, 0]

  /** Where the line is, from the left or from the top (px). */
  const at = () => {
    const { vertical } = rules()
    const part = clamp(now.x)
    return vertical ? part * size.h : (rtl ? 1 - part : part) * size.w
  }

  const write = (transition = 'none') => {
    const { vertical } = rules()
    const from = at()
    const share = (from / Math.max(1, vertical ? size.h : size.w)) * 100
    const [first, last] = [`${(100 - share).toFixed(3)}%`, `${share.toFixed(3)}%`]
    // (Each is cut to its own side: one that is clear in places does not show the other.)
    const low = vertical ? `inset(0 0 ${first} 0)` : `inset(0 ${first} 0 0)`
    const high = vertical ? `inset(${last} 0 0 0)` : `inset(0 0 0 ${last})`
    const [mine, other] = rtl && !vertical ? [high, low] : [low, high]
    before.style.clipPath = mine
    after.style.clipPath = other
    line.style.transform = vertical ? `translateY(${from.toFixed(2)}px)` : `translateX(${from.toFixed(2)}px)`
    handle.style.transform = vertical ? `translate(${(size.w / 2).toFixed(2)}px, ${from.toFixed(2)}px)` : `translate(${from.toFixed(2)}px, ${(size.h / 2).toFixed(2)}px)`
    handle.style.setProperty('--glass-swell', (radius() / LENS.rest).toFixed(4))
    for (const el of [before, after, line, handle]) el.style.transition = transition
    for (const { el, from: start, to } of labels) el.style.opacity = clamp((to > start ? from - start : start - from) / FADE).toFixed(3)
    if (view) view.repaint = true
  }
  const radius = () => lerp(LENS.rest, LENS.held, clamp(press.x, -0.1, 1.2))

  const step = (dt: number) => {
    const by = Math.min(dt, 1 / 30)
    let moving = stepSpring(press, held ? 1 : 0, SPRINGS.press, by)
    if (stepSpring(now, goal, pace, by)) {
      // (A spring's last hundredths take as long as the rest of it.)
      if (Math.abs(now.x - goal) * Math.max(size.w, size.h) < 0.1 && Math.abs(now.v) * Math.max(size.w, size.h) < 4) Object.assign(now, { x: goal, v: 0 })
      else moving = true
    }
    write()
    if (!moving) release = null
    return moving
  }
  const go = () => {
    if (!size.w) return
    if (engine && !still()) return void (release ??= engine.drive(step))
    release?.()
    release = null
    const slides = !engine && started && !held && !still()
    Object.assign(now, { x: goal, v: 0 })
    Object.assign(press, { x: held ? 1 : 0, v: 0 })
    // Without the engine CSS takes it there.
    write(slides ? 'clip-path .25s cubic-bezier(0.2,0.8,0.2,1), transform .25s cubic-bezier(0.2,0.8,0.2,1)' : 'none')
    engine?.wake()
  }

  // ── The lens ──
  const view: GlassView | null = engine && ctx && {
    canvas,
    ctx,
    dirty: true,
    visible: false,
    step: () => rules().live && !!view?.visible,
    lens: (refresh) => {
      if (refresh) {
        const [r, g, b] = engine.resolveColor(surfaceColorOf(root))
        ground = [r, g, b]
      }
      if (!size.w) return null
      const r = radius()
      const half = LENS.held * 1.1 + LENS.room
      const box = root.getBoundingClientRect()
      const { vertical } = rules()
      const from = at()
      const [cx, cy] = vertical ? [size.w / 2, from] : [from, size.h / 2]
      const origin = { left: box.left + root.clientLeft + cx - half, top: box.top + root.clientTop + cy - half }
      return {
        left: -half,
        top: -half,
        width: 2 * half,
        height: 2 * half,
        unit: (2 * r) / 120,
        cx: half,
        cy: half,
        hx: r,
        hy: r,
        radius: 999,
        bodyX: 0,
        bevel: 50,
        shadow: 0.22,
        shadowSoftness: 30,
        shadowOffset: 14,
        strength: 1,
        color: [1, 1, 1],
        surface: ground,
        edgeClear: 0,
        cursorLight: true,
        refraction: {
          // The two pictures and the line, as they lie under it: only what is there is walked.
          paint: (back) => {
            back.fillStyle = rgbCss(ground)
            back.fillRect(0, 0, 2 * half, 2 * half)
            const region = { ...origin, right: origin.left + 2 * half, bottom: origin.top + 2 * half }
            const sides = rtl && !vertical ? [after, before] : [before, after]
            sides.forEach((side, i) => {
              const inner = side.firstElementChild
              if (!inner) return
              back.save()
              back.beginPath()
              if (vertical) back.rect(0, i * half, 2 * half, half)
              else back.rect(i * half, 0, half, 2 * half)
              back.clip()
              drawDom(back, inner, { origin, region, onStale: poke })
              back.restore()
            })
            back.fillStyle = '#ffffff'
            if (vertical) back.fillRect(0, half - LINE / 2, 2 * half, LINE)
            else back.fillRect(half - LINE / 2, 0, LINE, 2 * half)
          },
          refract: 0,
          magnify: 0,
          dispersion: 0,
          blurCenter: 0,
          blurEdge: GLASS.blurEdge,
          frost: 0,
          bezel: { depth: r, bend: r * GLASS.bend, zoom: GLASS.zoom, split: GLASS.split, shine: GLASS.shine },
        },
        screenX: origin.left + half,
        screenY: origin.top + half,
      }
    },
    drawn: () => void (handle.dataset.glassReady = ''),
    lost: () => void delete handle.dataset.glassReady,
  }
  const poke = () => {
    if (view) view.dirty = true
    engine?.wake()
  }

  // ── What it follows ──
  const measure = () => {
    size = { w: root.clientWidth, h: root.clientHeight }
    if (!size.w || !size.h) return
    const { vertical } = rules()
    rtl = getComputedStyle(root).direction === 'rtl'
    // A label is there as long as the line has not come to it: `from` is where it has gone, `to` the side it is safe on.
    // (As it is laid out, not as it is seen: a dialog on its way in is smaller.)
    labels = [...root.querySelectorAll<HTMLElement>('[data-compare-label]')].map((el) => {
      const [low, long] = vertical ? [el.offsetTop, el.offsetHeight] : [el.offsetLeft, el.offsetWidth]
      const high = low + long
      const first = (el.dataset.compareLabel === 'before') !== (rtl && !vertical)
      return first ? { el, from: high + 4, to: Infinity } : { el, from: low - 4, to: -Infinity }
    })
    if (!started) {
      now.x = goal
      write()
      started = true
    } else if (!release) write()
    poke()
  }
  const resized = new ResizeObserver(measure)
  resized.observe(root)
  // (A page that runs the other way now: as large as before.)
  const turned = new MutationObserver(measure)
    turned.observe(document.documentElement, { subtree: true, attributeFilter: ['dir'] })
  // (A picture that arrives, words that change: the lens has something else under it.)
  const changed = new MutationObserver(poke)
  for (const side of [before, after]) changed.observe(side.firstElementChild ?? side, { subtree: true, childList: true, characterData: true, attributes: true })
  root.addEventListener('load', poke, true)

  // ── The invitation ──
  let swings = 0
  let touched = false
  const inSight = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1]
      if (view) view.visible = entry.isIntersecting
      engine?.wake()
      clearTimeout(swings)
      if (touched || !engine || entry.intersectionRatio < 0.6 || still()) return
      swings = window.setTimeout(() => {
        touched = true
        pace = PACE.swing
        // (The push that takes it so far on this spring.)
        now.v = (SWING.px / Math.max(1, rules().vertical ? size.h : size.w)) * PACE.swing.omega * 1.65
        go()
      }, SWING.after)
    },
    { threshold: [0, 0.6] },
  )
  inSight.observe(root)
  if (view) engine?.add(view)
  measure()

  return {
    /** The value is another one now. */
    to: (part: number) => {
      if (part === goal) return
      goal = part
      pace = PACE.follow
      if (started) go()
      else now.x = part
    },
    hold: (on: boolean) => {
      held = on
      go()
    },
    /** It has been found: it need not say so any more. */
    found: () => {
      touched = true
      clearTimeout(swings)
      pace = PACE.follow
    },
    /** Where the lens is seen (px), for a hand that takes hold of it. */
    at,
    measure,
    destroy: () => {
      release?.()
      release = null
      clearTimeout(swings)
      resized.disconnect()
      turned.disconnect()
      changed.disconnect()
      inSight.disconnect()
      root.removeEventListener('load', poke, true)
      if (view) engine?.remove(view)
      delete handle.dataset.glassReady
    },
  }
}

/** A picture fills its side; anything else has the whole of it as its box. */
const SIDE = 'pointer-events-none col-start-1 row-start-1 grid min-w-0'
const FILL = 'min-w-0 [&>img]:block [&>img]:size-full [&>img]:object-cover [&>picture>img]:block [&>picture>img]:size-full [&>picture>img]:object-cover [&>video]:block [&>video]:size-full [&>video]:object-cover'
/**
 * The words lie over a picture, so they have a frost of their own: GlassMarker's pill, 4.5:1 over a white
 * picture and over a black one. (By CSS and not a glass host: the cut goes by under it, and the glass's
 * picture of the page would be a frame behind.)
 */
const WORD = `pointer-events-none absolute z-20 px-3 text-[13px] leading-[26px] font-medium select-none ${INK} ${FROST_PILL}`

type Drag = { id: number; by: number; before: number; x: number; y: number; moved: boolean }

export function GlassCompareSlider({
  before,
  after,
  value,
  defaultValue = 50,
  onValueChange,
  onValueCommit,
  orientation = 'horizontal',
  follow = false,
  nudge = true,
  live = false,
  beforeLabel = 'Before',
  afterLabel = 'After',
  label = 'Compare',
  disabled = false,
  className = '',
  ...rest
}: GlassCompareSliderProps) {
  const [current, setCurrent] = useValue(value, defaultValue, onValueChange)
  // (Until a script moves them, the line and the lens stand where the server says.)
  const written = useWritten()
  const shown = clamp(Number.isFinite(current) ? current : 50, 0, 100)
  const vertical = orientation === 'vertical'
  const root = useRef<HTMLDivElement>(null)
  const one = useRef<HTMLDivElement>(null)
  const two = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  const handle = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const seam = useRef<ReturnType<typeof createSeam>>(null)
  const rules = useRef<Rules>({ vertical, live })
  rules.current = { vertical, live }
  const first = useRef({ part: shown / 100, nudge })

  useLayoutEffect(() => {
    if (!root.current || !one.current || !two.current || !line.current || !handle.current || !canvas.current) return
    const made = createSeam({ root: root.current, before: one.current, after: two.current, line: line.current, handle: handle.current, canvas: canvas.current }, () => rules.current)
    made.to(first.current.part)
    if (!first.current.nudge) made.found()
    seam.current = made
    return () => {
      made.destroy()
      seam.current = null
    }
  }, [])
  useLayoutEffect(() => {
    first.current.part = shown / 100
    seam.current?.to(shown / 100)
  }, [shown])
  useEffect(() => seam.current?.measure(), [vertical, beforeLabel, afterLabel, live])

  // ── The hand ──
  // One pointer at a time (a second finger changes nothing). `by`: how far from the line it took hold.
  const drag = useRef<Drag | null>(null)
  const latest = useRef(shown)
  latest.current = shown
  const over = useRef<number | null>(null)
  const put = (event: PointerEvent<HTMLElement>, by = 0) => {
    const box = event.currentTarget.getBoundingClientRect()
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    const part = vertical ? (event.clientY - by - box.top) / box.height : (event.clientX - by - box.left) / box.width
    const next = Math.round(clamp(rtl && !vertical ? 1 - part : part) * 1000) / 10
    if (next !== latest.current) setCurrent(next)
  }
  // (Off by the field or the fieldset around it, too.)
  const off = () => !!root.current?.hasAttribute('data-disabled')
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (off() || event.button !== 0 || drag.current) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    seam.current?.found()
    const box = event.currentTarget.getBoundingClientRect()
    const from = (vertical ? event.clientY - box.top : event.clientX - box.left) - (seam.current?.at() ?? 0)
    const across = vertical ? event.clientX - box.left - box.width / 2 : event.clientY - box.top - box.height / 2
    // Taken by the lens it does not jump to the finger.
    const by = Math.hypot(from, across) <= LENS.held + 4 ? from : 0
    drag.current = { id: event.pointerId, by, before: shown, x: event.clientX, y: event.clientY, moved: false }
    seam.current?.hold(true)
    // (A finger may be on its way to scroll the page: it is put there once that is known.)
    if (!by && event.pointerType === 'mouse') put(event)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) {
      if (!follow || event.pointerType === 'touch' || off()) return
      seam.current?.found()
      over.current ??= shown
      return put(event)
    }
    if (event.pointerId !== d.id) return
    // (Turned off while it is held: it is let go.)
    if (off()) return onPointerUp(event)
    if (!d.moved) {
      const [dx, dy] = [Math.abs(event.clientX - d.x), Math.abs(event.clientY - d.y)]
      const [along, across] = vertical ? [dy, dx] : [dx, dy]
      // (A finger that goes the other way means the page.)
      if (event.pointerType !== 'mouse' ? along < 6 || along < across : along < 2) return
      d.moved = true
    }
    put(event, d.by)
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    if (!d.moved && !d.by && event.type === 'pointerup' && Math.hypot(event.clientX - d.x, event.clientY - d.y) < 10) put(event)
    // (The keys go on from here, unless it was a finger that scrolled the page. A ring round the lens is for them alone.)
    if (event.type === 'pointerup') {
      root.current?.setAttribute('data-by-hand', '')
      event.currentTarget.querySelector('input')?.focus({ preventScroll: true })
    }
    drag.current = null
    seam.current?.hold(false)
    // (Told once React has the last value: it may be yours to keep.)
    if (!follow || event.pointerType === 'touch') queueMicrotask(() => latest.current !== d.before && onValueCommit?.(latest.current))
  }
  const onPointerLeave = () => {
    const was = over.current
    over.current = null
    if (was !== null && was !== latest.current) onValueCommit?.(latest.current)
  }

  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-3xl'
  return (
    <Slider<number>
      ref={root}
      {...rest}
      // (UI SDK's vertical slider has its least at the foot; here the least of `before` is at the top.)
      value={Math.round(vertical ? 100 - shown : shown)}
      onValueChange={(next) => {
        seam.current?.found()
        setCurrent(vertical ? 100 - next : next)
      }}
      onValueCommit={(next) => onValueCommit?.(vertical ? 100 - next : next)}
      largeStep={10}
      orientation={orientation}
      disabled={disabled}
      format={(at) => `${vertical ? 100 - at : at}%`}
      className={`not-prose group/compare [:where(&)]:relative isolate grid ${fills(className)} grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden ${corners} ${className}`}
    >
      <GlassStyles />
      <div ref={two} className={SIDE}>
        <div className={FILL}>{after}</div>
      </div>
      <div ref={one} className={SIDE}>
        <div className={FILL} style={written ? { clipPath: vertical ? `inset(0 0 ${100 - shown}% 0)` : `inset(0 ${100 - shown}% 0 0)` } : undefined}>{before}</div>
      </div>
      {beforeLabel !== null && (
        <span data-compare-label="before" className={`${WORD} start-3 ${vertical ? 'top-3' : 'bottom-3'}`}>
          {beforeLabel}
        </span>
      )}
      {afterLabel !== null && (
        <span data-compare-label="after" className={`${WORD} bottom-3 ${vertical ? 'start-3' : 'end-3'}`}>
          {afterLabel}
        </span>
      )}
      {/* The line lies on two pictures and not on the page, and is white in the lens too; its shadow is what parts it from a pale one. */}
      <span ref={line} aria-hidden style={written ? { [vertical ? 'top' : 'left']: `${shown}%` } : undefined} className={`pointer-events-none absolute top-0 left-0 z-10 bg-white shadow-[0_0_4px_rgb(0_0_0/0.25)] ${vertical ? '-mt-px h-0.5 w-full' : '-ml-px h-full w-0.5'}`} />
      <div
        data-drawer-no-drag=""
        data-carousel-no-drag=""
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
        onBlur={() => root.current?.removeAttribute('data-by-hand')}
        onKeyDownCapture={(event) => {
          root.current?.removeAttribute('data-by-hand')
          // (Its first end is on top, where UI SDK's vertical slider has its last.)
          if (!vertical || off() || (event.key !== 'Home' && event.key !== 'End')) return
          event.preventDefault()
          event.stopPropagation()
          seam.current?.found()
          const next = event.key === 'Home' ? 0 : 100
          setCurrent(next)
          onValueCommit?.(next)
        }}
        className={`absolute inset-0 z-30 [-webkit-tap-highlight-color:transparent] group-data-[disabled]/compare:cursor-default ${vertical ? 'cursor-ns-resize touch-pan-x' : 'cursor-ew-resize touch-pan-y'}`}
      >
        <SliderTrack className="h-full">
          <SliderThumb aria-label={label} className="pointer-events-none size-px" />
        </SliderTrack>
      </div>
      {/* The lens, about its middle. (It takes no press: the whole of the picture does.) */}
      <span ref={handle} aria-hidden style={written ? (vertical ? { left: '50%', top: `${shown}%` } : { left: `${shown}%`, top: '50%' }) : undefined} className="pointer-events-none absolute top-0 left-0 z-20 size-0 group-data-[disabled]/compare:opacity-40">
        <canvas ref={canvas} className="absolute max-w-none" style={{ width: 0, height: 0, maxWidth: 'none' }} />
        <span className="absolute -inset-[22px] flex scale-(--glass-swell,1) items-center justify-center rounded-full outline-offset-3 outline-[#3291FF] group-not-data-by-hand/compare:group-has-[:focus-visible]/compare:outline-2 group-not-data-by-hand/compare:group-has-[:focus-visible]/compare:outline-solid">
          {/* Before the glass draws, and for good without WebGL2. */}
          <span data-glass-fallback="" className="absolute inset-0 -z-10 rounded-full border border-white/70 bg-black/25 shadow-[0_1px_2px_rgb(0_0_0/0.05)] backdrop-blur-md" />
          {/* (Left is left, whichever way the text runs.) */}
          <span dir="ltr" className={`flex items-center justify-between text-white [filter:drop-shadow(0_0_1px_rgb(0_0_0/1))_drop-shadow(0_0_2px_rgb(0_0_0/0.7))] ${vertical ? 'h-[34px] flex-col' : 'w-[34px]'}`}>
            <Glyph name={vertical ? 'chevron-up' : 'chevron-left'} strokeWidth={3} className="size-3 rtl:scale-x-100!" />
            <Glyph name={vertical ? 'chevron-down' : 'chevron-right'} strokeWidth={3} className="size-3 rtl:scale-x-100!" />
          </span>
        </span>
      </span>
    </Slider>
  )
}

export default GlassCompareSlider
