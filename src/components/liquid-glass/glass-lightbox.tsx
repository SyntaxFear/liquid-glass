'use client'

// GlassLightbox — pictures looked at closely. The thumbnail itself flies up to the middle of the screen,
// out of its own box and its own corners, while the page goes dark and out of focus behind it; put back,
// it flies home.
//
//   <GlassLightbox>
//     <div className="grid grid-cols-3 gap-2">
//       <GlassLightboxImage src="/bay.jpg" alt="A boat in a bay" caption="Batumi, in the evening" className="aspect-square" />
//       <GlassLightboxImage src="/pass.jpg" thumbnail="/pass-400.jpg" width={2400} height={1600} alt="A road over a pass" className="aspect-square" />
//       <GlassLightboxImage src="/still.jpg" video={<video src="/walk.mp4" controls />} alt="A walk by the sea" className="aspect-square" />
//     </div>
//   </GlassLightbox>
//
// The pictures stand anywhere inside it, in a layout of your own, and are browsed in the order of the page.
// Swipe or press an arrow for the next one; two fingers, the wheel or a double press zoom; pull it down,
// press beside it or press Escape, and it goes back to its thumbnail (to the one it was browsed to, which
// is brought into view). From the keyboard: the arrow keys, Home and End, + − and 0; zoomed in, the
// arrow keys move the picture and Page Up and Page Down go on to the next.
// `thumbnail` is a smaller file for the page: the large one is only fetched once it is opened.
// `actions` stand beside the button that closes it, each a GlassLightboxAction: a download, a share.
// The controls go away after three seconds in which nothing moves, and come back with the pointer.
//
// UI SDK's Dialog owns the top layer, the inert page, the focus and Escape; the flight, the swipe and the
// zoom are the kit's, on the engine's springs, and the controls are GlassButtons that bend the picture
// under them. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion pictures fade in and out where
// they stand. Without WebGL2 the buttons are frosted, and CSS moves the picture.
// COPY VERBATIM. MIT, see LICENSE.

import { Dialog, DialogContent, createDialogController, type DialogProps } from '@ui-sdk/react/dialog'
import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type ButtonHTMLAttributes, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode, type Ref } from 'react'

import { PULL, SPRINGS, clamp, getGlassEngine, rubberBand, stepSpring, type Spring } from './engine'
import { GlassImage } from './glass-aspect-ratio'
import { BUTTON_SQUARE, GlassButton, type GlassButtonProps } from './glass-button'
import { GlassEmptyState } from './glass-empty-state'
import { useFullWindow } from './glass-gutter'
import { FOCUS, Glyph, heedless, ownsTap, PRESS, still, useGoesAlong, useValue } from './glass-parts'
import { GlassSpinner } from './glass-spinner'
import { GlassScrollBar } from './glass-scroll-bar'

/** The picture that is open, as `actions` is given it. */
export type GlassLightboxPicture = { src: string; alt: string; index: number }

export type GlassLightboxProps = {
  /** Your page, with a GlassLightboxImage for every picture. */
  children?: ReactNode
  /** Whether it is open: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether it is open at first. Default false. */
  defaultOpen?: boolean
  /** Runs when it opens or closes. `details.reason` says why (`swipe` when the picture was pulled down), `details.cancel()` stops it. */
  onOpenChange?: DialogProps['onOpenChange']
  /** Which picture is open, from 0 in the order of the page: yours to keep, with `onIndexChange`. */
  index?: number
  /** The picture it opens with when it is not opened from a thumbnail. Default 0. */
  defaultIndex?: number
  /** Runs with the number of the picture that is open. */
  onIndexChange?: (index: number) => void
  /** How far it zooms in: 1 is the whole picture on the screen. Default 4. */
  maxZoom?: number
  /** How dark the page goes behind it, 0–1. White words stand on it: keep it over 0.6. Default 0.72. */
  dim?: number
  /** The row of thumbnails at the foot, where there is more than one picture. Default true. */
  strip?: boolean
  /** Beside the button that closes it: GlassLightboxActions, or a function that is given the picture. */
  actions?: ReactNode | ((picture: GlassLightboxPicture) => ReactNode)
  /** What a screen reader says for the whole of it. Write it in the page's language. Default `Pictures`. */
  label?: string
  /** Which one of them it is, shown at the top and read out. Default `2 of 6`. */
  countLabel?: (position: number, count: number) => string
  /** The button that closes it. Default `Close`. */
  closeLabel?: string
  /** The button for the picture before. Default `Previous`. */
  previousLabel?: string
  /** The button for the picture after. Default `Next`. */
  nextLabel?: string
  /** While a large picture is on its way. Default `Loading`. */
  loadingLabel?: string
  /** In place of a picture that cannot be shown. Default `This picture cannot be shown`. */
  errorLabel?: string
  /** On what opens over the page. */
  className?: string
}

export type GlassLightboxImageProps = {
  /** The picture, as large as you have it. */
  src: string
  /** What it shows, for a screen reader: the thumbnail is a button of this name. */
  alt: string
  /** A smaller file for the page. Default: `src`. */
  thumbnail?: string
  /** A line or two under the open picture. */
  caption?: ReactNode
  /** The large picture's own width and height in px: its shape, before it has arrived. Default: the thumbnail's shape. */
  width?: number
  height?: number
  /** A `<video>` or a player of yours that takes the picture's place once it has landed; the picture is its still. */
  video?: ReactNode
  /** What stands on the page in place of the plain `<img>`: a picture component of your framework. The picture flies out of the first `<img>` in it. */
  children?: ReactNode
  /** On the thumbnail: its size (`aspect-square`, `h-40`) and its corners (`rounded-2xl` by default). */
  className?: string
  /** The button. */
  ref?: Ref<HTMLButtonElement>
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

export type GlassLightboxActionProps = {
  /** What it does, for a screen reader. */
  label: string
} & Omit<GlassButtonProps, 'size' | 'material' | 'backdrop' | 'aria-label'>

// ── The numbers ─────────────────────────────────────────────────────────────

/**
 * How it flies up and into a zoom: the kit's press spring, damped as a sheet's is, so a picture lands
 * about 1% past its place. Going home it is faster and never swings; so is a swipe that lands.
 */
const PACE = {
  fly: { omega: SPRINGS.press.omega, zeta: 0.82 },
  home: { omega: 26, zeta: 1 },
  back: { omega: SPRINGS.slide.omega, zeta: 1 },
  follow: { omega: 24, zeta: 1 },
}
type Pace = { omega: number; zeta: number }
/** The space between one picture and the next as they go by (px), and the corners of a picture that has room beside it. */
const GAP = 32
const CORNER = 12
/** A finger or a pointer has to go this far (px) before it is a drag. */
const SLOP = { touch: 8, mouse: 4 }
/** Pulled this far down (px), or let go of at this speed (px/s), it goes home; a swipe goes on to the next at a third of the way, or let go of at this speed. */
const AWAY = { by: 96, speed: 600 }
const TURN = { by: 0.34, speed: 400 }
/** How small a picture gets as it is pulled down, and how much of the dark goes with it. */
const PULLED = { shrink: 0.35, clear: 0.75 }
/** What gives past an end: a share of a page past the last one, a share of the screen past an edge, a power of e past a zoom. */
const GIVE = { page: 0.35, move: 0.3, zoom: 0.35 }
/** A second press this soon (ms), this near (px), is a double press: it zooms to this, or further where the picture has the pixels. */
const DOUBLE = { ms: 280, px: 28, zoom: 2.5 }
/** The wheel: this much of a zoom for one px of it (pinching a trackpad sends far fewer), and it rests after this long (ms). A sideways sweep of so many px is a swipe. */
const WHEEL = { zoom: 0.0022, pinch: 0.01, rest: 150, sweep: 48 }
/** A key's step: × the zoom, and px across a zoomed picture. */
const KEY = { zoom: 1.5, move: 96 }
/** The controls go after this long without a move (ms). */
const STILL = 3000
/** The glass over the picture pictures it again this often while it moves (ms). */
const TELL = 120

const ROOT = '[data-glass-lightbox]'

// ── The pictures of a page ──────────────────────────────────────────────────

type Item = Pick<GlassLightboxImageProps, 'src' | 'alt' | 'thumbnail' | 'caption' | 'width' | 'height' | 'video'> & { id: string; button: HTMLButtonElement }

/** Every GlassLightboxImage says here what it is; the list is in the order of the page. */
function createShelf() {
  const items = new Map<string, Item>()
  const listeners = new Set<() => void>()
  let list: Item[] = []
  let sorted = true
  const change = () => {
    sorted = false
    for (const listener of listeners) listener()
  }
  return {
    put: (item: Item) => {
      const was = items.get(item.id)
      if (was && (Object.keys(item) as (keyof Item)[]).every((key) => Object.is(was[key], item[key]))) return void (sorted = false)
      items.set(item.id, item)
      change()
    },
    take: (id: string) => {
      items.delete(id)
      change()
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
    list: () => {
      if (!sorted) {
        sorted = true
        const next = [...items.values()].sort((a, b) => (a.button.compareDocumentPosition(b.button) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        if (next.length !== list.length || next.some((item, i) => item !== list[i])) list = next
      }
      return list
    },
  }
}
const NONE: Item[] = []
type Shelf = ReturnType<typeof createShelf>
export const ShelfContext = createContext<{ shelf: Shelf; open: (id: string, event: Event) => void } | null>(null)
/** What a picture that does not come says, on the page and over it. */
const ErrorLabel = createContext<string | undefined>(undefined)

/** The picture on the page that the open one came out of. */
const thumbOf = (item: Item | undefined): HTMLElement | null => item?.button.querySelector('img') ?? item?.button ?? null

// ── The motion ──────────────────────────────────────────────────────────────

/**
 * How a picture is seen, from the place it has on the stage: how far its middle is from there (px), its
 * size (×), what is cut off each side and its corners (px on the screen), and how much of it there is (0–1).
 */
type Pose = Record<'x' | 'y' | 's' | 'top' | 'right' | 'bottom' | 'left' | 'corner' | 'seen', number>
const PLACE: Pose = { x: 0, y: 0, s: 1, top: 0, right: 0, bottom: 0, left: 0, corner: 0, seen: 1 }
const KEYS = Object.keys(PLACE) as (keyof Pose)[]
/** Nearer than this it is there. (A spring's last hundredths take as long as the rest of it.) */
const NEAR = (key: keyof Pose) => (key === 's' ? 0.0008 : key === 'seen' ? 0.01 : 0.2)

type Point = { x: number; y: number }
type Slide = {
  figure: HTMLElement
  picture: HTMLElement
  item: Item
  /** Width over height, as far as it is known. */
  ratio: number
  /** Its middle and its size on the stage. */
  rest: { x: number; y: number; w: number; h: number }
  now: Record<keyof Pose, Spring>
  goal: Pose
  pace: Pace
}
type Does = {
  /** One on, or one back, where there is one. */
  step: (by: 1 | -1) => void
  has: (by: 1 | -1) => boolean
  away: (reason: 'swipe' | 'outside-press', event: Event) => void
  /** A press that is neither a drag nor a double press. */
  tap: (event: PointerEvent, on: 'picture' | 'beside') => void
  /** It has left the page. */
  up: () => void
  /** Whether it is zoomed in. */
  near: (near: boolean) => void
  /** Everything has come to rest. */
  rest: () => void
  /** The picture that was put back is home. */
  home: () => void
  maxZoom: () => number
}

/** Without the engine. */
const BY_CSS = ['transform', 'clip-path', 'opacity'].map((what) => `${what} .28s cubic-bezier(0.2,0.8,0.2,1)`).join()

/** The stage: a row of pictures on a track, one of them in front, which is moved, zoomed and put back by hand. */
function createStage(does: () => Does) {
  const slides = new Map<HTMLElement, Slide>()
  let root: HTMLElement | null = null
  let track: HTMLElement | null = null
  let shade: HTMLElement | null = null
  let size = { w: 0, h: 0 }
  let rtl = 1
  /** Which place on the track is in front, and where the track is on its way there. */
  let front: HTMLElement | null = null
  let slot = 0
  let way: Spring = { x: 0, v: 0 }
  /** How dark it still is (0–1), as the picture is pulled down. */
  let dark: Spring = { x: 1, v: 0 }
  let release: (() => void) | null = null
  let arriving = true
  let leaving = false
  let told = 0
  let landing = 0
  let zoomed = false

  const current = () => (front ? slides.get(front) : undefined)
  const at = (slide: Slide, key: keyof Pose) => slide.now[key].x
  const landed = (slide: Slide): Pose => ({ ...PLACE, corner: slide.rest.w > size.w - 2 ? 0 : CORNER })

  /** As large as there is room for, over its caption. */
  const fit = (slide: Slide) => {
    const { figure, picture } = slide
    const { paddingLeft, paddingRight, paddingTop, paddingBottom, rowGap } = getComputedStyle(figure)
    const caption = figure.querySelector('figcaption')
    const w = figure.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)
    const h = figure.clientHeight - parseFloat(paddingTop) - parseFloat(paddingBottom) - (caption ? caption.offsetHeight + parseFloat(rowGap) : 0)
    if (!(w > 0 && h > 0)) return
    const across = Math.min(w, h * slide.ratio)
    picture.style.width = `${across}px`
    picture.style.height = `${across / slide.ratio}px`
    slide.rest = { x: picture.offsetLeft + across / 2, y: picture.offsetTop + across / slide.ratio / 2, w: across, h: across / slide.ratio }
  }

  /** The same picture as its thumbnail on the page shows it: where, how large, cut how and with which corners. Null where there is none to be seen. */
  const asThumb = (slide: Slide): Pose | null => {
    const thumb = thumbOf(slide.item)
    if (!thumb?.isConnected || !root || thumb.checkVisibility?.() === false) return null
    const box = thumb.getBoundingClientRect()
    const stage = root.getBoundingClientRect()
    if (box.width < 2 || box.height < 2 || box.right <= stage.left || box.left >= stage.right || box.bottom <= stage.top || box.top >= stage.bottom) return null
    const { objectFit, objectPosition } = getComputedStyle(thumb)
    // (Its corners are its own, or the button's, which cuts it.)
    const cornerOf = (el: Element) => {
      const value = getComputedStyle(el).borderTopLeftRadius
      return ((parseFloat(value) || 0) * (value.endsWith('%') ? Math.min(box.width, box.height) : 100)) / 100
    }
    const { ratio, rest } = slide
    const w = /contain|scale-down/.test(objectFit) ? Math.min(box.width, box.height * ratio) : Math.max(box.width, box.height * ratio)
    const h = w / ratio
    const [px, py] = objectPosition.split(' ')
    const along = (value: string | undefined, room: number) => (value?.endsWith('px') ? parseFloat(value) : ((parseFloat(value ?? '50') || 0) / 100) * room)
    const left = box.left + along(px, box.width - w)
    const top = box.top + along(py, box.height - h)
    return {
      x: left + w / 2 - stage.left - rest.x,
      y: top + h / 2 - stage.top - rest.y,
      s: w / rest.w,
      top: Math.max(0, box.top - top),
      left: Math.max(0, box.left - left),
      right: Math.max(0, left + w - box.right),
      bottom: Math.max(0, top + h - box.bottom),
      corner: cornerOf(thumb) || cornerOf(slide.item.button),
      seen: 1,
    }
  }

  // ── What is written ──
  const write = (transition = 'none') => {
    if (!track || !shade) return
    // (Under reduced motion the row fades by its classes, which `none` here would beat.)
    track.style.transition = transition === 'none' && still() ? '' : transition
    track.style.transform = `translateX(${(-way.x * (size.w + GAP) * rtl).toFixed(2)}px)`
    shade.style.setProperty('--glass-lightbox-left', clamp(dark.x).toFixed(3))
    for (const slide of slides.values()) {
      const s = Math.max(0.01, at(slide, 's'))
      const cut = (key: 'top' | 'right' | 'bottom' | 'left' | 'corner') => `${(Math.max(0, at(slide, key)) / s).toFixed(2)}px`
      const { style } = slide.picture
      style.transition = transition
      style.transform = `translate(${at(slide, 'x').toFixed(2)}px, ${at(slide, 'y').toFixed(2)}px) scale(${s.toFixed(5)})`
      style.clipPath = `inset(${cut('top')} ${cut('right')} ${cut('bottom')} ${cut('left')} round ${cut('corner')})`
      style.opacity = clamp(at(slide, 'seen')).toFixed(3)
    }
    if (performance.now() - told > TELL) tell()
  }
  /** The glass over the picture has something else under it. */
  const tell = () => {
    told = performance.now()
    root?.querySelectorAll('[data-glass-host]').forEach((host) => host.dispatchEvent(new Event('glass-measure')))
  }
  /** While it moves it is a layer of its own; at rest it is drawn anew at the size it has, and is sharp. */
  const lift = (on: boolean) => {
    for (const { picture } of slides.values()) picture.style.willChange = on ? 'transform' : ''
    if (track) track.style.willChange = on ? 'transform' : ''
  }

  const land = () => {
    way = { x: slot, v: 0 }
    dark = { x: 1, v: 0 }
    for (const slide of slides.values()) for (const key of KEYS) slide.now[key] = { x: slide.goal[key], v: 0 }
  }
  const rest = () => {
    landing = 0
    lift(false)
    tell()
    does().rest()
    if (leaving) does().home()
  }
  const step = (dt: number) => {
    const by = Math.min(dt, 1 / 30)
    let moving = false
    if (drag?.what !== 'swipe') moving = stepSpring(way, slot, PACE.back, by)
    if (drag?.what !== 'pull' && !leaving) moving = stepSpring(dark, 1, PACE.back, by) || moving
    for (const slide of slides.values()) {
      if (drag && drag.slide === slide && drag.what !== 'swipe') continue
      for (const key of KEYS) {
        const spring = slide.now[key]
        stepSpring(spring, slide.goal[key], slide.pace, by)
        if (Math.abs(spring.x - slide.goal[key]) < NEAR(key) && Math.abs(spring.v) < NEAR(key) * 40) slide.now[key] = { x: slide.goal[key], v: 0 }
        else moving = true
      }
    }
    write()
    if (moving) return true
    release = null
    if (!drag) rest()
    return false
  }
  const run = () => {
    if (still()) {
      release?.()
      release = null
      land()
      write()
      return rest()
    }
    const engine = getGlassEngine()
    if (engine) {
      if (!release) lift(true)
      release ??= engine.drive(step)
      return
    }
    // Without the engine CSS takes it there, from where it is seen now.
    write()
    void track?.offsetWidth
    land()
    write(BY_CSS)
    clearTimeout(landing)
    landing = window.setTimeout(rest, 300)
  }
  const go = (slide: Slide, goal: Pose, pace: Pace) => {
    slide.goal = goal
    slide.pace = pace
    if (slide === current() && !leaving) nearer(goal.s > 1.01)
    run()
  }
  const nearer = (near: boolean) => {
    if (near !== zoomed) does().near((zoomed = near))
  }
  const put = (slide: Slide, pose: Partial<Pose>) => {
    for (const key of KEYS) if (pose[key] !== undefined) slide.now[key] = { x: pose[key], v: 0 }
  }

  // ── Zooming ──
  /** How far it may be moved at a zoom: until its edge meets the stage's. One that is smaller than the stage stays as near its place as there is room. */
  const reach = (slide: Slide, s: number) => {
    const { x, y, w, h } = slide.rest
    const along = (middle: number, length: number, room: number): [number, number] => {
      const [first, last] = [length / 2 - middle, room - middle - length / 2]
      if (length > room) return [last, first]
      const only = clamp(0, first, last)
      return [only, only]
    }
    return { x: along(x, w * s, size.w), y: along(y, h * s, size.h) }
  }
  /** The place it has at a zoom, with what is under `point` (from its middle at rest) staying there. */
  const zoomedAt = (slide: Slide, from: Pick<Pose, 'x' | 'y' | 's'>, s: number, point: Point, held = true): Pose => {
    if (held && s <= 1.01) return landed(slide)
    const x = point.x - ((point.x - from.x) / from.s) * s
    const y = point.y - ((point.y - from.y) / from.s) * s
    const most = reach(slide, s)
    return { ...landed(slide), s, x: held ? clamp(x, ...most.x) : x, y: held ? clamp(y, ...most.y) : y }
  }
  const fromMiddle = (slide: Slide, { x, y }: Point): Point => {
    const box = root?.getBoundingClientRect()
    return { x: x - (box?.left ?? 0) - slide.rest.x, y: y - (box?.top ?? 0) - slide.rest.y }
  }
  const zoom = (s: number, point?: Point, pace: Pace = PACE.fly) => {
    const slide = current()
    if (!slide || slide.item.video || leaving || drag) return
    go(slide, zoomedAt(slide, slide.goal, clamp(s, 1, does().maxZoom()), point ? fromMiddle(slide, point) : { x: 0, y: 0 }), pace)
  }

  // ── A drag ──
  const fingers = new Map<number, Point>()
  let drag: {
    slide: Slide
    what: 'press' | 'swipe' | 'pull' | 'move'
    /** Where everything was as it began, or as a finger came or went. */
    mid: Point
    apart: number
    x: number
    y: number
    s: number
    way: number
  } | null = null
  /** The last tenth of a second of it: how fast it is let go of. */
  let trail: (Point & { t: number })[] = []
  let tapped = { t: -Infinity, x: 0, y: 0 }

  const gather = () => {
    const points = [...fingers.values()]
    const mid = { x: 0, y: 0 }
    for (const point of points) {
      mid.x += point.x / points.length
      mid.y += point.y / points.length
    }
    return { mid, apart: points.length > 1 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0 }
  }
  const grab = (what: NonNullable<typeof drag>['what']) => {
    const slide = current()
    if (!slide) return
    drag = { slide, what, ...gather(), x: at(slide, 'x'), y: at(slide, 'y'), s: at(slide, 's'), way: way.x }
    trail = []
    for (const key of KEYS) slide.now[key].v = 0
  }
  const speed = (t: number): Point => {
    const [first, last] = [trail.find((point) => t - point.t < 100), trail.at(-1)]
    const time = first && last && t - last.t < 80 ? last.t - first.t : 0
    return time > 8 ? { x: ((last!.x - first!.x) / time) * 1000, y: ((last!.y - first!.y) / time) * 1000 } : { x: 0, y: 0 }
  }

  const down = (event: PointerEvent) => {
    const target = event.target as Element
    const slide = current()
    if (!slide || arriving || leaving || event.button !== 0 || fingers.size > 1 || target.closest('figcaption')) return
    // (A player's own controls lie at its foot.)
    const player = target.closest('[data-lightbox-video]')
    if (player && event.clientY > player.getBoundingClientRect().bottom - 72) return
    clearTimeout(waiting)
    spun = null
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    // Caught as it goes by, the track is held at once.
    grab(fingers.size > 1 ? (slide.item.video ? 'press' : 'move') : Math.abs(way.x - slot) > 0.02 ? 'swipe' : 'press')
    // (A press on a player stays the player's, until it is a drag.)
    if (fingers.size > 1 || !player) for (const id of fingers.keys()) hold(id)
    root?.setAttribute('data-held', '')
  }
  const hold = (id: number) => {
    try {
      track?.setPointerCapture(id)
    } catch {
      // (The pointer has left already.)
    }
  }
  const move = (event: PointerEvent) => {
    if (!drag || !fingers.has(event.pointerId)) return
    // (The end of a press can be lost to a player's own controls.)
    if (event.pointerType === 'mouse' && !event.buttons) return up(event)
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    const now = gather()
    const { slide } = drag
    let [dx, dy] = [now.mid.x - drag.mid.x, now.mid.y - drag.mid.y]
    if (drag.what === 'press') {
      const [far, slop] = [Math.hypot(dx, dy), SLOP[event.pointerType === 'touch' ? 'touch' : 'mouse']]
      if (fingers.size > 1 || far < slop) return
      const { mid } = drag
      grab(slide.goal.s > 1.01 ? 'move' : Math.abs(dx) > Math.abs(dy) ? 'swipe' : 'pull')
      hold(event.pointerId)
      // It sets off from there, not with a jump of what it took to begin.
      drag.mid = { x: mid.x + (dx * slop) / far, y: mid.y + (dy * slop) / far }
      ;[dx, dy] = [now.mid.x - drag.mid.x, now.mid.y - drag.mid.y]
    }
    trail.push({ ...now.mid, t: event.timeStamp })
    if (trail.length > 40) trail.shift()
    if (drag.what === 'swipe') {
      const to = drag.way - (dx * rtl) / (size.w + GAP)
      const [first, last] = [does().has(-1) ? slot - 1 : slot, does().has(1) ? slot + 1 : slot]
      const held = clamp(to, Math.min(first, drag.way), Math.max(last, drag.way))
      way = { x: held + rubberBand(to - held, GIVE.page, PULL.resistance), v: 0 }
    } else if (drag.what === 'pull') {
      // It hangs from the point it is held by, and gets smaller; upwards it only gives.
      const by = dy > 0 ? dy : rubberBand(dy, 64, PULL.resistance)
      const share = clamp(by / (size.h * 0.6))
      const s = 1 - PULLED.shrink * share
      const point = fromMiddle(slide, drag.mid)
      put(slide, { s, x: point.x + dx - (point.x - drag.x) * s, y: point.y + by - (point.y - drag.y) * s, corner: Math.max(slide.goal.corner, CORNER * clamp(share * 4)) })
      dark = { x: 1 - PULLED.clear * share, v: 0 }
      root?.toggleAttribute('data-pulled', by > 24)
    } else if (drag.what === 'move') {
      const want = drag.apart && now.apart ? drag.s * (now.apart / drag.apart) : drag.s
      // Past its first or last zoom, and past its edges, it gives a little. (Caught there on its way back, it goes on from where it is.)
      const s = clamp(want, Math.min(1, drag.s), Math.max(does().maxZoom(), drag.s))
      const shown = s * Math.exp(rubberBand(Math.log(want / s), GIVE.zoom, PULL.resistance))
      const [from, to] = [fromMiddle(slide, drag.mid), fromMiddle(slide, now.mid)]
      const free = { x: to.x - ((from.x - drag.x) / drag.s) * shown, y: to.y - ((from.y - drag.y) / drag.s) * shown }
      const most = reach(slide, shown)
      const within = (value: number, was: number, [low, high]: [number, number], room: number) => {
        const held = clamp(value, Math.min(low, was), Math.max(high, was))
        return held + rubberBand(value - held, room * GIVE.move, PULL.resistance)
      }
      put(slide, { s: shown, x: within(free.x, drag.x, most.x, size.w), y: within(free.y, drag.y, most.y, size.h) })
      nearer(shown > 1.01)
    }
    // (Drawn on the engine's frame, with the glass over it.)
    const engine = getGlassEngine()
    if (!engine) return write()
    if (!release) lift(true)
    release ??= engine.drive(step)
  }
  const up = (event: PointerEvent) => {
    if (!drag || !fingers.delete(event.pointerId)) return
    const { slide, what } = drag
    // (A press can still be a player's.)
    if (what !== 'press' && track) ownsTap(track)()
    if (fingers.size) return grab(what === 'press' ? 'press' : 'move')
    const fast = event.type === 'pointercancel' ? { x: 0, y: 0 } : speed(event.timeStamp)
    const [x, y] = [at(slide, 'x'), at(slide, 'y')]
    drag = null
    root?.removeAttribute('data-held')
    root?.removeAttribute('data-pulled')
    if (what === 'press') {
      go(slide, slide.goal, slide.pace)
      if (event.type === 'pointerup') press(slide, event)
    } else if (what === 'swipe') {
      const by = way.x - slot
      way.v = (-fast.x * rtl) / (size.w + GAP)
      const to = Math.abs(fast.x) > TURN.speed ? Math.sign(way.v) : Math.abs(by) > TURN.by ? Math.sign(by) : 0
      run()
      // (Thrown back against the way it was pulled, it only goes back.)
      if ((to === 1 || to === -1) && by * to > -0.02) does().step(to)
    } else if (what === 'pull') {
      slide.now.x.v = fast.x
      slide.now.y.v = fast.y
      const goes = event.type === 'pointerup' && (y > AWAY.by || fast.y > AWAY.speed)
      go(slide, landed(slide), PACE.back)
      if (goes) does().away('swipe', event)
    } else {
      const s = clamp(at(slide, 's'), 1, does().maxZoom())
      const most = reach(slide, s)
      slide.now.x.v = fast.x
      slide.now.y.v = fast.y
      // Thrown, it glides as far as that speed takes it on this spring, and no further than its edge.
      const glide = (value: number, v: number, [low, high]: [number, number]) => clamp(value + (still() ? 0 : v / PACE.back.omega), low, high)
      go(slide, s > 1.01 ? { ...landed(slide), s, x: glide(x, fast.x, most.x), y: glide(y, fast.y, most.y) } : landed(slide), PACE.back)
    }
  }
  /** Let go of where it came down: once it does what a press does, twice it zooms. */
  let waiting = 0
  const press = (slide: Slide, event: PointerEvent) => {
    const point = { x: event.clientX, y: event.clientY }
    const box = slide.picture.getBoundingClientRect()
    const on = point.x >= box.left && point.x <= box.right && point.y >= box.top && point.y <= box.bottom
    const again = event.timeStamp - tapped.t < DOUBLE.ms && Math.hypot(point.x - tapped.x, point.y - tapped.y) < DOUBLE.px
    tapped = again ? { t: -Infinity, x: 0, y: 0 } : { t: event.timeStamp, ...point }
    if (!on) {
      // (It closes, or brings the controls back under the finger.)
      if (track) ownsTap(track)()
      return does().tap(event, 'beside')
    }
    if (slide.item.video) return
    if (!again) return void (waiting = window.setTimeout(() => does().tap(event, 'picture'), DOUBLE.ms))
    const large = slide.picture.querySelector<HTMLImageElement>('img:last-of-type')
    zoom(slide.goal.s > 1.01 ? 1 : clamp((large?.naturalWidth ?? 0) / slide.rest.w, DOUBLE.zoom, does().maxZoom()), point)
  }

  // ── The wheel ──
  let spun: { raw: number } | null = null
  let swept = 0
  let resting = 0
  const wheel = (event: WheelEvent) => {
    const slide = current()
    if (!slide || (event.target as Element).closest('[data-lightbox-strip], figcaption')) return
    event.preventDefault()
    if (arriving || leaving || drag) return
    const unit = event.deltaMode === 1 ? 16 : 1
    const [dx, dy] = [event.deltaX * unit, event.deltaY * unit]
    clearTimeout(resting)
    if (!event.ctrlKey && Math.abs(dx) > Math.abs(dy)) {
      if (slide.goal.s > 1.01) shift(-dx, 0, PACE.follow)
      else {
        // One sweep of a trackpad is one picture, however long it glides on.
        const was = swept
        swept += dx
        if (Math.abs(was) < WHEEL.sweep && Math.abs(swept) >= WHEEL.sweep) does().step(swept * rtl > 0 ? 1 : -1)
      }
      resting = window.setTimeout(() => (swept = 0), WHEEL.rest)
      return
    }
    pinch(slide, { x: event.clientX, y: event.clientY }, (raw) => raw - dy * (event.ctrlKey ? WHEEL.pinch : WHEEL.zoom))
    resting = window.setTimeout(unpinch, WHEEL.rest)
  }
  /** Zoomed from a control that says how much, not where: past its ends it gives, and comes back once that rests. */
  const pinch = (slide: Slide, point: Point, by: (raw: number) => number) => {
    if (slide.item.video) return
    const most = Math.log(does().maxZoom())
    spun ??= { raw: Math.log(slide.goal.s) }
    spun.raw = clamp(by(spun.raw), -1, most + 1)
    const held = clamp(spun.raw, 0, most)
    const s = Math.exp(held + rubberBand(spun.raw - held, GIVE.zoom / 2, PULL.resistance))
    go(slide, zoomedAt(slide, slide.goal, s, fromMiddle(slide, point), s > 1), PACE.follow)
  }
  const unpinch = () => {
    if (!spun) return
    spun = null
    const slide = current()
    if (slide) zoom(slide.goal.s, undefined, PACE.back)
  }
  // Safari on a Mac tells of a trackpad's pinch in events of its own.
  type Gesture = UIEvent & { scale: number; clientX: number; clientY: number }
  let began = 0
  const gesture = (event: Event) => {
    const slide = current()
    event.preventDefault()
    if (!slide || fingers.size || arriving || leaving) return
    if (event.type === 'gesturestart') began = Math.log(slide.goal.s)
    else if (event.type === 'gestureend') unpinch()
    else pinch(slide, { x: (event as Gesture).clientX, y: (event as Gesture).clientY }, () => began + Math.log((event as Gesture).scale))
  }

  /** A zoomed picture, moved over the stage. */
  const shift = (dx: number, dy: number, pace: Pace = PACE.back) => {
    const slide = current()
    if (!slide || leaving || drag) return
    const { goal } = slide
    const most = reach(slide, goal.s)
    go(slide, { ...goal, x: clamp(goal.x + dx, ...most.x), y: clamp(goal.y + dy, ...most.y) }, pace)
  }

  const arrive = () => {
    const slide = current()
    if (!slide || !slide.rest.w) return
    arriving = false
    const from = still() ? null : asThumb(slide)
    put(slide, from ?? { ...landed(slide), ...(still() ? null : { s: 0.92, seen: 0 }) })
    go(slide, landed(slide), PACE.fly)
    does().up()
  }
  const measure = () => {
    if (!root || !root.clientWidth) return
    const first = !size.w
    size = { w: root.clientWidth, h: root.clientHeight }
    for (const slide of slides.values()) {
      const { x, w } = slide.rest
      fit(slide)
      // (On its way it stays where it is seen: the window gets wider as it opens, where a scroll bar goes.)
      if (first || arriving || drag || !release || !w) continue
      slide.now.x.x += x - slide.rest.x
      slide.now.s.x *= w / slide.rest.w
    }
    if (arriving) return arrive()
    if (first) return
    // (Turned round, or a caption that has grown: at once.)
    for (const slide of slides.values()) {
      const { goal } = slide
      const most = reach(slide, goal.s)
      if (!leaving) slide.goal = goal.s > 1.01 ? { ...goal, x: clamp(goal.x, ...most.x), y: clamp(goal.y, ...most.y) } : landed(slide)
    }
    if (release || drag) return write()
    land()
    write(landing ? BY_CSS : undefined)
    tell()
  }

  let watch: ResizeObserver | null = null
  return {
    mount: (stage: HTMLElement, row: HTMLElement, ground: HTMLElement) => {
      root = stage
      track = row
      ownsTap(row)
      shade = ground
      rtl = getComputedStyle(stage).direction === 'rtl' ? -1 : 1
      size = { w: 0, h: 0 }
      watch = new ResizeObserver(measure)
      watch.observe(stage)
      for (const { figure } of slides.values()) watch.observe(figure.querySelector('figcaption') ?? figure)
      const listen = [
        [row, 'pointerdown', down],
        [row, 'pointermove', move],
        [row, 'pointerup', up],
        [row, 'pointercancel', up],
        [stage, 'wheel', wheel],
        ...['gesturestart', 'gesturechange', 'gestureend'].map((type) => [stage, type, gesture] as const),
      ] as [HTMLElement, string, EventListener][]
      for (const [el, type, listener] of listen) el.addEventListener(type, listener, { passive: false })
      return () => {
        for (const [el, type, listener] of listen) el.removeEventListener(type, listener)
        watch?.disconnect()
        watch = null
        release?.()
        release = null
        for (const timer of [waiting, resting, landing]) clearTimeout(timer)
        fingers.clear()
        drag = null
        root = track = shade = null
      }
    },
    add: (figure: HTMLElement, picture: HTMLElement, item: Item, ratio: number) => {
      const slide: Slide = { figure, picture, item, ratio, rest: { x: 0, y: 0, w: 0, h: 0 }, now: Object.fromEntries(KEYS.map((key) => [key, { x: PLACE[key], v: 0 }])) as Slide['now'], goal: PLACE, pace: PACE.back }
      slides.set(figure, slide)
      const caption = figure.querySelector('figcaption')
      if (caption) watch?.observe(caption)
      if (size.w) {
        fit(slide)
        slide.goal = landed(slide)
        put(slide, slide.goal)
        write(release ? 'none' : track?.style.transition)
      }
      return () => {
        if (caption) watch?.unobserve(caption)
        slides.delete(figure)
        if (drag?.slide === slide) {
          drag = null
          fingers.clear()
        }
      }
    },
    /** What it is has changed, or its shape is known now. */
    set: (figure: HTMLElement, item: Item, ratio: number) => {
      const slide = slides.get(figure)
      if (!slide) return
      slide.item = item
      if (Math.abs(slide.ratio - ratio) < 0.002) return
      slide.ratio = ratio
      measure()
    },
    /** Another picture in front. The one that was there goes back to its place as it leaves. */
    turn: (figure: HTMLElement, to: number) => {
      const was = current()
      front = figure
      slot = to
      if (!size.w || arriving || was?.figure === figure) {
        if (arriving) way = { x: to, v: 0 }
        return
      }
      fingers.clear()
      drag = null
      root?.removeAttribute('data-held')
      root?.removeAttribute('data-pulled')
      if (was) go(was, landed(was), PACE.back)
      const slide = current()
      if (slide) go(slide, landed(slide), PACE.back)
    },
    /** Closed: home to its thumbnail, or, where that is not to be seen, it sinks away. */
    leave: () => {
      const slide = current()
      leaving = true
      clearTimeout(waiting)
      fingers.clear()
      drag = null
      if (!slide?.rest.w || still()) return
      go(slide, asThumb(slide) ?? { ...slide.goal, s: slide.goal.s * 0.97, seen: 0 }, PACE.home)
    },
    /** Opened again on its way home: it turns round from where it is. */
    stay: () => {
      if (!leaving) return
      leaving = false
      const slide = current()
      if (slide) go(slide, landed(slide), PACE.fly)
    },
    zoom: (by: number) => {
      const slide = current()
      if (slide) zoom(by ? slide.goal.s * by : 1)
    },
    shift,
    rtl: () => rtl,
  }
}
type Stage = ReturnType<typeof createStage>

// ── What opens over the page ────────────────────────────────────────────────

/** White on the dark, and its room: the bar above, the strip below, the two buttons beside. A low screen keeps only the sides. */
const FIGURE =
  'absolute inset-y-0 flex w-full flex-col items-center justify-center gap-4 px-0 pt-20 sm:px-20 [@media(max-height:30rem)]:gap-2 [@media(max-height:30rem)]:px-20 [@media(max-height:30rem)]:py-4'
/** Where the controls are not, nothing takes a press but the picture under them. */
const BAR = 'pointer-events-none absolute flex items-center *:pointer-events-auto'
/** A round button over a picture. (Before its glass draws, and without it, it is a dark one: white marks read on any picture.) */
const DISC = `${BUTTON_SQUARE.lg} not-data-[glass-ready]:border-white/20! not-data-[glass-ready]:bg-black/45! not-data-[glass-ready]:text-white!`

type SlideProps = { stage: Stage; item: Item; at: number; front: boolean; landed: boolean; strip: boolean; loadingLabel: string; errorLabel: string; hold: (figure: HTMLElement | null) => void }

/** One picture in its place on the track, with its caption under it. */
function SlideView({ stage, item, at, front, landed, strip, loadingLabel, errorLabel, hold }: SlideProps) {
  const figure = useRef<HTMLElement>(null)
  const picture = useRef<HTMLDivElement>(null)
  const large = useRef<HTMLImageElement>(null)
  const { src, alt, thumbnail = src, caption, width, height, video } = item
  const [came, setCame] = useState<{ src: string; ratio: number } | null>(null)
  const [failed, setFailed] = useState('')
  const there = came?.src === src
  const look = () => {
    const { naturalWidth: w, naturalHeight: h } = large.current ?? {}
    if (w && h) setCame({ src, ratio: w / h })
  }
  const shape = () => {
    const thumb = thumbOf(item)
    const seen = thumb instanceof HTMLImageElement && thumb.naturalWidth ? thumb.naturalWidth / thumb.naturalHeight : 0
    return (there && came.ratio) || (width && height ? width / height : 0) || seen || 1.5
  }
  const latest = useRef({ item, shape })
  latest.current = { item, shape }

  const captioned = !!caption
  useLayoutEffect(() => {
    if (figure.current && picture.current) return stage.add(figure.current, picture.current, latest.current.item, latest.current.shape())
  }, [stage, captioned])
  useLayoutEffect(() => {
    if (large.current?.complete) look()
  }, [src])
  useLayoutEffect(() => {
    if (figure.current) stage.set(figure.current, latest.current.item, latest.current.shape())
  }, [stage, item, came])
  useLayoutEffect(() => {
    if (!front) return
    hold(figure.current)
  }, [front, hold])

  return (
    <figure ref={figure} inert={!front} className={`${FIGURE} ${strip ? 'pb-24' : 'pb-8'}`} style={{ insetInlineStart: `calc(${at} * (100% + ${GAP}px))` }}>
      {/* (Not to be seen until it is where it sets off from.) */}
      <div ref={picture} style={{ opacity: 0 }} className="relative shrink-0 select-none [-webkit-user-drag:none]">
        {failed === src ? (
          <div className="grid size-full place-items-center bg-current/10">
            <GlassEmptyState kind="error" size="sm" title={errorLabel} />
          </div>
        ) : (
          <>
            {/* The file the page has already stands in for the large one until that is here. */}
            {thumbnail !== src && <img src={thumbnail} alt="" decoding="sync" draggable={false} className="absolute inset-0 size-full object-cover" />}
            <img
              ref={large}
              src={src}
              alt={video && front && landed ? '' : alt}
              decoding={thumbnail === src ? 'sync' : 'async'}
              draggable={false}
              onLoad={look}
              onError={() => setFailed(src)}
              className={`absolute inset-0 size-full object-cover ${thumbnail === src ? '' : `transition-opacity duration-200 ${there ? '' : 'opacity-0'}`}`}
            />
            {!there && front && landed && <GlassSpinner delay={400} size="lg" label={loadingLabel} className="absolute! inset-0 m-auto w-fit drop-shadow-md" />}
            {video && front && landed && (
              <div data-lightbox-video="" className="absolute inset-0 transition-opacity duration-200 *:size-full *:rounded-none! *:object-contain starting:opacity-0 group-data-[ending-style]/lightbox:**:animate-none!">
                {video}
              </div>
            )}
          </>
        )}
      </div>
      {caption && (
        <figcaption dir="auto" className="max-h-[20dvh] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-full max-w-xl shrink-0 cursor-auto touch-pan-y overflow-y-auto overscroll-contain px-6 text-center text-[15px] leading-6 text-pretty wrap-anywhere transition-opacity duration-200 select-text group-data-[near]/stage:opacity-0 group-data-[pulled]/stage:opacity-0 group-data-[ending-style]/lightbox:opacity-0 group-data-[starting-style]/lightbox:opacity-0">
          {caption}
        </figcaption>
      )}
      {caption && <GlassScrollBar />}
    </figure>
  )
}

type ViewerProps = Required<Pick<GlassLightboxProps, 'maxZoom' | 'strip' | 'countLabel' | 'closeLabel' | 'previousLabel' | 'nextLabel' | 'loadingLabel' | 'errorLabel'>> &
  Pick<GlassLightboxProps, 'actions'> & {
    items: Item[]
    index: number
    setIndex: (index: number) => void
    open: boolean
    away: (reason: 'swipe' | 'outside-press' | 'close-press', event: Event) => void
    /** What the dialog's keys are told to. */
    keys: { current: (event: KeyboardEvent) => void }
  }

function Viewer({ items, index, setIndex, open, away, keys, maxZoom, strip, actions, countLabel, closeLabel, previousLabel, nextLabel, loadingLabel, errorLabel }: ViewerProps) {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const shade = useRef<HTMLDivElement>(null)
  /** What the dialog waits for as it closes: it is over when the picture is home. */
  const wait = useRef<HTMLSpanElement>(null)
  const controls = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const item = items[index]
  const count = items.length

  // ── Which pictures are there ──
  // Each has a place on the track that it keeps. The one in front moves on by one place, however far away
  // the next is, and what it leaves stays until all is still.
  const [place, setPlace] = useState({ slot: 0, index, id: item.id, kept: [] as { slot: number; item: Item }[] })
  const [landed, setLanded] = useState(false)
  let { slot, kept } = place
  if (place.id !== item.id || place.index !== index) {
    if (place.id !== item.id) {
      const old = items.find(({ id }) => id === place.id)
      kept = [...kept.filter((one) => Math.abs(one.slot - slot) < 4), ...(old ? [{ slot, item: old }] : [])]
      slot += index < place.index ? -1 : 1
    }
    setPlace({ slot, index, id: item.id, kept })
  }
  const shown = new Map(kept.map((one) => [one.slot, one.item]))
  for (const by of landed ? [-1, 1] : []) if (items[index + by] && !shown.has(slot + by)) shown.set(slot + by, items[index + by])
  shown.set(slot, item)

  // ── The controls go after a while in which nothing moves ──
  const [quiet, setQuiet] = useState(false)
  const timer = useRef(0)
  const wake = () => {
    setQuiet(false)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const hover = matchMedia('(hover: hover)').matches ? ', button:hover, a:hover' : ''
      if (controls.current?.querySelector(`:focus-visible, [aria-expanded=true]${hover}`)) wake()
      else setQuiet(true)
    }, STILL)
  }
  const pointer = useRef('')
  useEffect(() => {
    wake()
    return () => clearTimeout(timer.current)
  }, [])

  // ── The motion ──
  const [up, setUp] = useState(false)
  const [near, setNear] = useState(false)
  const has = (by: 1 | -1) => !!items[index + by]
  const step = (by: 1 | -1) => has(by) && setIndex(index + by)
  const latest = useRef({ step, has, away, quiet, wake, maxZoom })
  latest.current = { step, has, away, quiet, wake, maxZoom }
  const [stage] = useState(() =>
    createStage(() => ({
      step: (by) => latest.current.step(by),
      has: (by) => latest.current.has(by),
      away: (reason, event) => latest.current.away(reason, event),
      // A finger that taps brings the controls back, or sends them away; beside the picture it puts it back.
      tap: (event, on) => {
        const { quiet, wake, away } = latest.current
        if (event.pointerType === 'touch' && quiet) wake()
        else if (on === 'beside') away('outside-press', event)
        else if (event.pointerType === 'touch') setQuiet(true)
      },
      up: () => setUp(true),
      home: () => wait.current?.getAnimations().forEach((move) => move.finish()),
      near: setNear,
      rest: () => {
        setLanded(true)
        setPlace((was) => (was.kept.length ? { ...was, kept: [] } : was))
      },
      maxZoom: () => Math.max(1, latest.current.maxZoom),
    })),
  )
  useLayoutEffect(() => {
    if (root.current && track.current && shade.current) return stage.mount(root.current, track.current, shade.current)
  }, [stage])
  const front = useRef<HTMLElement>(null)
  const [hold] = useState(() => (figure: HTMLElement | null) => void (front.current = figure))
  useLayoutEffect(() => {
    if (open) stage.stay()
    else stage.leave()
  }, [stage, open])
  useLayoutEffect(() => {
    if (!front.current) return
    stage.turn(front.current, slot)
    // (The focus was in a player that has gone with its picture: the keys go on from here.)
    if (landed && document.activeElement === document.body) root.current?.closest<HTMLElement>('[role=dialog]')?.focus({ preventScroll: true })
  }, [stage, slot, item.id])

  // While it is up here it is not on the page: its place there is empty, and is brought into view behind the dark.
  useLayoutEffect(() => {
    const thumb = thumbOf(item)
    if (!up || !thumb || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const was = thumb.style.visibility
    thumb.style.visibility = 'hidden'
    const { top, bottom, left, right } = thumb.getBoundingClientRect()
    let away = bottom < 0 || top > innerHeight || right < 0 || left > innerWidth
    // (Or in a box that scrolls: a carousel, a strip.)
    for (let box = thumb.parentElement; box && box !== document.body && !away; box = box.parentElement) {
      if (getComputedStyle(box).overflowX === 'visible') continue
      const cut = box.getBoundingClientRect()
      const [x, y] = [(left + right) / 2, (top + bottom) / 2]
      away = x < cut.left || x > cut.right || y < cut.top || y > cut.bottom
    }
    if (away) thumb.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' })
    return () => void (thumb.style.visibility = was)
  }, [item.button, up])

  // The strip keeps the one in front in its middle, and the focus on it if it was there.
  useLayoutEffect(() => {
    const el = row.current
    const button = el?.children[index] as HTMLElement | undefined
    if (!el || !button) return
    if (el.contains(document.activeElement)) button.focus({ preventScroll: true })
    const left = button.offsetLeft - (el.clientWidth - button.offsetWidth) / 2
    const near = Math.abs(left - el.scrollLeft) < el.clientWidth
    el.scrollTo({ left, behavior: landed && near && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' })
  }, [index, strip, count, landed])

  keys.current = (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || (event.target as Element).closest('[data-lightbox-video], input, textarea, select')) return
    wake()
    const { key } = event
    const by = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0
    const down = key === 'ArrowDown' ? 1 : key === 'ArrowUp' ? -1 : 0
    if (near && (by || down)) stage.shift(-by * KEY.move, -down * KEY.move)
    else if (by) step((by * stage.rtl()) as 1 | -1)
    else if (key === 'PageDown' || key === 'PageUp') step(key === 'PageDown' ? 1 : -1)
    else if (key === 'Home' || key === 'End') setIndex(key === 'Home' ? 0 : count - 1)
    else if (key === '+' || key === '=') stage.zoom(KEY.zoom)
    else if (key === '-' || key === '_') stage.zoom(1 / KEY.zoom)
    else if (key === '0') stage.zoom(0)
    else return
    event.preventDefault()
  }

  const fade = `transition-opacity duration-200 ease-out group-data-[pulled]/stage:opacity-0 group-data-[starting-style]/lightbox:opacity-0 group-data-[ending-style]/lightbox:opacity-0 group-data-[ending-style]/lightbox:duration-150 ${quiet ? 'pointer-events-none opacity-0 *:pointer-events-none!' : ''}`
  const disc = (label: string, by: 1 | -1) => (
    <GlassButton
      size="lg"
      backdrop={ROOT}
      aria-label={label}
      aria-disabled={!has(by) || undefined}
      onClick={() => step(by)}
      className={`${DISC} absolute! top-1/2 -mt-6 ${by < 0 ? 'start-4' : 'end-4'}`}
    >
      <Glyph name={by < 0 ? 'chevron-left' : 'chevron-right'} />
    </GlassButton>
  )
  return (
    <div
      ref={root}
      data-glass-lightbox=""
      data-near={near ? '' : undefined}
      onPointerMove={(event: ReactPointerEvent) => {
        // (A browser tells of a pointer that has not moved, when something moves under it.)
        const at = `${event.clientX}|${event.clientY}`
        if (event.pointerType !== 'touch' && at !== pointer.current) wake()
        pointer.current = at
      }}
      onFocus={(event) => controls.current?.contains(event.target) && wake()}
      // (All but clear, and there for the glass: about what the page is under the dark. It takes its tone from the colour it stands on.)
      className={`group/stage absolute inset-0 overflow-hidden bg-neutral-700/1 text-white dark:bg-neutral-950/1 ${quiet ? 'cursor-none' : ''}`}
    >
      {/* (Nothing to be seen. UI SDK takes the dialog away once whatever moves in it is done, and does not know of the flight, which is the engine's: this goes on until that is at rest, and is then ended.) Two seconds are the most a slow machine is given. */}
      <span ref={wait} aria-hidden className="pointer-events-none absolute size-0 transition-opacity duration-2000 group-data-[ending-style]/lightbox:opacity-0 motion-reduce:transition-none" />
      {/* (One element for the dark and the blur: under a parent that fades there would be no page to blur.) 300 ms, for the dark lies behind the flight and goes with it; Dialog's 200 would leave the picture flying home over a bright page. (Under reduced motion there is no flight: 200 and 150, with the picture.) */}
      <div ref={shade} data-glass-skip="" className="absolute inset-0 bg-[rgb(0_0_0/calc(var(--glass-lightbox-dim)*var(--glass-lightbox-left,1)))] backdrop-blur-xl transition-opacity duration-300 ease-out group-data-[ending-style]/lightbox:opacity-0 group-data-[starting-style]/lightbox:opacity-0 motion-reduce:duration-200 motion-reduce:group-data-[ending-style]/lightbox:duration-150" />
      <div ref={track} className={`absolute inset-0 touch-none motion-reduce:transition-opacity motion-reduce:duration-200 motion-reduce:ease-out motion-reduce:group-data-[ending-style]/lightbox:duration-150 motion-reduce:group-data-[ending-style]/lightbox:opacity-0 motion-reduce:group-data-[starting-style]/lightbox:opacity-0 ${near && !quiet ? 'cursor-grab in-data-[held]:cursor-grabbing' : ''}`}>
        {[...shown].map(([at, one]) => (
          <SlideView key={`${at}:${one.id}`} stage={stage} item={one} at={at} front={at === slot} landed={landed} strip={strip && count > 1} loadingLabel={loadingLabel} errorLabel={errorLabel} hold={hold} />
        ))}
      </div>
      <div ref={controls}>
        <div className={`${BAR} inset-x-0 top-0 gap-2 p-4 pt-[max(1rem,env(safe-area-inset-top))] ${fade}`}>
          <span dir="auto" className="mr-auto text-sm font-medium tabular-nums rtl:mr-0 rtl:ml-auto transition-opacity duration-200 group-data-[near]/stage:opacity-0">{count > 1 && countLabel(index + 1, count)}</span>
          {typeof actions === 'function' ? actions({ src: item.src, alt: item.alt, index }) : actions}
          <GlassButton size="lg" backdrop={ROOT} aria-label={closeLabel} onClick={(event) => away('close-press', event.nativeEvent)} className={DISC}>
            <Glyph name="close" />
          </GlassButton>
        </div>
        {count > 1 && (
          <div className={`${BAR} inset-0 ${fade}`}>
            {disc(previousLabel, -1)}
            {disc(nextLabel, 1)}
          </div>
        )}
        {strip && count > 1 && (
          <div className={`${BAR} inset-x-0 bottom-0 justify-center pb-[max(1rem,env(safe-area-inset-bottom))] group-data-[near]/stage:opacity-0 [@media(max-height:30rem)]:hidden ${fade}`}>
            <div ref={row} data-lightbox-strip="" className="relative flex max-w-full gap-2 overflow-x-auto overscroll-x-contain px-4 py-1 [scrollbar-width:none]">
              {/* Each button is a picture, with nothing of a button's to be seen. */}
              {items.map(({ id, src, thumbnail = src, alt }, i) => (
                <button
                  key={id}
                  type="button"
                  aria-label={alt || countLabel(i + 1, count)}
                  aria-current={i === index || undefined}
                  tabIndex={i === index ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={`size-11 shrink-0 cursor-pointer overflow-hidden rounded-[10px] opacity-60 hover:opacity-100 ${PRESS} transition-[opacity,scale]! aria-current:opacity-100 aria-current:not-focus-visible:outline-2 aria-current:not-focus-visible:outline-offset-2 aria-current:not-focus-visible:outline-white aria-current:not-focus-visible:outline-solid ${FOCUS}`}
                >
                  <GlassImage src={thumbnail} alt="" loading="lazy" placeholder="transparent" errorLabel={errorLabel} draggable={false} className="has-[>div]:bg-white/10 [&>div]:text-white!" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <span role="status" className="sr-only">
        {count > 1 ? `${countLabel(index + 1, count)}: ${item.alt}` : item.alt}
      </span>
    </div>
  )
}

export function GlassLightbox({
  children,
  open,
  defaultOpen,
  onOpenChange,
  index: ownIndex,
  defaultIndex = 0,
  onIndexChange,
  maxZoom = 4,
  dim = 0.72,
  strip = true,
  actions,
  label = 'Pictures',
  countLabel = (position, count) => `${position} of ${count}`,
  closeLabel = 'Close',
  previousLabel = 'Previous',
  nextLabel = 'Next',
  loadingLabel = 'Loading',
  errorLabel = 'This picture cannot be shown',
  className = '',
}: GlassLightboxProps) {
  useFullWindow()
  const [shelf] = useState(createShelf)
  const pane = useGoesAlong({ open, defaultOpen, onOpenChange }, createDialogController)
  const control = pane.controller
  const items = useSyncExternalStore(shelf.subscribe, shelf.list, () => NONE)
  const [asked, setIndex] = useValue(ownIndex, defaultIndex, onIndexChange)
  const index = clamp(Math.round(asked) || 0, 0, Math.max(0, items.length - 1))
  const keys = useRef<(event: KeyboardEvent) => void>(() => {})
  const latest = useRef(setIndex)
  latest.current = setIndex
  // The last of its pictures has gone while it was open: nothing is left to look at, and the page is given back.
  const had = useRef(false)
  useEffect(() => {
    if (had.current && !items.length) void control.close()
    had.current = items.length > 0
  }, [items.length, control])
  const [context] = useState(() => ({
    shelf,
    open: (id: string, event: Event) => {
      const at = shelf.list().findIndex((item) => item.id === id)
      if (at < 0) return
      latest.current(at)
      void control.open({ reason: 'trigger-press', event })
    },
  }))
  return (
    <ShelfContext.Provider value={context}>
      <ErrorLabel.Provider value={errorLabel}>{children}</ErrorLabel.Provider>
      <Dialog {...pane} onOpenChange={heedless(pane.onOpenChange)}>
        <DialogContent
          // The glass of the page behind it does not picture it.
          data-glass-skip=""
          aria-label={label}
          initialFocus="content"
          // The one it was browsed to is the one that flies home.
          finalFocus={() => items[index]?.button}
          onKeyDown={(event) => keys.current(event)}
          className={`group/lightbox fixed inset-0 m-0 size-auto max-h-none max-w-none border-0 bg-transparent p-0 outline-none ${className}`}
          style={{ '--glass-lightbox-dim': `${clamp(dim) * 100}%` } as CSSProperties}
          render={(props, state) => (
            <div {...props}>
              {items.length > 0 && (
                <Viewer
                  items={items}
                  index={index}
                  setIndex={setIndex}
                  open={state.open}
                  away={(reason, event) => void control.close({ reason, event })}
                  keys={keys}
                  {...{ maxZoom, strip, actions, countLabel, closeLabel, previousLabel, nextLabel, loadingLabel, errorLabel }}
                />
              )}
            </div>
          )}
        />
      </Dialog>
    </ShelfContext.Provider>
  )
}

/** A picture on the page: a button that opens it. */
export function GlassLightboxImage({ src, alt, thumbnail, caption, width, height, video, children, className = '', onClick, ref, ...rest }: GlassLightboxImageProps) {
  const context = useContext(ShelfContext)
  if (!context) throw new Error('GlassLightboxImage must be used inside <GlassLightbox>.')
  const { shelf, open } = context
  const errorLabel = useContext(ErrorLabel)
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  // (Yours, a tooltip's, beside the one the shelf needs.)
  const hold = useCallback(
    (el: HTMLButtonElement | null) => {
      button.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  useLayoutEffect(() => {
    if (button.current) shelf.put({ id, button: button.current, src, alt, thumbnail, caption, width, height, video })
  })
  useLayoutEffect(() => () => shelf.take(id), [shelf, id])
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-2xl'
  return (
    // The button is the picture itself, with its own corners.
    <button
      ref={hold}
      type="button"
      aria-haspopup="dialog"
      aria-label={children ? alt || undefined : undefined}
      className={`[:where(&)]:relative block cursor-zoom-in overflow-hidden select-none disabled:cursor-default disabled:opacity-40 ${PRESS} ${FOCUS} ${corners} ${className}`}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) open(id, event.nativeEvent)
      }}
      {...rest}
    >
      {/* (Not a bare `<img>`: one that does not come says so, where a browser has a torn picture. It then has a quiet ground, to be seen as a tile of its row; nothing waits in its place.) */}
      {children ?? <GlassImage src={thumbnail ?? src} alt={alt} placeholder="transparent" errorLabel={errorLabel} draggable={false} className="rounded-[inherit] has-[>div]:bg-current/5" />}
      {video && (
        <span aria-hidden className="absolute inset-0 m-auto grid size-11 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md">
          <Glyph name="play" className="size-5 translate-x-px" />
        </span>
      )}
    </button>
  )
}

/** A round button of the kit's glass, over the picture: a download, a share. With `asChild` it is your link. */
export function GlassLightboxAction({ label, className = '', ...rest }: GlassLightboxActionProps) {
  return <GlassButton size="lg" backdrop={ROOT} aria-label={label} className={`${DISC} ${className}`} {...rest} />
}

export default GlassLightbox
