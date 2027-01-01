'use client'

// GlassMessageScroller — the box a conversation lives in. It keeps up with the newest while you are at the
// end, and leaves you in peace when you are not.
//
//   |            ( Yesterday )             |      the day, at the top while it goes by
//   | ( Are you at the gate? )             |
//   |                    ( Two minutes. )  |
//   |        ( ↓ 3 new messages )          |      somebody has scrolled up, and more has come
//
//   <GlassMessageScroller aria-label="Trip to Svaneti" className="h-96" onReachStart={older ? load : undefined}>
//     {messages.map((message) => <GlassMessage key={message.id} {…message} />)}
//   </GlassMessageScroller>
//
// At the end it stays there: what comes, and an answer that is being written, moves up smoothly to make room.
// Scrolled up, what is read keeps its place, to the px, whatever comes under it, is loaded above it or changes
// its height; a button of glass says how many are new and goes there. Your own message always does.
// `onReachStart` runs as the oldest come near: return a promise, and a spinner turns until it settles. Leave
// it out once there are no more.
// GlassMarkers with `sticky` stand between the messages: each stays at the top while its day goes by, and is
// pushed out by the next one.
//
// It is a log to a screen reader, which hears each message once, when it is whole: not an answer word by word,
// and not your own. Tab reaches the newest message, ↑ and ↓, Home and End go from one to the next, and
// Tab again goes to what can be done with that one.
// UI SDK's Scroll Area owns the scrolling (GlassScrollArea: the browser's own, with a thumb and a fade, and
// `stickToEnd`); holding the place, the count, the days and the keys are the kit's, on what is in the page:
// your own elements may stand between the messages. The place is held by measuring, in every browser alike,
// and the browser's own scroll anchoring is off: it does nothing at the very start. The button is a GlassButton, and all of it needs UI SDK's
// packages. Under reduced motion it goes there at once. Without WebGL2 the button is a plain frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'

import { GlassButton } from './glass-button'
import { GlassReveal, GlassStyles, followGlass } from './glass-layer'
import { Glyph, SPRING } from './glass-parts'
import { GlassScrollArea, createScrollAreaController, type GlassScrollAreaProps } from './glass-scroll-area'
import { GlassSpinner } from './glass-spinner'
import { ProseStyles } from './glass-typography'

export type GlassMessageScrollerProps = {
  /** The conversation, the oldest first: GlassMessages, GlassMarkers, anything of yours. */
  children?: ReactNode
  /** Runs when the start comes near, to load what is older; a promise keeps the spinner turning, and it is not asked again before it settles. Without it there is nothing older. */
  onReachStart?: () => void | Promise<unknown>
  /** What the button says once something new has come. Default `3 new messages`. */
  newLabel?: (count: number) => string
  /** What a screen reader says for the button while nothing is new. Default `Go to the newest`. */
  jumpLabel?: string
  /** What a screen reader hears while older ones are loaded. Default `Loading older messages`. */
  loadingLabel?: string
  /** How a side with more to show looks: `fade`, `blur`, `line` or `none`, as GlassScrollArea's. Default `fade`. */
  edges?: GlassScrollAreaProps['edges']
  /** On the box: its size (`h-96`), its corners. */
  className?: string
  /** On the conversation: its room (16 px by default). */
  contentClassName?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

const MESSAGE = '[data-glass-message]'
const DAY = '[data-glass-marker=sticky]'
/** What a conversation is made of: its messages, its marks, and what else stands right in it. */
const OURS = `${MESSAGE},[data-glass-marker]`
const ITEMS = `${OURS},:scope>:not(${OURS},:has(${MESSAGE}))`
/** The button comes once the end is this far away (px), or as soon as there is something new under it. */
const AWAY = 96
/** Older ones are asked for this far from the start (px), so that they are there when one gets to it. */
const NEAR = 240
/** More at once than this, or several where there was nothing, is not something that is said: a conversation that was opened. They neither land nor are they counted or read out. */
const FLOOD = 8
/** How many of those that begin under the edge are remembered, should the first of them go too. */
const NEXT = 12
/** And how far into a message it is looked. */
const DEEP = 12
/** What folds is over once nothing has moved for this long (ms). */
const FOLDS = 300
/** The room between a day at the top and the one that pushes it out (px). */
const APART = 6

/** A day that stays at the top is not to fade there, and neither is what goes under it. */
const CLEAR_TOP = '[&>[data-glass-days]]:[--scroll-area-overflow-y-start:0px]!'
/** The place is held here alone. A browser that does it too leaves it out at the very start, and sends a smooth scroll on to where its goal was. */
const NO_ANCHOR = '[&>[data-slot=scroll-area-viewport]]:[overflow-anchor:none]'

type Tell = { onNew: (count: number) => void; onAway: (away: boolean) => void; onSay: (text: string) => void; onTop: (at: number) => void }

/** Everything that is done to the page itself: it listens to the box and to what comes into it, and React is told only what it has to show. */
function createKeeper(list: HTMLElement, control: ReturnType<typeof createScrollAreaController>, tell: Tell) {
  const box = list.closest<HTMLElement>('[data-slot=scroll-area-viewport]')!
  /** The box and its bar. */
  const area = box.parentElement!
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const all = (what: string) => [...list.querySelectorAll<HTMLElement>(what)]
  const top = () => box.getBoundingClientRect().top + box.clientTop
  const gap = () => box.scrollHeight - box.clientHeight - box.scrollTop
  /** Hidden (another tab is shown), it has no size: that is neither the start nor the end, and what was noted holds until it is seen again. */
  const isUnseen = () => !box.clientHeight
  const isBusy = (one: HTMLElement) => one.ariaBusy === 'true'
  const isMine = (one: HTMLElement) => one.dataset.glassMessage === 'me'

  // ── The place that is held ──
  let messages: HTMLElement[] = []
  let days: HTMLElement[] = []
  /** What stands one under the other in the list: the messages, and what is yours between them. */
  let stands: HTMLElement[] = []
  /** (`at`: from the start of all there is, so that a scroll is no change of place.) */
  type Mark = { el: Element; at: number; tall: number; wide: number }
  /** What the top of the box cuts, from the message in to the line of text: at each step what is `cut`, and what begins under the edge. */
  let marks: { cut?: Mark; next: Mark[] }[] = []
  let was = 0
  /** When the box was last seen higher up than before. */
  let pushed = -Infinity
  /** What the last correction left over: a box scrolls by whole px of the screen, and what folds takes many of them. */
  let owed = 0
  /** What was held as something over it began to fold: it is held until that is over, though the edge cuts something else by then. */
  let kept: { mark: Mark; until: number } | undefined
  /** Whether the box is on its way, by hand or by itself. */
  let moving = false

  /** The first of `list` that ends under `line`: they stand one under the other. */
  const firstUnder = (them: HTMLElement[], line: number) => {
    let from = 0
    let to = them.length
    while (from < to) {
      const half = (from + to) >> 1
      if (them[half].getBoundingClientRect().bottom > line) to = half
      else from = half + 1
    }
    return them[from]
  }
  /** Writes down what stands at the top of the box. */
  const note = () => {
    const line = top()
    if (box.scrollTop < was) pushed = performance.now()
    was = box.scrollTop
    marks = []
    const mark = (el: Element, { top: at, height, width } = el.getBoundingClientRect()): Mark => ({ el, at: at - line + was, tall: height, wide: width })
    if (kept) kept.mark = mark(kept.mark.el)
    const first = stands.indexOf(firstUnder(stands, line))
    let level: Element[] = first < 0 ? [] : stands.slice(first, first + NEXT)
    while (level.length && marks.length < DEEP) {
      const here = level.map((el) => mark(el)).filter(({ tall }) => tall > 0)
      // (Inside a message things stand side by side too: the widest is what is read.)
      const cut = here.filter(({ at, tall }) => at < was - 1 && at + tall > was).sort((a, b) => b.wide - a.wide)[0]
      const next = here.filter(({ at }) => at >= was - 1).slice(0, NEXT)
      if (cut || next.length) marks.push({ cut, next })
      level = cut ? [...cut.el.children] : []
    }
  }
  /**
   * How far what one reads has been moved. The line at the edge tells, as long as it is there and as tall as it was, or
   * taller: what opens or is written under it goes down. Where it has gone, or is folding away, what stands under it tells.
   */
  const shift = () => {
    const isThere = ({ el }: Mark) => el.isConnected && el.getClientRects().length > 0
    const by = ({ el, at }: Mark) => el.getBoundingClientRect().top - top() + box.scrollTop - at
    if (kept && performance.now() < kept.until && isThere(kept.mark)) {
      const moved = by(kept.mark)
      if (Math.abs(moved) >= 0.5) kept.until = performance.now() + FOLDS
      return moved
    }
    kept = undefined
    let i = 0
    for (; i < marks.length; i++) {
      const { cut } = marks[i]
      if (!cut || !isThere(cut)) break
      const { height, width } = cut.el.getBoundingClientRect()
      const isLine = i === marks.length - 1
      // (Its lines are broken elsewhere: what is under it tells, or, in a text that fills the box, how far into it one was.)
      if (isLine && Math.abs(width - cut.wide) > 0.5 && Math.abs(height - cut.tall) > 0.5) {
        if (cut.at + cut.tall > was + box.clientHeight) return by(cut) + (was - cut.at) * (height / cut.tall - 1)
        break
      }
      // (What holds others gets shorter with them: only one that cuts them is folding.)
      if (height < cut.tall - 0.5 && (isLine || getComputedStyle(cut.el).overflowY !== 'visible')) break
    }
    const line = marks.at(-1)?.cut
    if (line && i === marks.length) return by(line)
    for (; i >= 0; i--) {
      const next = marks[i]?.next.find(isThere)
      if (!next) {
        // (All that was in it was written anew, as HTML from a string is with every token: it stands where it stood, as long as it still reaches over the edge.)
        const around = marks[i]?.cut && isThere(marks[i].cut!) ? undefined : marks[i - 1]?.cut
        if (around && isThere(around) && around.el.getBoundingClientRect().height > was - around.at) return by(around)
        continue
      }
      if (marks[i].cut) kept = { mark: next, until: performance.now() + FOLDS }
      return by(next)
    }
    const left = [...marks].reverse().find(({ cut }) => cut && isThere(cut))?.cut
    return left ? by(left) : 0
  }
  /**
   * Something has another size, is new or gone: what was read stands where it stood, before it is seen anywhere else. At
   * the end too, for what changes above.
   */
  const hold = () => {
    if (isUnseen()) return
    const at = box.scrollTop
    // (Shorter, the browser has moved the box to its new end.)
    const isCutShort = at < was && gap() < 1
    const isMoved = at !== was && !isCutShort
    if (isMoved) kept = undefined
    // (On its way to the end it only ever goes down: somebody else has moved it.)
    if (isMoved && easing && at < was) letGo()
    // (Moved while it was at rest, or further than a hand goes in one frame, it was your code that did: to a message that has just come, say. That is where it is to be.)
    if (!isMoved || easing || ((moving || fingers) && Math.abs(at - was) < box.clientHeight)) {
      const moved = shift()
      const goal = (isCutShort ? was : at) + moved + (at === was ? owed : 0)
      owed = 0
      if (Math.abs(goal - at) >= 0.5 && (isCutShort || Math.abs(moved) > 0.05)) {
        box.scrollTop = goal
        // (On its way to a message by a key: that ended it, and it goes on once this is heard.)
        strayed = !!going
      }
      const rest = goal - box.scrollTop
      if (Math.abs(rest) < 1) owed = rest
    }
    note()
  }

  // ── The days ──
  /** One day at the top at a time: the next one pushes it out, and those before it are gone. */
  const push = () => {
    let i = days.length - 1
    let next = Infinity
    for (; i >= 0; i--) {
      const { style } = days[i]
      style.visibility = style.translate = ''
      const { top: at, bottom } = days[i].getBoundingClientRect()
      if (at <= top() + (parseFloat(getComputedStyle(days[i]).top) || 0) + 0.5) {
        const over = bottom + APART - next
        if (over > 0) style.translate = `0 ${-over}px`
        break
      }
      next = at
    }
    while (--i >= 0) days[i].style.visibility = 'hidden'
  }

  // ── The end ──
  let count = 0
  let away = false
  let easing = false
  /** Whether what folds has just taken the box up. */
  const isPushed = () => performance.now() - pushed < 100
  let unseen = false
  let pressed = false
  let fingers = false
  const counted = new WeakSet<Element>()
  /** Whether it keeps up with the end, or is on its way there. */
  const isWithEnd = () => control.isSticking() || easing
  const look = () => {
    if (isUnseen()) return void (unseen = true)
    // (What stands in it could not be told while nothing had a size.)
    if (unseen) read()
    // (First of all, whoever asks: a scroll is heard before the new size is told, and what was pushed away would be noted where it is now.)
    // (At the end UI SDK keeps the end, at once, for what only has another size.)
    if (control.isSticking() && !easing && !pressed && !fingers) note()
    else hold()
    // (What folds takes the box up with it. UI SDK takes that for somebody who scrolls, and lets go of the end; a real hand has ended `easing` first.)
    if (easing && !control.isSticking()) control.scrollToEnd()
    const far = gap()
    // (Pushed up a moment ago it has not arrived, wherever it stands: UI SDK is yet to hear of it, and the fold may go on.)
    if (far < 2 && !isPushed()) easing = false
    if ((isWithEnd() || far < 2) && count) tell.onNew((count = 0))
    const gone = !isWithEnd() && far > (count ? 2 : AWAY)
    if (gone !== away) tell.onAway((away = gone))
    push()
    tell.onTop(box.scrollTop)
  }
  /** What comes at the end moves the rest up smoothly. (Not under a finger, nor while a text is being marked; then, and for what only changes its size, UI SDK keeps the end in view.) */
  const follow = () => {
    if (!isWithEnd()) return
    // (Up by more than what folded above it, and by its own height: your code went to a message.)
    if (box.scrollTop < was && box.scrollTop - was < shift() - box.clientHeight) return letGo()
    hold()
    if ((!easing || isPushed()) && !pressed && !fingers && gap() >= 2) toEnd()
  }

  // ── What comes ──
  const seen = new WeakSet<Element>()
  let filled = false
  const say = (one: HTMLElement) => {
    if (isMine(one)) return
    const text = [one.querySelector<HTMLElement>('[data-glass-message-name]'), one.querySelector<HTMLElement>('[data-glass-message-body]') ?? one].map((part) => part?.innerText.trim()).filter(Boolean)
    if (text.length) tell.onSay(text.join(': '))
  }
  const add = (one: HTMLElement) => {
    if (isWithEnd() || counted.has(one) || isMine(one)) return
    counted.add(one)
    tell.onNew(++count)
  }
  const land = (one: HTMLElement) => {
    one.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' })
    if (still.matches || !one.matches(MESSAGE) || 'glassPlain' in one.dataset) return
    // (Out of the corner that is on its side.)
    const transformOrigin = isMine(one) === (getComputedStyle(one).direction === 'ltr') ? '100% 100%' : '0 100%'
    one.animate([{ scale: 0.92, transformOrigin }, { scale: 1, transformOrigin }], { duration: 600, easing: SPRING })
  }
  /** Reads again what is there. Whatever has nothing known after it has just been said. */
  const read = (first = false) => {
    unseen = isUnseen()
    const items = all(ITEMS)
    messages = items.filter((one) => one.matches(MESSAGE))
    days = items.filter((one) => one.matches(DAY))
    stands = items.filter((one) => one.matches(MESSAGE) || (one.offsetHeight && /static|relative/.test(getComputedStyle(one).position)))
    for (const one of sized) if (!one.isConnected) (size.unobserve(one), sized.delete(one))
    for (const one of stands) if (!sized.has(one)) (size.observe(one), sized.add(one))
    box.toggleAttribute('data-glass-days', days.length > 0)
    const fresh: HTMLElement[] = []
    for (let i = items.length - 1; i >= 0 && !seen.has(items[i]); i--) fresh.unshift(items[i])
    for (const one of items) {
      if (!seen.has(one) && one.matches(MESSAGE)) reach(one, false)
      seen.add(one)
    }
    const opened = first || fresh.length > (filled ? FLOOD : 1)
    if (!opened) {
      for (const one of fresh) {
        land(one)
        if (one.matches(MESSAGE) && !isBusy(one)) add(one)
        if (!isBusy(one)) say(one)
      }
      if (fresh.some(isMine)) toEnd()
    } else if (!filled) control.scrollToEnd({ behavior: 'instant' })
    filled = items.length > 0
    // The one the keys begin at: the newest, unless one of them has the focus. One that was taken away with it hands it on.
    const lost = !!current && !current.isConnected && held && document.activeElement === document.body
    if (lost) goTo(messages[Math.min(at, messages.length - 1)])
    else stop(current?.isConnected && list.contains(document.activeElement) ? current : messages.at(-1))
  }
  const watch = new MutationObserver((changes) => {
    // (What changes inside a message is its own.)
    if (changes.some(({ type, target }) => type === 'childList' && !(target as Element).closest(OURS))) {
      hold()
      read()
      look()
    }
    for (const { type, target } of changes) {
      // It is whole now.
      if (type !== 'attributes' || !(target instanceof HTMLElement) || !target.matches(MESSAGE) || isBusy(target)) continue
      add(target)
      say(target)
      // (Its buttons are there now.)
      reach(target, target === current)
    }
    follow()
  })

  // ── The keys ──
  let current: HTMLElement | undefined
  let at = 0
  let held = false
  let left = 0
  /** Whether Tab stops at a message, and at the buttons that are always under it. */
  const reach = (one: HTMLElement, by: boolean) => {
    for (const el of [one, ...one.querySelectorAll<HTMLElement>('[data-glass-message-actions] button')]) el.tabIndex = by ? 0 : -1
  }
  const stop = (one: HTMLElement | undefined) => {
    if (current && current !== one) reach(current, false)
    if (one) reach(one, true)
    current = one
    at = Math.max(0, messages.indexOf(one!))
  }
  /** The message the box is on its way to, by a key. */
  let going: HTMLElement | undefined
  let strayed = false
  /** Whether the focus is being given by `goTo`, which sees to the scrolling itself. */
  let coming = false
  /** UI SDK lets go of the end, and of its way there, for a turn of the wheel upwards, or a key nobody has taken: there is no other word for it. */
  const letGo = () => void box.dispatchEvent(new WheelEvent('wheel', { deltaY: -1 }))
  const bring = (one: HTMLElement) => {
    if (isWithEnd()) letGo()
    going = one
    move()
    one.scrollIntoView({ block: 'nearest', behavior: still.matches ? 'instant' : 'smooth' })
  }
  const toEnd = () => {
    going = undefined
    easing = gap() >= 2
    move()
    control.scrollToEnd()
  }
  const goTo = (one: HTMLElement | undefined) => {
    if (!one) return
    coming = true
    one.focus({ preventScroll: true })
    coming = false
    if (one === messages.at(-1)) toEnd()
    else bring(one)
  }

  const stops = new AbortController()
  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement | Window, name: K, hear: (event: HTMLElementEventMap[K]) => void, passive = true) =>
    el.addEventListener(name, hear as EventListener, { signal: stops.signal, passive, capture: el === window || el === area })
  // (Once more when it has come to rest: UI SDK says only a frame later that the end was let go. At rest is a frame without a scroll: on a slow machine they are far apart.)
  // (raf-ok: it only waits, and moves no glass.)
  let rest = 0
  let frame = 0
  const move = () => {
    moving = true
    clearTimeout(rest)
    cancelAnimationFrame(frame)
    rest = window.setTimeout(() => {
      frame = requestAnimationFrame(() => {
        if (easing && !isUnseen() && !control.isSticking()) control.scrollToEnd()
        moving = easing = false
        going = undefined
        look()
      })
      // (A way to a message may be slow to begin.)
    }, going ? 400 : 100)
  }
  on(box, 'scroll', () => {
    const again = strayed
    strayed = false
    look()
    move()
    if (again && !strayed && going?.isConnected) bring(going)
  })
  on(box, 'keydown', (event) => {
    if (!event.defaultPrevented) stopped()
    move()
  })
  on(box, 'pointerdown', (event) => {
    if (event.pointerType === 'touch' || event.button !== 0) return
    pressed = true
    stopped()
  })
  // (The bar stands beside the box, and UI SDK keeps its presses to itself: they are heard on their way down.)
  on(area, 'pointerdown', (event) => {
    if (box.contains(event.target as Node)) return
    pressed = true
    stopped()
  })
  for (const name of ['pointerup', 'pointercancel'] as const) on(window, name, () => void (pressed = false))
  const stopped = () => {
    easing = false
    going = undefined
  }
  on(area, 'wheel', () => {
    stopped()
    move()
  })
  for (const name of ['touchstart', 'touchend', 'touchcancel'] as const)
    on(box, name, (event) => {
      fingers = event.touches.length > 0
      stopped()
      move()
    })
  on(box, 'touchmove', move)
  // (What the finger was put on may be written anew under it, as HTML from a string is. A touch is told to the element it began on alone, and one that is out of the page tells nobody: it is passed on, to UI SDK too.)
  let touch = new AbortController()
  on(box, 'touchstart', ({ target }) => {
    touch.abort()
    touch = new AbortController()
    for (const name of ['touchmove', 'touchend', 'touchcancel'] as const)
      target!.addEventListener(name, (event) => void ((target as Element).isConnected || box.dispatchEvent(Object.assign(new Event(name), { touches: (event as TouchEvent).touches }))), { signal: touch.signal, passive: true })
  })
  // (What is taken away while it has the focus may say it lost it first.)
  on(list, 'focusout', () => void (left = window.setTimeout(() => (held = false))))
  on(list, 'focusin', (event) => {
    clearTimeout(left)
    held = true
    const el = event.target as HTMLElement
    const one = el.closest<HTMLElement>(MESSAGE)
    if (one && one !== current) stop(one)
    // (By Tab to what stands further up, a link or a reaction: the end is let go, or it would keep what has the focus out of sight.)
    if (el !== messages.at(-1) && isWithEnd() && !coming && !pressed && !fingers && el.matches(':focus-visible') && (box.scrollTop < was - 1 || el.getBoundingClientRect().top < top())) {
      letGo()
      stopped()
      move()
      el.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    }
  })
  on(
    list,
    'keydown',
    (event) => {
      const from = messages.indexOf(event.target as HTMLElement)
      if (from < 0 || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const { key } = event
      const to = key === 'ArrowUp' ? from - 1 : key === 'ArrowDown' ? from + 1 : key === 'Home' ? 0 : key === 'End' ? messages.length - 1 : -1
      if (!messages[to]) return
      // (One that is longer than the box is read first: the keys scroll until its end is there.)
      const one = messages[from].getBoundingClientRect()
      if (key === 'ArrowUp' ? one.top < top() - 1 : key === 'ArrowDown' && one.bottom > top() + box.clientHeight + 1) return
      event.preventDefault()
      goTo(messages[to])
    },
    false,
  )
  // (Each of them by itself: where one gets shorter by what another gets taller, the list stays as tall as it was.)
  const sized = new Set<Element>()
  const size = new ResizeObserver(() => look())
  read(true)
  watch.observe(list, { childList: true, characterData: true, subtree: true, attributeFilter: ['aria-busy'] })
  size.observe(list)
  // (With the row of the spinner, which goes with the last of the older ones, or later.)
  size.observe(list.parentElement!)
  size.observe(box)
  return {
    /** Goes to the newest. By a key, the focus goes too: the button is about to be gone. */
    jump: (byKey: boolean) => (byKey ? goTo(messages.at(-1)) : toEnd()),
    /** A turn of the wheel over the button, which stands beside the box and not in it: the box goes on all the same. At its ends the page has it, as anywhere else. */
    wheel: (event: WheelEvent) => {
      const by = event.deltaY * (event.deltaMode ? 16 : 1)
      if (!by || event.ctrlKey || (by < 0 ? box.scrollTop <= 0 : gap() < 1)) return
      event.preventDefault()
      stopped()
      move()
      box.scrollBy({ top: by, behavior: 'instant' })
    },
    first: () => messages[0],
    look,
    destroy: () => {
      watch.disconnect()
      size.disconnect()
      stops.abort()
      clearTimeout(left)
      clearTimeout(rest)
      cancelAnimationFrame(frame)
    },
  }
}

const Shown = createContext({ count: 0, words: '' })
/** (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
  const { count, words } = useContext(Shown)
  return (
    <GlassReveal keep shown={count > 0} word={<span className="tabular-nums">{words}</span>}>
      <Glyph name="arrow-down" />
    </GlassReveal>
  )
}

/** The way to the newest. It stands still over what goes by: it reads that again once that has come to rest. */
function Jump({ shown, count, words, label, onJump, onTurn }: { shown: boolean; count: number; words: string; label: string; onJump: (byKey: boolean) => void; onTurn: (event: WheelEvent) => void }) {
  const place = useRef<HTMLDivElement>(null)
  const [there, setThere] = useState(shown)
  if (shown && !there) setThere(true)
  useEffect(() => {
    if (shown || !there) return
    const timer = setTimeout(() => setThere(false), 150)
    return () => clearTimeout(timer)
  }, [shown, there])
  // (As it goes it says what it said.)
  const last = useRef({ count, words })
  if (shown) last.current = { count, words }
  const opens = last.current.count > 0
  useLayoutEffect(() => {
    if (place.current) followGlass(place.current)
  }, [opens])
  // (By hand: React's own cannot keep the page from scrolling too.)
  const turn = useRef(onTurn)
  turn.current = onTurn
  useEffect(() => {
    const el = place.current
    if (!el) return
    const hear = (event: WheelEvent) => turn.current(event)
    el.addEventListener('wheel', hear, { passive: false })
    return () => el.removeEventListener('wheel', hear)
  }, [there])
  if (!there) return null
  return (
    <div ref={place} data-glass-skip="" className="pointer-events-none absolute inset-x-0 bottom-3 z-3 flex justify-center">
      <div
        inert={!shown}
        data-gone={shown ? undefined : ''}
        className="pointer-events-auto [transition:opacity_.2s_ease-out,scale_.6s_var(--spring)] motion-safe:starting:scale-[0.92] starting:opacity-0 data-gone:scale-[0.97] data-gone:opacity-0 data-gone:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100!"
        style={{ '--spring': SPRING } as object}
      >
        <Shown.Provider value={last.current}>
          <GlassButton
            slack={{ y: 8 }}
            aria-label={opens ? last.current.words : label}
            // (The field one is writing in keeps the focus.)
            onMouseDown={(event) => event.preventDefault()}
            onClick={(event) => onJump(event.detail === 0)}
            className={`min-w-10 transition-[padding] duration-[250ms] motion-reduce:transition-none ${opens ? 'px-4!' : 'px-3!'}`}
          >
            <Face />
          </GlassButton>
        </Shown.Provider>
      </div>
    </div>
  )
}

export function GlassMessageScroller({
  children,
  onReachStart,
  newLabel = (count) => (count === 1 ? '1 new message' : `${count} new messages`),
  jumpLabel = 'Go to the newest',
  loadingLabel = 'Loading older messages',
  edges = 'fade',
  className = '',
  contentClassName = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassMessageScrollerProps) {
  const list = useRef<HTMLDivElement>(null)
  const [control] = useState(createScrollAreaController)
  const keeper = useRef<ReturnType<typeof createKeeper>>(undefined)
  const [count, setCount] = useState(0)
  const [away, setAway] = useState(false)
  const [loading, setLoading] = useState(false)
  const [said, setSaid] = useState<{ id: number; text: string }[]>([])

  // Older ones are asked for once: again when they have come and the start is still near, or when somebody comes back to it.
  const ask = useRef((_: number) => {})
  const asked = useRef<{ first?: Element } | null>(null)
  ask.current = (at) => {
    if (at > 2 * NEAR) asked.current = null
    const first = keeper.current?.first()
    if (at > NEAR || !onReachStart || loading || (asked.current && asked.current.first === first)) return
    asked.current = { first }
    const work = onReachStart()
    if (typeof (work as PromiseLike<unknown> | undefined)?.then !== 'function') return
    setLoading(true)
    Promise.resolve(work).then(
      () => setLoading(false),
      () => {
        setLoading(false)
        asked.current = null
      },
    )
  }

  // (The promise may settle after they have come. One that failed is not asked again before somebody moves.)
  useEffect(() => {
    if (!loading && asked.current) keeper.current?.look()
  }, [loading])

  useLayoutEffect(() => {
    if (!list.current) return
    let id = 0
    const made = createKeeper(list.current, control, {
      onNew: setCount,
      onAway: setAway,
      onSay: (text) => setSaid((was) => [...was.slice(-3), { id: id++, text }]),
      onTop: (at) => ask.current(at),
    })
    keeper.current = made
    return made.destroy
  }, [control])

  return (
    <div className={`[:where(&)]:relative isolate flex min-h-0 flex-col ${className}`} {...rest}>
      <GlassScrollArea stickToEnd controller={control} edges={edges} className={`min-h-0 grow rounded-[inherit] ${CLEAR_TOP} ${NO_ANCHOR}`} contentClassName="flex min-h-full flex-col justify-end">
        {onReachStart && (
          <div className="grid h-10 shrink-0 place-items-center">
            <GlassSpinner size="md" label={loading ? loadingLabel : ''} className={`transition-opacity duration-150 ${loading ? '' : 'opacity-0'}`} />
          </div>
        )}
        <div ref={list} role="log" aria-live="off" aria-label={label} aria-labelledby={labelledBy} className={/(^|\s)!?p[xy]?-/.test(contentClassName) ? contentClassName : `p-4 ${contentClassName}`}>
          {children}
        </div>
      </GlassScrollArea>
      {/* (The sheets of what may come: one that is added later has the browser style the whole conversation again.) */}
      <GlassStyles />
      <ProseStyles />
      <Jump shown={away} count={count} words={newLabel(count)} label={jumpLabel} onJump={(byKey) => keeper.current?.jump(byKey)} onTurn={(event) => keeper.current?.wheel(event)} />
      <div aria-live="polite" className="sr-only">
        {said.map(({ id, text }) => (
          <p key={id}>{text}</p>
        ))}
      </div>
    </div>
  )
}

export default GlassMessageScroller
