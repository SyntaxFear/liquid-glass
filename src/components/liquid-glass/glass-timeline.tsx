'use client'

// GlassTimeline — what happened, in order: an order on its way, the history of a page, a plan.
//
//   ●  Packed            Monday                a line with a dot, an icon or a face for every event;
//   |  Two boxes, 4 kg                         the time beside its name, as one says it
//   ●  On the ferry      3 hours ago
//   |                                          with an `active` one the line is drawn in blue as far
//   ◉  In Lisbon         now                   as that, when it comes into view
//   ○  At your door
//
//   <GlassTimeline
//     aria-label="Order 4118"
//     items={[
//       { id: 'packed', title: 'Packed', time: '2026-12-21T09:12', body: 'Two boxes, 4 kg' },
//       { id: 'ferry', title: 'On the ferry', time: '2026-12-24T06:30', active: true },
//       { id: 'door', title: 'At your door' },
//     ]}
//   />
//   <GlassTimeline reversed groupByDay items={history} onLoadMore={more} aria-label="History" />
//
// `time` is an ISO string, a number or a Date. It is said as people say it, in the language of the page
// (now, 3 hours ago, yesterday, 4 December), and keeps up; the whole date is in a tooltip. With
// `groupByDay` the events stand under Today, Yesterday and the days before, and each says the hour.
// The first event is the oldest; `reversed` is for a list with the newest on top.
// `alternate` lets the events change sides where there is 640 px for it, and `orientation="horizontal"`
// sets them side by side, in a row that scrolls and fades out where there is more.
//
// It is read, so it stands in the colours of the text around it: on the page, on a GlassPanel, on a
// GlassCard. The discs behind its icons are small plates that look like glass and draw none. It is an ordered list with a <time> in each event. UI SDK's Timeline owns the behaviour (one
// tab stop for the list, the arrow keys from event to event, ARIA). Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion the line is simply there. Without WebGL2 only the button under
// the list looks another way.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Timeline, TimelineDescription, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle } from '@ui-sdk/react/timeline'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type HTMLAttributes, type ReactNode, type RefObject } from 'react'

import { GlassButton } from './glass-button'
import { usePageLocale } from './glass-dates'
import { FILLED, FRAMED, LINE, PLATE, TONE, fills, type GlassTone } from './glass-parts'
import { AT_WORK, SpinnerOver } from './glass-spinner'
import { useSideFade } from './glass-side-fade'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassTooltipShared, createTooltipController } from './glass-tooltip'

export type GlassTimelineSize = 'sm' | 'md' | 'lg'

export type GlassTimelineEvent = {
  /** Its own among the events. */
  id: string
  /** What happened, in a few words. */
  title: ReactNode
  /** When: an ISO string (`2026-12-24T06:30`, or with its zone, or a day alone), milliseconds or a Date. */
  time?: string | number | Date
  /** What stands there in place of the time in words: `Around noon`. */
  timeLabel?: ReactNode
  /** An icon or a GlassAvatar in place of the dot. */
  icon?: ReactNode
  /** The colour of the dot, or of the disc behind the icon. */
  tone?: GlassTone
  /** Where it all stands now: this one is filled, and the line is drawn as far as it. One at most. */
  active?: boolean
  /** More about it, under the title: words, pictures, a card. */
  body?: ReactNode
}

export type GlassTimelineProps = {
  /** The events, in order. */
  items: readonly GlassTimelineEvent[]
  /** `vertical`: one under another. `horizontal`: side by side, in a row that scrolls. Default `vertical`. */
  orientation?: 'vertical' | 'horizontal'
  /** The newest is first: the line is drawn up from the end. Default false. */
  reversed?: boolean
  /** The events change sides, where there is 640 px for it (down a column only). Default false. */
  alternate?: boolean
  /** The events of a day stand under its name, and say the hour (down a column only). Default false. */
  groupByDay?: boolean
  /** Names of 13, 15 or 17 px, with discs of 24, 32 or 40. Default `md`. */
  size?: GlassTimelineSize
  /** There is more: a button under the list asks for it. Add the events to `items`; return a Promise and the button waits for it. Leave it out when there is no more. */
  onLoadMore?: () => unknown
  /** What that button says. Default `Load more`. */
  loadMoreLabel?: string
  /** The language of the times. Default: the page's. */
  locale?: string
  /** On the whole of it: its width, its margins. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** Each size: the disc, the dot and a line of the text (px), and what they wear. */
const SIZE: Record<GlassTimelineSize, { disc: number; dot: number; line: number; words: string; second: string; icon: string }> = {
  sm: { disc: 24, dot: 8, line: 18, words: 'text-[13px] leading-[18px]', second: 'text-xs leading-[18px]', icon: 'text-[11px] [&>svg]:size-3.5' },
  md: { disc: 32, dot: 10, line: 20, words: 'text-[15px] leading-5', second: 'text-[13px] leading-5', icon: 'text-xs [&>svg]:size-4' },
  lg: { disc: 40, dot: 12, line: 24, words: 'text-[17px] leading-6', second: 'text-sm leading-6', icon: 'text-sm [&>svg]:size-5' },
}

// ── The time in words ───────────────────────────────────────────────────────

const beat = (change: () => void) => {
  const timer = setInterval(change, 15_000)
  document.addEventListener('visibilitychange', change)
  return () => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', change)
  }
}
/** The minute it is, as it goes by. `null` on the server and while hydrating: its clock and its zone are not the visitor's. */
const useMinute = () => useSyncExternalStore(beat, () => Math.floor(Date.now() / 6e4), () => null)

const MINUTE = 6e4
const DAY = 864e5
/** What a clock on the wall says at a moment, as if it hung in Greenwich: with days and hours made like this there is no zone left to mind. */
const wallOf = (at: number) => at - new Date(at).getTimezoneOffset() * MINUTE
const dayOf = (wall: number) => Math.floor(wall / DAY)

type When = { /** The moment. */ at: number; wall: number; /** A day, with no hour. */ whole: boolean; iso: string }
/** `here`: in the visitor's zone. (On the server a moment is told as Greenwich has it; a time written with no zone is the same everywhere.) */
function readTime(time: GlassTimelineEvent['time'], here: boolean): When | null {
  if (time === undefined || time === null) return null
  const given = typeof time === 'string' ? time.trim().replace(' ', 'T') : time
  const zoned = typeof given !== 'string' || /T.*(Z|[+-]\d\d:?\d\d)$/i.test(given)
  const whole = typeof given === 'string' && !/T/i.test(given)
  const read = +new Date(zoned || whole ? given : `${given}Z`)
  if (Number.isNaN(read)) return null
  const wall = zoned && here ? wallOf(read) : read
  // (Without a zone it is the visitor's own: `Date` knows which one it had then, also on the day the clocks change.)
  return { at: zoned || whole || !here ? read : +new Date(given), wall, whole, iso: typeof given === 'string' ? given : new Date(given).toISOString() }
}

/** A name of a day begins with a capital, but in Georgian, which has none. */
const capital = (words: string, locale: string) => (/^\p{Script=Georgian}/u.test(words) ? words : words.replace(/^\p{L}/u, (first) => first.toLocaleUpperCase(locale)))

function useWords(locale: string) {
  return useMemo(() => {
    const make = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...options })
    const near = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
    const clock = make({ timeStyle: 'short' })
    const exact = make({ dateStyle: 'full', timeStyle: 'short' })
    const day = make({ dateStyle: 'full' })
    const short = make({ day: 'numeric', month: 'long' })
    const long = make({ day: 'numeric', month: 'long', year: 'numeric' })
    const week = make({ weekday: 'long', day: 'numeric', month: 'long' })
    const yearOf = (wall: number) => new Date(wall).getUTCFullYear()
    return {
      exact: ({ wall, whole }: When) => (whole ? day : exact).format(wall),
      clock: ({ wall, whole }: When) => (whole ? null : clock.format(wall)),
      /** As one says it: `now` is the visitor's, in minutes. */
      ago({ at, wall, whole }: When, now: number | null) {
        if (now === null) return long.format(wall)
        const today = wallOf(now * MINUTE)
        const days = dayOf(wall) - dayOf(today)
        const minutes = Math.floor(at / MINUTE) - now
        if (!whole && Math.abs(minutes) < 60) return minutes ? near.format(minutes, 'minute') : near.format(0, 'second')
        if (!whole && (!days || Math.abs(minutes) < 720)) return near.format(Math.round(minutes / 60), 'hour')
        if (Math.abs(days) < 7) return near.format(days, 'day')
        return (yearOf(wall) === yearOf(today) ? short : long).format(wall)
      },
      /** The name of a day over its events. */
      day(wall: number, now: number | null) {
        if (now === null) return long.format(wall)
        const today = wallOf(now * MINUTE)
        const days = dayOf(wall) - dayOf(today)
        return capital(Math.abs(days) < 2 ? near.format(days, 'day') : (yearOf(wall) === yearOf(today) ? week : long).format(wall), locale)
      },
    }
  }, [locale])
}

// ── The line that is drawn ──────────────────────────────────────────────────

const EVENT = '[data-glass-timeline-event]'
/** How long it takes to a dot that is this far (ms and px), and at most. */
const PACE = { least: 250, perPx: 1.5, most: 600 }
/** When a move on `EASE`'s curve has come this far, as a share of its time: a dot turns blue as the line gets there. */
function timeAt(share: number) {
  for (let t = 0; t < 1; t += 0.02) {
    const [a, b, c] = [3 * (1 - t) ** 2 * t, 3 * (1 - t) * t * t, t ** 3]
    if (0.8 * a + b + c >= share) return 0.2 * a + 0.2 * b + c
  }
  return 1
}

/** How far from the side of a row that scrolls the active event is kept (px): clear of the fade. */
const ASIDE = 32

/**
 * Draws `line` from the marker at the beginning to the one that is `active`, the first time that is in
 * view; from there it goes along when another one is. It is as long as the list and only scaled. A list
 * that changes its size has the line in its place at once. A row scrolls to its active event.
 * The box the line stands in has a hole for every disc, which is half clear and would show it.
 */
function useDrawn(root: RefObject<HTMLElement | null>, line: RefObject<HTMLElement | null>, active: string | undefined, { across, reversed }: { across: boolean; reversed: boolean }) {
  const [seen, setSeen] = useState(false)
  const shown = useRef(false)
  /** How far it is drawn now (px). */
  const drawn = useRef(0)
  useLayoutEffect(() => {
    const el = root.current
    const bar = line.current
    const markers = () => [...(el?.querySelectorAll<HTMLElement>('[data-glass-timeline-marker]') ?? [])]
    const goal = markers().find((marker) => marker.hasAttribute('data-current'))
    if (!el || !bar) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!goal) {
      drawn.current = 0
      for (const marker of markers()) marker.style.transitionDelay = ''
      bar.style.transitionDuration = '250ms'
      bar.style.scale = across ? '0 1' : '1 0'
      return
    }
    const middle = (part: Element) => {
      const box = part.getBoundingClientRect()
      return across ? box.left + box.width / 2 : box.top + box.height / 2
    }
    const place = (moves: boolean) => {
      const all = markers()
      if (reversed) all.reverse()
      if (!all.length || !goal.isConnected) return
      const start = middle(all[0])
      const far = Math.abs(middle(goal) - start)
      const box = el.getBoundingClientRect()
      // (gradient-ok: a mask, clear where the discs are.)
      const holes = all
        .filter((marker) => marker.hasAttribute('data-disc'))
        .map((marker) => {
          const disc = marker.firstElementChild!.getBoundingClientRect()
          return across ? [disc.left - box.left, disc.right - box.left] : [disc.top - box.top, disc.bottom - box.top]
        })
        .sort(([a], [b]) => a - b)
      bar.parentElement!.style.maskImage = holes.length ? `linear-gradient(to ${across ? 'right' : 'bottom'}, ${holes.map(([a, b]) => `#000 ${a}px, #0000 ${a}px, #0000 ${b}px, #000 ${b}px`).join(', ')})` : ''
      const whole = Math.max(1, across ? box.width : box.height)
      const from = drawn.current
      const time = moves && !still ? Math.min(PACE.most, PACE.least + Math.abs(far - from) * PACE.perPx) : 0
      drawn.current = far
      for (const marker of all) {
        const at = Math.abs(middle(marker) - start)
        marker.style.transitionDelay = time && at > from ? `${Math.round(time * timeAt((at - from) / (far - from || 1)))}ms` : ''
      }
      const offset = across ? Math.min(Math.abs(start - box.left), Math.abs(box.right - start)) : reversed ? box.bottom - start : start - box.top
      bar.style.transitionDuration = `${time}ms`
      // (It may have been turned round, or laid down, since.)
      bar.style.top = bar.style.bottom = bar.style.insetInlineStart = ''
      bar.style[across ? 'insetInlineStart' : reversed ? 'bottom' : 'top'] = `${offset}px`
      bar.style.scale = across ? `${far / whole} 1` : `1 ${far / whole}`
    }
    const row = across && el.parentElement
    // (Without the room at its end.)
    const event = goal.closest(EVENT)?.lastElementChild
    if (row && event) {
      const [a, b] = [event.getBoundingClientRect(), row.getBoundingClientRect()]
      const over = a.right > b.right ? Math.min(a.right - b.right + ASIDE, a.left - b.left - ASIDE) : a.left < b.left ? a.left - b.left - ASIDE : 0
      if (over) row.scrollBy({ left: over, behavior: shown.current && !still ? 'smooth' : 'instant' })
    }
    if (shown.current) place(true)
    const view = new IntersectionObserver((entries) => {
      if (shown.current || !entries.some((entry) => entry.isIntersecting)) return
      shown.current = true
      setSeen(true)
      place(true)
    })
    view.observe(row ? el : goal)
    let { offsetWidth: width, offsetHeight: height } = el
    const size = new ResizeObserver(() => {
      // (It tells its first size too: that is no change.)
      if (el.offsetWidth === width && el.offsetHeight === height) return
      width = el.offsetWidth
      height = el.offsetHeight
      if (shown.current) place(false)
    })
    size.observe(el)
    return () => {
      view.disconnect()
      size.disconnect()
    }
  }, [root, line, active, across, reversed])
  return seen
}

// ── The button under the list ───────────────────────────────────────────────

/** When there is no more it goes, and hands the focus to the first event it brought. */
function More({ label, list, onLoadMore, className }: { label: string; list: RefObject<HTMLElement | null>; onLoadMore: () => unknown; className: string }) {
  const button = useRef<HTMLSpanElement>(null)
  const had = useRef(0)
  useLayoutEffect(() => {
    const el = button.current
    const under = list.current
    return () => {
      if (!el?.contains(document.activeElement)) return
      queueMicrotask(() => {
        const events = under?.querySelectorAll<HTMLElement>(EVENT)
        if (!el.isConnected) (events?.[had.current] ?? events?.[0])?.focus()
      })
    }
  }, [list])
  return (
    <span ref={button} className={`flex ${className}`}>
      <GlassButton
        size="sm"
        className={AT_WORK}
        onClick={() => {
          had.current = list.current?.querySelectorAll(EVENT).length ?? 0
          return onLoadMore() as void | Promise<void>
        }}
      >
        <SpinnerOver>{label}</SpinnerOver>
      </GlassButton>
    </span>
  )
}

export function GlassTimeline({
  items,
  orientation = 'vertical',
  reversed = false,
  alternate = false,
  groupByDay = false,
  size = 'md',
  onLoadMore,
  loadMoreLabel = 'Load more',
  locale: ownLocale,
  className = '',
  style,
  'aria-label': label,
  'aria-labelledby': labelledby,
  ...rest
}: GlassTimelineProps) {
  const id = useId()
  const locale = usePageLocale(ownLocale)
  const now = useMinute()
  const words = useWords(locale)
  const across = orientation === 'horizontal'
  const groups = groupByDay && !across
  const sides = alternate && !across
  const s = SIZE[size]

  const [tips] = useState(createTooltipController)
  const scroller = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  useSideFade(scroller, across)
  const active = items.findIndex((item) => item.active)
  const drawn = useDrawn(list, line, items[active]?.id, { across, reversed })
  // What comes after the first ones fades in.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  // Discs, or only dots: the room for them, and where their middle is.
  const discs = items.some((item) => item.icon)
  const room = discs ? s.disc : 12
  const middle = Math.max(s.line, discs ? s.disc : 0) / 2
  const place = { '--at': `${middle}px`, '--room': `${room}px`, '--down': `${middle - s.line / 2}px` } as Record<string, string>

  /** The hairline beside an event, or beside the name of a day: from the marker before it to the one after. */
  const hairline = (first: boolean, last: boolean, disc = false) => {
    const more = last && !!onLoadMore && !across
    // (Before a button for more it goes on, and fades out. gradient-ok: a mask.)
    const ends = across ? (last ? 'w-[calc(var(--room)/2)]' : 'end-0') : last && !more ? 'h-(--at)' : 'bottom-0'
    if (last && !more && (first || disc)) return null
    // (It begins under a disc, not behind it.)
    const starts = across ? (disc ? 'start-(--room)' : first ? 'start-[calc(var(--room)/2)]' : 'start-0') : disc ? 'top-[calc(var(--at)+var(--room)/2)]' : first ? 'top-(--at)' : 'top-0'
    return <span aria-hidden className={`absolute -z-1 ${LINE} ${across ? 'top-[calc(var(--at)-1px)] h-0.5' : `start-[calc(var(--room)/2-1px)] w-0.5 ${sides ? '@min-[640px]/timeline:start-[calc(50%-1px)]' : ''}`} ${starts} ${ends} ${more ? '[mask-image:linear-gradient(#000_30%,transparent)]' : ''}`} />
  }

  const event = (item: GlassTimelineEvent, i: number) => {
    const when = readTime(item.time, now !== null)
    const status = active < 0 ? undefined : i === active ? 'current' : i < active !== reversed ? 'complete' : 'upcoming'
    const far = status === 'upcoming'
    const time = item.timeLabel || (when && (groups ? words.clock(when) : words.ago(when, now)))
    // (On its other side the words end at the line.)
    const turned = sides && i % 2 === 1
    const blue = drawn && status === 'complete'
    const lit = drawn && status === 'current'
    const { solid } = TONE[item.tone ?? 'neutral']
    const said = `tabular-nums opacity-70 ${s.second}`
    return (
      <TimelineItem
        key={item.id}
        value={item.id}
        status={status}
        render={<li />}
        data-glass-timeline-event=""
        className={`group/event relative outline-none transition-opacity duration-150 ${across ? 'w-44 shrink-0 grow pe-6' : i === items.length - 1 && !onLoadMore ? '' : 'pb-6'} ${ready ? 'starting:opacity-0' : ''}`}
      >
        {hairline(!i, i === items.length - 1, !!item.icon)}
        <div
          className={`gap-x-3 rounded-[14px] group-focus-visible/event:outline-2 group-focus-visible/event:outline-offset-4 group-focus-visible/event:outline-[#3291FF] ${across ? 'flex flex-col gap-y-3' : `grid grid-cols-[var(--room)_minmax(0,1fr)] ${sides ? '@min-[640px]/timeline:grid-cols-[minmax(0,1fr)_var(--room)_minmax(0,1fr)] @min-[640px]/timeline:gap-x-5' : ''}`}`}
        >
          <TimelineMarker
            data-glass-timeline-marker=""
            data-disc={item.icon ? '' : undefined}
            className={`grid h-[calc(2*var(--at))] w-(--room) shrink-0 place-items-center ${sides ? '@min-[640px]/timeline:col-start-2 @min-[640px]/timeline:row-start-1' : ''}`}
          >
            {item.icon ? (
              <span
                className={`grid place-items-center rounded-full font-semibold transition-[background-color,color,box-shadow] duration-150 [transition-delay:inherit] has-[[data-glass-avatar]]:bg-transparent! ${s.icon} ${lit ? FRAMED : ''} ${lit && !item.tone ? 'bg-[#0088ff] text-white has-[[data-glass-avatar]]:ring-2 has-[[data-glass-avatar]]:ring-[#0088ff] dark:bg-[#0091ff] dark:has-[[data-glass-avatar]]:ring-[#0091ff]' : item.tone ? solid : `${PLATE} has-[[data-glass-avatar]]:shadow-none! has-[[data-glass-avatar]]:ring-0! ${far ? '[&>svg]:opacity-60' : ''}`}`}
                style={{ width: s.disc, height: s.disc }}
              >
                {item.icon}
              </span>
            ) : (
              <span
                className={`rounded-full transition-[background-color,box-shadow,scale] duration-150 [transition-delay:inherit] ${blue || lit ? FILLED : 'forced-colors:bg-[CanvasText]!'} ${lit ? `scale-125 ring-4 motion-reduce:transition-none ${item.tone ? 'ring-current/15' : 'ring-[#0088ff]/20 dark:ring-[#0091ff]/30'}` : ''} ${item.tone ? solid : blue || lit ? 'bg-[#0088ff] dark:bg-[#0091ff]' : status ? 'bg-neutral-500' : 'bg-neutral-500 dark:bg-neutral-400 [[data-glass-tone=light]_&]:bg-neutral-500 [[data-glass-tone=dark]_&]:bg-neutral-400'}`}
                style={{ width: s.dot, height: s.dot }}
              />
            )}
          </TimelineMarker>
          <div
            className={`min-w-0 wrap-anywhere ${s.words} ${across ? '' : 'pt-(--down)'} ${sides ? `@min-[640px]/timeline:row-start-1 ${turned ? '@min-[640px]/timeline:col-start-1 @min-[640px]/timeline:text-end' : '@min-[640px]/timeline:col-start-3'}` : ''}`}
          >
            <div className={`flex flex-wrap items-baseline gap-x-2.5 ${turned ? '@min-[640px]/timeline:flex-row-reverse' : ''}`}>
              <TimelineTitle className={`min-w-0 font-medium text-pretty ${far ? 'opacity-70' : ''}`}>{item.title}</TimelineTitle>
              {time && when && (
                <TooltipTrigger
                  controller={tips}
                  payload={words.exact(when)}
                  render={({ type: _, children: __, ...props }) => (
                    // (The clock of the page and the server's: the words are put right as it wakes. The label is for UI SDK, which finds no name in a `<time>` and would warn you.)
                    <TimelineTime suppressHydrationWarning aria-label={typeof time === 'string' ? time : undefined} {...(props as object)} dateTime={when.iso} className={said}>
                      {time}
                    </TimelineTime>
                  )}
                />
              )}
              {time && !when && (
                <TimelineTime render={<span />} className={said}>
                  {time}
                </TimelineTime>
              )}
            </div>
            {item.body && (
              <TimelineDescription className={`mt-1 text-pretty ${s.second}`}>
                {typeof item.body === 'string' ? <span className="opacity-70">{item.body}</span> : item.body}
              </TimelineDescription>
            )}
          </div>
        </div>
      </TimelineItem>
    )
  }

  // The days, each with its events. (One with no time belongs to the day before it.)
  const days: { day: number | null; from: number; events: GlassTimelineEvent[] }[] = []
  if (groups)
    items.forEach((item, i) => {
      const when = readTime(item.time, now !== null)
      const day = when && dayOf(when.wall)
      const last = days[days.length - 1]
      if (last && (day === null || day === last.day)) last.events.push(item)
      else days.push({ day, from: i, events: [item] })
    })

  return (
    <div className={`not-prose @container/timeline flex min-w-0 flex-col ${fills(className)} ${className}`} style={{ ...place, ...style }} {...rest}>
      {/* (Room for the ring round an event at the row's end, and for the halo of the active one; under the row, for the bar.) */}
      <div ref={scroller} className={across ? `-m-1.5 -mb-4 overflow-x-auto overscroll-x-contain scroll-px-8 p-1.5 pb-4 ${NO_BARS}` : 'contents'}>
        <div ref={list} className={`relative isolate ${across ? 'w-max min-w-full' : ''}`}>
          <span aria-hidden className="pointer-events-none absolute inset-0">
            <span
              ref={line}
              className={`absolute bg-[#0088ff] ${FILLED} transition-[scale] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none dark:bg-[#0091ff] ${across ? 'top-[calc(var(--at)-1px)] h-0.5 w-full scale-x-0 origin-left rtl:origin-right' : `h-full w-0.5 scale-y-0 start-[calc(var(--room)/2-1px)] ${reversed ? 'origin-bottom' : 'origin-top'} ${sides ? '@min-[640px]/timeline:start-[calc(50%-1px)]' : ''}`}`}
            />
          </span>
          <Timeline orientation={orientation} loop={false} aria-label={label} aria-labelledby={labelledby} render={<ol reversed={reversed || undefined} />} className={`relative ${across ? 'flex' : ''}`}>
            {groups
              ? days.map(({ day, from, events }, i) => (
                  <li key={events[0].id}>
                    {day !== null && (
                      <div className="relative ps-[calc(var(--room)+0.75rem)]">
                        {i > 0 && hairline(false, false)}
                        <p id={`${id}-day-${i}`} className={`pb-3 font-medium opacity-70 ${s.second} ${sides ? '@min-[640px]/timeline:ps-[calc(50%-var(--room)/2+0.5rem)]' : ''}`}>
                          {words.day(day * DAY, now)}
                        </p>
                      </div>
                    )}
                    <ol role="list" reversed={reversed || undefined} aria-labelledby={day === null ? undefined : `${id}-day-${i}`}>
                      {events.map((item, k) => event(item, from + k))}
                    </ol>
                  </li>
                ))
              : items.map(event)}
          </Timeline>
        </div>
      </div>
      {across && <GlassScrollBar axis="x" />}
      <GlassTooltipShared controller={tips} />
      {onLoadMore && <More label={loadMoreLabel} list={list} onLoadMore={onLoadMore} className={across ? 'mt-4' : `ps-[calc(var(--room)+0.75rem)] ${sides ? '@min-[640px]/timeline:justify-center @min-[640px]/timeline:ps-0' : ''}`} />}
    </div>
  )
}

export default GlassTimeline
