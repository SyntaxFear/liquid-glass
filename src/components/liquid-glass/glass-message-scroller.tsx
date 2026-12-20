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
// and the browser's own scroll anchoring is off. The button is a GlassButton, and all of it needs UI SDK's
// packages. Under reduced motion it goes there at once. Without WebGL2 the button is a plain frosted one.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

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
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const all = (what: string) => [...list.querySelectorAll<HTMLElement>(what)]
  const top = () => box.getBoundingClientRect().top + box.clientTop
  const gap = () => box.scrollHeight - box.clientHeight - box.scrollTop
  const isBusy = (one: HTMLElement) => one.ariaBusy === 'true'
  const isMine = (one: HTMLElement) => one.dataset.glassMessage === 'me'

  // ── The place that is held ──
  let messages: HTMLElement[] = []
  let days: HTMLElement[] = []
  /** (`at`: from the start of all there is, so that a scroll nobody has told of yet is no change of place.) */
  let anchor: { el: Element; at: number } | undefined
  let tall = 0
  const placeOf = (el: Element) => el.getBoundingClientRect().top - top() + box.scrollTop

  /** The first of `list` that ends under `line`: they stand one under the other. */
  const firstUnder = (them: ArrayLike<Element>, line: number) => {
    let from = 0
    let to = them.length
    while (from < to) {
      const half = (from + to) >> 1
      if (them[half].getBoundingClientRect().bottom > line) to = half
      else from = half + 1
    }
    return them[from]
  }
  /** What stands at the top of the box: a message, or the part of a long one that does. */
  const note = () => {
    const line = top()
    let el = firstUnder(messages, line)
    for (let depth = 0; el && depth < 8 && el.childElementCount && el.getBoundingClientRect().top < line - 1; depth++) {
      const inner = firstUnder([...el.children].filter((child) => child.getBoundingClientRect().height), line)
      if (!inner) break
      el = inner
    }
    anchor = el && { el, at: placeOf(el) }
    tall = box.scrollHeight
  }
  /** Something has another height, or is new: what stood at the top stands there again, before it is seen anywhere else. */
  const hold = () => {
    if (box.scrollHeight === tall || control.isSticking() || !anchor?.el.isConnected) return
    const moved = placeOf(anchor.el) - anchor.at
    if (Math.abs(moved) > 0.5) box.scrollTop += moved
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
  let pressed = false
  let fingers = false
  const counted = new WeakSet<Element>()
  const look = () => {
    // (First of all, whoever asks: a scroll is heard before the new size is told, and what was pushed away would be noted where it is now.)
    hold()
    const far = gap()
    if (far < 2) easing = false
    if ((control.isSticking() || far < 2) && count) tell.onNew((count = 0))
    const now = !control.isSticking() && far > (count ? 2 : AWAY)
    if (now !== away) tell.onAway((away = now))
    note()
    push()
    tell.onTop(box.scrollTop)
  }
  /** What comes at the end moves the rest up smoothly. (Not under a finger, nor while a text is being marked; then, and for what only changes its size, UI SDK keeps the end in view.) */
  const follow = () => {
    if (!control.isSticking() || easing || pressed || fingers || gap() < 2) return
    easing = true
    control.scrollToEnd()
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
    if (control.isSticking() || counted.has(one) || isMine(one)) return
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
    const items = all(ITEMS)
    messages = items.filter((one) => one.matches(MESSAGE))
    days = items.filter((one) => one.matches(DAY))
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
      read()
      look()
      // (On its way to one of them by a key: that one stands elsewhere now.)
      if (going?.isConnected) bring(going)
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
  const bring = (one: HTMLElement) => {
    going = one
    one.scrollIntoView({ block: 'nearest', behavior: still.matches ? 'instant' : 'smooth' })
  }
  const toEnd = () => {
    going = undefined
    control.scrollToEnd()
  }
  const goTo = (one: HTMLElement | undefined) => {
    if (!one) return
    one.focus({ preventScroll: true })
    if (one === messages.at(-1)) toEnd()
    else bring(one)
  }

  const stops = new AbortController()
  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement | Window, name: K, hear: (event: HTMLElementEventMap[K]) => void, passive = true) =>
    el.addEventListener(name, hear as EventListener, { signal: stops.signal, passive, capture: el === window })
  // (Once more when it has come to rest: UI SDK says only a frame later that the end was let go.)
  let rest = 0
  on(box, 'scroll', () => {
    look()
    clearTimeout(rest)
    rest = window.setTimeout(() => {
      going = undefined
      look()
    }, 100)
  })
  on(box, 'pointerdown', (event) => void (pressed = event.pointerType !== 'touch' && event.button === 0))
  for (const name of ['pointerup', 'pointercancel'] as const) on(window, name, () => void (pressed = false))
  const stopped = () => {
    easing = false
    going = undefined
  }
  on(box, 'wheel', stopped)
  for (const name of ['touchstart', 'touchend', 'touchcancel'] as const)
    on(box, name, (event) => {
      fingers = event.touches.length > 0
      stopped()
    })
  // (What is taken away while it has the focus may say it lost it first.)
  on(list, 'focusout', () => void (left = window.setTimeout(() => (held = false))))
  on(list, 'focusin', (event) => {
    clearTimeout(left)
    held = true
    const one = (event.target as Element).closest<HTMLElement>(MESSAGE)
    if (one && one !== current) stop(one)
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
  read(true)
  watch.observe(list, { childList: true, characterData: true, subtree: true, attributeFilter: ['aria-busy'] })
  const size = new ResizeObserver(look)
  size.observe(list)
  // (With the row of the spinner, which goes with the last of the older ones, or later.)
  size.observe(list.parentElement!)
  size.observe(box)
  return {
    /** Goes to the newest. By a key, the focus goes too: the button is about to be gone. */
    jump: (byKey: boolean) => (byKey ? goTo(messages.at(-1)) : toEnd()),
    first: () => messages[0],
    look,
    destroy: () => {
      watch.disconnect()
      size.disconnect()
      stops.abort()
      clearTimeout(left)
      clearTimeout(rest)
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
function Jump({ shown, count, words, label, onJump }: { shown: boolean; count: number; words: string; label: string; onJump: (byKey: boolean) => void }) {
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
    if (!(work instanceof Promise)) return
    setLoading(true)
    work.then(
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
    <div className={`relative isolate flex min-h-0 flex-col ${className}`} {...rest}>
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
      <Jump shown={away} count={count} words={newLabel(count)} label={jumpLabel} onJump={(byKey) => keeper.current?.jump(byKey)} />
      <div aria-live="polite" className="sr-only">
        {said.map(({ id, text }) => (
          <p key={id}>{text}</p>
        ))}
      </div>
    </div>
  )
}

export default GlassMessageScroller
