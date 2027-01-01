'use client'

// GlassViewer360 — a thing seen from every side: photos taken all round it, turned by hand.
//
//        ╭───────────────╮      drag the picture and the thing turns with your hand; let go and it runs on a little
//        │      ▟▀▙      │
//        │      ▛▀▜      │
//        ╰───────────────╯
//          ⁀⁀⁀⁀⁀⁀⁀⁀⁀⁀⁀⁀⁀
//        (       ⏵       )      the ring is the floor it stands on: the drop is where its front looks
//          ‿‿‿‿‿‿◯‿‿‿‿‿
//
//   <GlassViewer360 alt="A chair of oak" images={photos} />
//   <GlassViewer360 alt="A chair of oak" images={photos} autoPlay duration={12} />
//
// `images` are the addresses of the photos in the order they were taken, once round, the front first. 24 make it turn,
// 36 to 72 make it smooth. The value is an angle in degrees: 0 is the first photo, 90 has the front to the right.
// The first picture is in the page from the start. The others are fetched when it comes near the window, first a few from
// all round and then those between, so that it can be turned long before the last is there.
//
// The drop on the ring is RangeSlider's (`controls/`); the pictures are drawn on a canvas, which shows the next one with
// no gap. The kit owns the behaviour: UI SDK's slider has two ends, and a turn has none. Frame and waiting are
// GlassAspectRatio's, which needs @ui-sdk/core and @ui-sdk/react.
// Under reduced motion it does not run on, and turns by itself only when it is told to. Without WebGL2 the ring is the
// same in plain CSS. COPY VERBATIM. MIT, see LICENSE.

import { formatNumber } from '@ui-sdk/core/number'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react'

import { scaleOptics } from './controls/glass/draw'
import { PRESS, pressedLens, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { useElementSize } from './controls/shared'
import { GlassAspectRatio, GlassImage } from './glass-aspect-ratio'
import { usePageLocale } from './glass-dates'
import { useGlassInk } from './glass-ink'
import { useBoth, FOCUS, Glyph, INK, fills, keepsTap, ownHeight, still, useAnswers, useValue } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'

export type GlassViewer360Props = {
  /** The addresses of the photos, once round, the front first. */
  images: string[]
  /** What it is, for who does not see it: `A chair of oak`. */
  alt: string
  /** The side that is seen, in degrees from 0 to 360, when it is yours to keep. */
  value?: number
  /** The side that is seen at first. Default 0. */
  defaultValue?: number
  /** Runs with the new angle, photo by photo, whoever turns it. */
  onValueChange?: (value: number) => void
  /** Runs once it has come to rest after a hand or a key, with the angle it is left at. */
  onValueCommit?: (value: number) => void
  /** The photos were taken the other way round: the front goes to the left from one to the next. Default false. */
  reverse?: boolean
  /** It turns by itself until somebody takes it. (Not under reduced motion.) Default false. */
  autoPlay?: boolean
  /** How long a turn by itself takes, in seconds. Default 8. */
  duration?: number
  /** The ring under it, with the button that turns it. Default true. */
  ring?: boolean
  /** The shape of the picture, width over height, as GlassAspectRatio takes it. Default 1. */
  ratio?: number | string
  /** `contain` shows all of a photo of another shape, `cover` fills the frame. Default `contain`. */
  fit?: 'contain' | 'cover'
  /** It cannot be turned. Default false. */
  disabled?: boolean
  /** What a screen reader calls the turning of it. Default `Turn`. */
  label?: string
  /** The button's name while it stands. Default `Turn by itself`. */
  playLabel?: string
  /** And while it turns. Default `Stop turning`. */
  pauseLabel?: string
  /** The language of the angle, for a screen reader. Default: the page's. */
  locale?: string
  /** On the whole of it: its width and its place. With a height of its own the picture takes what the ring leaves. */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'defaultValue' | 'onChange'>

// ── The numbers ─────────────────────────────────────────────────────────────

const ROUND = 360
/** A hand that goes across the whole picture turns it half round: what is under the finger stays about there. */
const ACROSS = 180
/** Let go faster than `least` (degrees a second) it runs on, slower by `drag` each second, and never faster than `most`. */
const RUN = { least: 40, most: 900, drag: 3.2, rest: 14 }
/** The hand's speed is that of its last so many ms. */
const LATELY = 90
/** Page Up and Page Down. */
const LARGE = 45
/** How long (s) a parent may be behind while it turns by itself. */
const PATIENCE = 1
/** So many photos are fetched at once. */
const AT_ONCE = 6
/** The ring, in px: how high its strip is, the ellipse in it, and its line. */
const RING = { tall: 88, rx: 130, ry: 28, line: 6 }
/** The drop at rest and held, how small it is at the back, and the canvas's room around the strip. */
const DROP = { rest: 20, held: 40, back: 0.72, room: 28 }
/** The slider's lens is 120 units tall, and this drop is that lens. */
const UNITS = 120
/** The photos and the drop go after the value: a jump from the front to the back is a quick turn. */
const FOLLOW = 22
/** On glass, how much of its ink the ring takes. */
const ON_GLASS = 0.15

const turned = (angle: number) => ((angle % ROUND) + ROUND) % ROUND
/** The way from one angle to another, the shorter way round. */
const way = (from: number, to: number) => turned(to - from + ROUND / 2) - ROUND / 2
const tidy = (angle: number) => Math.round(angle * 100) / 100

// ── The photos ──────────────────────────────────────────────────────────────

/** From all round first: every 8th, then those halfway between, and so on. */
function byTurns(count: number, first: number) {
  const order: number[] = [first]
  for (let gap = 8; gap >= 1; gap /= 2) for (let i = 0; i < count; i += gap) if (!order.includes((first + i) % count)) order.push((first + i) % count)
  return order
}

/** Fetches the photos once `near`, and says which are there. `came` runs with each. */
function usePhotos(images: string[], near: boolean, first: number, came: () => void) {
  const key = images.join('\n')
  const photos = useRef<(HTMLImageElement | undefined)[]>([])
  const [done, setDone] = useState('')
  const start = useRef(first)
  start.current = first
  useEffect(() => {
    photos.current = []
    came()
    if (!near || !key) return
    const all = key.split('\n')
    const list: (HTMLImageElement | undefined)[] = (photos.current = Array.from(all, () => undefined))
    const queue = byTurns(all.length, Math.min(start.current, all.length - 1))
    let gone = false
    let left = all.length
    const next = () => {
      const i = queue.shift()
      if (i === undefined || gone) return
      const photo = new Image()
      photo.src = all[i]!
      photo
        .decode()
        .then(
          () => {
            if (gone) return
            list[i] = photo
            came()
          },
          // (One that does not come is left out: the nearest one stands in for it.)
          () => {},
        )
        .then(() => {
          if (gone) return
          left--
          if (!left) setDone(key)
          next()
        })
    }
    for (let i = 0; i < AT_ONCE; i++) next()
    return () => {
      gone = true
    }
  }, [key, near, came])
  return { photos, all: !key || done === key }
}

// ── The ring ────────────────────────────────────────────────────────────────

type Hand = { held: boolean }

/** The floor it stands on, and the drop where its front looks. */
function Ring({ angle, hand }: { angle: number; hand: { current: Hand } }) {
  const [box, { width: w }] = useElementSize<HTMLDivElement>()
  const rx = Math.max(24, Math.min(RING.rx, w / 2 - DROP.held / 2))
  const sim = useRef({ at: { x: angle, v: 0 } as Spring, goal: angle, press: { x: 0, v: 0 } as Spring })
  const unit = DROP.held / UNITS
  const { canvasRef, invalidate, failed } = useGlassCanvas({
    width: w + 2 * DROP.room,
    height: RING.tall + 2 * DROP.room,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      // (It goes the shorter way, also past the front.)
      s.goal += way(s.goal, angle)
      const press = hand.current.held ? 1 : 0
      if (reduced) {
        s.at = { x: s.goal, v: 0 }
        s.press = { x: press, v: 0 }
        return false
      }
      const moving = stepSpring(s.at, s.goal, FOLLOW, 1, dt)
      return stepSpring(s.press, press, PRESS.omega, PRESS.zeta, dt) || moving
    },
    draw(bg, _fg, tokens) {
      const s = sim.current
      const [cx, cy] = [DROP.room + w / 2, DROP.room + RING.tall / 2]
      const own = ink()
      bg.globalAlpha = own ? ON_GLASS : 1
      bg.beginPath()
      bg.ellipse(cx, cy, rx, RING.ry, 0, 0, 2 * Math.PI)
      bg.lineWidth = RING.line
      bg.strokeStyle = own ?? tokens.track
      bg.stroke()
      bg.globalAlpha = 1
      const turn = (s.at.x * Math.PI) / 180
      const size = sizeAt(s.at.x)
      const lens = pressedLens(s.press.x, { w: UNITS / 2, h: UNITS / 2 }, { w: UNITS, h: UNITS }, 1, scaleOptics(sliderOptics, 1))
      return { ...lens, hx: lens.hx * size, hy: lens.hy * size, radius: lens.hx * size, x: (cx + Math.sin(turn) * rx) / unit, y: (cy + Math.cos(turn) * RING.ry) / unit, stretchX: 1, stretchY: 1, shiftX: 0, frostCenter: '#ffffff', frostEdge: '#e9ebef' }
    },
  })
  const ink = useGlassInk(box, invalidate)
  const turn = (angle * Math.PI) / 180
  const size = DROP.rest * sizeAt(angle)
  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-0">
      <ControlCanvas ref={canvasRef} aria-hidden="true" className="absolute" style={{ left: -DROP.room, top: -DROP.room, width: w + 2 * DROP.room, height: RING.tall + 2 * DROP.room, visibility: failed ? 'hidden' : undefined }} />
      {/* Without WebGL2: the same in plain CSS. */}
      {failed && (
        <span className="absolute top-1/2 left-1/2" style={{ width: 2 * rx, height: 2 * RING.ry, marginLeft: -rx, marginTop: -RING.ry }}>
          <span className="absolute -inset-[3px] rounded-[50%] border-[6px] border-[#c6c5c9] dark:border-[#34353b] in-data-[glass-tone]:border-current/15! forced-colors:border-[GrayText]!" />
          {/* kit-ok: the slider's flat white thumb, not a surface */}
          <span className="absolute -translate-1/2 rounded-full border border-black/10 bg-white forced-colors:bg-[ButtonText]" style={{ left: +(rx + Math.sin(turn) * rx).toFixed(2), top: +(RING.ry + Math.cos(turn) * RING.ry).toFixed(2), width: +size.toFixed(2), height: +size.toFixed(2) }} />
        </span>
      )}
    </div>
  )
}
/** The drop is smaller the farther back it is. */
const sizeAt = (angle: number) => DROP.back + ((1 - DROP.back) * (1 + Math.cos((angle * Math.PI) / 180))) / 2

// ── The viewer ──────────────────────────────────────────────────────────────

type Drag = { id: number; ring: boolean; from: number; x: number; y: number; last: number; before: number; moved: boolean; played: boolean; way: { at: number; angle: number }[] }

export function GlassViewer360({
  images,
  alt,
  value: given,
  defaultValue = 0,
  onValueChange,
  onValueCommit,
  reverse = false,
  autoPlay = false,
  duration = 8,
  ring = true,
  ratio = 1,
  fit = 'contain',
  disabled = false,
  label = 'Turn',
  playLabel = 'Turn by itself',
  pauseLabel = 'Stop turning',
  locale: ownLocale,
  className = '',
  ...rest
}: GlassViewer360Props) {
  const locale = usePageLocale(ownLocale)
  const [current, setCurrent] = useValue(given, defaultValue, onValueChange)
  const count = images.length
  const step = ROUND / Math.max(1, count)
  const placeOf = (angle: number) => (count ? Math.round(turned(angle) / step) % count : 0)
  const angle = Number.isFinite(current) ? turned(current) : 0
  const place = placeOf(angle)
  const photo = (at: number) => (reverse ? (count - at) % Math.max(1, count) : at)

  const root = useRef<HTMLDivElement>(null)
  const hold = useBoth(rest.ref, root)
  const stage = useRef<HTMLDivElement>(null)
  const paper = useRef<HTMLCanvasElement>(null)
  const floor = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [drawn, setDrawn] = useState(false)
  const [playing, setPlaying] = useState(false)
  const hand = useRef<Hand>({ held: false })
  const drag = useRef<Drag | null>(null)
  /** Whether it is in the window, and what starts its clock. */
  const shown = useRef(false)
  const wake = useRef(() => {})

  // ── What is drawn ─────────────────────────────────────────────────────────
  /** What is seen, on its way to the value. */
  const seen = useRef({ at: { x: angle, v: 0 } as Spring, goal: angle, place })
  const paint = useRef(() => {})
  const came = useCallback(() => paint.current(), [])
  const { photos, all } = usePhotos(images, near, photo(place), came)
  paint.current = () => {
    const canvas = paper.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const want = photo(Math.min(seen.current.place, Math.max(0, count - 1)))
    let one: HTMLImageElement | undefined
    // (Until it is there, the nearest one that is.)
    for (let off = 0; off <= count / 2 && !one; off++) one = photos.current[(want + off) % count] ?? photos.current[(want - off + count) % count]
    const dpr = Math.min(3, devicePixelRatio || 1)
    const [w, h] = [Math.round(canvas.clientWidth * dpr), Math.round(canvas.clientHeight * dpr)]
    if (canvas.width !== w) canvas.width = w
    if (canvas.height !== h) canvas.height = h
    ctx.clearRect(0, 0, w, h)
    setDrawn(!!one && w > 0)
    if (!one || !w || !h) return
    // (A drawing with no size of its own fills the frame.)
    const [iw, ih] = [one.naturalWidth || w, one.naturalHeight || h]
    const by = (fit === 'cover' ? Math.max : Math.min)(w / iw, h / ih)
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(one, (w - iw * by) / 2, (h - ih * by) / 2, iw * by, ih * by)
  }
  /** One step of the photos towards the value, or all of them at once. */
  const follow = (dt?: number) => {
    const s = seen.current
    s.goal += way(s.goal, place * step)
    const moving = dt !== undefined && stepSpring(s.at, s.goal, FOLLOW, 1, dt)
    if (!moving) s.at = { x: s.goal, v: 0 }
    const next = placeOf(s.at.x)
    if (next !== s.place) {
      s.place = next
      paint.current()
    }
    return moving
  }
  useLayoutEffect(() => {
    seen.current.place = placeOf(seen.current.at.x)
    paint.current()
  }, [count, reverse, fit, drawn])
  useLayoutEffect(() => {
    if (still() || !shown.current) follow()
    else wake.current()
  }, [place, count])
  useEffect(() => {
    const el = paper.current!
    const sized = new ResizeObserver(() => paint.current())
    sized.observe(el)
    const soon = new IntersectionObserver(([entry]) => entry?.isIntersecting && setNear(true), { rootMargin: '300px' })
    soon.observe(el)
    const seenNow = new IntersectionObserver(([entry]) => {
      shown.current = !!entry?.isIntersecting
      if (shown.current) wake.current()
    })
    seenNow.observe(el)
    return () => {
      sized.disconnect()
      soon.disconnect()
      seenNow.disconnect()
    }
  }, [])

  // ── How it moves ──────────────────────────────────────────────────────────
  // `at` runs on without an end, 370 after 360, and in parts of a photo; the value is the photo it comes to.
  const turn = useRef({ at: angle, speed: 0, from: null as number | null, asked: place, stale: 0, was: place })
  const frame = useRef(0)
  // (Another set, with more photos or fewer: the same sides have other places in it, and nobody has refused anything.)
  const set = useRef({ count, step })
  if (set.current.count !== count) {
    const t = turn.current
    const same = (at: number) => placeOf(at * set.current.step)
    Object.assign(t, { at: set.current.count ? t.at : angle, asked: set.current.count ? same(t.asked) : place, from: t.from === null ? null : same(t.from), was: place, stale: 0 })
    set.current = { count, step }
  }
  if (!hand.current.held && !playing && !turn.current.speed && turn.current.from === null && given === undefined) {
    turn.current.at = angle
    turn.current.asked = place
  }
  const answers = useAnswers(
    given === undefined ? undefined : place,
    () => turn.current.asked,
    () => {
      // Refused, or another one than was asked for: it goes on from there.
      const t = turn.current
      t.asked = latest.current.place
      if (hand.current.held) return
      Object.assign(t, { at: latest.current.angle, speed: 0 })
      setPlaying(false)
      settle()
    },
  )
  /** Turns it to `at`. */
  const to = (at: number) => {
    const t = turn.current
    t.at = at
    const next = placeOf(at)
    if (next === t.asked) return
    t.asked = next
    setCurrent(tidy(next * step))
    answers(next)
  }
  /** It has come to rest: that is what it is left at. */
  const settle = () => {
    const t = turn.current
    if (t.from === null) return
    const { from } = t
    t.from = null
    t.speed = 0
    if (from !== t.asked) onValueCommit?.(tidy(t.asked * step))
  }
  const begin = () => {
    const t = turn.current
    setPlaying(false)
    t.speed = 0
    t.from ??= t.asked
  }
  const run = (dt: number) => {
    const t = turn.current
    if (hand.current.held) return false
    if (t.speed) {
      t.speed *= Math.exp(-RUN.drag * dt)
      to(t.at + t.speed * dt)
      if (Math.abs(t.speed) > RUN.rest) return true
      settle()
      return false
    }
    if (!playing) return false
    if (locked()) {
      setPlaying(false)
      return false
    }
    // (A `value` of yours that stands still for this long while it turns has been refused.)
    if (t.was !== latest.current.place) Object.assign(t, { was: latest.current.place, stale: 0 })
    else if (t.asked !== t.was) t.stale += dt
    if (t.stale > PATIENCE) {
      Object.assign(t, { at: latest.current.angle, asked: latest.current.place, stale: 0 })
      setPlaying(false)
      return false
    }
    to(t.at + (ROUND / Math.max(0.5, duration || 8)) * dt)
    return true
  }
  const latest = useRef({ run, follow, angle, place, letGo: () => {} })
  Object.assign(latest.current, { run, follow, angle, place })
  useEffect(() => {
    let last = 0
    const tick = (now: number) => {
      // (After a hidden tab it goes on from where it was, not from where it would be.)
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      // (Out of sight it stands; it runs on when it is seen again.)
      const runs = latest.current.run(dt)
      const goes = latest.current.follow(shown.current && !still() ? dt : undefined)
      const on = (runs || goes) && shown.current
      // (raf-ok: photos on a canvas, no glass; the drop has the clock of its own renderer.)
      frame.current = on ? requestAnimationFrame(tick) : 0
      if (!on) last = 0
    }
    wake.current = () => {
      frame.current ||= requestAnimationFrame(tick)
    }
    wake.current()
    return () => {
      cancelAnimationFrame(frame.current)
      frame.current = 0
    }
  }, [])
  const some = drawn && count > 1
  const starts = useRef(autoPlay)
  useEffect(() => {
    // (Once, and only when there is something to turn.)
    if (!some || !starts.current) return
    starts.current = false
    if (!still() && !disabled) setPlaying(true)
  }, [some, disabled])
  useEffect(() => {
    if (playing) wake.current()
  }, [playing])

  // ── The hand ──────────────────────────────────────────────────────────────
  const locked = () => disabled || count < 2 || !!stage.current?.closest('fieldset:disabled')
  /** Where on the ring the pointer is, as an angle. */
  const round = (event: PointerEvent) => {
    const box = floor.current!.getBoundingClientRect()
    const wide = Math.max(24, Math.min(RING.rx, box.width / 2 - DROP.held / 2))
    return (Math.atan2((event.clientX - box.left - box.width / 2) / wide, (event.clientY - box.top - box.height / 2) / RING.ry) * 180) / Math.PI
  }
  const letGo = (back?: number) => {
    drag.current = null
    hand.current.held = false
    if (back !== undefined) {
      to(back)
      turn.current.from = null
      turn.current.speed = 0
    } else if (!turn.current.speed) settle()
    wake.current()
  }
  latest.current.letGo = letGo
  useEffect(() => {
    if (!disabled) return
    setPlaying(false)
    turn.current.speed = 0
    latest.current.letGo()
  }, [disabled])
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (locked() || event.button !== 0 || drag.current) return
    const onRing = event.currentTarget === floor.current
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    root.current!.dataset.byHand = ''
    stage.current?.focus({ preventScroll: true })
    const played = playing
    begin()
    const { at } = turn.current
    hand.current.held = true
    const angleThere = onRing ? round(event) : 0
    drag.current = { id: event.pointerId, ring: onRing, from: at, x: event.clientX, y: event.clientY, last: angleThere, before: at, moved: false, played, way: [{ at: event.timeStamp, angle: at }] }
    // Taken by the drop it stays under the finger where it was taken; beside it, it comes there.
    if (onRing && Math.abs(way(at, angleThere)) > 14) to(at + way(at, angleThere))
    redraw((n) => n + 1)
  }
  const [, redraw] = useState(0)
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    // (Turned off while it is held: it is let go.)
    if (locked()) return letGo()
    if (!d.moved && Math.hypot(event.clientX - d.x, event.clientY - d.y) < 3) return
    d.moved = true
    if (d.ring) {
      const there = round(event)
      to(turn.current.at + way(d.last, there))
      d.last = there
    } else to(d.from + ((event.clientX - d.x) / Math.max(1, event.currentTarget.clientWidth)) * ACROSS)
    d.way = [...d.way.filter(({ at }) => event.timeStamp - at < LATELY), { at: event.timeStamp, angle: turn.current.at }]
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    // The page has taken the finger for a scroll: as it was.
    if (event.type === 'pointercancel') {
      letGo(d.before)
      return setPlaying(d.played)
    }
    const lately = d.way.filter(({ at }) => event.timeStamp - at < LATELY)
    const [a, b] = [lately[0], lately[lately.length - 1]]
    const speed = !d.ring && a && b && b.at > a.at ? ((b.angle - a.angle) / (event.timeStamp - a.at)) * 1000 : 0
    turn.current.speed = Math.abs(speed) > RUN.least && !still() ? Math.max(-RUN.most, Math.min(RUN.most, speed)) : 0
    letGo()
    redraw((n) => n + 1)
  }
  const onLost = (event: PointerEvent<HTMLDivElement>) => event.pointerId === drag.current?.id && letGo()
  useEffect(() => {
    if (floor.current) keepsTap(floor.current)
  }, [ring])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    delete root.current!.dataset.byHand
    const { key } = event
    if (key === 'Escape' && drag.current) {
      event.preventDefault()
      event.stopPropagation()
      return letGo(drag.current.before)
    }
    const by = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: LARGE, PageDown: -LARGE }[key]
    if ((by === undefined && key !== 'Home' && key !== 'End') || event.metaKey || event.ctrlKey || event.altKey) return
    event.preventDefault()
    if (locked() || drag.current) return
    begin()
    const from = turn.current.asked * step
    if (key === 'Home') to(0)
    else if (key === 'End') to(ROUND - step)
    else to(from + (event.shiftKey ? Math.sign(by!) * LARGE : by!))
  }
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    delete root.current?.dataset.byHand
    if (event.currentTarget === event.target && !drag.current && !turn.current.speed) settle()
  }

  const degrees = tidy(place * step)
  const off = disabled || count < 2
  const hands = { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp, onLostPointerCapture: onLost }
  return (
    <div
      {...rest}
      ref={hold}
      className={`group/viewer flex min-w-0 flex-col ${fills(className)} ${INK} ${className}`}
    >
      <div className={`relative min-w-0 ${ownHeight(className) ? 'min-h-0 flex-1' : ''}`}>
        <GlassAspectRatio ratio={ratio} fit={fit} className={ownHeight(className) ? 'h-full aspect-auto' : ''}>
          <GlassImage src={images[photo(place)] && images[drawn ? photo(0) : photo(place)]} alt={alt} className={drawn ? 'opacity-0' : ''} />
        </GlassAspectRatio>
        <canvas ref={paper} aria-hidden className="pointer-events-none absolute inset-0 size-full max-w-none rounded-3xl" />
        <div
          ref={stage}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={tidy(ROUND - step)}
          aria-valuenow={degrees}
          aria-valuetext={formatNumber(degrees, locale, { style: 'unit', unit: 'degree', unitDisplay: 'long', maximumFractionDigits: 0 })}
          aria-disabled={off || undefined}
          data-drawer-no-drag=""
          data-carousel-no-drag=""
          {...hands}
          onKeyDown={onKeyDown}
          onKeyUp={() => drag.current || turn.current.speed || settle()}
          onBlur={onBlur}
          className={`absolute inset-0 touch-pan-y rounded-3xl select-none [-webkit-tap-highlight-color:transparent] ${FOCUS} group-data-by-hand/viewer:outline-none! ${off ? '' : 'cursor-grab active:cursor-grabbing'}`}
        />
      </div>
      {ring && (
        <div className={`relative shrink-0 ${disabled ? 'opacity-40' : ''}`} style={{ height: RING.tall }}>
          <Ring angle={place * step} hand={hand} />
          <div ref={floor} data-drawer-no-drag="" data-carousel-no-drag="" {...hands} className={`absolute inset-0 touch-none select-none [-webkit-tap-highlight-color:transparent] ${off ? '' : 'cursor-grab active:cursor-grabbing'}`} />
          <GlassSoftButton
            iconOnly
            aria-label={playing ? pauseLabel : playLabel}
            aria-busy={(near && !all) || undefined}
            disabled={off}
            onClick={() => {
              settle()
              turn.current.speed = 0
              setPlaying(!playing)
            }}
            className={`absolute! top-1/2 left-1/2 -translate-1/2 ${disabled ? 'disabled:opacity-100' : 'disabled:opacity-40'}`}
          >
            {near && !all && !playing ? <GlassSpinner key="waits" size="sm" label="" /> : playing ? <Glyph key="pause" name="pause" /> : <Glyph key="play" name="play" className="translate-x-[4%]" />}
          </GlassSoftButton>
        </div>
      )}
    </div>
  )
}

export default GlassViewer360
