'use client'

// GlassFloatingWindow — a small window that stays over the page while you go on working in it: an
// inspector, a call, a picture that goes on playing. The page is not dimmed and stays in use.
//
//   <GlassFloatingWindow title="Layer" corner="top-end" storageKey="inspector">
//     <Inspector />
//   </GlassFloatingWindow>
//
// Drag it by its title bar: let go of, it glides on and stops at the edge of the screen, or, with `snap`,
// goes to the nearest corner. Its edges size it. The minus folds it into a pill in its own corner; a press
// on the pill opens it again. It is never past the edge of the screen, whatever becomes of the screen, and
// of several the one in use is in front. `storageKey` remembers where it was, how large, and whether it was
// folded. On a narrow screen it stands at the foot as a sheet does, and is pulled down to fold it.
// From the keyboard, on the title bar: the arrow keys move it, with Shift they size it, Enter takes it to
// the next corner. Escape in the window closes it, and so does a `<form method="dialog">` in it once it is valid.
// It takes no focus when it opens; what has to be answered is a GlassDialog. `inline` keeps it inside the
// positioned box around it (an editor's canvas, an app preview) instead of the screen.
//
// UI SDK has no such part: the behaviour is written here, and moves on the engine's springs. The pane is
// Dialog's glass, which needs UI SDK's packages. Under reduced motion it is in its new place at once.
// Without WebGL2 it is a plain frosted panel, and moves the same.
// COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { PULL, SPRINGS, clamp, getGlassEngine, rubberBand, stepSpring, type Spring } from './engine'
import { GlassCard, type GlassCardProps } from './glass-card'
import { PANE_GLASS, PANE_SHADOW, usePaneGlass } from './glass-dialog'
import { FOCUS_INSIDE, Glyph, ownsTap, PANES, POP, openedOver, SLIDE, still, Going, useAsOpen, useHold, useOpenAlong, usePageBody, useValue } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type GlassWindowCorner = 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'

export type GlassFloatingWindowProps = {
  children?: ReactNode
  /** What it is, in a word or two: it names the window, and the pill it folds into. */
  title: ReactNode
  /** An icon element before the title. */
  icon?: ReactNode
  /** Whether it is there: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether it is there at first. Default true. */
  defaultOpen?: boolean
  /** Runs with `false` when it is closed, with its button or Escape. */
  onOpenChange?: (open: boolean) => void
  /** Whether it is folded into its pill: yours to keep, with `onMinimizedChange`. */
  minimized?: boolean
  /** Whether it is folded at first. Default false. */
  defaultMinimized?: boolean
  /** Runs when it is folded into its pill, and when it opens out of it. */
  onMinimizedChange?: (minimized: boolean) => void
  /** Where it stands at first. Default `bottom-end`. */
  corner?: GlassWindowCorner
  /** Let go of, it goes to the nearest corner. Default false: it stays where it glides to. */
  snap?: boolean
  /** Whether its edges can be pulled. Default true. */
  resizable?: boolean
  /** Its width at first, in px. Default 320. */
  width?: number
  /** Its height at first, in px. Default: as tall as what it holds. */
  height?: number
  /** The narrowest it can be pulled, in px. Default 220. */
  minWidth?: number
  /** The lowest it can be pulled, in px. Default 140. */
  minHeight?: number
  /** Remembers its place, its size and whether it is folded, in this browser, under this name. */
  storageKey?: string
  /** Keeps it inside the positioned box around it instead of over the page. Default false. */
  inline?: boolean
  /** What a screen reader says for the title bar, before the title. Write it in the page's language. Default `Move`. */
  moveLabel?: string
  /** How to move it by keys, read out after that. Default `Arrow keys move it, with Shift they size it. Enter takes it to the next corner.` */
  moveHint?: string
  /** The button that folds it. Default `Minimize`. */
  minimizeLabel?: string
  /** The button that closes it. Default `Close`. */
  closeLabel?: string
  /** On the window: its layer (`z-*`; 50 and up by default, the one in use on top). (Its corners are its own: they go over into the pill's.) */
  className?: string
  /** On what holds your content: its padding (`p-0` for a picture that fills it). */
  bodyClassName?: string
} & Pick<GlassCardProps, 'tint' | 'blur' | 'optics'> &
  Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'className'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** How far it keeps from the edges (px), and the same on a narrow screen, which is one under `narrow`: there it stands at the foot, and takes `most` of the height. */
const EDGE = { wide: 16, tight: 8 }
const DOCK = { narrow: 480, most: 0.7 }
/** The pill: how tall, how wide at most, and the space between the pills of a narrow screen (px). The window's own corners. */
const PILL = { h: 44, most: 260, gap: 8 }
const CORNER = 24
/** From place to place it goes as a sheet does, damped so that it lands about 1% past; a size that follows its content never swings; thrown, it glides. */
const PACE = {
  land: { omega: SPRINGS.press.omega, zeta: 0.82 },
  grow: { omega: Math.sqrt(545), zeta: 1 },
  glide: { omega: 7, zeta: 1 },
}
type Pace = { omega: number; zeta: number }
/** A throw to a corner is aimed this far ahead (seconds of its speed). A sheet folds when it is pulled down by this share of its height, or thrown this fast (px/s). */
const THROW = { ahead: 0.22, down: 0.3, speed: 500 }
/** A key's step (px). */
const STEP = 16
/** It pictures this much more of the page than lies behind it, and reads from that as it moves. */
const SLACK = { x: 192, y: 192 }
const SLACK_DOCKED = { y: 192, fixedWidth: true }

/** The sides that are pulled: -1 the left one or the top, 1 the right one or the foot. */
type Sides = { across: -1 | 0 | 1; down: -1 | 0 | 1 }
const HANDLES: { sides: Sides; className: string }[] = [
  { sides: { across: 0, down: -1 }, className: 'inset-x-3 -top-1.5 h-2.5 cursor-ns-resize' },
  { sides: { across: 0, down: 1 }, className: 'inset-x-3 -bottom-1.5 h-2.5 cursor-ns-resize' },
  { sides: { across: -1, down: 0 }, className: 'inset-y-3 -left-1.5 w-2.5 cursor-ew-resize' },
  { sides: { across: 1, down: 0 }, className: 'inset-y-3 -right-1.5 w-2.5 cursor-ew-resize' },
  { sides: { across: -1, down: -1 }, className: '-top-2 -left-2 size-5 cursor-nwse-resize pointer-coarse:size-8' },
  { sides: { across: 1, down: -1 }, className: '-top-2 -right-2 size-5 cursor-nesw-resize pointer-coarse:-top-4 pointer-coarse:-right-4 pointer-coarse:size-8' },
  { sides: { across: -1, down: 1 }, className: '-bottom-2 -left-2 size-5 cursor-nesw-resize pointer-coarse:size-8' },
  { sides: { across: 1, down: 1 }, className: '-right-2 -bottom-2 size-5 cursor-nwse-resize pointer-coarse:size-8' },
]
const KEYS: Record<string, Sides> = { ArrowLeft: { across: -1, down: 0 }, ArrowRight: { across: 1, down: 0 }, ArrowUp: { across: 0, down: -1 }, ArrowDown: { across: 0, down: 1 } }

// ── The windows of a page ───────────────────────────────────────────────────

/** Which is in front (the last), and the pills at the foot of a narrow screen, in the order they were folded. `room`: the box they stand in, null for the screen. */
type Pill = { id: string; room: Element | null; w: number }
const all = { front: [] as string[], pills: [] as Pill[] }
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}
const tell = () => listeners.forEach((listener) => listener())
const raise = (id: string) => {
  if (all.front.at(-1) === id) return
  all.front = [...all.front.filter((one) => one !== id), id]
  tell()
}
/** Those pills stand in rows, from the end of the foot upwards: where one of them is, and how many rows there are. */
const rowsOf = (pills: Pill[], room: Element | null, width: number, id: string) => {
  let [x, row, count] = [0, 0, 0]
  const at = { x: 0, row: 0 }
  for (const pill of pills) {
    if (pill.room !== room) continue
    if (x > 0 && x + pill.w > width) [x, row] = [0, row + 1]
    if (pill.id === id) Object.assign(at, { x, row })
    x += pill.w + PILL.gap
    count = row + 1
  }
  return { ...at, count }
}

/** Its place: how far from which corner, so that it stays by that one when the screen changes. */
type Place = { right: boolean; bottom: boolean; dx: number; dy: number }
type Kept = Place & { width?: number; height?: number; minimized?: boolean }
const recall = (key?: string): Partial<Kept> => {
  try {
    const kept: unknown = JSON.parse((key && localStorage.getItem(key)) || '{}')
    return kept && typeof kept === 'object' ? kept : {}
  } catch {
    return {}
  }
}
const remember = (key: string, kept: Kept) => {
  try {
    localStorage.setItem(key, JSON.stringify(kept))
  } catch {}
}

// ── The motion ──────────────────────────────────────────────────────────────

type Box = { x: number; y: number; w: number; h: number }
type Shape = Box & { r: number }
const SHAPE = ['x', 'y', 'w', 'h', 'r'] as const
type Rules = {
  inline: boolean
  snap: boolean
  minimized: boolean
  least: { w: number; h: number }
  /** Its pill among the others of a narrow screen, `w` px wide in the box `room`: out of the row again with `null`. */
  line: (pill: Omit<Pill, 'id'> | null) => void
  /** It is to fold, or to open. */
  fold: (minimized: boolean) => void
  /** Whether it stands at the foot. */
  dock: (docked: boolean) => void
  /** It has come to rest somewhere else, or has another size. */
  save: (kept: Omit<Kept, 'minimized'>) => void
}

/** The window's place and size, which follow the hand, the keys, what it holds and the screen. */
function createFloat(id: string, host: HTMLElement, pane: HTMLElement, pill: HTMLElement, rules: () => Rules, first: { place: Place; w: number; h?: number; rtl: boolean }) {
  let { place } = first
  const size = { w: first.w, h: first.h }
  const now = Object.fromEntries(SHAPE.map((key) => [key, { x: 0, v: 0 }])) as Record<(typeof SHAPE)[number], Spring>
  let goal: Shape = { x: 0, y: 0, w: 0, h: 0, r: CORNER }
  let pace: Pace = PACE.land
  let release: (() => void) | null = null
  let room: Box = { x: 0, y: 0, w: 0, h: 0 }
  let docked = false
  let started = false
  let folded = rules().minimized


  /** The screen (over a keyboard that is up, inside a phone's cutouts), or the box around it, less the edge it keeps from. */
  const measureRoom = () => {
    const box = rules().inline ? (host.offsetParent as HTMLElement | null) : null
    // (In a tab that is not shown it has no box yet.)
    if (rules().inline && !box) return
    const seen = box ? null : window.visualViewport
    const zoomed = seen && Math.abs(seen.scale - 1) > 0.01
    const page = document.documentElement
    // (Under a dialog a scroll bar's room is no longer kept free, and UI SDK notes how wide it was: the window stays where it is.)
    const bar = page.hasAttribute('data-glass-gutter') ? parseFloat(page.style.getPropertyValue('--scrollbar-width')) || 0 : 0
    const [w, h] = box ? [box.clientWidth, box.clientHeight] : [page.clientWidth - bar, seen && !zoomed ? seen.height : window.innerHeight]
    if (!w || !h) return
    docked = w < DOCK.narrow
    const edge = docked ? EDGE.tight : EDGE.wide
    const safe = getComputedStyle(host)
    const [top, right, bottom, left] = ['top', 'right', 'bottom', 'left'].map((side) => Math.max(edge, box ? 0 : parseFloat(safe.getPropertyValue(`--glass-safe-${side}`)) || 0))
    room = { x: left, y: top + (seen && !zoomed ? seen.offsetTop : 0), w: Math.max(0, w - left - right), h: Math.max(0, h - top - bottom) }
    rules().dock(docked)
  }

  /** Where it belongs, and how large. */
  const target = (): Shape => {
    const { minimized, line, least, inline } = rules()
    const w = docked ? room.w : Math.min(room.w, Math.max(size.w, Math.min(least.w, room.w)))
    pane.style.width = `${w}px`
    pane.style.height = ''
    const tall = size.h && !docked ? size.h : pane.offsetHeight
    const h = Math.min(tall, room.h * (docked ? DOCK.most : 1))
    // (What does not fit scrolls in it.)
    pane.style.height = tall > h || (size.h && !docked) ? `${h}px` : ''
    const [bw, bh, r] = minimized ? [Math.min(pill.offsetWidth, PILL.most, room.w), PILL.h, PILL.h / 2] : [w, h, CORNER]
    let [x, y] = [place.right ? room.x + room.w - place.dx - bw : room.x + place.dx, place.bottom ? room.y + room.h - place.dy - bh : room.y + place.dy]
    const box = inline ? host.offsetParent : null
    line(docked && minimized ? { room: box, w: bw } : null)
    if (docked) {
      // The pills in rows at the foot, and what is open over them.
      const at = rowsOf(all.pills, box, room.w, id)
      const over = (minimized ? at.row : at.count) * (PILL.h + PILL.gap)
      x = !minimized || first.rtl ? room.x + at.x : room.x + room.w - at.x - bw
      y = room.y + room.h - bh - over
    }
    return { x: clamp(x, room.x, room.x + room.w - bw), y: clamp(y, room.y, room.y + room.h - bh), w: bw, h: bh, r }
  }
  /** The place it has at a point, from the corner that is nearest. */
  const placeAt = ({ x, y, w, h }: Box): Place => {
    const [left, top] = [x - room.x, y - room.y]
    const [right, bottom] = [left + w / 2 > room.w / 2, top + h / 2 > room.h / 2]
    return { right, bottom, dx: Math.max(0, right ? room.w - left - w : left), dy: Math.max(0, bottom ? room.h - top - h : top) }
  }
  const save = () => !docked && rules().save({ ...place, width: Math.round(size.w), height: size.h && Math.round(size.h) })

  const write = () => {
    const { x, y, w, h, r } = now
    host.style.translate = `${x.x.toFixed(2)}px ${y.x.toFixed(2)}px`
    host.style.width = `${Math.max(1, w.x).toFixed(2)}px`
    host.style.height = `${Math.max(1, h.x).toFixed(2)}px`
    host.style.borderRadius = `${Math.max(0, r.x).toFixed(2)}px`
    host.dispatchEvent(new Event('glass-measure'))
  }
  /** What it holds keeps its size while the window folds round it, into the corner the window stands by. */
  const hang = () => {
    const [right, bottom] = docked ? [!first.rtl, true] : [place.right, place.bottom]
    Object.assign(pane.style, { left: right ? 'auto' : '0', right: right ? '0' : 'auto', top: bottom ? 'auto' : '0', bottom: bottom ? '0' : 'auto' })
    host.style.setProperty('--transform-origin', `${bottom ? 'bottom' : 'top'} ${right ? 'right' : 'left'}`)
  }
  const land = () => {
    for (const key of SHAPE) now[key] = { x: goal[key], v: 0 }
  }
  const step = (dt: number) => {
    let moving = false
    for (const key of SHAPE) {
      stepSpring(now[key], goal[key], pace, Math.min(dt, 1 / 30))
      if (Math.abs(now[key].x - goal[key]) < 0.2 && Math.abs(now[key].v) < 8) now[key] = { x: goal[key], v: 0 }
      else moving = true
    }
    // It stops at the edge of the screen, however fast it comes.
    const edge = docked ? EDGE.tight : EDGE.wide
    now.x.x = clamp(now.x.x, room.x - edge, Math.max(room.x, room.x + room.w + edge - now.w.x))
    if (!docked) now.y.x = clamp(now.y.x, room.y - edge, Math.max(room.y, room.y + room.h + edge - now.h.x))
    write()
    if (!moving) release = null
    return moving
  }
  const go = (how: Pace | null) => {
    if (drag || !room.w) return
    const next = target()
    hang()
    if (started && SHAPE.every((key) => next[key] === goal[key])) return
    goal = next
    pace = how ?? PACE.land
    const engine = getGlassEngine()
    if (!how || !started || still() || !engine) {
      // Without the engine the browser takes it there, from where it is seen now.
      const { translate, width, height, borderRadius } = getComputedStyle(host)
      release?.()
      release = null
      land()
      write()
      if (how && started && !still()) host.animate([{ translate, width, height, borderRadius }, {}], SLIDE)
      started = true
      return
    }
    release ??= engine.drive(step)
  }

  // ── A drag ──
  let drag: { id: number; sides: Sides | null; x: number; y: number; box: Box; place: Place; size: typeof size; moved: boolean; el: HTMLElement } | null = null
  let trail: { x: number; y: number; t: number }[] = []
  const spend = ownsTap(host)
  const box = (): Box => ({ x: now.x.x, y: now.y.x, w: now.w.x, h: now.h.x })

  const down = (event: PointerEvent, el: HTMLElement, sides: Sides | null) => {
    deaf?.()
    if (drag || event.button !== 0 || (docked && (sides || rules().minimized))) return
    // Caught where it is.
    release?.()
    release = null
    for (const key of SHAPE) now[key].v = 0
    drag = { id: event.pointerId, sides, x: event.clientX, y: event.clientY, box: box(), place, size: { ...size }, moved: false, el }
    trail = []
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    try {
      el.setPointerCapture(event.pointerId)
    } catch {
      // (The pointer has left already.)
    }
    if (sides) hold()
  }
  const hold = () => {
    if (drag) drag.moved = true
    host.setAttribute('data-held', '')
  }
  const move = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.id) return
    let [dx, dy] = [event.clientX - drag.x, event.clientY - drag.y]
    if (!drag.moved) {
      const [far, slop] = [Math.hypot(dx, dy), event.pointerType === 'touch' ? 8 : 3]
      if (far < slop) return
      hold()
      // It sets off from there, not with a jump of what it took to begin.
      drag.x += (dx * slop) / far
      drag.y += (dy * slop) / far
      ;[dx, dy] = [event.clientX - drag.x, event.clientY - drag.y]
    }
    trail.push({ x: event.clientX, y: event.clientY, t: event.timeStamp })
    if (trail.length > 40) trail.shift()
    const from = drag.box
    if (drag.sides) return pull(from, drag.sides, dx, dy)
    // Past the edge it keeps from it gives a little, and stays on the screen.
    const give = (value: number, low: number, high: number) => {
      const held = clamp(value, low, Math.max(low, high))
      return held + rubberBand(value - held, (docked ? EDGE.tight : EDGE.wide) * 0.9, PULL.resistance)
    }
    now.x.x = docked ? from.x : give(from.x + dx, room.x, room.x + room.w - from.w)
    now.y.x = docked && dy > 0 ? from.y + dy : give(from.y + dy, room.y, room.y + room.h - from.h)
    draw()
  }
  /** On the engine's frame, with its glass. */
  const draw = () => {
    const engine = getGlassEngine()
    if (!engine) return write()
    release ??= engine.drive(() => {
      release = null
      write()
      return false
    })
  }
  /** One edge or two go with the hand; the others stay. */
  const pull = (from: Box, { across, down }: Sides, dx: number, dy: number) => {
    const { least } = rules()
    const along = (side: number, by: number, start: number, length: number, min: number, low: number, high: number) => {
      const most = Math.min(min, high - low)
      if (side < 0) {
        const to = clamp(start + by, low, start + length - most)
        return [to, start + length - to]
      }
      return [start, side > 0 ? clamp(length + by, most, high - start) : length]
    }
    const [x, w] = along(across, dx, from.x, from.w, least.w, room.x, room.x + room.w)
    let [y, h] = along(down, dy, from.y, from.h, least.h, room.y, room.y + room.h)
    size.w = w
    if (down) size.h = h
    pane.style.width = `${w}px`
    // (As wide as it is now, it may hold more lines: its height is its own until it is pulled too.)
    if (size.h === undefined) {
      pane.style.height = ''
      h = Math.min(pane.offsetHeight, room.h)
      y = place.bottom ? from.y + from.h - h : from.y
    }
    pane.style.height = size.h === undefined ? '' : `${h}px`
    Object.assign(now, { x: { x, v: 0 }, y: { x: clamp(y, room.y, room.y + room.h - h), v: 0 }, w: { x: w, v: 0 }, h: { x: h, v: 0 } })
    draw()
  }
  /** The click that may follow a drag is heard by nobody: not by the pill or the title, and after a finger's, which may have left the window behind, not by the page either. What waits for one that does not come goes with the next press. */
  let deaf: (() => void) | null = null
  const drop = () => {
    if (!drag) return
    drag.el.removeEventListener('pointermove', move)
    drag.el.removeEventListener('pointerup', up)
    drag.el.removeEventListener('pointercancel', up)
    host.removeAttribute('data-held')
    release?.()
    release = null
    drag = null
    // (It may belong where it did: it still goes there from here.)
    goal = { ...goal, x: NaN }
  }
  const up = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.id) return
    const { moved, sides, el, box: from } = drag
    if (event.type === 'pointercancel') return cancel()
    drop()
    if (!moved) return go(PACE.land)
    spend()
    // The press that ends a drag is not one on the pill.
    const hush = (click: MouseEvent) => {
      // (A key's click has no `detail`: it is always meant.)
      if (click.detail > 0) click.stopPropagation()
      deaf?.()
    }
    el.addEventListener('click', hush, true)
    deaf = () => {
      el.removeEventListener('click', hush, true)
      deaf = null
    }
    const [first, last] = [trail.find((point) => event.timeStamp - point.t < 100), trail.at(-1)]
    const time = first && last && event.timeStamp - last.t < 80 ? last.t - first.t : 0
    const v = time > 8 && !sides && !still() ? { x: ((last!.x - first!.x) / time) * 1000, y: ((last!.y - first!.y) / time) * 1000 } : { x: 0, y: 0 }
    const at = box()
    if (docked) {
      now.y.v = v.y
      if (at.y - from.y > from.h * THROW.down || v.y > THROW.speed) return rules().fold(true)
      return go(PACE.land)
    }
    const { snap } = rules()
    const ahead = sides ? 0 : snap ? THROW.ahead : 1 / PACE.glide.omega
    place = placeAt({ ...at, x: clamp(at.x + v.x * ahead, room.x, room.x + room.w - at.w), y: clamp(at.y + v.y * ahead, room.y, room.y + room.h - at.h) })
    if (snap && !sides) place = { ...place, dx: 0, dy: 0 }
    const how = snap || sides ? PACE.land : PACE.glide
    const next = target()
    // (No faster than carries it there: it would swing out over the edge.)
    for (const [key, speed] of [['x', v.x], ['y', v.y]] as const) now[key].v = clamp(speed, ...(next[key] < now[key].x ? [how.omega * (next[key] - now[key].x), 0] : [0, how.omega * (next[key] - now[key].x)]) as [number, number])
    go(how)
    save()
  }
  /** Escape, or a touch that the page has taken: back to where it was. */
  const cancel = () => {
    if (!drag) return false
    const was = drag
    drop()
    place = was.place
    Object.assign(size, was.size)
    go(PACE.land)
    return true
  }

  // ── What it follows ──
  const fit = () => {
    measureRoom()
    if (room.w) go(null)
  }
  const grown = new ResizeObserver(() => {
    if (!started) {
      if (rules().inline && host.offsetParent) around.observe(host.offsetParent)
      return fit()
    }
    // (Its own height, once pulled, is not what it holds.)
    if (!drag) go(PACE.grow)
  })
  measureRoom()
  if (room.w) go(null)
  // (Once the pane is as tall as the screen, only what is in it tells that there is less.)
  for (const el of [pane, pill, pane.lastElementChild?.firstElementChild]) if (el) grown.observe(el)
  const around = new ResizeObserver(fit)
  if (rules().inline && host.offsetParent) around.observe(host.offsetParent)
  window.addEventListener('resize', fit)
  window.visualViewport?.addEventListener('resize', fit)
  window.visualViewport?.addEventListener('scroll', fit)

  return {
    down,
    cancel,
    /** It folds, it opens, or a pill under its own has gone. */
    update: () => {
      const { minimized } = rules()
      if (minimized !== folded) cancel()
      folded = minimized
      go(PACE.land)
    },
    /** By keys: one step, or, where it only rests in corners, the corner on that side. */
    nudge: ({ across, down }: Sides, sized: boolean) => {
      if (docked) return
      const at = { x: goal.x, y: goal.y, w: goal.w, h: goal.h }
      if (sized) {
        const { least } = rules()
        size.w = clamp(at.w + across * STEP, Math.min(least.w, room.w), room.w)
        if (down) size.h = clamp(at.h + down * STEP, Math.min(least.h, room.h), room.h)
      } else if (rules().snap) place = { right: across ? across > 0 : place.right, bottom: down ? down > 0 : place.bottom, dx: 0, dy: 0 }
      else place = placeAt({ ...at, x: clamp(at.x + across * STEP, room.x, room.x + room.w - at.w), y: clamp(at.y + down * STEP, room.y, room.y + room.h - at.h) })
      go(PACE.land)
      save()
    },
    /** Round the screen, the way a clock goes. */
    turn: () => {
      place = { right: place.bottom ? false : true, bottom: place.right, dx: 0, dy: 0 }
      go(PACE.land)
      save()
    },
    destroy: () => {
      drop()
      release?.()
      release = null
      grown.disconnect()
      around.disconnect()
      window.removeEventListener('resize', fit)
      window.visualViewport?.removeEventListener('resize', fit)
      window.visualViewport?.removeEventListener('scroll', fit)
    },
  }
}

// ── The window ──────────────────────────────────────────────────────────────

type PaneProps = Omit<GlassFloatingWindowProps, 'open' | 'defaultOpen' | 'onOpenChange'> & { leaving: boolean; close: () => void; back: { current: Element | null }; asked: { current: boolean } }

function Pane({
  children,
  title,
  icon,
  minimized: ownMinimized,
  defaultMinimized = false,
  onMinimizedChange,
  corner = 'bottom-end',
  snap = false,
  resizable = true,
  width = 320,
  height,
  minWidth = 220,
  minHeight = 140,
  storageKey,
  inline = false,
  moveLabel = 'Move',
  moveHint = 'Arrow keys move it, with Shift they size it. Enter takes it to the next corner.',
  minimizeLabel = 'Minimize',
  closeLabel = 'Close',
  className = '',
  bodyClassName = '',
  tint = PANE_GLASS.tint,
  blur = PANE_GLASS.blur,
  optics,
  style,
  leaving,
  close,
  back,
  asked,
  ...rest
}: PaneProps) {
  const id = useId()
  const [kept] = useState(() => recall(storageKey))
  const [minimized, setMinimized] = useValue(ownMinimized, kept.minimized ?? defaultMinimized, onMinimizedChange)
  const [docked, setDocked] = useState(false)
  const inner = useRef<HTMLSpanElement>(null)
  const pane = useRef<HTMLDivElement>(null)
  const pill = useRef<HTMLButtonElement>(null)
  const fold = useRef<HTMLButtonElement>(null)
  const float = useRef<ReturnType<typeof createFloat>>(null)
  const glass = usePaneGlass(optics)

  const order = useSyncExternalStore(subscribe, () => all.front.indexOf(id), () => 0)
  const pills = useSyncExternalStore(subscribe, () => all.pills, () => all.pills)
  const line = (pill: Omit<Pill, 'id'> | null) => {
    const was = all.pills.find((one) => one.id === id)
    if (pill ? was?.room === pill.room && Math.abs(was.w - pill.w) < 1 : !was) return
    if (!pill) all.pills = all.pills.filter((one) => one !== was)
    else all.pills = was ? all.pills.map((one) => (one === was ? { ...pill, id } : one)) : [...all.pills, { ...pill, id }]
    tell()
  }
  useEffect(() => {
    raise(id)
    return () => {
      all.front = all.front.filter((one) => one !== id)
      all.pills = all.pills.filter((one) => one.id !== id)
      tell()
    }
  }, [id])

  const last = useRef<Omit<Kept, 'minimized'>>(null)
  const keep = () => {
    if (storageKey && last.current) remember(storageKey, { ...last.current, minimized })
  }
  const rules: Rules = {
    inline,
    snap,
    minimized,
    least: { w: minWidth, h: minHeight },
    line,
    fold: setMinimized,
    dock: setDocked,
    save: (next) => {
      last.current = next
      keep()
    },
  }
  const latest = useRef(rules)
  latest.current = rules
  useLayoutEffect(() => {
    const host = inner.current?.parentElement
    if (!host || !pane.current || !pill.current) return
    const rtl = getComputedStyle(host).direction === 'rtl'
    const place = { right: kept.right ?? corner.endsWith('end') !== rtl, bottom: kept.bottom ?? corner.startsWith('bottom'), dx: Number(kept.dx) || 0, dy: Number(kept.dy) || 0 }
    last.current = { ...place, width: kept.width, height: kept.height }
    float.current = createFloat(id, host, pane.current, pill.current, () => latest.current, { place, w: Number(kept.width) || width, h: Number(kept.height) || height, rtl })
    return () => {
      float.current?.destroy()
      float.current = null
    }
    // (Where it starts is read once: from then on it is where it was put.)
  }, [])
  useLayoutEffect(() => float.current?.update(), [minimized, pills])
  const first = useRef(true)
  /** One of its buttons was pressed: it goes with what it was on, and the other one has the focus. */
  const pressed = useRef(false)
  const turn = (next: boolean) => {
    pressed.current = true
    setMinimized(next)
  }
  useEffect(() => {
    if (first.current) return void (first.current = false)
    keep()
    if (pressed.current) (minimized ? pill : fold).current?.focus({ preventScroll: true })
    pressed.current = false
  }, [minimized])

  // As it goes, the focus goes back where it came from. (Not as it is asked to: your code may keep it open.
  // `asked`, because in Safari a button that was pressed has no focus to tell by.)
  useLayoutEffect(() => {
    if (!leaving || !(asked.current || inner.current?.parentElement?.contains(document.activeElement))) return
    const to = back.current
    if (to instanceof HTMLElement && to.isConnected) to.focus({ preventScroll: true })
  }, [leaving])

  // Opened from a popover it stands in the page's `body`: a press in it is none outside of what it came from.
  const hold = useHold()
  useLayoutEffect(() => {
    const host = inner.current?.parentElement
    return host ? hold?.own(host) : undefined
  }, [hold])

  const press = (sides: Sides | null) => (event: ReactPointerEvent<HTMLElement>) => float.current?.down(event.nativeEvent, event.currentTarget, sides)
  const has = (what: string, where: string) => new RegExp(`(^|\\s)!?(${what})-`).test(where)
  const name = (
    <>
      {icon && <span className="flex shrink-0 [&_svg]:size-4">{icon}</span>}
      <span className="truncate">{title}</span>
    </>
  )
  return (
    <GlassCard
      role="dialog"
      aria-labelledby={minimized ? `${id}-pill` : `${id}-title`}
      {...rest}
      // The glass of the page under it does not picture it.
      data-glass-skip=""
      data-docked={docked ? '' : undefined}
      data-minimized={minimized ? '' : undefined}
      data-ending-style={leaving ? '' : undefined}
      inert={leaving}
      surface="liquid"
      tint={tint}
      blur={blur}
      optics={glass}
      slack={docked ? SLACK_DOCKED : SLACK}
      className={`group/glass ${inline ? 'absolute' : 'fixed'} top-0 left-0 ${has('z', className) ? '' : 'z-[calc(50+var(--glass-window-order))]'} rounded-3xl overflow-visible! text-sm outline-none [--glass-safe-bottom:env(safe-area-inset-bottom,0px)] [--glass-safe-left:env(safe-area-inset-left,0px)] [--glass-safe-right:env(safe-area-inset-right,0px)] [--glass-safe-top:env(safe-area-inset-top,0px)] ${POP} starting:scale-[0.92] starting:opacity-0 ${className}`}
      style={{ '--glass-window-order': Math.max(0, order), ...style } as CSSProperties}
      onPointerDownCapture={(event) => {
        rest.onPointerDownCapture?.(event)
        raise(id)
      }}
      onFocus={(event) => {
        rest.onFocus?.(event)
        raise(id)
        // Where the focus came from is where it goes back to.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) back.current = event.relatedTarget
      }}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        rest.onKeyDown?.(event)
        if (event.key !== 'Escape' || event.defaultPrevented || isComposing(event) || openedOver(event.currentTarget, event.target)) return
        event.preventDefault()
        if (!float.current?.cancel()) close()
      }}
      // A `<form method="dialog">` in it closes it once it is valid, as it does every pane that UI SDK has.
      onSubmit={(event) => {
        rest.onSubmit?.(event)
        const form = event.target as HTMLFormElement
        const { submitter } = event.nativeEvent as SubmitEvent
        if ((submitter?.getAttribute('formmethod') ?? form.getAttribute('method'))?.toLowerCase() !== 'dialog' || form.closest(PANES) !== event.currentTarget) return
        event.preventDefault()
        close()
      }}
    >
      {/* Dialog's deeper shadow, under it: it stands off the page. */}
      <span ref={inner} aria-hidden className={PANE_SHADOW} />
      {/* (What it holds is cut here: the glass is drawn a little past the window's own edge.) */}
      <div className="absolute -inset-px overflow-clip rounded-[inherit]">
        <div
          ref={pane}
          inert={minimized}
          className={`absolute flex max-w-none flex-col transition-opacity ${minimized ? 'opacity-0 duration-150' : 'opacity-100 delay-100 duration-200'}`}
        >
          <div className={`relative flex shrink-0 items-center gap-2 pe-2.5 ${docked ? 'h-12 pt-1.5' : 'h-11'}`}>
            {/* Sheet's grabber, a mark and not a fill. */}
            {docked && <span aria-hidden className="absolute top-1.5 left-1/2 h-[5px] w-9 -translate-x-1/2 rounded-full bg-current/25" />}
            {/* The title bar: what is dragged, and what the keys move. A handle as wide as the window, not a button to be seen. */}
            <button
              type="button"
              aria-labelledby={`${id}-move ${id}-title`}
              // (There it has one place, so there is nothing to say of moving it.)
              aria-describedby={docked ? undefined : `${id}-hint`}
              onPointerDown={press(null)}
              onClick={(event) => {
                // (Only a key's press: a pointer drags. At the foot of a narrow screen it folds.)
                if (event.detail > 0) return
                if (docked) turn(true)
                else float.current?.turn()
              }}
              onKeyDown={(event) => {
                const sides = KEYS[event.key]
                if (!sides || event.ctrlKey || event.metaKey || event.altKey) return
                event.preventDefault()
                if (!event.shiftKey || resizable) float.current?.nudge(sides, event.shiftKey)
              }}
              className={`flex h-full min-w-0 flex-1 cursor-grab touch-none items-center gap-2 rounded-t-3xl ps-4 text-start font-semibold select-none in-data-[held]:cursor-grabbing ${FOCUS_INSIDE}`}
            >
              <span id={`${id}-move`} className="sr-only">
                {moveLabel}
              </span>
              {icon && <span className="flex shrink-0 [&_svg]:size-4">{icon}</span>}
              <span id={`${id}-title`} className="truncate">
                {title}
              </span>
            </button>
            <span id={`${id}-hint`} hidden>
              {moveHint}
            </span>
            <GlassSoftButton ref={fold} size="sm" variant="bare" iconOnly aria-label={minimizeLabel} aria-expanded onClick={() => turn(true)}>
              <Glyph name="minus" />
            </GlassSoftButton>
            <GlassSoftButton size="sm" variant="bare" iconOnly aria-label={closeLabel} onClick={close}>
              <Glyph name="close" />
            </GlassSoftButton>
          </div>
          <div className={`min-h-0 flex-1 overflow-y-auto overscroll-contain ${NO_BARS}`}>
            {/* (Cut here too: the glass of a control reaches past the control, and there would be bars to scroll to it.) */}
            <div className={`min-h-full overflow-clip wrap-break-word ${has('p|px|ps|pe|pl|pr', bodyClassName) ? '' : 'px-4'} ${has('p|py|pt|pb', bodyClassName) ? '' : 'pt-1 pb-4'} ${bodyClassName}`}>{children}</div>
          </div>
          <GlassScrollBar />
        </div>
        {/* The window's own glass is this pill's body: a fill on it would be a second one. */}
        <button
          ref={pill}
          type="button"
          data-glass-pick=""
          id={`${id}-pill`}
          inert={!minimized}
          aria-expanded={false}
          onPointerDown={press(null)}
          onClick={() => turn(false)}
          className={`absolute start-0 top-0 flex h-11 max-w-[260px] cursor-pointer touch-none items-center gap-2 rounded-full px-4 font-semibold whitespace-nowrap select-none motion-safe:active:scale-[0.97] ${FOCUS_INSIDE} ${minimized ? 'opacity-100 [transition:opacity_.2s_.1s,scale_.15s]' : 'opacity-0 [transition:opacity_.15s]'}`}
        >
          {name}
          <Glyph name="chevron-up" className="opacity-60" />
        </button>
      </div>
      {resizable && !docked && !minimized && HANDLES.map(({ sides, className: at }) => <span key={at} aria-hidden onPointerDown={press(sides)} className={`absolute touch-none select-none ${at}`} />)}
    </GlassCard>
  )
}

export function GlassFloatingWindow({ open: given, defaultOpen = true, onOpenChange, ...rest }: GlassFloatingWindowProps) {
  const [shown, setOpen] = useValue(given, defaultOpen, onOpenChange)
  // (One that is not yours comes back with what it is in, as it was there at first.)
  const open = useOpenAlong(shown, given === undefined ? undefined : () => setOpen(false))
  // (With `open={person !== null}` what it says is gone as it begins to close.)
  const { title, icon, children } = useAsOpen(open, { title: rest.title, icon: rest.icon, children: rest.children })
  // (Its place is read from the browser, so it is only drawn there.)
  const body = usePageBody()
  // Closed, it stays until it has gone (150 ms).
  const [there, setThere] = useState(open)
  if (open && !there) setThere(true)
  useEffect(() => {
    if (open || !there) return
    const timer = setTimeout(() => setThere(false), 160)
    return () => clearTimeout(timer)
  }, [open, there])
  // Where the focus goes back to: what had it before the window did, or as it opened.
  const back = useRef<Element | null>(null)
  const root = useRef(false)
  useLayoutEffect(() => {
    if (open && root.current && document.activeElement !== document.body) back.current = document.activeElement
    root.current = true
  }, [open])
  /** One of its own buttons or Escape asked for it. */
  const asked = useRef(false)
  const close = () => {
    asked.current = true
    setOpen(false)
    setTimeout(() => (asked.current = false))
  }
  if (!there || !body) return null
  const window = (
    <Pane key={rest.storageKey} {...rest} title={title} icon={icon} leaving={!open} close={close} back={back} asked={asked}>
      <Going open={open}>{children}</Going>
    </Pane>
  )
  return rest.inline ? window : createPortal(window, body)
}

export default GlassFloatingWindow
