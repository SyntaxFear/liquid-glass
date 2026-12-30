'use client'

// GlassTableOfContents — the headings of a long page, and where in them the reader is.
//
//   On this page
//   | Getting there            a bar of blue stands beside every heading whose part is in view:
//   ┃ Where to sleep           it slides and stretches as the page goes by
//   ┃   In the old town
//   |   By the sea
//
//   ( ◔ Where to sleep  ⌄ )    variant="pill": the same on a phone, in one floating pill
//
//   <GlassTableOfContents from="article" className="top-24 w-56" />
//   <GlassTableOfContents items={[{ id: 'sleep', label: 'Where to sleep' }, { id: 'sea', label: 'By the sea', level: 3 }]} />
//   <GlassTableOfContents from="article" variant="pill" className="lg:hidden" />
//
// `from` finds the h2 and h3 of the page in the browser (`levels` for others), gives an `id` to those
// that have none, and keeps up as they change. With `items` the list is in the page a server sends.
// A press goes there smoothly, stops where the heading's `scroll-margin-top` says (under a header of
// yours), puts the address right and moves the focus to the heading, so Tab goes on from there.
// `progress` adds a ring that fills as the text is read. The pill has it unless you say otherwise.
// It stays where it is while the page scrolls (`sticky`). The page may scroll in a box of its own.
// The list is text to read, so it lies plain on the page; the pill is GlassPopover's glass, and opens
// into the same list. UI SDK has no such part: the list, the reading and the jump are the kit's own;
// GlassPopover needs UI SDK's packages. Under reduced motion the bar and the page are there at once.
// Without WebGL2 the pill is a plain frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type MouseEvent, type RefObject } from 'react'

import { clamp } from './engine'
import { GlassSwap } from './glass-layer'
import { FOCUS_INSIDE, Glyph, INK, inPlace, LINE, lowerThanContent, noWider, across, ownWidth, QUIET, STAYS, TONE, useStays } from './glass-parts'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from './glass-popover'
import { GlassScrollArea } from './glass-scroll-area'
import type { GlassSurface } from './glass-surface'

export type GlassTableOfContentsItem = {
  /** The heading's `id`. */
  id: string
  label: string
  /** The heading's level, 2 for an h2: a deeper one stands under the one before it. Default 2. */
  level?: number
}

export type GlassTableOfContentsProps = {
  /** The headings, in order. Default: they are found on the page (`from`). */
  items?: readonly GlassTableOfContentsItem[]
  /** Where the text is: a CSS selector, or a ref. Its headings are found there, and `progress` goes by it. Default `article`. */
  from?: string | RefObject<HTMLElement | null>
  /** Which headings are found. Keep the array the same between renders. Default `[2, 3]`. */
  levels?: readonly number[]
  /** `rail`: a list beside the text. `pill`: one floating pill of glass that says where you are and opens into the list. Default `rail`. */
  variant?: 'rail' | 'pill'
  /** Its name, over the list and for a screen reader. Default `On this page`. */
  label?: string
  /** A ring that fills as the text is read. Default: in the pill. */
  progress?: boolean
  /** Puts the heading you go to in the address, as a link does. Default true. */
  hash?: boolean
  /** The text of the list, and the pill's height: 32, 40 or 48 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** Which glass the pill is: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** On its place: how far from the top it stays (`top-24`), its width, or another way to stand (`fixed`, `static`). With a `max-h-*` a long list scrolls, and keeps where you are in sight. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

const SIZES = {
  sm: { row: 'py-1 text-[13px] leading-5', title: 'text-[13px] leading-5', pill: 'h-8! px-3! text-[13px]!' },
  md: { row: 'py-1.5 text-sm leading-5', title: 'text-sm leading-5', pill: 'h-10! px-3.5! text-sm!' },
  lg: { row: 'py-2 text-[15px] leading-5', title: 'text-[15px] leading-5', pill: 'h-12! px-4! text-[15px]!' },
}

// ── The headings ────────────────────────────────────────────────────────────

const LEVELS = [2, 3] as const
const NONE: readonly GlassTableOfContentsItem[] = []
const textOf = (from: string | RefObject<HTMLElement | null>) => (typeof from === 'string' ? document.querySelector<HTMLElement>(from) : from.current)
const nameOf = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'part'

/** What a heading says, without what is in it for the eye alone (the `#` of a link to itself). */
function wordsOf(heading: Element) {
  let from = heading
  if (heading.querySelector('[aria-hidden=true]')) {
    from = heading.cloneNode(true) as Element
    for (const el of from.querySelectorAll('[aria-hidden=true]')) el.remove()
  }
  return from.textContent?.trim()
}

/** The headings of the text, found once it is in the page and again when it changes; null before anybody has looked. `items` of yours are taken as they are. */
function useHeadings(items: readonly GlassTableOfContentsItem[] | undefined, from: string | RefObject<HTMLElement | null>, levels: readonly number[]) {
  const [found, setFound] = useState<readonly GlassTableOfContentsItem[] | null>(null)
  const own = !!items
  useEffect(() => {
    if (own) return
    let watched: Element | null = null
    const find = () => {
      const text = textOf(from)
      // (Not there yet: it may still come.)
      const at = text ?? document.body
      if (at !== watched) {
        watch.disconnect()
        watch.observe(at, { childList: true, subtree: true, characterData: true })
        watched = at
      }
      const next = [...(text?.querySelectorAll<HTMLElement>(levels.map((level) => `h${level}`).join()) ?? [])].flatMap((heading) => {
        const label = wordsOf(heading)
        if (!label) return []
        if (!heading.id) {
          const name = nameOf(label)
          let id = name
          for (let n = 2; document.getElementById(id); n++) id = `${name}-${n}`
          heading.id = id
          // (The browser looked for it as the page opened, and it had no name yet.)
          if (location.hash === `#${encodeURIComponent(id)}`) heading.scrollIntoView()
        }
        return [{ id: heading.id, label, level: +heading.localName[1] }]
      })
      setFound((was) => (was && was.length === next.length && was.every((one, i) => one.id === next[i].id && one.label === next[i].label && one.level === next[i].level) ? was : next))
    }
    const watch = new MutationObserver(find)
    find()
    return () => watch.disconnect()
  }, [own, from, levels])
  return items ?? found
}

type Branch = { item: GlassTableOfContentsItem; index: number; under: Branch[] }
/** Each heading under the one it belongs to. */
function nest(items: readonly GlassTableOfContentsItem[]) {
  const top: Branch[] = []
  const above: Branch[] = []
  const level = (branch: Branch) => branch.item.level ?? 2
  items.forEach((item, index) => {
    const branch: Branch = { item, index, under: [] }
    while (above.length && level(above[above.length - 1]) >= level(branch)) above.pop()
    ;(above[above.length - 1]?.under ?? top).push(branch)
    above.push(branch)
  })
  return top
}

// ── Where the reader is ─────────────────────────────────────────────────────

/** The box the text scrolls in: the page, or one of its own. */
function scrollerOf(el: Element) {
  for (let box = el.parentElement; box && box !== document.body; box = box.parentElement) {
    // (One that only cuts its sides, `overflow-x: hidden`, says `auto` here too.)
    if (box.scrollHeight > box.clientHeight && /auto|scroll/.test(getComputedStyle(box).overflowY)) return box
  }
  return document.scrollingElement as HTMLElement
}
/** What of it the reader sees, under what the heading keeps free (`scroll-margin-top`, and the box's `scroll-padding-top`). */
function viewOf(scroller: HTMLElement, heading: Element) {
  const page = scroller === document.scrollingElement
  const box = scroller.getBoundingClientRect()
  const top = page ? 0 : box.top
  const free = (parseFloat(getComputedStyle(heading).scrollMarginTop) || 0) + (parseFloat(getComputedStyle(scroller).scrollPaddingTop) || 0)
  return { top, line: top + free, bottom: page ? innerHeight : Math.min(innerHeight, box.bottom) }
}

/** The headings in view, from the first to the last, and the one that is being read. */
type Reading = { first: number; last: number; now: number }
/** A part whose end is this close to the top (px) has been read. */
const SLIVER = 24

/** Follows the reading as the page scrolls, and takes the reader to a heading. How far they are (0–1) is `--glass-read` on `root`. */
function useReading(root: RefObject<HTMLElement | null>, items: readonly GlassTableOfContentsItem[], from: string | RefObject<HTMLElement | null>, { hash, progress }: { hash: boolean; progress: boolean }) {
  const [reading, setReading] = useState<Reading | null>(null)
  /** Where a press here goes. It is the one being read until the reader scrolls on from it. */
  const chosen = useRef<{ id: string; top: number; there: boolean } | null>(null)

  useEffect(() => {
    let scroller: HTMLElement | null = null
    const read = () => {
      const all = items.flatMap((item, index) => {
        const heading = document.getElementById(item.id)
        return heading?.getClientRects().length ? [{ index, id: item.id, box: heading.getBoundingClientRect(), heading }] : []
      })
      if (!all.length) return setReading(null)
      scroller = scrollerOf(all[0].heading)
      const { line, bottom } = viewOf(scroller, all[0].heading)
      const whole = scroller.scrollHeight - scroller.clientHeight
      // (Pulled past its end, a page on a phone comes back by itself.)
      const at = clamp(scroller.scrollTop, 0, whole)

      if (progress) {
        const text = textOf(from)
        const length = text ? text.scrollHeight - (bottom - line) : whole
        root.current?.style.setProperty('--glass-read', String(length > 0 ? clamp((text ? line - text.getBoundingClientRect().top : at) / length) : 1))
      }

      /** The last one that begins, or ends, above a height. */
      const above = (y: number, edge: 'top' | 'bottom' = 'top') => all.reduce((last, { box }, i) => (box[edge] <= y ? i : last), -1)
      let first = above(line + 1)
      if (first >= 0 && first < all.length - 1 && all[first + 1].box.top - line < SLIVER) first++
      const last = Math.max(first, above(bottom, 'bottom'))
      if (last < 0) return setReading(null)
      first = Math.max(0, first)
      // Near the end of the page the last parts can no longer reach the top: there the line one reads at goes down to meet them.
      const end = whole > 0 ? 1 - (whole - at) / Math.min(whole, bottom - line) : 0
      let now = clamp(above(line + 1 + (bottom - line) * clamp(end)), first, last)
      if (chosen.current) {
        if (Math.abs(at - chosen.current.top) <= 2) chosen.current.there = true
        else if (chosen.current.there) chosen.current = null
      }
      const mine = all.findIndex(({ id }) => id === chosen.current?.id)
      if (mine >= 0) now = mine
      const next = { first: all[first].index, last: all[last].index, now: all[now].index }
      setReading((was) => (was && was.first === next.first && was.last === next.last && was.now === next.now ? was : next))
    }
    // (The reader takes over, or the way there was cut short.)
    const own = () => {
      chosen.current = null
    }
    const stop = (event: Event) => {
      if (event.target !== (scroller === document.scrollingElement ? document : scroller)) return
      if (!chosen.current?.there) own()
      read()
    }
    read()
    const observer = new ResizeObserver(read)
    const text = textOf(from)
    if (text) observer.observe(text)
    window.addEventListener('scroll', read, { capture: true, passive: true })
    window.addEventListener('scrollend', stop, { capture: true, passive: true })
    window.addEventListener('resize', read)
    window.addEventListener('wheel', own, { passive: true })
    window.addEventListener('touchmove', own, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', read, { capture: true })
      window.removeEventListener('scrollend', stop, { capture: true })
      window.removeEventListener('resize', read)
      window.removeEventListener('wheel', own)
      window.removeEventListener('touchmove', own)
    }
  }, [root, items, from, progress])

  const go = useCallback(
    (id: string) => {
      const heading = document.getElementById(id)
      if (!heading) return
      const scroller = scrollerOf(heading)
      const { line } = viewOf(scroller, heading)
      const top = clamp(Math.round(scroller.scrollTop + heading.getBoundingClientRect().top - line), 0, scroller.scrollHeight - scroller.clientHeight)
      chosen.current = { id, top, there: Math.abs(scroller.scrollTop - top) <= 2 }
      setReading((was) => ({ first: was?.first ?? 0, last: was?.last ?? 0, now: items.findIndex((item) => item.id === id) }))
      // (Pressed again it is no new place to go back to, as with any link.)
      if (hash && location.hash !== `#${encodeURIComponent(id)}`) history.pushState(history.state, '', `#${encodeURIComponent(id)}`)
      scroller.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      return heading
    },
    [items, hash],
  )
  return { reading, go }
}

/** The focus goes to the heading, which is no stop of its own for longer than that. */
function focusOn(heading: HTMLElement) {
  if (heading.tabIndex < 0 && !heading.hasAttribute('tabindex')) {
    heading.tabIndex = -1
    heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true })
  }
  heading.focus({ preventScroll: true })
}

// ── The list ────────────────────────────────────────────────────────────────

type ListProps = { items: readonly GlassTableOfContentsItem[]; reading: Reading | null; size: 'sm' | 'md' | 'lg'; onGo: (id: string) => void; /** In the pill's glass: rows for a thumb, in the glass's own ink. */ glass?: boolean }

function List({ items, reading, size, onGo, glass = false }: ListProps) {
  const list = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const { first = -1, last = -1, now = -1 } = reading ?? {}

  // The bar is as long as the list and cut to the headings in view: both of its ends slide.
  useLayoutEffect(() => {
    const el = list.current
    const mark = bar.current
    if (!el || !mark) return
    const place = () => {
      const links = el.querySelectorAll<HTMLElement>('a')
      if (!links[first] || !links[last] || !el.offsetHeight) return void (mark.style.opacity = '0')
      const top = links[first].offsetTop
      const bottom = el.offsetHeight - links[last].offsetTop - links[last].offsetHeight
      const cut = `inset(${top}px 0 ${bottom}px round 1px)`
      if (mark.style.opacity !== '1') {
        // (It comes in where it belongs, and slides from there.)
        mark.style.transitionProperty = 'opacity'
        mark.style.clipPath = cut
        void mark.offsetHeight
        mark.style.transitionProperty = ''
      }
      mark.style.clipPath = cut
      mark.style.opacity = '1'
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(el)
    return () => observer.disconnect()
  }, [items, first, last])

  // A list that scrolls by itself keeps the one being read in sight. (By hand: `scrollIntoView` would move the page too.)
  const shown = useRef(false)
  useLayoutEffect(() => {
    const link = list.current?.querySelectorAll<HTMLElement>('a')[now]
    // (No further than its own `nav`: a scroll area around the whole page is not its.)
    const box = list.current?.closest('[data-slot=scroll-area-viewport],nav')
    if (!link || !box || box.matches('nav') || box.scrollHeight <= box.clientHeight) return
    const a = link.getBoundingClientRect()
    const b = box.getBoundingClientRect()
    const over = a.bottom + a.height > b.bottom ? a.bottom + a.height - b.bottom : a.top - a.height < b.top ? a.top - a.height - b.top : 0
    if (over) box.scrollBy({ top: over, behavior: !shown.current || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    shown.current = true
  }, [items, now])

  const press = (event: MouseEvent, id: string) => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onGo(id)
  }
  // (The popup writes the opacity of its rows as they arrive: what is quiet in the pill is a colour.)
  // (In the pill the blue is on the words alone: the row's wash is of its own colour, and would be blue too.)
  const inks = glass
    ? { now: '', words: 'transition-[color] duration-150 text-blue-700 dark:text-blue-400 group-data-[glass-tone=dark]/glass:text-blue-400 group-data-[glass-tone=light]/glass:text-blue-700', in: '', out: 'text-current/70 hover:text-inherit' }
    : { now: TONE.blue.text, words: undefined, in: INK, out: `${QUIET} hover:text-neutral-900 dark:hover:text-white in-data-[glass-tone]:hover:text-inherit!` }
  const branch = (branches: Branch[], depth: number) => (
    <ol>
      {branches.map(({ item, index, under }) => (
        <li key={item.id}>
          <a
            href={`#${encodeURIComponent(item.id)}`}
            aria-current={index === now ? 'location' : undefined}
            data-glass-item={glass ? '' : undefined}
            onClick={(event) => press(event, item.id)}
            className={`block wrap-break-word transition-[color,opacity,background-color] duration-150 ${glass ? 'ms-1.5 rounded-2xl py-2.5 pe-3.5 text-[15px] leading-5 font-medium hover:bg-current/10' : `rounded-[14px] pe-1 ${SIZES[size].row}`} ${index === now ? inks.now : index >= first && index <= last ? inks.in : inks.out} ${FOCUS_INSIDE}`}
            style={{ paddingInlineStart: (glass ? 10 : 14) + depth * 14 }}
          >
            {glass ? <span className={index === now ? inks.words : undefined}>{item.label}</span> : item.label}
          </a>
          {under.length > 0 && branch(under, depth + 1)}
        </li>
      ))}
    </ol>
  )
  const tree = useMemo(() => nest(items), [items])
  return (
    <div ref={list} className="relative">
      <span aria-hidden className={`absolute inset-y-0 start-0 w-0.5 rounded-full ${LINE}`} />
      <span ref={bar} aria-hidden className="absolute inset-y-0 start-0 w-0.5 bg-[#0088ff] forced-colors:bg-[Highlight]! opacity-0 transition-[clip-path,opacity] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none dark:bg-[#0091ff]" />
      {branch(tree, 0)}
    </div>
  )
}

/** How much of the text has been read. */
// No GlassProgressCircle: at 16 px it is smaller than the smallest of those, and a CSS variable moves it on every scroll without a render
function Ring() {
  const circle = { cx: 8, cy: 8, r: 6.5, fill: 'none', strokeWidth: 2.5 }
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 -rotate-90">
      <circle {...circle} className="stroke-current/15" />
      <circle {...circle} pathLength={1} strokeDasharray="1 1" className="stroke-[#0088ff] dark:stroke-[#0091ff]" style={{ strokeDashoffset: 'calc(1 - var(--glass-read, 0))' }} />
    </svg>
  )
}

export function GlassTableOfContents({
  items: given,
  from = 'article',
  levels = LEVELS,
  variant = 'rail',
  label = 'On this page',
  progress = variant === 'pill',
  hash = true,
  size = 'md',
  surface,
  className = '',
  ...rest
}: GlassTableOfContentsProps) {
  const root = useRef<HTMLElement>(null)
  const found = useHeadings(given, from, levels)
  const items = found ?? NONE
  const { reading, go } = useReading(root, items, from, { hash, progress })
  useStays(root, items.length > 0)
  const [open, setOpen] = useState(false)
  if (open && !items.length) setOpen(false)
  /** The heading a press in the pill's list goes to: the focus is for it, not for the pill. */
  const to = useRef<HTMLElement>(undefined)

  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  const placed = /(^|\s)!?(fixed|absolute|relative|static)(\s|$)/.test(className) ? '' : `sticky ${has('top') || has('bottom') ? '' : variant === 'pill' ? 'top-[max(0.75rem,env(safe-area-inset-top))]' : 'top-6'}`
  const look =
    variant === 'pill'
      ? `mx-auto ${STAYS} ${noWider(className)} ${['m', 'mt', 'mb', 'my'].some(has) ? '' : 'my-3'} ${placed} ${has('z') ? '' : 'z-30'} ${ownWidth(className) ? across(className) : 'w-64'} ${className}`
      : // (A list that scrolls by itself may be lower than the room the page keeps free: there it has to do without.)
        `not-prose flex ${lowerThanContent(className) ? '' : STAYS} ${inPlace(className)} min-w-0 flex-col gap-2 self-start ${placed} ${className}`
  // (Until they are found its place is kept, or the text would move as it comes.)
  if (!items.length)
    return found ? null : (
      <div aria-hidden className={look} style={rest.style}>
        {variant === 'pill' && <div className={SIZES[size].pill} />}
      </div>
    )

  if (variant === 'pill') {
    const now = items[reading?.now ?? -1]
    return (
      <nav ref={root} aria-label={label} className={look} {...rest}>
        <GlassPopover open={open} onOpenChange={setOpen} surface={surface}>
          {/* (Text goes by under it: without its glass it frosts as the popups do, 16 px, which a trigger that stands on the page does not.) */}
          <GlassPopoverTrigger aria-label={now ? `${label}: ${now.label}` : label} className={`backdrop-blur-lg w-full justify-start! gap-2.5! [&>span]:min-w-0 [&>span]:flex-1 ${SIZES[size].pill}`}>
            {progress && <Ring />}
            <span className="min-w-0 flex-1 truncate text-start">
              {/* (The first one is there: only from one to the next do the letters change.) */}
              <GlassSwap key={String(!now)}>{now?.label ?? label}</GlassSwap>
            </span>
            <Glyph name="chevron-down" className="opacity-60" />
          </GlassPopoverTrigger>
          {/* (Out of the way of the text: in Firefox the page moved by the list's height as it opened.) */}
          <div className="absolute">
            <GlassPopoverContent
              aria-label={label}
              over="edge"
              initialFocus={() => root.current?.querySelector<HTMLElement>('[aria-current]')}
              finalFocus={() => {
                const heading = to.current
                to.current = undefined
                if (heading) {
                  focusOn(heading)
                  go(heading.id)
                }
                return heading ?? root.current?.querySelector<HTMLElement>('button')
              }}
              className="w-[max(var(--anchor-width),min(20rem,calc(100vw-1rem)))]! p-3!"
            >
              <GlassScrollArea className="max-h-[min(24rem,60dvh)] rounded-2xl *:overscroll-contain">
                <List
                  glass
                  size={size}
                  items={items}
                  reading={reading}
                  onGo={(id) => {
                    to.current = go(id)
                    setOpen(false)
                  }}
                />
              </GlassScrollArea>
            </GlassPopoverContent>
          </div>
        </GlassPopover>
      </nav>
    )
  }
  const list = (
    <List
      size={size}
      items={items}
      reading={reading}
      onGo={(id) => {
        // (The focus first: a Sheet scrolls to what gets it, and would call off the way there.)
        const heading = document.getElementById(id)
        if (heading) focusOn(heading)
        go(id)
      }}
    />
  )
  return (
    <nav ref={root} aria-label={label} className={look} {...rest}>
      <p aria-hidden className={`flex items-center gap-2 font-medium ${INK} ${SIZES[size].title}`}>
        {label}
        {progress && <Ring />}
      </p>
      {lowerThanContent(className) ? <GlassScrollArea className="min-h-0">{list}</GlassScrollArea> : list}
    </nav>
  )
}

export default GlassTableOfContents
