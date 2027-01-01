'use client'

// GlassRadialMenu — a round button whose actions come out around it, each in a direction of its own.
//
//   <GlassRadialMenu label="Insert" items={[
//     { label: 'Photo', icon: <Camera />, onSelect: addPhoto },
//     { label: 'Note', icon: <Pencil />, onSelect: addNote },
//     { label: 'Place', icon: <Pin />, onSelect: addPlace },
//   ]} />
//
// A press lets them out: droplets that bud off the button on all sides and come to rest in a ring.
// Or in one move: press, pull towards one, let go. The hand learns where each of them is, and need not
// look. The one that is pointed at swells, and says its name beside it.
// The ring makes do with the room there is: at an edge or in a corner of the window, or of a box that
// cuts it, it is an arc, and with more actions it is wider, then a second one goes round it.
// `spread` keeps it to one side. For actions in a column with their words use GlassFloatingActionButton,
// for more than about eight a GlassMenu.
//
// The button and the droplets are GlassButtons: what melts them together is the engine's own
// (COHESION), and they travel on its springs for a droplet (SPRINGS.budOut). The actions are a menu
// written here, UI SDK has no such part: the arrow keys go round, Home, End and a letter go to one,
// Enter chooses it, Escape shuts it. Needs UI SDK's packages, which GlassButton is built on. Under
// reduced motion, and without WebGL2, the actions fade in where they stand.
// COPY VERBATIM. MIT, see LICENSE.

import { createTypeahead, isTypeaheadKey } from '@ui-sdk/core'
import { createContext, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type Ref, type RefObject } from 'react'

import { BUD, SPRINGS, getGlassEngine, lerp, smooth, stepSpring, type Spring } from './engine'
import { GlassButton, type GlassButtonProps } from './glass-button'
import { GlassSwap } from './glass-layer'
import { zoomOf } from './controls/shared'
import { inline, Glyph, SPRING, useValue } from './glass-parts'
import { GlassTooltip, GlassTooltipContent } from './glass-tooltip'

export type GlassRadialMenuItem = {
  /** Its name: read out, and shown beside it while it is pointed at. */
  label: string
  /** An icon element. */
  icon: ReactNode
  /** Runs when it is chosen; the actions go back in. */
  onSelect?: () => void
  disabled?: boolean
}

export type GlassRadialMenuProps = {
  /** What the button is for: its name, and that of the menu. */
  label: string
  /** The actions, clockwise from the top. */
  items: readonly GlassRadialMenuItem[]
  /** An icon element. Default: a plus. It turns into a cross while the actions are out. */
  icon?: ReactNode
  /** Where they come out: all round, or half round on one side. Less where there is no room. Default `around`. */
  spread?: 'around' | 'top' | 'bottom' | 'start' | 'end'
  /** From the button's middle to an action's, in px. Default: as near as they can stand, and wider where they are many. */
  radius?: number
  /** The button and its actions: 32, 40 or 48 px. Default `lg`. */
  size?: 'sm' | 'md' | 'lg'
  /** Whether the actions are out: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether they are out at first. Default `false`. */
  defaultOpen?: boolean
  /** Runs as they come out and go back in. */
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  /** On its place. */
  className?: string
  /** On the glass, and that of its actions: with `material="tinted"`, its colour (`bg-*`). */
  buttonClassName?: string
  ref?: Ref<HTMLButtonElement>
} & Pick<GlassButtonProps, 'material' | 'surface' | 'tint' | 'tempo'> &
  Omit<ComponentProps<'button'>, 'children' | 'className' | 'ref' | 'disabled' | 'value' | 'defaultValue'>

/** How wide one is, and the least that is between two (px). */
const ACROSS = { sm: 32, md: 40, lg: 48 } as const
/** Where glass cannot be drawn, on a dark page: Input's ground, since this lies on maps and pictures. (Over GlassButton's own, and never over the glass.) */
const FROST = 'dark:not-data-glass-ready:bg-neutral-900/70!'
const SIZE = { sm: 'size-8 px-0! [&_svg]:size-4', md: 'size-10 px-0! [&_svg]:size-[18px]', lg: 'size-12 px-0! [&_svg]:size-5' } as const
const GAP = 12
/** The nearest ring (× the size of one), the widest that is still one ring, and how far from the edge of the window one stays (px). */
const RING = { near: 1.7, wide: 3.4, edge: 8 }
/** Few of them in a long arc do not stand further apart than this (radians). */
const APART = Math.PI / 3
/** A press that goes this far is a pull towards one, and one that is held this long lets them out (px, ms). */
const PULL = 8
const HOLD = 220
/** The one that is pulled towards, or has the focus, swells by this: what the engine does for one under a mouse. */
const SWELL = 1.14
/** Between one that sets off and the next (s). */
const STAGGER = 0.022
/** The way out is all in one picture of the page (px). */
const SLACK = 96

// ── Where they stand ────────────────────────────────────────────────────────

/** The room round the button's middle, to each side (px). */
type Room = { left: number; top: number; right: number; bottom: number }
/** One of them, from the button's middle: its place, and its direction (radians, clockwise from the top). */
type Spot = { x: number; y: number; angle: number; far: number }
const ALL_ROUND = Math.PI * 2
const MIDDLE = { top: 0, end: Math.PI / 2, bottom: Math.PI, start: -Math.PI / 2 }

/** The longest arc on a ring that is in the room (and on the side that was asked for): where it begins, and how long it is. */
function arcOf(far: number, half: number, room: Room, side: number | null) {
  const STEPS = 180
  const free = Array.from({ length: STEPS }, (_, i) => {
    const angle = (i / STEPS) * ALL_ROUND
    const [x, y] = [Math.sin(angle) * far, -Math.cos(angle) * far]
    // (How far off the middle of its side.)
    const off = side === null ? 0 : Math.abs(Math.atan2(Math.sin(angle - side), Math.cos(angle - side)))
    return off <= Math.PI / 2 + 0.001 && x - half >= -room.left && x + half <= room.right && y - half >= -room.top && y + half <= room.bottom
  })
  if (free.every(Boolean)) return { from: 0, long: ALL_ROUND }
  let best = { from: 0, long: -1 }
  for (let i = 0; i < STEPS; i++) {
    if (!free[i] || free[(i + STEPS - 1) % STEPS]) continue
    let n = 0
    while (free[(i + n + 1) % STEPS]) n++
    const long = (n / STEPS) * ALL_ROUND
    if (long > best.long) best = { from: (i / STEPS) * ALL_ROUND, long }
  }
  return best
}

/** A place for each of `count`, in the room there is: one ring as near as they fit, or several. */
function placed(count: number, across: number, room: Room, spread: GlassRadialMenuProps['spread'], rtl: boolean, radius?: number): Spot[] {
  const side = !spread || spread === 'around' ? null : MIDDLE[rtl && spread === 'start' ? 'end' : rtl && spread === 'end' ? 'start' : spread]
  const half = across / 2
  /** The least angle between two on it, and how many stand there. */
  const ring = (far: number) => {
    const least = 2 * Math.asin(Math.min(1, (across + GAP) / 2 / far))
    const arc = arcOf(far, half, room, side)
    return { far, arc, holds: arc.long < 0 ? 0 : arc.long === ALL_ROUND ? Math.floor(ALL_ROUND / least + 0.001) : Math.floor(arc.long / least + 0.001) + 1 }
  }
  const near = radius ?? across * RING.near
  const spots: Spot[] = []
  const fill = ({ far, arc }: ReturnType<typeof ring>, n: number) => {
    const whole = arc.long === ALL_ROUND
    const step = whole ? ALL_ROUND / n : n > 1 ? Math.min(arc.long / (n - 1), APART) : 0
    const middle = arc.from + arc.long / 2
    const angles = Array.from({ length: n }, (_, i) => (whole ? i * step : middle + (i - (n - 1) / 2) * step))
    // Read from the top down, and across as the page is read.
    const across = Math.sin(middle)
    if (whole ? rtl : Math.abs(across) > 0.5 ? across < 0 : Math.cos(middle) < 0 !== rtl) {
      if (whole) angles.forEach((angle, i) => (angles[i] = -angle))
      else angles.reverse()
    }
    // (Rounded: a server and a browser would not agree about the last digits.)
    for (const angle of angles) spots.push({ x: Math.round(Math.sin(angle) * far * 100) / 100, y: Math.round(-Math.cos(angle) * far * 100) / 100, angle, far })
  }
  if (radius === undefined)
    for (let far = near; far <= across * RING.wide; far += 4) {
      const one = ring(far)
      if (one.holds < count) continue
      fill(one, count)
      return spots
    }
  for (let far = near, empty = 0; spots.length < count && empty < 3; far += across + GAP) {
    const one = ring(far)
    empty = one.holds ? 0 : empty + 1
    if (one.holds) fill(one, Math.min(one.holds, count - spots.length))
  }
  return spots
}

/** How much room is round `el`, up to the window and to every box that cuts it. */
function roomOf(el: HTMLElement, cut = true): Room {
  const box = el.getBoundingClientRect()
  const [x, y] = [box.left + el.offsetWidth / 2, box.top + el.offsetHeight / 2]
  const view = visualViewport
  let [left, top] = [view?.offsetLeft ?? 0, view?.offsetTop ?? 0]
  let [right, bottom] = [left + Math.min(view?.width ?? innerWidth, document.documentElement.clientWidth), top + (view?.height ?? innerHeight)]
  for (let up: HTMLElement | null = el; cut && up && up !== document.body; up = up.parentElement) {
    const box = up.parentElement
    if (getComputedStyle(up).position === 'fixed' || !box || box === document.body) break
    const { overflowX, overflowY } = getComputedStyle(box)
    const r = box.getBoundingClientRect()
    if (overflowX !== 'visible') [left, right] = [Math.max(left, r.left), Math.min(right, r.right)]
    if (overflowY !== 'visible') [top, bottom] = [Math.max(top, r.top), Math.min(bottom, r.bottom)]
  }
  return { left: x - left - RING.edge, top: y - top - RING.edge, right: right - x - RING.edge, bottom: bottom - y - RING.edge }
}
const NO_END: Room = { left: Infinity, top: Infinity, right: Infinity, bottom: Infinity }

// ── The way out ─────────────────────────────────────────────────────────────

/**
 * The droplets' way out of the button and back in, and the swelling of the one that is pointed at. Each stands where CSS
 * has it; on the way it is drawn between the button's middle and there, small at first. It is written on the engine's
 * frame, and turns round from where it is.
 */
function useBudding(list: RefObject<HTMLElement | null>, mounted: RefObject<boolean>, open: boolean, swells: number, spots: readonly Spot[], onGone: () => void) {
  const springs = useRef(new WeakMap<Element, { out: Spring; big: Spring }>())
  const latest = useRef({ swells, onGone })
  latest.current = { swells, onGone }
  const run = useRef<() => void>(null)
  useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    const items = [...el.children] as HTMLElement[]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    // (Out from the start, they are there from the start.)
    if (!mounted.current && open) for (const item of items) springs.current.set(item, { out: { x: 1, v: 0 }, big: { x: 0, v: 0 } })
    const engine = getGlassEngine()
    if (!engine || still) {
      run.current = null
      if (!mounted.current && open) return
      const fade = el.animate([{ opacity: open ? 0 : 1 }, { opacity: open ? 1 : 0 }], { duration: 150, easing: 'ease-out', fill: 'forwards' })
      fade.onfinish = () => (open ? fade.cancel() : latest.current.onGone())
      return () => fade.cancel()
    }
    const buds = items.map((item, i) => {
      const spring = springs.current.get(item) ?? { out: { x: open ? 0 : 1, v: 0 }, big: { x: 0, v: 0 } }
      springs.current.set(item, spring)
      return { item, glass: item.firstElementChild as HTMLElement, icon: item.querySelector<HTMLElement>('[data-icon]'), ...spring, ...spots[i] }
    })
    let clock = 0
    let release = () => {}
    const write = ({ item, glass, icon, out, big, x, y }: (typeof buds)[number]) => {
      const at = Math.min(out.x, 1 + BUD.overshoot)
      const size = lerp(BUD.seed, 1, smooth(0, BUD.grown, at)) * lerp(1, SWELL, big.x)
      item.style.transform = at === 1 && size === 1 ? '' : `translate(${((at - 1) * x).toFixed(2)}px, ${((at - 1) * y).toFixed(2)}px) scale(${size.toFixed(4)})`
      if (icon) icon.style.opacity = at >= 0.7 ? '' : smooth(0.3, 0.7, at).toFixed(3)
      glass.dispatchEvent(new Event('glass-measure'))
    }
    const go = () => {
      release()
      release = engine.drive((dt) => {
        clock += dt
        let moving = false
        buds.forEach((bud, i) => {
          const waits = open && clock < i * STAGGER
          if (waits || stepSpring(bud.out, open ? 1 : 0, open ? SPRINGS.budOut : SPRINGS.budIn, Math.min(dt, 1 / 30))) moving = true
          if (stepSpring(bud.big, open && latest.current.swells === i ? 1 : 0, SPRINGS.press, Math.min(dt, 1 / 30))) moving = true
          write(bud)
        })
        if (!moving && !open) latest.current.onGone()
        return moving
      })
    }
    buds.forEach(write)
    run.current = go
    go()
    return () => release()
  }, [list, mounted, open, spots])
  useEffect(() => run.current?.(), [swells])
}

// ── The button ──────────────────────────────────────────────────────────────

const Shown = createContext<{ icon: ReactNode; open: boolean }>({ icon: null, open: false })
/** (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
  const { icon, open } = useContext(Shown)
  if (icon) return <span className="pointer-events-none contents"><GlassSwap>{open ? <Glyph name="close" /> : icon}</GlassSwap></span>
  return (
    <span className="inline-flex motion-reduce:transition-none!" style={{ rotate: open ? '45deg' : '0deg', transition: open ? `rotate .6s ${SPRING}` : 'rotate .25s cubic-bezier(0.2,0.8,0.2,1)' }}>
      <Glyph name="plus" />
    </span>
  )
}

export function GlassRadialMenu({
  label,
  items,
  icon,
  spread = 'around',
  radius,
  size = 'lg',
  open: ownOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  material,
  surface,
  tint,
  tempo,
  className = '',
  buttonClassName = '',
  style,
  onClick,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onContextMenu,
  ref,
  ...rest
}: GlassRadialMenuProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const mounted = useRef(false)
  useEffect(() => void (mounted.current = true), [])
  const [find] = useState(() => createTypeahead())
  const [asked, setOpen] = useValue(ownOpen, defaultOpen, onOpenChange)
  const open = asked && !disabled && items.length > 0
  // They stay in the page until they are back in the button.
  const [there, setThere] = useState(open)
  if (open && !there) setThere(true)
  const [aim, setAim] = useState(-1)
  if (!open && aim >= 0) setAim(-1)
  const across = ACROSS[size]
  const [place, setPlace] = useState<{ room: Room; rtl: boolean }>({ room: NO_END, rtl: false })
  const spots = useMemo(() => {
    const all = placed(items.length, across, place.room, spread, place.rtl, radius)
    // (No room for all of them: they stand as if there were.)
    return all.length === items.length ? all : placed(items.length, across, NO_END, spread, place.rtl, radius)
  }, [items.length, across, place, spread, radius])

  // The room is looked at as they come out, and again for as long as they are out.
  useLayoutEffect(() => {
    const el = root.current
    if (!open || !el) return
    const look = () => {
      const next = { room: roomOf(el), rtl: getComputedStyle(el).direction === 'rtl' }
      setPlace((was) => (was.rtl === next.rtl && (['left', 'top', 'right', 'bottom'] as const).every((side) => Math.abs(was.room[side] - next.room[side]) < 1) ? was : next))
    }
    look()
    // (What they stand in may still be on its way: a sheet.)
    const later = [300, 700, 1200].map((ms) => setTimeout(look, ms))
    addEventListener('resize', look)
    const size = new ResizeObserver(look)
    size.observe(el)
    return () => {
      later.forEach(clearTimeout)
      removeEventListener('resize', look)
      size.disconnect()
    }
  }, [open])

  // Scrolled along with the page they stay out, until their button has gone out of sight.
  const shut = useRef(() => {})
  shut.current = () => setOpen(false)
  useEffect(() => {
    const el = root.current
    if (!open || !el) return
    let seen = false
    const sight = new IntersectionObserver(([{ isIntersecting }]) => {
      if (seen && !isIntersecting) shut.current()
      seen ||= isIntersecting
    })
    sight.observe(el)
    return () => sight.disconnect()
  }, [open])

  // A press anywhere else takes them back in, and does there what it does.
  useEffect(() => {
    if (!open) return
    const press = (event: globalThis.PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', press, true)
    return () => document.removeEventListener('pointerdown', press, true)
  }, [open, setOpen])

  // Cards lie over the ones before them, and would lie over the actions: what it stands in comes up with it.
  useLayoutEffect(() => {
    const back: (() => void)[] = []
    for (let up = there ? root.current?.parentElement : null; up && up !== document.body; up = up.parentElement) {
      const el = up
      const { position, zIndex, isolation, transform, scale, translate, rotate, opacity, filter, willChange } = getComputedStyle(el)
      const own = zIndex === '0' || (zIndex === 'auto' && (isolation === 'isolate' || opacity !== '1' || willChange !== 'auto' || [transform, scale, translate, rotate, filter].some((is) => is !== 'none')))
      if (position === 'static' || !own) continue
      const was = el.style.zIndex
      el.style.zIndex = '1'
      back.push(() => (el.style.zIndex = was))
    }
    return () => back.forEach((put) => put())
  }, [there])

  const button = () => root.current?.querySelector<HTMLElement>(':scope > button')
  const all = () => [...(list.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? [])]
  /** Which action has the focus once they are out: opened by a key, one of them does. */
  const wanted = useRef<number>(undefined)
  useEffect(() => {
    if (open && wanted.current !== undefined) all().at(wanted.current)?.focus({ preventScroll: true })
    wanted.current = undefined
  }, [open])

  const keys = (event: KeyboardEvent) => {
    if (disabled || !items.length || event.altKey || event.ctrlKey || event.metaKey) return
    const { key } = event
    // (Held, the Enter that let them out would choose one, and the next.)
    if (event.repeat && (key === 'Enter' || key === ' ')) return event.preventDefault()
    const [forth, back] = place.rtl ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft']
    const step = key === 'ArrowDown' || key === forth ? 1 : key === 'ArrowUp' || key === back ? -1 : 0
    if (!open) {
      if (key !== 'ArrowDown' && key !== 'ArrowUp') return
      wanted.current = step > 0 ? 0 : -1
      setOpen(true)
    } else if (key === 'Escape') {
      // (What it stands in, a dialog, stays open.)
      event.stopPropagation()
      if (hand.current) clearTimeout(hand.current.timer)
      hand.current = null
      setOpen(false)
      button()?.focus()
    } else if (key === 'Tab') {
      return setOpen(false)
    } else {
      const list = all()
      const at = list.indexOf(document.activeElement as HTMLElement)
      const to = key === 'Home' ? 0 : key === 'End' ? list.length - 1 : step ? (at < 0 ? (step > 0 ? 0 : list.length - 1) : (at + step + list.length) % list.length) : -1
      if (to < 0) {
        // A letter goes to the next action that begins with it, as in every menu.
        if (isTypeaheadKey(event.nativeEvent)) list[find(key, items.map((item) => item.label), at)]?.focus()
        return
      }
      list[to]?.focus()
    }
    event.preventDefault()
  }
  const select = (item: GlassRadialMenuItem | undefined) => {
    if (!item || item.disabled) return
    setOpen(false)
    if (list.current?.contains(document.activeElement)) button()?.focus()
    item.onSelect?.()
  }

  // Press, pull towards one, let go. (`by`: this press let them out; `far`: it has become a pull.)
  const hand = useRef<{ id: number; x: number; y: number; by: boolean; far: boolean; at: number; timer: ReturnType<typeof setTimeout> }>(null)
  const pulled = useRef(false)
  useEffect(() => () => clearTimeout(hand.current?.timer), [])
  // (Turned off while it is held: nothing comes of that press.)
  useEffect(() => {
    const press = hand.current
    if (!disabled || !press) return
    clearTimeout(press.timer)
    hand.current = null
    if (press.by) setOpen(false)
  }, [disabled, setOpen])
  const down = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(event)
    pulled.current = false
    if (event.defaultPrevented || event.button !== 0 || !event.isPrimary || disabled || !items.length) return
    event.currentTarget.setPointerCapture(event.pointerId)
    // (A quick pull is over before they are out: where they will stand is known by then.)
    if (!open) setPlace({ room: roomOf(root.current!), rtl: getComputedStyle(root.current!).direction === 'rtl' })
    const press = { id: event.pointerId, x: event.clientX, y: event.clientY, by: false, far: false, at: -1, timer: setTimeout(() => letOut(), HOLD) }
    const letOut = () => {
      if (hand.current !== press || open) return
      press.by = pulled.current = true
      setOpen(true)
    }
    hand.current = press
  }
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(event)
    const press = hand.current
    if (press?.id !== event.pointerId) return
    if (!press.far) {
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) < PULL) return
      press.far = pulled.current = true
      clearTimeout(press.timer)
      getGlassEngine()?.dim(event.pointerId)
      if (!open) {
        press.by = true
        setOpen(true)
      }
    }
    const box = root.current!.getBoundingClientRect()
    const by = zoomOf(root.current!)
    const [x, y] = [(event.clientX - box.left - box.width / 2) / by, (event.clientY - box.top - box.height / 2) / by]
    const far = Math.hypot(x, y)
    const angle = Math.atan2(x, -y)
    // The ring it is over, or the last one before it; and there the one whose direction is nearest.
    const rings = [...new Set(spots.map((spot) => spot.far))]
    const ring = rings.reduce((a, b) => (Math.abs(b - far) < Math.abs(a - far) ? b : a))
    const off = (spot: Spot) => (spot.far === ring ? Math.abs(Math.atan2(Math.sin(angle - spot.angle), Math.cos(angle - spot.angle))) : 9)
    const at = spots.reduce((best, spot, i) => (off(spot) < off(spots[best]) ? i : best), 0)
    press.at = far > across * 0.7 && off(spots[at]) < Math.PI / 4 ? at : -1
    setAim(press.at)
  }
  const up = (event: PointerEvent<HTMLButtonElement>) => {
    const press = hand.current
    if (press?.id !== event.pointerId) return
    clearTimeout(press.timer)
    hand.current = null
    if (!press.far) return
    setAim(-1)
    if (event.type === 'pointerup' && press.at >= 0) {
      select(items[press.at])
      // (One that is off: they go back in all the same, as nothing else will come of this press.)
      if (items[press.at]?.disabled && press.by) setOpen(false)
    } else if (press.by) setOpen(false)
  }

  const glass = { material, surface, tint, tempo, size, pull: false, slack: SLACK }
  const look = `${SIZE[size]} ${material === 'tinted' || /(^|\s)!?bg-/.test(buttonClassName) ? '' : FROST} ${buttonClassName}`
  const has = (word: string) => new RegExp(`(^|\\s)!?${word}(\\s|$)`).test(className)
  // (On its way out it says what it said.)
  const [said, setSaid] = useState(0)
  if (aim >= 0 && aim !== said) setSaid(aim)
  const spot = spots[said]
  return (
    <div
      ref={root}
      style={style}
      data-glass-skip=""
      onKeyDown={keys}
      onBlur={(event: FocusEvent) => open && event.relatedTarget && !root.current?.contains(event.relatedTarget as Node) && setOpen(false)}
      className={`isolate ${inline(className)} size-fit shrink-0 ${there ? 'z-40' : ''} ${has('(absolute|fixed|sticky)') ? '' : '[:where(&)]:relative'} ${className}`}
    >
      <Shown.Provider value={{ icon, open }}>
        <GlassButton
          {...glass}
          disabled={disabled}
          aria-label={label}
          aria-haspopup={items.length ? 'menu' : undefined}
          aria-expanded={items.length ? open : undefined}
          aria-controls={there ? id : undefined}
          data-drawer-no-drag=""
          data-carousel-no-drag=""
          {...rest}
          ref={ref}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={(event: PointerEvent<HTMLButtonElement>) => (onPointerUp?.(event), up(event))}
          onPointerCancel={(event: PointerEvent<HTMLButtonElement>) => (onPointerCancel?.(event), up(event))}
          onContextMenu={(event: MouseEvent<HTMLButtonElement>) => {
            onContextMenu?.(event)
            // (A finger that is held asks for them, not for the browser's own menu.)
            if (hand.current) event.preventDefault()
          }}
          onClick={(event: MouseEvent<HTMLElement>) => {
            // (The click at the end of a pull.)
            if (pulled.current && event.detail) return void (pulled.current = false)
            onClick?.(event as MouseEvent<HTMLButtonElement>)
            if (event.defaultPrevented || !items.length) return
            // (A key's click lands nowhere. Safari gives a pressed button no focus, and Escape is heard from where that is.)
            if (!open && event.detail === 0) wanted.current = 0
            else event.currentTarget.focus({ preventScroll: true })
            setOpen(!open)
          }}
          className={`touch-none [-webkit-touch-callout:none] ${look}`}
        >
          <Face />
        </GlassButton>
      </Shown.Provider>
      {there && (
        <Ring id={id} label={label} items={items} open={open} aim={aim} spots={spots} across={across} list={list} mounted={mounted} glass={{ ...glass, className: look }} onAim={setAim} onSelect={select} onGone={() => setThere(false)} />
      )}
      <GlassTooltip open={aim >= 0} type="description">
        {there && (
          <GlassTooltipContent aria-hidden anchor={`[data-glass-radial="${id}${said}"]`} side={!spot ? 'top' : Math.abs(spot.x) > Math.abs(spot.y) + 1 ? (spot.x > 0 ? 'right' : 'left') : spot.y > 0 ? 'bottom' : 'top'} sideOffset={12} className="pointer-events-none">
            {items[said]?.label}
          </GlassTooltipContent>
        )}
      </GlassTooltip>
    </div>
  )
}

type RingProps = {
  id: string
  label: string
  items: readonly GlassRadialMenuItem[]
  open: boolean
  aim: number
  spots: readonly Spot[]
  across: number
  list: RefObject<HTMLDivElement | null>
  mounted: RefObject<boolean>
  glass: Omit<GlassButtonProps, 'children'>
  onAim: (at: number) => void
  onSelect: (item: GlassRadialMenuItem) => void
  onGone: () => void
}

function Ring({ id, label, items, open, aim, spots, across, list, mounted, glass, onAim, onSelect, onGone }: RingProps) {
  const [over, setOver] = useState(false)
  useBudding(list, mounted, open, over ? -1 : aim, spots, onGone)
  return (
    // (Under the button, out of which they come.)
    <div ref={list} id={id} role="menu" aria-label={label} inert={!open} className="absolute top-1/2 left-1/2 -z-1 size-0">
      {items.map((item, i) => (
        <div key={i} role="none" data-glass-radial={`${id}${i}`} className="absolute flex" style={{ left: spots[i].x - across / 2, top: spots[i].y - across / 2 }}>
          <GlassButton
            {...glass}
            role="menuitem"
            tabIndex={-1}
            aria-label={item.label}
            aria-disabled={item.disabled || undefined}
            // A mouse that is over it, a finger that is on it, the keyboard: it says its name.
            onPointerEnter={(event: PointerEvent) => event.pointerType !== 'touch' && (setOver(true), onAim(i))}
            onPointerLeave={() => (setOver(false), onAim(-1))}
            onPointerDown={() => onAim(i)}
            onPointerCancel={() => onAim(-1)}
            onFocus={(event: FocusEvent) => event.target.matches(':focus-visible') && onAim(i)}
            onBlur={() => onAim(-1)}
            onClick={() => onSelect(item)}
            className={`aria-disabled:cursor-not-allowed ${glass.className}`}
          >
            <span data-icon="" className="flex shrink-0">
              {item.icon}
            </span>
          </GlassButton>
        </div>
      ))}
    </div>
  )
}

export default GlassRadialMenu
