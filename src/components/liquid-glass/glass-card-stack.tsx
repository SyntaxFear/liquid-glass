'use client'

// GlassCardStack — cards in a pile, one on top of the other: flick the top one away and the next is there.
//
//   <GlassCardStack aria-label="Tips" className="h-56 w-72">
//     <Tip … />
//     <Tip … />
//   </GlassCardStack>
//   <GlassCardStack variant="bare" loop aria-label="Photos" className="h-80 w-60">   // a picture is the whole card
//     <img … className="size-full rounded-[28px] object-cover" />
//   </GlassCardStack>
//
// Each child is a card. Drag it to either side and let go, or flick it: it goes on that way, and the pile comes
// up under it. Under the pile are two buttons and how far one is; the arrow keys do the same. Back brings the
// last card in again from the side it left by. At the end the card gives a little and comes back, unless the pile goes round (`loop`).
//
// It lies like the kit's toasts: two cards show behind the top one, each 10 px lower and 5% smaller. A card is
// GlassCard's glass, or with `bare` whatever you bring. At most three are in the page and those on their way out, so there may be
// hundreds; what a visitor writes in one is yours to keep. Cards are all as large as the largest of those three:
// give the pile a height where they differ, so that it stands still.
//
// The cards move on the engine's springs, and one that comes back can be caught on its way. Under reduced motion they fade. Without WebGL2 they
// are GlassCard's plain look, and move all the same. Needs UI SDK's packages, as GlassEmptyState does.
// COPY VERBATIM. MIT, see LICENSE.

import { Children, useCallback, useEffect, useLayoutEffect, useRef, useState, type DragEvent, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type Ref } from 'react'

import { clamp, getGlassEngine, SPRINGS, stepSpring, type Spring } from './engine'
import { GlassCard } from './glass-card'
import { GlassEmptyState } from './glass-empty-state'
import { across, FOCUS, giveWay, Glyph, noWider, ownsTap, QUIET, still, useAnswers } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { drive, layerOf } from './glass-sortable'

export type GlassCardStackProps = {
  /** The cards, the first one on top. Give each a `key` where they come and go. */
  children?: ReactNode
  /** The card on top, by its place among them, from 0 (yours to keep, with `onValueChange`). */
  value?: number
  /** The card on top at first. Default 0. */
  defaultValue?: number
  /** Runs with the place of the card that comes on top. */
  onValueChange?: (value: number) => void
  /** After the last card the first one comes again. Default false. */
  loop?: boolean
  /** `glass`: each child lies on a GlassCard. `bare`: each is a card as it is, a picture or a block of colour with corners of its own. Default `glass`. */
  variant?: 'glass' | 'bare'
  /** The two buttons and how far one is, under the pile. Without them the pile itself is the stop for Tab. Default true. */
  controls?: boolean
  /** The name of the button back. Default `Previous card`. */
  previousLabel?: string
  /** The name of the button on. Default `Next card`. */
  nextLabel?: string
  /** How far one is, for the eye and for a screen reader. Default: "2 of 5". */
  countLabel?: (card: number, count: number) => string
  /** What stands there when there are no cards. Default `Nothing here`. */
  empty?: ReactNode
  /** On each GlassCard: its room at the edges (`p-5` by default), its corners. */
  cardClassName?: string
  /** On the pile: its size (as wide as its place and as high as its cards by default). */
  className?: string
  /** The whole of it. */
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** GlassToast's pile: this much lower (px) and smaller for each card in front, and so many are seen. */
const PILE = { lower: 10, smaller: 0.05, seen: 3 }
/** A card that goes away goes as far as this (× its width), and begins to fade after this share of the way. */
const AWAY = { far: 1.1, fades: 0.4 }
/** GlassItem's hand: a finger has gone this far (px) before it is a drag, and let go it would go on for this long (ms). It leaves if it had come past this share of its width. */
const HAND = { slop: 8, on: 120, leaves: 0.35 }
/** Where there is no card to go to it gives at most this much (px): Sortable's band. */
const BAND = 24
/** Reduced motion: how long it takes to fade (s). */
const FADE = 0.15
/** What keeps the arrow keys for itself, and what keeps the pointer. */
const KEYED = 'input,textarea,select,[contenteditable],[role=slider],audio,video'
const FIELDS = `${KEYED},[data-drawer-no-drag]`
/** Room in the glass's picture of the page: as far as a card may be drawn past its place, for the ones that are only pushed. */
const SLACK = { x: 96, y: 48, fixedWidth: true }

/** Until the glass has drawn, and without WebGL2: a line round each card, or white ones on each other would be one. */
const PLAIN = 'not-data-[glass-tone]:border-black/10 not-data-[glass-tone]:shadow-sm'

/** Where a card is: 0 on the pile, 1 gone. `side`: the way it went, −1 for the left. `faded`: under reduced motion, how much of it has. */
type Way = { gone: Spring; side: number; faded: number }
type Hold = { id: number; key: string; x: number; y: number; from: number; at: number; moves: boolean; seen: { time: number; x: number }[] }

export function GlassCardStack({
  children,
  value,
  defaultValue = 0,
  onValueChange,
  loop = false,
  variant = 'glass',
  controls = true,
  previousLabel = 'Previous card',
  nextLabel = 'Next card',
  countLabel = (card, count) => `${card} of ${count}`,
  empty = 'Nothing here',
  cardClassName = '',
  className = '',
  onKeyDown,
  onFocus,
  onBlur,
  ref,
  ...rest
}: GlassCardStackProps) {
  const cards = Children.toArray(children).map((child, i) => ({ child, key: typeof child === 'object' && 'key' in child && child.key !== null ? String(child.key) : `.${i}` }))
  const keys = cards.map(({ key }) => key)
  const count = cards.length

  // ── Which one is on top ───────────────────────────────────────────────────
  // It is a card, and not a number: with one more before it, the same card stays.
  const [own, setOwn] = useState<{ key: string | null; index: number; by: number }>({ key: null, index: defaultValue, by: 1 })
  const within = (at: number) => (count ? (loop ? ((Math.round(at) % count) + count) % count : clamp(Math.round(at), 0, count - 1)) || 0 : 0)
  const known = own.key === null ? -1 : keys.indexOf(own.key)
  // With a `value` of yours that comes late: what was asked for is on top at once, and the next step starts from there.
  const given = value == null ? undefined : within(value)
  const [asks, setAsks] = useState<{ given?: number; all: number[] }>({ given, all: [] })
  let { all } = asks
  if (asks.given !== given) {
    // (Not one of them: it is a card of your own.)
    const echo = given === undefined ? -1 : all.indexOf(given)
    all = echo < 0 ? [] : all.slice(echo + 1)
    setAsks({ given, all })
  }
  // (The cards are other ones than when it was asked for, one that was swiped away has been taken out: your `value` says which is on top.)
  if (all.length && keys[within(all.at(-1)!)] !== own.key) {
    all = []
    setAsks({ given, all })
  }
  const index = within(all.at(-1) ?? given ?? (known < 0 ? own.index : known))
  const top = count ? keys[index] : null
  if (count && (own.key !== top || own.index !== index)) setOwn({ ...own, key: top, index })

  /** What was on top before, the cards that are on their way out (the last one first), and whether the top one came back in. */
  const [scene, setScene] = useState<{ top: string | null; index: number; out: string[]; back: boolean; missed: number; taken?: { key: string; child: ReactNode } }>({ top, index, out: [], back: false, missed: 0 })
  /** What each card held when it was last drawn: one that you take out fades with that. */
  const drawn = useRef(new Map<string, ReactNode>())
  if (scene.top !== top) {
    const was = scene.top === null ? -1 : keys.indexOf(scene.top)
    const on = (index - was + count) % count
    // (Of two that go round, the other one is as near both ways: the way it was asked for.)
    const ahead = !loop ? index > was : on * 2 === count ? own.by > 0 : on * 2 < count
    const forward = was >= 0 && top !== null && ahead
    setScene({
      top,
      index,
      out: [...(forward ? [keys[was]] : []), ...scene.out].filter((key) => key !== top && keys.includes(key)),
      back: was >= 0 && !ahead,
      // (Taken away by you: the pile comes up all the same.)
      missed: scene.missed + (was < 0 && scene.top !== null ? 1 : 0),
      // (Emptied, there is no pile to fade on: it would lie over the next cards.)
      taken: top === null ? undefined : was < 0 && scene.top !== null && drawn.current.has(scene.top) ? { key: scene.top, child: drawn.current.get(scene.top) } : scene.taken,
    })
  } else if (scene.taken && keys.includes(scene.taken.key)) setScene({ ...scene, taken: undefined })
  else if (scene.out.some((key) => !keys.includes(key))) setScene({ ...scene, out: scene.out.filter((key) => keys.includes(key)) })
  const out = scene.top === top ? scene.out.filter((key) => keys.includes(key)) : []
  const taken = scene.taken && !keys.includes(scene.taken.key) ? scene.taken : undefined
  const pile: string[] = []
  for (let i = 0; i < Math.min(PILE.seen, loop ? count : count - index); i++) {
    const key = keys[(index + i) % count]
    if (!out.includes(key)) pile.push(key)
  }
  const can = (by: number) => count > 1 && (loop || !!cards[index + by])
  const tell = useAnswers(given, () => index, () => setAsks({ given, all: [] }))
  // (Two steps in one go, before a render.)
  const asked = useRef(index)
  useLayoutEffect(() => {
    asked.current = index
  })
  const go = (to: number) => {
    const next = within(to)
    if (next === asked.current) return
    setOwn({ key: keys[next], index: next, by: Math.sign(to - asked.current) })
    asked.current = next
    if (given !== undefined) setAsks((now) => ({ ...now, all: [...now.all, next] }))
    tell(next)
    onValueChange?.(next)
  }

  // ── Where they are ────────────────────────────────────────────────────────
  const root = useRef<HTMLDivElement | null>(null)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const holdRoot = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  const box = useRef<HTMLDivElement>(null)
  const els = useRef(new Map<string, HTMLDivElement>())
  const ways = useRef(new Map<string, Way>())
  /** The pile is still this many places lower than it should be: a card was taken away from it. */
  const lift = useRef<Spring>({ x: 0, v: 0 })
  const hold = useRef<Hold | null>(null)
  const release = useRef<(() => void) | null>(null)
  const now = useRef({ pile, out, variant, can })
  now.current = { pile, out, variant, can }

  const wayOf = (key: string) => {
    let way = ways.current.get(key)
    if (!way) ways.current.set(key, (way = { gone: { x: 0, v: 0 }, side: 0, faded: 0 }))
    return way
  }
  const far = () => (box.current?.offsetWidth || 1) * AWAY.far
  const start = () => (box.current && getComputedStyle(box.current).direction === 'rtl' ? 1 : -1)

  /**
   * How far a card may be drawn past the pile: to the edge of what it stands in, or that could be scrolled sideways. Only
   * for as long as one is out there: the page may move the pile, and then that room would be too much of it.
   */
  const makeRoom = () => {
    const el = root.current
    const frame = box.current?.parentElement
    if (!el || !frame) return
    let around: HTMLElement | null = el.parentElement
    while (around && around !== document.body && getComputedStyle(around).overflowX === 'visible') around = around.parentElement
    const page = !around || around === document.body
    const edge = page ? { left: 0, right: document.documentElement.clientWidth } : around!.getBoundingClientRect()
    const mine = el.getBoundingClientRect()
    const room = (px: number) => `${clamp(Math.floor(px), 0, Math.ceil(mine.width * AWAY.far) + 64)}px`
    frame.style.setProperty('--glass-stack-left', room(mine.left - edge.left))
    frame.style.setProperty('--glass-stack-right', room(edge.right - mine.right))
    frame.toggleAttribute('data-roomy', true)
  }
  const endRoom = () => box.current?.parentElement?.toggleAttribute('data-roomy', false)

  const paint = () => {
    const { pile, out, variant } = now.current
    const calm = still()
    const reach = far()
    // Each card in front that is not all gone keeps the ones behind it down by the rest.
    let deep = lift.current.x + (calm ? 0 : out.reduce((sum, key) => sum + 1 - clamp(wayOf(key).gone.x), 0))
    const write = (key: string, depth: number, z: number) => {
      const el = els.current.get(key)
      if (!el) return
      const { gone, side, faded } = wayOf(key)
      const leaves = calm ? faded : clamp((Math.abs(gone.x) - AWAY.fades) / (1 - AWAY.fades))
      el.style.translate = `${(gone.x * side * reach).toFixed(2)}px ${(depth * PILE.lower).toFixed(2)}px`
      el.style.scale = `${(1 - depth * PILE.smaller).toFixed(4)}`
      el.style.opacity = `${Math.min(1 - leaves, clamp(PILE.seen + 0.5 - depth))}`
      el.style.zIndex = String(z)
      // (What is written on a card of glass is seen as it comes up, and not through the one before it.)
      const inside = el.querySelector<HTMLElement>(':scope > [data-glass-host] > [data-inside]')
      if (inside) inside.style.opacity = variant === 'glass' ? String(1 - clamp(depth)) : ''
      el.firstElementChild?.dispatchEvent(new Event('glass-measure'))
    }
    out.forEach((key, i) => write(key, 0, 20 + out.length - i))
    pile.forEach((key, i) => {
      write(key, deep, 10 - i)
      deep += calm ? 1 : 1 - clamp(wayOf(key).gone.x)
    })
  }

  const step = (dt: number) => {
    const { pile, out } = now.current
    const each = Math.min(dt, 1 / 30)
    const calm = still()
    let moves = false
    const landed: string[] = []
    for (const key of [...out, ...pile]) {
      const way = wayOf(key)
      const target = out.includes(key) ? 1 : 0
      if (hold.current?.moves && hold.current.key === key) {
        way.gone = { x: hold.current.at, v: 0 }
        way.faded = 0
        continue
      }
      if (calm) {
        // Nothing travels: one that goes fades where it is, and one that comes is there and fades in.
        way.gone.v = 0
        if (!target) way.gone.x = 0
        way.faded = clamp(way.faded + (target ? each : -each) / FADE)
        if (way.faded !== target) moves = true
        else if (target) landed.push(key)
      } else {
        way.faded = 0
        const goes = stepSpring(way.gone, target, SPRINGS.slide, each)
        // (What is out of sight has landed. Its spring would swing on for a while.)
        if (target && way.gone.x > 0.98) landed.push(key)
        else moves ||= goes
      }
    }
    if (calm) lift.current = { x: 0, v: 0 }
    else moves = stepSpring(lift.current, 0, SPRINGS.slide, each) || moves
    // (The page can grow narrower on the way: a phone is turned, a pane beside it opens.)
    if (box.current?.parentElement?.hasAttribute('data-roomy')) makeRoom()
    paint()
    if (landed.length) {
      for (const key of landed) {
        const { side } = wayOf(key)
        ways.current.set(key, { gone: { x: 0, v: 0 }, side, faded: 0 })
        // (In a pile that goes round it is at the bottom of it again.)
        if (els.current.has(key)) els.current.get(key)?.animate({ opacity: [0, 1] }, { duration: 200, easing: 'ease-out' })
      }
      setScene((was) => ({ ...was, out: was.out.filter((key) => !landed.includes(key)) }))
    }
    if (!moves) {
      release.current = null
      // (One that has just landed is drawn out there until it is taken out of the page, which wakes this again.)
      if (!hold.current?.moves && !landed.length) endRoom()
    }
    return moves
  }
  const latest = useRef(step)
  latest.current = step
  const wake = () => {
    release.current ??= drive((dt) => latest.current(dt))
  }

  /** Whether the focus is in here. What is taken out of the page with it says nothing of that. */
  const focused = useRef(false)
  const had = useRef({ top: scene.top, buttons: false })
  const done = useRef(scene)
  useLayoutEffect(() => {
    if (done.current !== scene) {
      const was = done.current
      done.current = scene
      if (was.top !== scene.top) {
        for (const key of scene.out) wayOf(key).side ||= start()
        if (scene.back && scene.top !== null) {
          const way = wayOf(scene.top)
          // It comes in from where it went, or, not all gone yet, turns round.
          if (!was.out.includes(scene.top)) Object.assign(way, { gone: { x: still() ? 0 : 1, v: 0 }, faded: 1, side: way.side || start() })
        }
        if (scene.out.length || scene.back) makeRoom()
        if (scene.missed !== was.missed && !still()) lift.current.x += 1
        if (hold.current && hold.current.key !== scene.top) hold.current = null
        // The focus goes along: what it was in is out of reach now.
        const front = scene.top === null ? null : els.current.get(scene.top)
        const active = document.activeElement
        const kept = active && box.current?.contains(active) && active !== box.current && !front?.contains(active)
        if (kept) (front ?? root.current)?.focus({ preventScroll: true })
      }
      wake()
    }
    // (Taken out with the card or the button it was in, it is nowhere.)
    const less = had.current.top !== scene.top || had.current.buttons !== (controls && count > 1)
    had.current = { top: scene.top, buttons: controls && count > 1 }
    if (less && focused.current && (!document.activeElement || document.activeElement === document.body)) (els.current.get(scene.top ?? '') ?? root.current)?.focus({ preventScroll: true })
    // (React has just written the places at rest where they are other ones.)
    paint()
  })
  useEffect(
    () => () => {
      release.current?.()
      release.current = null
      hold.current = null
    },
    [],
  )
  // One that you have taken out fades where it was.
  const leaves = taken?.key
  useLayoutEffect(() => {
    const el = leaves === undefined ? undefined : els.current.get(leaves)
    if (!el) return
    const fade = el.animate({ opacity: 0 }, { duration: FADE * 1000, easing: 'ease-out', fill: 'forwards' })
    fade.onfinish = () => setScene((was) => ({ ...was, taken: undefined }))
    return () => fade.cancel()
  }, [leaves])
  useLayoutEffect(() => {
    drawn.current = new Map(cards.map(({ key, child }) => [key, child]))
  })
  // Cards that have not been in the page for a while need no place in memory, but for the side they went by.
  useEffect(() => {
    for (const key of ways.current.keys()) if (!keys.includes(key)) ways.current.delete(key)
  })

  // ── The hand ──────────────────────────────────────────────────────────────
  const spent = useRef(false)
  const letGo = (event: PointerEvent | null) => {
    const held = hold.current
    if (!held || (event && event.pointerId !== held.id)) return
    hold.current = null
    if (!held.moves) return
    const way = wayOf(held.key)
    way.gone.x = held.at
    if (event?.type === 'pointerup') {
      ownsTap(event.currentTarget as HTMLElement)()
      const [first, last] = [held.seen[0], held.seen[held.seen.length - 1]]
      const speed = last && last.time > first.time && event.timeStamp - last.time < 80 ? (last.x - first.x) / (last.time - first.time) : 0
      const x = way.gone.x * way.side * far()
      way.gone.v = (speed * way.side * 1000) / far()
      // (Where it would have come to by itself, and not back over the pile.)
      if (can(1) && (x + speed * HAND.on) * way.side > (box.current?.offsetWidth ?? 0) * HAND.leaves) go(asked.current + 1)
    }
    wake()
  }
  const hand = {
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      spent.current = false
      const target = event.target as Element
      const front = top === null ? null : els.current.get(top)
      // (A dialog that was opened out of the card lies in it, and over the page.)
      if (event.button !== 0 || !event.isPrimary || hold.current || !top || !front?.contains(target) || layerOf(target) !== layerOf(front)) return
      // (The pile itself says "no drag" to a drawer round it: only what is in the card counts.)
      if (front.contains(target.closest(FIELDS))) return
      ownsTap(event.currentTarget)
      const { gone, side } = wayOf(top)
      hold.current = { id: event.pointerId, key: top, x: event.clientX, y: event.clientY, from: gone.x * side * far(), at: gone.x, moves: false, seen: [{ time: event.timeStamp, x: gone.x * side * far() }] }
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      const held = hold.current
      if (!held || event.pointerId !== held.id) return
      // (Let go outside the window, where nothing said so.)
      if (event.pointerType === 'mouse' && !event.buttons) return letGo(null)
      const dx = event.clientX - held.x
      if (!held.moves) {
        const dy = event.clientY - held.y
        if (Math.hypot(dx, dy) < HAND.slop) return
        // (The page scrolls.)
        if (Math.abs(dy) >= Math.abs(dx)) return void (hold.current = null)
        held.moves = true
        makeRoom()
        held.x += Math.sign(dx) * HAND.slop
        held.at = Math.abs(held.from) / far()
        spent.current = true
        event.currentTarget.setPointerCapture(event.pointerId)
        getGlassEngine()?.dim(event.pointerId)
        getSelection()?.removeAllRanges()
      }
      const asked = held.from + event.clientX - held.x
      const x = can(1) ? asked : Math.sign(asked) * BAND * (1 - Math.exp(-Math.abs(asked) / (BAND * 2)))
      const way = wayOf(held.key)
      way.side = Math.sign(x) || way.side || start()
      held.at = Math.abs(x) / far()
      held.seen = [...held.seen.filter(({ time }) => event.timeStamp - time < 80), { time: event.timeStamp, x }]
      wake()
    },
    onPointerUp: letGo,
    onPointerCancel: letGo,
    onClickCapture: (event: MouseEvent) => {
      if (!spent.current) return
      // (The click that ends a drag is no press on what is under it. One of a key is always meant.)
      spent.current = false
      if (!event.detail) return
      event.preventDefault()
      event.stopPropagation()
    },
    onDragStart: (event: DragEvent) => event.preventDefault(),
  }
  // Escape in the middle of a drag: the card goes back, and nothing else hears of it.
  useEffect(() => {
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || !hold.current?.moves) return
      event.preventDefault()
      event.stopPropagation()
      hold.current = null
      wake()
    }
    addEventListener('keydown', onEscape, true)
    return () => removeEventListener('keydown', onEscape, true)
  }, [])

  const keyed = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    const target = event.target as Element
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !count) return
    // (What has arrows of its own keeps them: a field, a slider, a row of tabs. And what has opened out of a card.)
    if (!event.currentTarget.contains(target) || layerOf(target) !== layerOf(event.currentTarget) || target.closest(`${KEYED},[role=tab],[role=radio],[role=option],[role=listbox],[role=menuitem],[role=gridcell],[role=spinbutton]`)) return
    const on = getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const to = event.key === on ? asked.current + 1 : event.key === 'ArrowLeft' || event.key === 'ArrowRight' ? asked.current - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : null
    if (to === null) return
    event.preventDefault()
    go(to)
  }

  const said = count ? countLabel(index + 1, count) : ''
  const button = (by: 1 | -1) => (
    <GlassSoftButton
      iconOnly
      // (It keeps the focus at the end, where a disabled one would lose it.)
      aria-disabled={!can(by) || undefined}
      aria-label={by > 0 ? nextLabel : previousLabel}
      onClick={() => go(asked.current + by)}
      className="relative before:absolute before:-inset-1.5 before:rounded-full aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
    >
      <Glyph name={by > 0 ? 'chevron-right' : 'chevron-left'} />
    </GlassSoftButton>
  )
  const byKey = new Map(cards.map((card) => [card.key, card.child]))

  return (
    <div ref={holdRoot} role="group" tabIndex={count ? undefined : -1} {...rest} onKeyDown={keyed} onFocus={(event) => (onFocus?.(event), (focused.current = event.currentTarget.contains(event.target)))} onBlur={(event) => (onBlur?.(event), (focused.current = false))} className={`not-prose flex min-w-0 flex-col ${count ? '' : `rounded-[28px] ${FOCUS}`} ${across(className)} ${noWider(className)} ${className}`}>
      {!count ? (
        <div className="grid min-h-24 flex-1 place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>
      ) : (
        <>
          <div className="pointer-events-none relative flex min-h-0 flex-1 flex-col data-roomy:z-1 data-roomy:-mr-(--glass-stack-right) data-roomy:-ml-(--glass-stack-left) data-roomy:overflow-x-clip data-roomy:pr-(--glass-stack-right) data-roomy:pl-(--glass-stack-left)">
            {/* The pile, and under it the room for the edges of the two behind the top one. */}
            <div
              ref={box}
              {...hand}
              {...(controls && count > 1 ? undefined : { tabIndex: count > 1 ? 0 : undefined, role: 'group', 'aria-label': said })}
              data-glass-skip=""
              data-drawer-no-drag=""
              data-carousel-no-drag=""
              className={`pointer-events-auto relative isolate grid min-h-0 min-w-0 flex-1 touch-pan-y grid-cols-[minmax(0,1fr)] rounded-[28px] ${count > 1 ? 'mb-5' : ''} ${FOCUS}`}
            >
              {[...out, ...(taken ? [taken.key] : []), ...pile].map((key) => {
                const goes = key === taken?.key
                const depth = Math.max(0, pile.indexOf(key))
                const front = key === top
                const inside = goes ? taken?.child : byKey.get(key)
                return (
                  <div
                    key={key}
                    ref={(el) => {
                      if (el) els.current.set(key, el)
                      else els.current.delete(key)
                    }}
                    role="group"
                    aria-label={goes ? undefined : countLabel(keys.indexOf(key) + 1, count)}
                    aria-hidden={front ? undefined : true}
                    inert={!front}
                    tabIndex={-1}
                    className={`col-start-1 row-start-1 min-h-0 min-w-0 origin-bottom rounded-[28px] ${FOCUS} ${count > 1 ? 'select-none [&_:is(input,textarea,[contenteditable],[popover],dialog)]:select-text [-webkit-touch-callout:none]' : ''}`}
                    style={{ translate: `0px ${depth * PILE.lower}px`, scale: `${1 - depth * PILE.smaller}`, zIndex: goes ? 40 : 10 - depth }}
                  >
                    {variant === 'bare' ? (
                      <div className="h-full">{inside}</div>
                    ) : (
                      <GlassCard slack={SLACK} className={`h-full ${PLAIN} ${giveWay(cardClassName, 'p-5')} ${cardClassName}`}>
                        <div data-inside="" className="h-full" style={{ opacity: depth ? 0 : 1 }}>
                          {inside}
                        </div>
                      </GlassCard>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
          {count > 1 && (
            <div className={controls ? 'relative z-1 mt-4 flex shrink-0 items-center justify-center gap-3' : 'contents'}>
              {controls && button(-1)}
              <span aria-live="polite" className={controls ? `min-w-14 text-center text-[13px] leading-5 tabular-nums ${QUIET}` : 'sr-only fixed!'}>
                {said}
              </span>
              {controls && button(1)}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default GlassCardStack
