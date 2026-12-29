'use client'

// GlassMarquee — a row that runs without end: the logos of those who use it, what they say, the news of the day.
//
//   <GlassMarquee aria-label="Our partners">
//     <Logo /> <Logo /> <Logo />
//   </GlassMarquee>
//   <GlassMarquee speed={24} direction="end" draggable contentClassName="gap-4">…</GlassMarquee>
//   <GlassMarquee orientation="vertical" className="h-96">…</GlassMarquee>
//
// It repeats what it is given as often as its width needs, and no more. `speed` is in px a second, so a
// long row and a short one run alike. It slows down and stands while the pointer is on it, while the
// keyboard is in it, and when the button at its end is pressed; then it gathers speed again. With
// `draggable` it is taken by hand, and thrown: it glides on and falls back into its own pace.
// `className` is the box, its width and, for a vertical one, its height (20rem); `contentClassName` is
// what runs, its gap.
//
// What moves by itself for more than five seconds needs a way to stop it (WCAG 2.2.2), and a finger has no
// pointer to rest: so the button stays, unless you bring one of your own, for two rows at once say, with
// `paused` and `pauseLabel={null}`.
// A screen reader reads the row once, and Tab goes through it once: the repeats are for the eye, but a press
// on one of them counts. What gets the focus is brought into sight.
// The browser runs it, off the page's own thread, and the kit's engine only the moments in which its speed
// changes. Keep what runs plain: a glass in it is drawn again on every frame. Under reduced motion it is a
// row that stands still and scrolls (GlassScrollArea). The button is a GlassButton: both need UI SDK's
// packages. Without WebGL2 it starts and stops at once.
// COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useRef, useState, useSyncExternalStore, type HTMLAttributes, type ReactNode } from 'react'

import { getGlassEngine, stepSpring, type Spring } from './engine'
import { BUTTON_SQUARE, GlassButton } from './glass-button'
import { followGlass } from './glass-layer'
import { boardHeight, Glyph, ownWidth, useValue } from './glass-parts'
import { GlassScrollArea } from './glass-scroll-area'

export type GlassMarqueeProps = {
  /** What runs: logos, quotes, words. */
  children?: ReactNode
  /** How fast, in px a second. Default 40. */
  speed?: number
  /** Where it runs to: the `start` of the line (to the left, or up), so that the next comes in at the end; or the `end`. Default `start`. */
  direction?: 'start' | 'end'
  /** A row, or a column. Default `horizontal`. */
  orientation?: 'horizontal' | 'vertical'
  /** It can be taken by hand and thrown. Default false. */
  draggable?: boolean
  /** Its two ends: `fade`, or `none`, cut. Default `fade`. */
  edges?: 'fade' | 'none'
  /** Whether it stands: yours to keep, with `onPausedChange`. */
  paused?: boolean
  /** Whether it stands at first, when it keeps that itself. Default false. */
  defaultPaused?: boolean
  /** Runs when the button is pressed. (The pointer and the focus only hold it.) */
  onPausedChange?: (paused: boolean) => void
  /** The accessible name of the button that stops it. `null` leaves the button out: then bring one of your own. Default `Pause`. */
  pauseLabel?: string | null
  /** The same for the button that sets it going again. Default `Play`. */
  playLabel?: string
  /** On the box: its width (all there is, by default), a vertical one's height (20rem). */
  className?: string
  /** On what runs: the gap between two things (`gap-10`), how they line up (`items-center`). */
  contentClassName?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'draggable'>

/** How wide the fade is at each end (px). What has the focus comes to stand clear of it. */
const FADE = 48
/** How it changes its speed: to a stand and back; after a throw; and on its way to what has the focus (that is useGrow's). It never swings. */
const PACE = {
  hold: { omega: 12, zeta: 1 },
  throw: { omega: 4, zeta: 1 },
  show: { omega: Math.sqrt(545), zeta: 1 },
}
/** A press becomes a drag after this many px. */
const SLOP = { touch: 8, mouse: 3 }
/** No throw is faster (px a second). */
const FASTEST = 4000
/** More repeats than this are never made: something this small is not there yet (a picture that has not come). */
const MOST = 60
/** What the keyboard stops at. */
const STOPS = 'a[href],button,input,select,textarea,summary,iframe,audio,video,[tabindex],[contenteditable]'

const mod = (value: number, by: number) => ((value % by) + by) % by

type Way = { speed: number; upright: boolean; paused: boolean; draggable: boolean }

/** The run of it. `does` says what it is meant to do now, `onRepeats` how many repeats it needs after the row itself. */
function createStream(view: HTMLElement, track: HTMLElement, does: () => Way, onRepeats: (count: number) => void) {
  /** From one round to the next, and what is seen of it (px). */
  let round = 0
  let room = 0
  /** 1, or -1 where the line begins at the right. */
  let sign = 1
  /** How far it has run (px), how fast it does (px a second), and what it is to come to a stand at. */
  let at = 0
  const speed: Spring = { x: 0, v: 0 }
  let pace = PACE.hold
  let goal: number | null = null
  /** The browser's own animation of one round, over and over, made for this speed (its rate stays 1: at any other, a browser may run it on the page's thread), and whether it has it now. */
  let flow: Animation | null = null
  let made = 1
  let runs = false
  let release: (() => void) | null = null
  const held = { over: false, focus: false }
  let hand: { id: number; from: number; at: number; moved: boolean; trail: { at: number; t: number }[] } | null = null
  /** The end of a drag is no press on what lies under it. */
  let dragged = false

  const wanted = () => (held.over || held.focus || hand || does().paused ? 0 : does().speed)
  const place = () => {
    if (flow) flow.currentTime = (mod(at * Math.sign(made), round) / Math.abs(made)) * 1000
  }
  /** Takes it from the browser, where it is. */
  const take = () => {
    if (!runs || !flow) return
    runs = false
    at = mod((Number(flow.currentTime) / 1000) * made, round)
    flow.pause()
    place()
  }
  const give = () => {
    if (!flow || !speed.x) return
    runs = true
    made = speed.x
    flow.effect?.updateTiming({ duration: (round / Math.abs(made)) * 1000, direction: made < 0 ? 'reverse' : 'normal' })
    place()
    flow.play()
    // (From this frame, not from whenever it is ready: it would stand still until then.)
    const now = document.timeline.currentTime
    if (now !== null) flow.startTime = Number(now) - Number(flow.currentTime)
  }
  const step = (dt: number) => {
    const time = Math.min(dt, 1 / 30)
    let moving: boolean
    if (goal === null) {
      moving = stepSpring(speed, wanted(), pace, time)
      at += speed.x * time
    } else {
      const way = { x: at, v: speed.x }
      moving = stepSpring(way, goal, PACE.show, time)
      at = way.x
      speed.x = way.v
    }
    place()
    if (moving) return true
    if (goal !== null) {
      // (It stands where it was to come to, and goes on from there if nothing holds it any more.)
      goal = null
      speed.x = speed.v = 0
      if (wanted()) return true
    }
    pace = PACE.hold
    release = null
    give()
    return false
  }
  /** Something has changed: it goes over to that. */
  const wake = () => {
    if (!round || (runs && goal === null && speed.x === wanted())) return
    take()
    // (A glass in it is told that it moves.)
    if (track.querySelector('[data-glass-host]')) followGlass(track)
    const engine = getGlassEngine()
    if (engine) return void (release ??= engine.drive(step))
    at = goal ?? at
    goal = null
    speed.x = wanted()
    place()
    give()
  }

  /** Brings what has the focus into sight, clear of the fade. */
  const show = () => {
    const target = document.activeElement
    if (!round || !target) return
    take()
    speed.x = speed.v = 0
    at = mod(at, round)
    place()
    const { upright } = does()
    const [its, around] = [target.getBoundingClientRect(), view.getBoundingClientRect()]
    const start = upright ? its.top - around.top : sign < 0 ? around.right - its.right : its.left - around.left
    const end = start + (upright ? its.height : its.width)
    const clear = Math.min(FADE, room / 4)
    const by = start < clear || end - start > room - 2 * clear ? start - clear : Math.max(0, end - (room - clear))
    // (Never quite to the beginning of a round: a hair before it, the row would be a whole round further on.)
    goal = by && track.children[1].contains(target) ? Math.max(0.01, at + by) : null
    wake()
  }

  // ── Its size ──
  let known = ''
  /** The row's own size, to a part of a px: rounded, it would jump by that much in every round. */
  let box: ResizeObserverSize | undefined
  const measure = () => {
    const { upright } = does()
    const row = track.children[1] as HTMLElement
    const { direction, rowGap, columnGap } = getComputedStyle(track)
    const long = upright ? (box?.blockSize ?? row.offsetHeight) : (box?.inlineSize ?? row.offsetWidth)
    const next = long ? long + (parseFloat(upright ? rowGap : columnGap) || 0) : 0
    room = upright ? view.clientHeight : view.clientWidth
    sign = !upright && direction === 'rtl' ? -1 : 1
    onRepeats(next ? Math.ceil(room / next) : 1)
    const now = `${next}|${upright}|${sign}`
    if (now === known) return held.focus ? show() : undefined
    take()
    // It begins as the page has it from the server: a repeat, and then the row.
    at = round ? mod(at, next || 1) : Math.min(FADE, next)
    known = now
    round = next
    flow?.cancel()
    flow = null
    if (!round) return
    // The row itself stands between one round before the end of the first fade and that: wherever it is, all of what is in it can come to stand clear of both. The repeat before it fills the rest.
    const from = Math.min(FADE, round) - round
    flow = track.animate(
      [from, from - round].map((px) => ({ transform: `translate${upright ? 'Y' : 'X'}(${px * sign}px)` })),
      { duration: (round / Math.abs(made)) * 1000, direction: made < 0 ? 'reverse' : 'normal', iterations: Infinity },
    )
    flow.pause()
    place()
    if (held.focus) show()
    else wake()
  }
  const size = new ResizeObserver((entries) => {
    box = entries.find((entry) => entry.target !== view)?.borderBoxSize?.[0] ?? box
    measure()
  })
  size.observe(view)
  size.observe(track.children[1])

  // ── The repeats ──
  // They can be pressed but not reached with Tab, and nothing in them has an id: that is the row's own.
  const quiet = () => {
    for (const row of track.children) {
      if (row === track.children[1]) continue
      for (const el of row.querySelectorAll<HTMLElement>(STOPS)) if (el.getAttribute('tabindex') !== '-1') el.setAttribute('tabindex', '-1')
      for (const el of row.querySelectorAll('[id]')) el.removeAttribute('id')
    }
  }
  quiet()
  const watch = new MutationObserver(quiet)
  watch.observe(track, { subtree: true, childList: true, attributes: true, attributeFilter: ['id', 'tabindex', 'href'] })

  // ── The hand ──
  const along = (event: PointerEvent) => (does().upright ? event.clientY : event.clientX * sign)
  const down = (event: PointerEvent) => {
    dragged = false
    if (!does().draggable || hand || event.button !== 0 || !round) return
    // Caught where it is.
    take()
    release?.()
    release = goal = null
    speed.x = speed.v = 0
    hand = { id: event.pointerId, from: along(event), at, moved: false, trail: [] }
  }
  const move = (event: PointerEvent) => {
    if (hand?.id !== event.pointerId) return
    if (event.pointerType === 'mouse' && !event.buttons) return drop(event)
    const now = along(event)
    if (!hand.moved) {
      const slop = SLOP[event.pointerType === 'touch' ? 'touch' : 'mouse']
      if (Math.abs(now - hand.from) < slop) return
      // It sets off from there, not with a jump of what it took to begin.
      hand.from += Math.sign(now - hand.from) * slop
      hand.moved = true
      view.setAttribute('data-held', '')
      try {
        view.setPointerCapture(event.pointerId)
      } catch {
        // (The pointer has left already.)
      }
      if (track.querySelector('[data-glass-host]')) followGlass(track)
    }
    hand.trail.push({ at: now, t: event.timeStamp })
    if (hand.trail.length > 40) hand.trail.shift()
    at = hand.at - (now - hand.from)
    place()
  }
  /** Let go: as fast as it was in the last tenth of a second. */
  const drop = (event?: PointerEvent) => {
    if (!hand || (event && hand.id !== event.pointerId)) return
    const { moved, trail } = hand
    hand = null
    view.removeAttribute('data-held')
    if (moved && event?.type === 'pointerup') {
      dragged = true
      const [first, last] = [trail.find((point) => event.timeStamp - point.t < 100), trail.at(-1)]
      const time = first && last && event.timeStamp - last.t < 80 ? last.t - first.t : 0
      if (time > 8) speed.x = Math.max(-FASTEST, Math.min(FASTEST, ((first!.at - last!.at) / time) * 1000))
      pace = PACE.throw
    }
    wake()
  }

  const listening = new AbortController()
  const on = <K extends keyof HTMLElementEventMap>(type: K, listener: (event: HTMLElementEventMap[K]) => void, capture = false) => view.addEventListener(type, listener, { capture, signal: listening.signal })
  on('pointerdown', down)
  on('pointermove', move)
  on('pointerup', drop)
  on('pointercancel', drop)
  on('dragstart', (event) => does().draggable && event.preventDefault())
  on(
    'click',
    (event) => {
      // (One from the keyboard has no count. A finger sends none after a drag: the next press begins anew.)
      if (!dragged || !event.detail) return
      dragged = false
      event.preventDefault()
      event.stopPropagation()
    },
    true,
  )

  // ── What holds it ──
  on('pointerenter', (event) => {
    if (event.pointerType === 'touch') return
    held.over = true
    wake()
  })
  on('pointerleave', () => {
    held.over = false
    wake()
  })
  on('focusin', ({ target }) => {
    // (The keyboard's focus. A press leaves one behind too, and would stop it for good.)
    if (!(target instanceof Element) || !target.matches(':focus-visible')) return
    held.focus = true
    show()
  })
  on('focusout', ({ relatedTarget }) => {
    if (!held.focus || (relatedTarget instanceof Node && view.contains(relatedTarget))) return
    held.focus = false
    goal = null
    wake()
  })

  return {
    /** Its props have changed. */
    update() {
      if (!does().draggable) drop()
      measure()
      wake()
    },
    stop() {
      listening.abort()
      size.disconnect()
      watch.disconnect()
      release?.()
      release = null
      flow?.cancel()
    },
  }
}

const CALM = '(prefers-reduced-motion: reduce)'
const onCalm = (listener: () => void) => {
  const media = matchMedia(CALM)
  media.addEventListener('change', listener)
  return () => media.removeEventListener('change', listener)
}

/** A card that is as wide as its place (Testimonial, Product Card) has none in a row that has no end: it is as wide as a card is, until you say a width. */
const CARDS = "[&>.w-full:not([class*=max-w-],[class*=':w-']),&>.w-full[class*='100%']]:w-80 [&>.w-full[class*=':w-']]:max-w-[85vw]"

export function GlassMarquee({
  children,
  speed = 40,
  direction = 'start',
  orientation = 'horizontal',
  draggable = false,
  edges = 'fade',
  paused: given,
  defaultPaused = false,
  onPausedChange,
  pauseLabel = 'Pause',
  playLabel = 'Play',
  className = '',
  contentClassName = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassMarqueeProps) {
  const [paused, setPaused] = useValue(given, defaultPaused, onPausedChange)
  const calm = useSyncExternalStore(onCalm, () => matchMedia(CALM).matches, () => false)
  const upright = orientation === 'vertical'
  const pace = Math.max(0, speed || 0) * (direction === 'end' ? -1 : 1)

  const view = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [repeats, setRepeats] = useState(1)
  const way = useRef<Way>({ speed: pace, upright, paused, draggable })
  way.current = { speed: pace, upright, paused, draggable }
  const stream = useRef<ReturnType<typeof createStream> | null>(null)
  useLayoutEffect(() => {
    if (!view.current || !track.current) return
    const made = createStream(view.current, track.current, () => way.current, (count) => setRepeats(Math.max(1, Math.min(MOST, count))))
    stream.current = made
    return () => {
      stream.current = null
      made.stop()
    }
  }, [calm])
  useLayoutEffect(() => stream.current?.update(), [calm, pace, upright, paused, draggable, contentClassName])

  const has = (what: string, where: string) => new RegExp(`(^|\\s)!?(${what})`).test(where)
  const box = `${ownWidth(className) ? '' : 'w-full'} ${upright ? boardHeight(className, 'h-80', '[contain-intrinsic-height:20rem]') : ''} ${className}`
  const inside = `${has('gap-', contentClassName) ? '' : 'gap-10'} ${has('items-', contentClassName) ? '' : upright ? 'items-stretch' : 'items-center'} ${contentClassName}`
  const named = label || labelledBy ? { role: 'region', 'aria-label': label, 'aria-labelledby': labelledBy } : {}

  if (calm)
    return (
      <GlassScrollArea orientation={orientation} edges={edges} aria-label={label} aria-labelledby={labelledBy} className={box} contentClassName={`flex ${upright ? 'flex-col' : `*:shrink-0 ${CARDS}`} ${inside}`} {...rest}>
        {children}
      </GlassScrollArea>
    )

  // (A mask, so it needs no colour of the page behind it. gradient-ok.)
  const mask = edges === 'fade' ? `linear-gradient(${upright ? 'to bottom' : 'to right'},transparent,#000 ${FADE}px,#000 calc(100% - ${FADE}px),transparent)` : undefined
  const row = `flex shrink-0 self-stretch [align-items:inherit] [gap:inherit] *:shrink-0 ${upright ? 'flex-col' : CARDS}`
  // (Before the page has woken up, a visitor who wants less motion sees the row once.)
  const repeat = (key: number) => (
    <div key={key} aria-hidden className={`${row} motion-reduce:hidden`}>
      {children}
    </div>
  )
  return (
    <div {...named} className={`flex min-w-0 gap-3 ${upright ? 'flex-col items-center' : 'items-center'} ${box}`} {...rest}>
      <div
        ref={view}
        // (A little room above and below it, for the ring of what has the focus.)
        className={`relative min-w-0 flex-1 overflow-clip ${upright ? '-mx-1 min-h-0 self-stretch' : '-my-1 py-1 [contain:inline-size]'} ${draggable ? `cursor-grab select-none data-held:cursor-grabbing data-held:*:pointer-events-none ${upright ? 'touch-pan-x' : 'touch-pan-y'}` : ''}`}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        <div ref={track} className={`flex will-change-transform ${upright ? 'absolute inset-x-1 top-0 flex-col' : 'w-max'} ${inside}`}>
          {repeat(-1)}
          <div key="row" className={row}>
            {children}
          </div>
          {Array.from({ length: repeats }, (_, i) => repeat(i))}
        </div>
      </div>
      {pauseLabel !== null && (
        <GlassButton size="sm" aria-label={paused ? playLabel : pauseLabel} className={`${BUTTON_SQUARE.sm} motion-reduce:hidden`} onClick={() => setPaused(!paused)}>
          <Glyph name={paused ? 'play' : 'pause'} />
        </GlassButton>
      )}
    </div>
  )
}

export default GlassMarquee
