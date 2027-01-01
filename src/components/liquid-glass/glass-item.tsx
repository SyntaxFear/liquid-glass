'use client'

// GlassItem — one row of anything: a setting, a file, a person. What it is, a line about it, and what
// can be done with it.
//
//   | (AB) Ana Beridze                        2 h  ⋯ |
//   |      The jeep leaves at six                    |
//   |      ───────────────────────────────────────── |      the line starts where the words do
//   | (KM) Kwame Mensah                    Mon  ⋯    |
//
//   <GlassItemGroup aria-label="Messages">
//     <GlassItem media={<GlassAvatar name="Ana Beridze" size="lg" aria-hidden />} title="Ana Beridze" description="The jeep leaves at six" meta="2 h" href="/ana" />
//     <GlassItem title="Language" meta="English" onClick={choose} />
//     <GlassItem title="Offline maps" actions={<GlassItemAction onClick={get}>Download</GlassItemAction>} />
//   </GlassItemGroup>
//
// With `href` the row is a link, with `onClick` a button, with neither it is read; `asChild` puts it on
// a router's link of yours. The title is what is pressed and named, and it is spread under the whole
// row, so what stands in `actions` keeps a press of its own.
//
// `swipeActions` are what one does with the row: a finger draws it aside and uncovers them as soft
// buttons, and drawn all the way it runs the first one. Everyone else has the same ones in a menu behind
// three dots; on a touch screen those are only for a screen reader and a keyboard. One runs at once
// and the row stays as it is; if your list then loses it, at once or soon after (or after the Promise it returned), its
// place folds. Under a finger one that `removes` the row takes it along: it goes off to the side, its place folds, and
// then `onSelect` runs. Return a Promise from it (your server is asked) and the row stays away until that settles.
//
// The group lies on one pane of glass (GlassPanel) or, `variant="bare"`, in a GlassCard of yours. The rows have no
// glass of their own, and neither has a menu that is closed: a list may have hundreds. UI SDK has no such
// part: the row and the swipe are the kit's own, and the menu is a GlassMenu, which needs UI SDK's
// packages. Under reduced motion a row follows the finger and is then simply where it goes. Without
// WebGL2 the pane and the menu are plain frosted ones.
// COPY VERBATIM. MIT, see LICENSE.

import { createContext, cloneElement, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type AnchorHTMLAttributes, type HTMLAttributes, type MouseEvent, type MouseEventHandler, type ReactNode, type RefObject } from 'react'

import { FOLD } from './glass-alert'
import { followGlass } from './glass-layer'
import { slideMark } from './glass-listbox'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from './glass-menu'
import { getGlassEngine } from './engine'
import { GlassPanel } from './glass-panel'
import { EASE, FOCUS_INSIDE, FRAMED, Glyph, ItemGroup, LINE, ownsTap, ROW_CORNERS, SLIDE, still, TONE, across, type GlassTone, onlyChild } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'
import { GlassSoftButton } from './glass-soft-button'

/** A small button for `actions`: a soft pill, or any element of yours with `asChild`. */
export { GlassAlertAction as GlassItemAction, type GlassAlertActionProps as GlassItemActionProps } from './glass-alert'

export type GlassItemSize = 'sm' | 'md' | 'lg'

export type GlassItemSwipeAction = {
  /** What it does, in a word: in the menu, and for a screen reader on the button. */
  label: string
  /** Its mark, on the button and in the menu. */
  icon: ReactNode
  /** Runs when it is chosen, or the row was drawn all the way for the first one. Return a Promise where a server has to answer: after a swipe that `removes` the row stays away until it settles, and comes back if it fails (the failure is still yours to catch). */
  onSelect: () => unknown
  /** The button's colour; `red` is red in the menu too. Default `neutral`. */
  tone?: GlassTone
  /** Under a finger the row goes along: off to the side first, then `onSelect` runs, and one that is still in your list after that comes back. (From the menu, or without this, it folds as your list loses it, if that is soon.) Default: whether it is `red`. */
  removes?: boolean
  /** It cannot be chosen now. Default false. */
  disabled?: boolean
}

export type GlassItemProps = {
  /** What it is: the name of the row. A long one wraps; give it `<span className="block truncate">` for one line. */
  title: ReactNode
  /** A quieter line under the title. It wraps too. */
  description?: ReactNode
  /** Before the words: an icon, a GlassAvatar, a GlassFileThumb. */
  media?: ReactNode
  /** At the row's end, quiet: a time, a size, the value of a setting. */
  meta?: ReactNode
  /** Controls at the row's end, with a press of their own: a GlassItemAction, a Switch. */
  actions?: ReactNode
  /** Where the row leads: it is a link. */
  href?: string
  /** For a link: where it opens. */
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target']
  /** For a link: what the page there is to this one. */
  rel?: string
  /** Runs when the row is pressed: without `href` it is a button. */
  onClick?: MouseEventHandler<HTMLElement>
  /** Put the press on the single child element, empty (a router's `<Link to="…" />`): the title goes into it. Default false. */
  asChild?: boolean
  /** Under the words: a bar, a row of chips. With `asChild`, the element that is pressed. */
  children?: ReactNode
  /** Rows of 40, 48 or 56 px, and 8 more with a description. Default `md`; in a GlassItemGroup, the group's. */
  size?: GlassItemSize
  /** It is the one chosen: a soft fill, and a screen reader says so of a link or a button. */
  selected?: boolean
  /** It cannot be pressed or drawn aside, and its words dim. What is in `actions` is yours to disable. Default false. */
  disabled?: boolean
  /** What one does with it: uncovered by a swipe on a touch screen, in a menu for everyone else. The first is what a full swipe runs. */
  swipeActions?: readonly GlassItemSwipeAction[]
  /** Whether there is that menu. Turn it off where the row has buttons of its own that do the same (`useGlassItemAction`). Default true. */
  menu?: boolean
  /** What a screen reader says for that menu's button, before the title. Default `More`. */
  moreLabel?: string
  /** On the row: its room (`px-*`), its ground (`bg-*`), its corners. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'title' | 'children' | 'className' | 'onClick'>

export type GlassItemGroupProps = {
  /** GlassItems. */
  children?: ReactNode
  /** `panel`: on a GlassPanel of its own. `bare`: with nothing under it, for a GlassCard or a panel of yours. Default `panel`. */
  variant?: 'panel' | 'bare'
  /** The size of the rows, where they give none. Default `md`. */
  size?: GlassItemSize
  /** On the list: its width (that of its place by default), its corners (`rounded-*`). */
  className?: string
} & Omit<HTMLAttributes<HTMLUListElement>, 'children' | 'className'>

const SIZE: Record<GlassItemSize, { row: string; body: string; line: string; second: string; media: string }> = {
  sm: { row: 'min-h-10 gap-2.5 px-3 text-[13px] leading-[18px]', body: 'gap-2.5 py-[7px]', line: '-mt-[7px] -me-[calc(100%+--spacing(2.5))]', second: 'text-xs leading-4', media: '[&>svg]:size-4' },
  md: { row: 'min-h-12 gap-3 px-3.5 text-[15px] leading-5', body: 'gap-3 py-[9px]', line: '-mt-[9px] -me-[calc(100%+--spacing(3))]', second: 'text-[13px] leading-[18px]', media: '[&>svg]:size-5' },
  lg: { row: 'min-h-14 gap-3.5 px-4 text-[17px] leading-6', body: 'gap-3.5 py-2.5', line: '-mt-2.5 -me-[calc(100%+--spacing(3.5))]', second: 'text-sm leading-5', media: '[&>svg]:size-6' },
}

/**
 * The hairline over a row, from where its words start: an element that takes no room beside them (`line`),
 * since a border or a shadow would run round the row's corners. It gives way on either side of a row that
 * is filled, under the pointer or because it is chosen. (`data-glass-item-line`: an `<li>` of GlassVirtualList's,
 * in which the row is alone, `on` where there is one before it.)
 */
const HAIRLINE = `pointer-events-none h-px w-full shrink-0 self-start opacity-0 ${LINE} [[data-glass-item-row]:not(:first-child)_&]:opacity-100 [[data-glass-item-line=on]_&]:opacity-100 [[data-glass-item-line]:has([data-selected])_&]:opacity-0! [[data-glass-item-line]:has([data-selected])+*_&]:opacity-0! [[data-glass-item-line]:has([data-pressable]:hover)_&]:opacity-0! [[data-glass-item-line]:has([data-pressable]:hover)+*_&]:opacity-0! [[data-glass-item-row][data-selected]_&]:opacity-0! [[data-glass-item-row][data-selected]+*_&]:opacity-0! [[data-glass-item-row][data-pressable]:hover_&]:opacity-0! [[data-glass-item-row][data-pressable]:hover+*_&]:opacity-0!`
/** What is pressed: the title, spread under all of the row. */
const PRESSED =
  'block w-full rounded-[inherit] text-start outline-none before:absolute before:inset-0 before:rounded-[inherit] before:transition-[background-color] before:duration-150 focus-visible:before:outline-2 focus-visible:before:-outline-offset-2 focus-visible:before:outline-[#3291FF]'

/** (`{note && …}` may leave a `false`: that is no word, and 0 is one.) */
const isWord = (node: ReactNode) => node != null && typeof node !== 'boolean' && node !== ''

const Run = createContext<(index: number) => void>(() => {})
/**
 * For a button of yours in a row that does what one of its `swipeActions` does: call what this gives with the
 * place of that one. The row then folds when your list loses it, as from the menu. Put `data-glass-item-more` on the button
 * and the focus goes to that of the next row.
 */
export const useGlassItemAction = () => useContext(Run)

// ── Drawn aside ─────────────────────────────────────────────────────────────

/** A button under the row, and the room round it (px). */
const BUTTON = 64
const GAP = 6
/** A finger that has gone this far (px) is a swipe, or a scroll. */
const SLOP = 8
/** Drawn past this share of its width, and well past the buttons, the row runs the first action when it is let go. */
const FULL = 0.55
/** Let go, it goes to its place in this time (ms), or off to the side. */
const SETTLE = SLIDE.duration
const LEAVE = 150
const OUT = 'cubic-bezier(0.23,1,0.32,1)'
const takes = ({ removes, tone }: GlassItemSwipeAction) => removes ?? tone === 'red'
const isPromise = (value: unknown): value is PromiseLike<unknown> => typeof (value as PromiseLike<unknown> | null)?.then === 'function'
/** The row that takes the place of one that goes: the next, or the one before it. (Not one that is on its way out too.) */
const nextTo = (row: Element) => {
  for (const way of ['nextElementSibling', 'previousElementSibling'] as const) for (let one = row[way]; one; one = one[way]) if (!(one as HTMLElement).inert) return one
  return null
}
/** The focus goes from a row that is not to be seen any more to the one that takes its place: to its title, or from a menu to its menu. It says where. */
const handOn = (next: Element | null, had: Element | null) => {
  const [press, more] = ['[data-glass-item-press]', '[data-glass-item-more]'].map((what) => next?.querySelector<HTMLElement>(what))
  const to = had?.hasAttribute('data-glass-item-press') ? (press ?? more) : (more ?? press)
  to?.focus()
  return to
}
/** Whether any of a row is in sight. (One that a list over hundreds takes out as it is scrolled away is not lost, and leaves no place to fold.) */
const inSight = (row: HTMLElement) => {
  const { top, bottom } = row.getBoundingClientRect()
  if (bottom <= 0 || top >= window.innerHeight) return false
  for (let box = row.parentElement; box; box = box.parentElement) {
    if (getComputedStyle(box).overflowY === 'visible') continue
    const edge = box.getBoundingClientRect()
    if (bottom <= edge.top || top >= edge.bottom) return false
  }
  return true
}
/**
 * When a row folds that your list has lost: when something was asked of it, from its menu or its tray, no longer ago
 * than this (ms), counted from the answer where `onSelect` returns a Promise. Lost at any other time (a filter,
 * another page) it is simply gone.
 */
const SOON = 2500
/** Runs an action and notes when. A Promise that fails is heard once, as one that nobody waits for would be. */
const ask = (asked: RefObject<number>, action: GlassItemSwipeAction) => {
  asked.current = performance.now()
  const work = action.onSelect()
  if (isPromise(work)) {
    asked.current = Infinity
    void Promise.resolve(work).finally(() => (asked.current = performance.now()))
  }
  return work
}
/** An element, and what it stands in and between. */
const placeOf = (el: HTMLElement) => ({ el, list: el.parentElement, before: el.previousElementSibling, after: el.nextElementSibling })
/** A row, or in a group the element of yours that holds nothing but that row: it goes with it. */
const wholeOf = (row: HTMLElement) => {
  const list = row.hasAttribute('data-glass-item-row') && row.parentElement?.closest('ul')
  let whole = row
  while (list && whole.parentElement && whole.parentElement !== list && whole.parentElement.querySelectorAll('[data-glass-item-row]').length === 1) whole = whole.parentElement
  return whole
}
/** What React has taken out of the page is put back where it stood, out of reach, and the row folds in it. It says whether it could. */
function foldAway(row: HTMLElement, { el, list, before, after }: ReturnType<typeof placeOf>, then: () => void) {
  // (Not where the whole list is another, or it holds others now.)
  if (!list?.isConnected) return false
  if (after?.parentElement === list) after.before(el)
  else if (before?.parentElement === list) before.after(el)
  else if (!before && !after && !list.childElementCount) list.append(el)
  else return false
  el.inert = row.inert = true
  void row.offsetHeight
  row.setAttribute('data-folded', '')
  followGlass(document.body)
  setTimeout(() => {
    el.remove()
    then()
  }, SETTLE)
  return true
}
/** The panel gets lower as a row folds, over a page that stands still. */
const SLACK = { y: 48, fixedWidth: true }

/**
 * The row under a finger. Vertical ways are the page's (`touch-action: pan-y`); a sideways one draws the
 * row towards its start, and the tray at its end is as wide as what it leaves free: the buttons share that,
 * so they grow out of the edge. (The tray's width is the one thing laid out on the way: a box of its own
 * that nothing else goes by.) `inside` holds both; `run` in what it returns is a press on a button.
 */
function useSwipe(inside: RefObject<HTMLElement | null>, row: RefObject<HTMLElement | null>, tray: RefObject<HTMLElement | null>, actions: readonly GlassItemSwipeAction[] | undefined, asked: RefObject<number>) {
  const latest = useRef(actions)
  useLayoutEffect(() => {
    latest.current = actions
  })
  const on = !!actions?.length
  const [open, setOpen] = useState(false)
  const run = useRef<(index: number) => void>(() => {})
  /** A server is asked, and the row is out of sight until it has answered, also if it is turned off meanwhile. */
  const asks = useRef(false)

  useEffect(() => {
    const box = inside.current
    const item = box?.parentElement
    const el = row.current
    const under = tray.current
    if (!on || !box || !item || !el || !under) return
    const page = new AbortController()
    const { signal } = page
    const spend = ownsTap(box)
    let x = 0
    let drag: { id: number; x: number; y: number; at: number; /** It began on a button. */ button: boolean; moves: boolean; seen: { time: number; x: number }[] } | null = null
    /** The click that ends a swipe, or closes the row, is no press on it. */
    let spent = false
    /** On its way out: what is still to be run. */
    let leaving: (() => unknown) | null = null
    let timer = 0

    const way = () => (getComputedStyle(box).direction === 'rtl' ? 1 : -1)
    const most = () => (latest.current?.length ?? 0) * (BUTTON + GAP) + GAP
    const write = (to: number, time = 0, curve = SLIDE.easing) => {
      x = to
      const ms = still() ? 0 : time
      el.style.transition = ms ? `translate ${ms}ms ${curve}` : 'none'
      under.style.transition = ms ? `width ${ms}ms ${curve}` : 'none'
      el.style.translate = `${way() * to}px`
      under.style.width = `${to}px`
    }
    const arm = (ready: boolean) => under.toggleAttribute('data-ready', ready)
    const rest = (to: number) => {
      arm(false)
      write(to, SETTLE)
      setOpen(to > 0)
    }

    const back = () => {
      item.removeAttribute('data-folded')
      followGlass(document.body)
      rest(0)
    }
    /** Out of reach as long as it is out of sight. Where the focus was in it, the next row has it, and gives it back. */
    const wait = (work: PromiseLike<unknown>) => {
      const had = item.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null
      asks.current = true
      item.setAttribute('data-folded', '')
      item.inert = true
      // (Under reduced motion it has only faded, and would leave its room empty.)
      item.hidden = still()
      const now = had && handOn(nextTo(item), had)
      const settled = () =>
        // (Answered, your list has a moment to be without it. This one may have been turned off and on since: it is the row that counts.)
        window.setTimeout(() => {
          asks.current = false
          item.inert = item.hidden = false
          if (!item.isConnected) return
          back()
          if (had && document.activeElement === (now ?? document.body)) had.focus({ preventScroll: true })
        }, 100)
      work.then(settled, settled)
    }

    run.current = (index) => {
      const action = latest.current?.[index]
      if (asks.current) return
      if (!action || action.disabled || leaving) return rest(0)
      if (!takes(action)) {
        rest(0)
        return void ask(asked, action)
      }
      setOpen(false)
      leaving = () => {
        leaving = null
        return ask(asked, action)
      }
      const fold = () => {
        item.setAttribute('data-folded', '')
        // (The panel it is on, and glass that stands under that.)
        followGlass(document.body)
        timer = window.setTimeout(() => {
          // (Still in the list, a moment later: it was kept.)
          timer = window.setTimeout(back, 100)
          const work = leaving?.()
          if (!isPromise(work)) return
          clearTimeout(timer)
          wait(work)
        }, SETTLE)
      }
      if (still()) return fold()
      write(box.offsetWidth, LEAVE, OUT)
      timer = window.setTimeout(fold, LEAVE - 40)
    }

    const move = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return
      const dx = (event.clientX - drag.x) * way()
      if (!drag.moves) {
        const dy = event.clientY - drag.y
        if (Math.hypot(dx, dy) < SLOP) return
        // (The page scrolls, or it goes the way where there is nothing.)
        if (Math.abs(dy) >= Math.abs(dx) || (dx < 0 && !drag.at)) return void (drag = null)
        drag.moves = true
        // (The ground of a chosen row may still be on its way in: `useGround`.)
        box.style.overflow = ''
        drag.x += Math.sign(event.clientX - drag.x) * SLOP
        spent = true
        el.setPointerCapture(event.pointerId)
        getGlassEngine()?.dim(event.pointerId)
      }
      const to = Math.min(box.offsetWidth, Math.max(0, drag.at + (event.clientX - drag.x) * way()))
      write(to)
      drag.seen = [...drag.seen.filter(({ time }) => event.timeStamp - time < 80), { time: event.timeStamp, x: to }]
      arm(to > Math.max(most() + BUTTON / 2, box.offsetWidth * FULL) && !latest.current?.[0].disabled)
    }
    const up = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return
      const { moves, at, seen, button } = drag
      drag = null
      // (It may be gone from under the finger before that click comes.)
      if (spent) spend()
      if (event.type === 'pointercancel') return moves ? rest(at ? most() : 0) : undefined
      if (!moves) return at && !button ? rest(0) : undefined
      if (under.hasAttribute('data-ready')) return run.current(0)
      const [first, last] = [seen[0], seen[seen.length - 1]]
      const speed = last && last.time > first.time && event.timeStamp - last.time < 80 ? (last.x - first.x) / (last.time - first.time) : 0
      // (Where it would have come to by itself.)
      rest(x + speed * 120 > most() / 2 ? most() : 0)
    }

    // (On the buttons too: open, they are most of the row.)
    box.addEventListener(
      'pointerdown',
      (event) => {
        spent = false
        if (event.pointerType === 'mouse' || !event.isPrimary || leaving) return
        const at = Math.abs(parseFloat(getComputedStyle(el).translate)) || 0
        const button = under.contains(event.target as Node)
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, at, button, moves: false, seen: [{ time: event.timeStamp, x: at }] }
        spent = at > 0 && !button
      },
      { signal, passive: true },
    )
    box.addEventListener('pointermove', move, { signal, passive: true })
    window.addEventListener('touchmove', (event) => drag?.moves && event.stopPropagation(), { signal, capture: true, passive: true })
    for (const end of ['pointerup', 'pointercancel'] as const) box.addEventListener(end, up, { signal, passive: true })
    box.addEventListener(
      'click',
      (event) => {
        if (!spent || !event.detail) return
        spent = false
        event.preventDefault()
        event.stopPropagation()
      },
      { signal, capture: true },
    )
    // One is open at a time: a press anywhere else closes it, and so does Escape.
    document.addEventListener('pointerdown', (event) => x > 0 && !leaving && !box.contains(event.target as Node) && rest(0), { signal, capture: true, passive: true })
    document.addEventListener('keydown', (event) => event.key === 'Escape' && x > 0 && !leaving && rest(0), { signal })
    return () => {
      page.abort()
      clearTimeout(timer)
      // (Gone, or turned off, on its way out: what was asked for is still done.)
      const work = leaving?.()
      if (isPromise(work) && item.isConnected) wait(work)
      // (Out of reach it is waiting for an answer, or on its way out: `wait`, `foldAway`.)
      if (!item.inert) item.removeAttribute('data-folded')
      arm(false)
      for (const part of [el, under]) part.removeAttribute('style')
      setOpen(false)
    }
  }, [on, inside, row, tray, asked])

  return { open, run }
}

/**
 * The ground of the one chosen row comes from where the last one's was, as in Tree View and Sidebar. Where
 * several are chosen each has its own at once. (A row that can be drawn aside is cut: not while its ground comes in.)
 */
function useGround(list: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    let on: HTMLElement | null = null
    let slide: Animation | undefined
    const look = (slides: boolean) => {
      const chosen = [...el.querySelectorAll<HTMLElement>('[data-glass-item-row][data-selected]')].filter((row) => row.closest('ul') === el)
      const mark = chosen.length === 1 ? chosen[0].querySelector<HTMLElement>('[data-glass-item-ground]') : null
      if (mark && on && mark !== on && slides && on.isConnected && !still()) {
        slide = slideMark(mark, on, slide)
        const cut = mark.closest<HTMLElement>('[data-glass-item-cut]')
        if (cut) {
          cut.style.overflow = 'visible'
          slide.onfinish = slide.oncancel = () => void (cut.style.overflow = '')
        }
      }
      on = mark
    }
    look(false)
    const watch = new MutationObserver((changes) => look(changes.some((change) => change.type === 'attributes')))
    watch.observe(el, { subtree: true, childList: true, attributeFilter: ['data-selected'] })
    return () => watch.disconnect()
  }, [list])
}

/** The middle of the three dots, 24 px off the menu they open and 16 px in from its end: its glass grows out of there. (In the menu, so a row whose menu is closed has none.) */
function Point() {
  const popup = useContext(GlassPopupContext)
  return (
    <span aria-hidden className="pointer-events-none absolute -top-12 -left-10 size-12 [translate:var(--transform-origin)] group-data-[side=top]/glass:top-0 rtl:-left-2">
      {popup && <GlassPopupAnchor popup={popup} bare />}
    </span>
  )
}

export function GlassItem({
  title,
  description,
  media,
  meta,
  actions,
  href,
  target,
  rel,
  onClick,
  asChild = false,
  children,
  size: ownSize,
  selected,
  disabled = false,
  swipeActions,
  menu = true,
  moreLabel = 'More',
  className = '',
  ...rest
}: GlassItemProps) {
  const group = useContext(ItemGroup)
  const rows = group && !group.inRows
  const id = useId()
  const s = SIZE[ownSize ?? group?.size ?? 'md']
  // (A colour and not an opacity: words with one are painted over the press that is spread under the row, and take it. A row that is off dims as a whole.)
  const quiet = disabled ? '' : 'text-current/70'
  const root = useRef<HTMLElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const tray = useRef<HTMLDivElement>(null)
  const swipes = !!swipeActions?.length
  const inMenu = [...(swipeActions ?? [])].sort((a, b) => Number(a.tone === 'red') - Number(b.tone === 'red'))
  /** When something was last asked of it. */
  const asked = useRef(-Infinity)
  const { open, run } = useSwipe(inside, row, tray, disabled ? undefined : swipeActions, asked)
  const latest = useRef(swipeActions)
  useLayoutEffect(() => {
    latest.current = swipeActions
  })
  const [act] = useState(() => (index: number) => {
    const action = latest.current?.[index]
    if (action && !action.disabled) void ask(asked, action)
  })

  // It goes with the focus in it (deleted from its own menu): the row that takes its place has it.
  useLayoutEffect(() => {
    const el = root.current
    return () => {
      if (!el) return
      const had = document.activeElement
      const places = [wholeOf(el), el].map(placeOf)
      const next = nextTo(places[0].el) ?? nextTo(el)
      // (One that has gone under a finger has folded already.)
      const folds = performance.now() - asked.current < SOON && !el.hasAttribute('data-folded') && inSight(el)
      const aside = folds ? [{ part: row.current, what: 'translate' as const }, { part: tray.current, what: 'width' as const }].map((one) => ({ ...one, from: one.part ? getComputedStyle(one.part)[one.what] : '' })) : []
      queueMicrotask(() => {
        if (el.isConnected) return
        if (el.contains(had) && next && document.activeElement === document.body) handOn(next, had)
        // (Agreed to in a dialog: that gives the focus back to a menu that is gone, so the next row's has it.)
        const lost = () => document.activeElement === document.body || (!had?.closest('[data-glass-toast]') && !!document.activeElement?.closest('[data-glass-toast]'))
        const back = () => had !== document.body && lost() && next?.isConnected && handOn(next, null)
        const place = places.find((one) => !one.el.isConnected)
        if (folds && place && foldAway(el, place, back)) {
          // (Still drawn aside, it goes on shutting as it folds.)
          if (!still()) for (const { part, what, from } of aside) if (parseFloat(from)) part?.animate({ [what]: [from, '0px'] }, SLIDE)
        } else if (asked.current > -Infinity) setTimeout(back, SETTLE)
      })
    }
  }, [])

  const goes = asChild || href !== undefined
  const described = [isWord(description) && `${id}-about`, isWord(meta) && `${id}-meta`].filter(Boolean).join(' ') || undefined
  const pressed = {
    id: `${id}-title`,
    'data-glass-item-press': '',
    'data-glass-item': disabled ? undefined : '',
    'aria-describedby': described,
    'aria-current': goes && selected ? ('true' as const) : undefined,
    className: `${PRESSED} ${disabled ? 'cursor-not-allowed' : `cursor-pointer ${selected ? 'hover:before:bg-current/5 active:before:bg-current/5' : 'hover:before:bg-current/10 active:before:bg-current/10'}`}`,
  }
  // (A link that is off keeps its place for a screen reader, and leads nowhere.)
  const off = disabled ? { 'aria-disabled': true, role: 'link', tabIndex: -1, onClick: (event: MouseEvent) => event.preventDefault() } : undefined
  let main = <div id={`${id}-title`}>{title}</div>
  if (asChild) {
    const child = onlyChild<{ className?: string; onClick?: MouseEventHandler<HTMLElement> }>(children)
    const press: MouseEventHandler<HTMLElement> = (event) => {
      child.props.onClick?.(event)
      onClick?.(event)
    }
    main = cloneElement(child, { ...pressed, onClick: press, ...off, className: `${pressed.className} ${child.props.className ?? ''}` } as Record<string, unknown>, title)
  } else if (goes) {
    main = (
      <a href={disabled ? undefined : href} target={target} rel={rel} onClick={onClick} {...pressed} {...off}>
        {title}
      </a>
    )
  } else if (onClick) {
    main = (
      // It is the title itself, whose press is spread under the row; a soft button would be a second shape on it
      <button type="button" disabled={disabled} aria-pressed={selected} onClick={onClick} {...pressed}>
        {title}
      </button>
    )
  }

  const dim = disabled ? 'opacity-40' : ''
  // (A ground of yours takes its place. Every row that says whether it is chosen has one, for the next one's to come from.)
  const ground = selected !== undefined && !/(^|\s)!?bg-/.test(className)
  // Your corners, or those that run inside the panel's; alone and on a card, a menu row's.
  const ends = group?.variant === 'panel' ? ROW_CORNERS : 'rounded-2xl'
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : swipes ? 'rounded-[inherit]' : ends
  const content = (
    <Run value={act}>
      {ground && <span aria-hidden data-glass-item-ground="" className={`pointer-events-none absolute inset-0 -z-1 rounded-[inherit] ${FRAMED} bg-current/10 ${selected ? '' : 'opacity-0'}`} />}
      {/* (Over the fill of the press, which would grey a picture, and out of the way of the press itself, but for a box to tick.) */}
      {media && <span className={`pointer-events-none relative z-1 flex shrink-0 items-center [&_:is(a,button,input,label,select)]:pointer-events-auto ${s.media} ${dim}`}>{media}</span>}
      <div className={`flex min-w-0 flex-1 items-center self-stretch rounded-[inherit] ${actions || isWord(meta) ? 'flex-wrap' : ''} ${s.body}`}>
        {group && <span aria-hidden className={`${HAIRLINE} ${s.line}`} />}
        {/* (Where the words would have less than 7rem beside the actions, or 5 beside `meta`, those stand under them. The three dots stay at the end of the row whatever wraps: they are not of that.) */}
        <div className={`rounded-[inherit] ${swipes && menu ? `flex min-w-0 flex-1 items-center gap-[inherit] ${actions || isWord(meta) ? 'flex-wrap' : ''}` : 'contents'}`}>
        <div className={`${actions ? (swipes && menu ? 'min-w-[min(100%,3.5rem)]' : 'min-w-[min(100%,7rem)]') : isWord(meta) ? 'min-w-[min(100%,5rem)]' : 'min-w-0'} flex-1 rounded-[inherit] text-start ${selected ? 'font-semibold' : 'font-medium'} text-pretty wrap-break-word ${dim}`}>
          {main}
          {isWord(description) && (
            <div id={`${id}-about`} className={`font-normal [&_a]:relative ${s.second} ${quiet}`}>
              {description}
            </div>
          )}
          {!asChild && children && <div className="relative mt-1.5 font-normal">{children}</div>}
        </div>
        {isWord(meta) && (
          <div id={`${id}-meta`} className={`flex max-w-[max(50%,8rem)] shrink-0 items-center gap-1.5 text-end tabular-nums [&>svg]:size-4 [&>svg]:shrink-0 ${s.second} ${disabled ? dim : quiet}`}>
            {meta}
          </div>
        )}
        {/* (Over the title's press, and no taller than a line of a row that has one.) */}
        {actions && <div className="relative z-1 -my-1 flex shrink-0 items-center gap-2">{actions}</div>}
        </div>
        {swipes && menu && (
          <GlassMenu>
            <GlassMenuTrigger asChild>
              <GlassSoftButton
                variant="bare"
                iconOnly
                id={`${id}-more`}
                data-glass-item-more=""
                aria-label={moreLabel}
                aria-labelledby={`${id}-more ${id}-title`}
                disabled={disabled}
                // (Where there is no pointer but a finger it is out of sight, for a screen reader, until a keyboard comes to it.)
                className="z-1 -my-1.5 -me-2 data-[open]:opacity-100 not-any-pointer-fine:not-focus-visible:not-data-open:sr-only"
              >
                <Glyph name="more" />
              </GlassSoftButton>
            </GlassMenuTrigger>
            <GlassMenuContent align="end" behind={<Point />}>
              {inMenu.map((action, i) => [
                // (As in every menu: what cannot be undone is last, under a line.)
                i > 0 && action.tone === 'red' && inMenu[i - 1].tone !== 'red' && <GlassMenuSeparator key="line" />,
                <GlassMenuItem key={swipeActions?.indexOf(action)} destructive={action.tone === 'red'} disabled={action.disabled} onSelect={() => void ask(asked, action)}>
                  {action.icon}
                  {action.label}
                </GlassMenuItem>,
              ])}
            </GlassMenuContent>
          </GlassMenu>
        )}
      </div>
    </Run>
  )
  const look = `[:where(&)]:relative isolate flex min-w-0 items-center ${corners} ${s.row} ${className}`
  const Root = (rows ? 'li' : 'div') as 'div'
  const own = { ref: root as RefObject<HTMLDivElement>, 'data-glass-item-row': rows ? '' : undefined, 'data-selected': selected ? '' : undefined, 'data-disabled': disabled ? '' : undefined, 'data-pressable': !disabled && (goes || onClick) ? '' : undefined, ...rest }
  if (!swipes)
    return (
      <Root {...own} className={look}>
        {content}
      </Root>
    )
  return (
    <Root {...own} className={`${FOLD} ${ends}`}>
      <div ref={inside} data-glass-item-cut="" className="relative min-h-0 overflow-clip rounded-[inherit]">
        <div ref={tray} inert={!open} className="group/tray absolute inset-y-0 end-0 flex w-0 touch-pan-y touch-pinch-zoom flex-row-reverse gap-1.5 overflow-clip py-1.5 ps-1.5 pe-1.5 contain-strict">
          {swipeActions.map((action, i) => {
            const tone = TONE[action.tone ?? 'neutral']
            return (
              // It grows out of the row's edge, as wide as the finger leaves it, in the colour of what it does
              <button
                key={i}
                type="button"
                data-glass-pick=""
                aria-label={action.label}
                disabled={action.disabled}
                onClick={() => run.current(i)}
                // Drawn far enough, the first has all the room and its full colour: let go, it runs.
                className={`relative grid min-w-0 flex-1 basis-0 cursor-pointer place-items-center overflow-clip rounded-full transition-[flex-grow,opacity,scale] ${EASE} motion-safe:active:scale-[0.97] disabled:opacity-40 [&_svg]:relative [&_svg]:size-[18px] [&_svg]:shrink-0 ${(action.tone ?? 'neutral') === 'neutral' ? 'bg-current/10' : tone.wash} ${tone.text} ${FOCUS_INSIDE} ${i ? 'group-data-ready/tray:grow-0 group-data-ready/tray:opacity-0' : ''}`}
              >
                {/* TONE.neutral's solid (white on a dark ground), by the tone of the glass and not the page's */}
                {!i && <span aria-hidden className={`absolute inset-0 opacity-0 transition-opacity duration-150 group-data-ready/tray:opacity-100 ${tone.solid} ${(action.tone ?? 'neutral') === 'neutral' ? '[[data-glass-tone=light]_&]:bg-neutral-900 [[data-glass-tone=dark]_&]:bg-white' : ''}`} />}
                <span className={`relative grid transition-[color] duration-150 ${i ? '' : `group-data-ready/tray:text-white ${(action.tone ?? 'neutral') === 'neutral' ? 'dark:group-data-ready/tray:text-neutral-900 [[data-glass-tone=light]_&]:group-data-ready/tray:text-white [[data-glass-tone=dark]_&]:group-data-ready/tray:text-neutral-900' : ''}`}`}>{action.icon}</span>
              </button>
            )
          })}
        </div>
        <div ref={row} className={`${look} touch-pan-y touch-pinch-zoom`}>
          {content}
        </div>
      </div>
    </Root>
  )
}

/** Rows that belong together, a hairline between them from where their words start. Name it with an `aria-label` or by the heading over it. */
export function GlassItemGroup({ children, variant = 'panel', size = 'md', className = '', style, ...rest }: GlassItemGroupProps) {
  const shape = useMemo(() => ({ size, variant }), [size, variant])
  const rows = useRef<HTMLUListElement>(null)
  useGround(rows)
  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  const width = across(className)
  // (6 px around the rows: their corners run inside the pane's.)
  const list = (look: string) => (
    <ul ref={rows} role="list" className={`not-prose flex min-w-0 flex-col text-start ${look}`} {...rest}>
      <ItemGroup.Provider value={shape}>{children}</ItemGroup.Provider>
    </ul>
  )
  if (variant === 'panel')
    return (
      <GlassPanel slack={SLACK} style={style} className={`min-w-0 has-[>ul:empty]:hidden ${width} ${className}`}>
        {list('p-1.5')}
      </GlassPanel>
    )
  return (
    <div style={style} className={`min-w-0 ${width} ${className}`}>
      {list(has('p') || has('px') ? '' : 'p-1.5')}
    </div>
  )
}

export default GlassItem
