'use client'

// GlassTour — a walk through a new screen. The page dims except for a window over the one thing that is
// being shown, and a card of glass beside it says what it is. Next, and the window travels to the next
// thing, the card with it; what is out of sight is scrolled into view on the way.
//
//   <GlassTour
//     storageKey="tour-2026"                          // by itself, the first time, and never again
//     steps={[
//       { title: 'Welcome aboard', content: 'Four things, half a minute.' },          // in the middle
//       { target: '#search', title: 'Find a trip', content: 'By place, guide or date.' },
//       { target: filters, title: 'Narrow it down', side: 'right' },                   // a ref
//       { target: '#new', title: 'Your turn', content: 'Press it.', interactive: true },
//     ]}
//   />
//
// A `target` is a selector, a ref or a function. The window takes its corners, a little larger. One that
// is not on the page (a button only an admin has, a sidebar a phone hides) is passed over and not
// counted. The card stands under it unless `side` says otherwise, and where there is no room it goes to
// another side. Behind the window nothing can be pressed, and neither can the thing in it, unless the
// step is `interactive`: then it works as always, with the keyboard too.
// Next and Back are also → and ←, Skip is Escape. The tour can be yours to run: `open`, `step` and their
// callbacks, for a "Show me around" in a menu, or to go on when the thing itself was pressed.
// Say little: three to five steps, and only what cannot be seen by looking. One thing to point out is a
// GlassPopover, and a form in parts has a GlassStepper.
// The card is Dialog's: its glass, its corners, its buttons. UI SDK's Dialog owns the top layer, the focus
// (in the card, and back where it was at the end), Escape and ARIA; the window, the way and the scrolling
// are the kit's. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion nothing travels or scrolls
// by: each step is there at once. So it is without WebGL2, on a plain frosted card.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Dialog, DialogBackdrop, DialogContent, DialogDescription, DialogTitle } from '@ui-sdk/react/dialog'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode, type RefObject } from 'react'

import { SPRINGS, clamp, getGlassEngine, stepSpring, type Spring } from './engine'
import { GlassCard } from './glass-card'
import { PANE_GLASS, PANE_SHADOW, useOpener, usePaneGlass } from './glass-dialog'
import { useGrow } from './glass-grow'
import { KEEPS_FOCUS, POP, heedless, isKept, keep, Going, useAsOpen, useValue, ownWidth, noWider, useOpenAlong } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type GlassTourSide = 'top' | 'right' | 'bottom' | 'left'

export type GlassTourStep = {
  /** What it is about: a CSS selector, a ref, or a function that gives the element. Left out, the card stands in the middle of the screen. */
  target?: string | RefObject<Element | null> | (() => Element | null)
  /** What it is, in a few words. */
  title: ReactNode
  /** What it is good for, in a sentence or two. */
  content?: ReactNode
  /** The side of the target the card stands on. Where there is no room it goes to another. Default `bottom`. */
  side?: GlassTourSide
  /** How the card lines up with the target along that side. Default `center`. */
  align?: 'start' | 'center' | 'end'
  /** The target can be used while it is shown. Default false. */
  interactive?: boolean
  /** The room between the target and the edge of the window, in px. Default 8. */
  padding?: number
}

export type GlassTourProps = {
  /** The steps, in order. One whose target is not on the page is passed over. */
  steps: GlassTourStep[]
  /** Whether it runs: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether it runs once the page is there, when it keeps that itself. Default false. */
  defaultOpen?: boolean
  /** Runs with `true` when it opens by itself, and with `false` at the end or when it is skipped. */
  onOpenChange?: (open: boolean) => void
  /** Which step it is at, from 0: yours to keep, with `onStepChange`. */
  step?: number
  /** The step it begins with. Default 0. */
  defaultStep?: number
  /** Runs with the step it goes to. */
  onStepChange?: (step: number) => void
  /** Opens it by itself the first time, and remembers under this name, in this browser, that it was seen. */
  storageKey?: string
  /** Runs when the last step is done, and not when the tour is skipped. */
  onFinish?: () => void
  /** How dark the page goes around the window, 0–1. Default 0.4, and 0.6 on a dark page, where less is not seen. */
  dim?: number
  /** The button that goes on. Default `Next`. */
  nextLabel?: string
  /** The button that goes back. Default `Back`. */
  previousLabel?: string
  /** The button that ends it before its end. Default `Skip`. */
  skipLabel?: string
  /** What the button that goes on says on the last step. Default `Done`. */
  doneLabel?: string
  /** What a screen reader says for the dots; past five steps it is written in their place. Default `2 of 5`. */
  countLabel?: (step: number, steps: number) => string
  /** On the card: its width (`w-*`; 22rem by default) and its corners (`rounded-*`; 38 px). */
  className?: string
}

/** Between the window and the card, and between the card and the edges of the screen (px). */
const GAP = 12
const EDGE = 12
const PADDING = 8
/** The window's corners are the target's, grown by that room, and never tighter than this (px). */
const CORNER = 16
/** A target nearer than this to the top or the bottom of the screen (px) is brought to the middle: a header may lie over it, and the card needs room. */
const NEAR = 72
/** The page scrolls at the pace the window travels at (a lens on its way to an option), without its swing. */
const SCROLL = { ...SPRINGS.slide, zeta: 1 }
/** Room in the card's picture of the page, so that it takes no new one on most of its ways. */
const SLACK = { x: 256, y: 256, fixedWidth: true }
const OPPOSITE: Record<GlassTourSide, GlassTourSide> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }
const SIDES: GlassTourSide[] = ['bottom', 'top', 'right', 'left']
/** Up to this many steps are dots. */
const DOTS = 5

const isShown = (el: Element) => el.getClientRects().length > 0
/** (Of several, the first that is to be seen: a page may have one for the phone and one for the desk.) */
const find = (target: NonNullable<GlassTourStep['target']>) => {
  const found = typeof target === 'string' ? [...document.querySelectorAll(target)] : [typeof target === 'function' ? target() : target.current]
  return found.find((el) => !!el && isShown(el)) ?? null
}
const isThere = ({ target }: GlassTourStep) => !target || !!find(target)

const STOPS = ':is(a[href],button,input,select,textarea,summary,[tabindex],[contenteditable=true])'
/** What Tab reaches in it, itself included. */
const stopsIn = (el: Element) => [el, ...el.querySelectorAll(STOPS)].filter((stop): stop is HTMLElement => stop.matches(STOPS) && (stop as HTMLElement).tabIndex >= 0 && !stop.matches(':disabled') && isShown(stop))

// ── The way from step to step ───────────────────────────────────────────────

type Scroll = { box: Element; x: Spring; y: Spring; left: number; top: number }

/**
 * What has to scroll, and how far, for the target to be seen. The browser is asked: it scrolls there
 * and back before anything is drawn, whatever the target lies in.
 */
function reach(el: Element, before: Scroll[]): Scroll[] {
  // (What is pinned to the screen does not move with the page: nothing around it scrolls.)
  const boxes: { box: Element; left: number; top: number; around: boolean }[] = []
  let pinned = false
  for (let box: Element | null = el; box; box = box.parentElement) {
    boxes.push({ box, left: box.scrollLeft, top: box.scrollTop, around: pinned })
    pinned ||= /fixed|sticky/.test(getComputedStyle(box).position)
  }
  el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
  const { top, bottom, height } = el.getBoundingClientRect()
  if (!pinned && (top < NEAR || bottom > innerHeight - NEAR)) el.scrollIntoView({ block: height > innerHeight - 2 * NEAR ? 'start' : 'center', inline: 'nearest', behavior: 'instant' })
  return boxes.flatMap(({ box, left, top, around }) => {
    const to = { left: box.scrollLeft, top: box.scrollTop }
    if (to.left === left && to.top === top) return []
    box.scrollTo({ left, top, behavior: 'instant' })
    if (around) return []
    const was = before.find((scroll) => scroll.box === box)
    return [{ box, x: { x: left, v: was?.x.v ?? 0 }, y: { x: top, v: was?.y.v ?? 0 }, ...to }]
  })
}

/** The target's own corners (px), so that the window's run along them. */
const cornerOf = (el: Element, { width, height }: DOMRect) => {
  const radius = getComputedStyle(el).borderTopLeftRadius
  const px = radius.endsWith('%') ? (parseFloat(radius) / 100) * Math.min(width, height) : parseFloat(radius) || 0
  return Math.min(px, width / 2, height / 2)
}

const KEYS = ['x', 'y', 'w', 'h', 'r', 'left', 'top'] as const
type Key = (typeof KEYS)[number]

/**
 * The window in the dim and the card beside it. On the way to a step both are on a spring; once
 * there they are fixed to the target, wherever a scroll or a new size of the page takes it.
 */
function createWalk(card: HTMLElement, inside: HTMLElement, dim: () => HTMLElement | null, onGone: () => void) {
  const at = Object.fromEntries(KEYS.map((key) => [key, { x: 0, v: 0 }])) as Record<Key, Spring>
  let step: GlassTourStep = { title: '' }
  let el: Element | null = null
  let scrolls: Scroll[] = []
  let side: GlassTourSide | null = null
  /** Which of the two are on their way. */
  let travels = { window: false, card: false }
  let placed = false
  let told = false
  /** Where the window closes when a step has no target. */
  let middle = { x: 0, y: 0 }
  let release: (() => void) | null = null
  let drawn = ''
  let still = 0

  const goals = (): Record<Key, number> => {
    const width = document.documentElement.clientWidth
    const height = innerHeight
    const w = card.offsetWidth
    // (Its height once it has grown to what it now says.)
    const h = inside.offsetHeight + card.offsetHeight - card.clientHeight
    if (step.target && !(el && isShown(el))) {
      el = find(step.target)
      if (el) watch.observe(el)
      else if (!told) {
        told = true
        onGone()
      }
    }
    const box = el?.getBoundingClientRect()
    if (!el || !box) return { ...middle, w: 0, h: 0, r: 0, left: (width - w) / 2, top: (height - h) / 2 }

    // Where it will be once everything has scrolled.
    const pad = step.padding ?? PADDING
    const hole = { x: box.left - pad, y: box.top - pad, w: box.width + 2 * pad, h: box.height + 2 * pad, r: Math.max(cornerOf(el, box) + pad, CORNER) }
    for (const scroll of scrolls) {
      hole.x -= scroll.left - scroll.box.scrollLeft
      hole.y -= scroll.top - scroll.box.scrollTop
    }
    const room: Record<GlassTourSide, number> = { top: hole.y, bottom: height - hole.y - hole.h, left: hole.x, right: width - hole.x - hole.w }
    const fits = (at: GlassTourSide) => room[at] >= (at === 'top' || at === 'bottom' ? h : w) + GAP + EDGE
    // The side it is on already, the one it was given, the one across, any other; else over the target, from where there is most room.
    const first = step.side ?? 'bottom'
    const next = [side ?? first, first, OPPOSITE[first], ...SIDES].find(fits) ?? (Math.max(0, room.top) > Math.max(0, room.bottom) ? 'top' : 'bottom')
    if (side && next !== side) travels.card = true
    side = next
    const align = step.align ?? 'center'
    const rtl = getComputedStyle(card).direction === 'rtl'
    const along = (from: number, length: number, own: number, turned: boolean) => (align === 'center' ? from + (length - own) / 2 : (align === 'start') !== turned ? from : from + length - own)
    const upright = side === 'top' || side === 'bottom'
    const left = upright ? along(hole.x, hole.w, w, rtl) : side === 'right' ? hole.x + hole.w + GAP : hole.x - GAP - w
    const top = upright ? (side === 'bottom' ? hole.y + hole.h + GAP : hole.y - GAP - h) : along(hole.y, hole.h, h, false)
    return { ...hole, left: clamp(left, EDGE, Math.max(EDGE, width - w - EDGE)), top: clamp(top, EDGE, Math.max(EDGE, height - h - EDGE)) }
  }

  const write = () => {
    const px = (key: Key) => Math.round(at[key].x * 100) / 100
    const [x, y, w, h] = [px('x'), px('y'), Math.max(0, px('w')), Math.max(0, px('h'))]
    const r = clamp(px('r'), 0, Math.min(w, h) / 2)
    const next = [x, y, w, h, r, px('left'), px('top')].join()
    if (next === drawn) return false
    drawn = next
    // The dim is all of the screen but a rounded box. (Cut out, not drawn over: a press goes through it.)
    const hole = w && h ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z` : ''
    dim()?.style.setProperty('clip-path', `path(evenodd,"M0 0H99999V99999H0Z${hole}")`)
    card.style.translate = `${px('left')}px ${px('top')}px`
    // (It grows out of the window, and goes back.)
    card.style.setProperty('--transform-origin', `${clamp(x + w / 2 - px('left'), 0, card.offsetWidth)}px ${clamp(y + h / 2 - px('top'), 0, card.offsetHeight)}px`)
    card.dispatchEvent(new Event('glass-measure'))
    return true
  }

  const land = () => {
    for (const { box, left, top } of scrolls) box.scrollTo({ left, top, behavior: 'instant' })
    scrolls = []
    travels = { window: false, card: false }
  }
  const frame = (dt: number) => {
    // (It is not on the page yet.)
    if (!card.offsetWidth) return card.isConnected
    const t = Math.min(dt, 1 / 30)
    let moving = false
    for (const { box, x, y, left, top } of scrolls) {
      moving = [stepSpring(x, left, SCROLL, t), stepSpring(y, top, SCROLL, t)].some(Boolean) || moving
      box.scrollTo({ left: x.x, top: y.x, behavior: 'instant' })
    }
    const to = goals()
    for (const key of KEYS) {
      const spring = at[key]
      if (key === 'left' || key === 'top' ? travels.card : travels.window) moving = stepSpring(spring, to[key], SPRINGS.slide, t) || moving
      else {
        spring.x = to[key]
        spring.v = 0
      }
    }
    placed = true
    still = write() || moving ? 0 : still + dt
    if (!moving) land()
    if (still < 0.25) return true
    release = null
    return false
  }
  const stir = () => {
    still = 0
    const engine = getGlassEngine()
    if (engine && !matchMedia('(prefers-reduced-motion: reduce)').matches) return void (release ??= engine.drive(frame))
    land()
    frame(0)
  }
  // (A page that is scrolled by hand is let go of.)
  const yours = () => {
    scrolls = []
  }
  const watch = new ResizeObserver(stir)
  const quiet = { capture: true, passive: true }
  addEventListener('scroll', stir, quiet)
  let across = innerWidth
  // (Turned round, what it shows may lie out of sight.)
  const turned = () => {
    if (el && innerWidth !== across) scrolls = reach(el, scrolls)
    across = innerWidth
    stir()
  }
  addEventListener('resize', turned)
  addEventListener('wheel', yours, quiet)
  addEventListener('touchmove', yours, quiet)

  return {
    target: () => el,
    /** The same step, described anew. */
    describe: (next: GlassTourStep) => {
      step = next
    },
    go: (next: GlassTourStep) => {
      step = next
      el = next.target ? find(next.target) : null
      side = null
      told = false
      scrolls = el ? reach(el, scrolls) : []
      watch.disconnect()
      for (const part of [inside, document.body, el]) if (part) watch.observe(part)
      if (placed) {
        middle = { x: at.x.x + at.w.x / 2, y: at.y.x + at.h.x / 2 }
        inside.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
      } else {
        // The dim closes in from the edges of the screen.
        at.w.x = document.documentElement.clientWidth
        at.h.x = innerHeight
        middle = { x: at.w.x / 2, y: at.h.x / 2 }
      }
      travels = { window: true, card: placed }
      stir()
    },
    stop: () => {
      release?.()
      watch.disconnect()
      removeEventListener('scroll', stir, quiet)
      removeEventListener('resize', turned)
      removeEventListener('wheel', yours, quiet)
      removeEventListener('touchmove', yours, quiet)
    },
  }
}

// ── The tour ────────────────────────────────────────────────────────────────

const never = () => () => {}

export function GlassTour({
  steps,
  open: given,
  defaultOpen = false,
  onOpenChange,
  step: givenStep,
  defaultStep = 0,
  onStepChange,
  storageKey,
  onFinish,
  dim,
  nextLabel = 'Next',
  previousLabel = 'Back',
  skipLabel = 'Skip',
  doneLabel = 'Done',
  countLabel = (step, count) => `${step} of ${count}`,
  className = '',
}: GlassTourProps) {
  const [open, setOpen] = useValue(given, false, onOpenChange)
  const [now, setAt] = useValue(givenStep, defaultStep, onStepChange)
  const shown = useOpenAlong(open, () => setOpen(false))
  // (On its way out it is at the step it was at, though yours may be the first again already.)
  const at = useAsOpen(shown, now)
  // (What it is about is on a page that is there: nothing on the server, nor before the first paint.)
  const here = useSyncExternalStore(never, () => true, () => false)
  const backdrop = useRef<HTMLDivElement>(null)
  const optics = usePaneGlass()
  const opener = useOpener()

  const begun = useRef<string | null>(null)
  useEffect(() => {
    const name = storageKey ?? ''
    if (begun.current === name) return
    begun.current = name
    if (storageKey ? !isKept(storageKey) : defaultOpen) setOpen(true)
  }, [storageKey, defaultOpen, setOpen])
  // (Seen is what was shown: one whose things were not on the page yet closes itself, and comes again another time.)
  const seen = useRef(false)
  useEffect(() => {
    if (open) return
    if (seen.current && storageKey) keep(storageKey)
    seen.current = false
  }, [open, storageKey])

  const step = steps[at]
  const width = ownWidth(className) ? '' : 'w-88'
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[38px]'
  return (
    <Dialog
      open={shown && here && !!step}
      onOpenChange={heedless((next: boolean) => !next && setOpen(false))}
      // (Asked for again, it begins at the beginning.)
      onOpenChangeComplete={(isOpen) => !isOpen && now !== defaultStep && setAt(defaultStep)}
      modal="trap-focus"
      closeOnOutsidePress={false}
    >
      <DialogBackdrop
        {...KEEPS_FOCUS}
        // The glass pictures the page as it is, not its dim. (All of it takes the presses, or only the dim round the window.)
        data-glass-skip=""
        className={`fixed inset-0 m-0 size-auto border-0 bg-transparent p-0 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:opacity-0 ${step?.interactive ? 'pointer-events-none' : ''}`}
      >
        <div ref={backdrop} className="pointer-events-auto absolute inset-0 bg-black/(--glass-tour-dim,40%) dark:bg-black/(--glass-tour-dim,60%)" style={dim === undefined ? undefined : ({ '--glass-tour-dim': `${clamp(dim) * 100}%` } as CSSProperties)} />
      </DialogBackdrop>
      <DialogContent
        data-glass-skip=""
        aria-modal={step?.interactive ? undefined : 'true'}
        // (Not on Skip, which is the first of them.)
        initialFocus="[data-glass-tour-next]"
        finalFocus={opener.finalFocus}
        onFocus={opener.seen}
        render={
          <GlassCard
            surface="liquid"
            tint={PANE_GLASS.tint}
            blur={PANE_GLASS.blur}
            optics={optics}
            slack={SLACK}
            className={`group/glass fixed top-0 left-0 m-0 ${noWider(className, 'max-w-[calc(100vw-1.5rem)]')} overflow-visible! text-[15px] outline-none ${width} ${corners} ${POP} ${className}`}
          />
        }
      >
        <Going open={shown}>
          {step && <Walk {...{ steps, step, at, setAt, onFinish, nextLabel, previousLabel, skipLabel, doneLabel, countLabel, backdrop, seen }} onClose={() => setOpen(false)} />}
        </Going>
      </DialogContent>
    </Dialog>
  )
}

type WalkProps = Required<Pick<GlassTourProps, 'steps' | 'nextLabel' | 'previousLabel' | 'skipLabel' | 'doneLabel' | 'countLabel'>> &
  Pick<GlassTourProps, 'onFinish'> & { step: GlassTourStep; at: number; setAt: (step: number) => void; backdrop: RefObject<HTMLDivElement | null>; seen: RefObject<boolean>; onClose: () => void }

/** What the card says, and where it and the window are, for as long as the tour is open. */
function Walk({ steps, step, at, setAt, onFinish, nextLabel, previousLabel, skipLabel, doneLabel, countLabel, backdrop, seen, onClose }: WalkProps) {
  const card = useRef<HTMLElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const said = useRef<HTMLSpanElement>(null)
  const walk = useRef<ReturnType<typeof createWalk>>(null)
  // The steps whose target is on the page: asked again at every step.
  const [there, setThere] = useState<number[]>(() => steps.map((_, i) => i))
  useGrow(card, inside)

  /** The nearest step that can be shown, from this one on. */
  const nearest = (from: number, by: 1 | -1) => {
    let i = from
    while (steps[i] && !isThere(steps[i])) i += by
    return steps[i] ? i : -1
  }
  const move = (by: 1 | -1) => {
    const to = nearest(at + by, by)
    if (to >= 0) return setAt(to)
    if (by < 0) return
    onFinish?.()
    onClose()
  }
  // Not there, or not there any more: the one after it, or before it, or nothing at all.
  const pass = () => {
    const after = nearest(at, 1)
    const to = after >= 0 ? after : nearest(at, -1)
    if (to >= 0) setAt(to)
    else onClose()
  }
  const onArrow = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !/^Arrow(Left|Right)$/.test(event.key)) return
    // (In a field of yours they move the caret.)
    if ((event.target as Element).closest('input,textarea,select,[contenteditable=true],[role=slider]')) return
    event.preventDefault()
    move((event.key === 'ArrowRight') === (getComputedStyle(event.currentTarget as Element).direction === 'rtl') ? -1 : 1)
  }
  const latest = useRef({ pass, onArrow, step })
  useLayoutEffect(() => {
    latest.current = { pass, onArrow, step }
    walk.current?.describe(step)
  })

  useLayoutEffect(() => {
    const el = card.current
    if (!el || !inside.current) return
    const made = createWalk(el, inside.current, () => backdrop.current, () => queueMicrotask(() => latest.current.pass()))
    walk.current = made
    // (On the card itself, which has the focus at first.)
    const onKey = (event: KeyboardEvent) => latest.current.onArrow(event)
    el.addEventListener('keydown', onKey)
    return () => {
      el.removeEventListener('keydown', onKey)
      made.stop()
      walk.current = null
    }
  }, [backdrop])
  const told = useRef(at)
  useLayoutEffect(() => {
    if (!isThere(steps[at])) return latest.current.pass()
    setThere(steps.flatMap((one, i) => (isThere(one) ? [i] : [])))
    walk.current?.go(latest.current.step)
    seen.current = true
    // (Only a new step is a move: what the steps are made of may be new on every render.)
  }, [at])

  const count = there.length
  const place = Math.max(0, there.indexOf(at))
  const label = countLabel(place + 1, count)
  useEffect(() => {
    // The first is read as the focus comes into the card; the others are said, and the focus stays where it is.
    if (told.current === at) return
    told.current = at
    if (said.current) said.current.textContent = [label, ...[...(words.current?.children ?? [])].map((part) => part.textContent)].filter(Boolean).join('. ')
    // A button that has gone hands the focus on.
    const on = document.activeElement
    if (!on || on === document.body) next.current?.focus({ preventScroll: true })
  }, [at])

  // Tab goes from the card into a target that can be used, and back.
  const interactive = !!step.interactive
  useEffect(() => {
    if (!interactive) return
    const onTab = (event: KeyboardEvent) => {
      const target = walk.current?.target()
      const on = document.activeElement
      if (event.key !== 'Tab' || !target || !card.current || !(on === document.body || card.current.contains(on) || target.contains(on))) return
      const theirs = stopsIn(target)
      if (!theirs.length) return
      const stops = [...stopsIn(card.current).filter((stop) => stop !== card.current), ...theirs]
      const from = stops.indexOf(on as HTMLElement)
      event.preventDefault()
      event.stopPropagation()
      stops.at(event.shiftKey ? (from < 0 ? -1 : from - 1) : (from + 1) % stops.length)?.focus()
    }
    document.addEventListener('keydown', onTab, true)
    return () => document.removeEventListener('keydown', onTab, true)
  }, [interactive])

  const last = place === count - 1
  return (
    <>
      {/* A deeper shadow than a card's, under it: the pane stands off the page. */}
      <span aria-hidden className={PANE_SHADOW} />
      <div
        ref={(el) => {
          card.current = el?.parentElement ?? null
        }}
        className="h-full overflow-clip rounded-[inherit]"
      >
        <div ref={inside} className="flex flex-col gap-4 px-[22px] pt-[23px] pb-3.5 wrap-break-word">
          {/* (More words than the screen is tall scroll, and the buttons stay. As wide as the card, so that the bar lies beside them.) */}
          <div ref={words} className={`-mx-[22px] flex max-h-[calc(100dvh-13rem)] flex-col gap-1.5 overflow-y-auto overscroll-contain px-[22px] [&>*]:shrink-0 ${NO_BARS}`}>
            <DialogTitle className="text-[17px] leading-[22px] font-semibold text-pretty">{step.title}</DialogTitle>
            {step.content && (
              <DialogDescription render={<div />} className="text-[15px] leading-5 text-pretty opacity-70">
                {step.content}
              </DialogDescription>
            )}
          </div>
          <GlassScrollBar />
          <div className="-mx-2 flex flex-wrap items-center gap-2">
            {!last && (
              <GlassSoftButton size="xl" variant="bare" onClick={onClose} className="px-2!">
                {skipLabel}
              </GlassSoftButton>
            )}
            <span className="flex items-center px-2">
              <span className={count > DOTS ? 'text-[13px] tabular-nums opacity-70' : 'sr-only'}>{label}</span>
              {count <= DOTS && count > 1 && (
                <span aria-hidden className="flex gap-1.5">
                  {there.map((i) => (
                    <span key={i} className={`size-1.5 rounded-full bg-current transition-opacity duration-150 ${i === at ? '' : 'opacity-40'}`} />
                  ))}
                </span>
              )}
            </span>
            <span className="ms-auto flex gap-2">
              {place > 0 && (
                <GlassSoftButton size="xl" onClick={() => move(-1)}>
                  {previousLabel}
                </GlassSoftButton>
              )}
              <GlassSoftButton ref={next} size="xl" variant="solid" data-glass-tour-next="" onClick={() => move(1)}>
                {last ? doneLabel : nextLabel}
              </GlassSoftButton>
            </span>
          </div>
        </div>
      </div>
      <span ref={said} role="status" className="sr-only" />
    </>
  )
}

export default GlassTour
