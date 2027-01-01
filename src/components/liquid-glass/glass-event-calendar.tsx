'use client'

// GlassEventCalendar — a week of appointments, or a day, a month, a list of them. Take one and it comes off
// the page as a pane of glass; the others make room where it would land.
//
//   October 2026                  ( ‹  Today  › ) ( Day [Week] Month  Agenda )
//            Mon 12     Tue 13     Wed 14
//   all day             ▌Mei is in Porto────────
//   09:00    ▌Stand-up  ▌Stand-up  ▌Stand-up            soft blocks of their tone, side by side where they overlap
//   10:00               ▌Dentist │▌Call
//   ────────────────────●─────────────────────          the time it is, in red
//
//   const [events, setEvents] = useState([
//     { value: 'dentist', label: 'Dentist', start: '2026-10-13T10:00', end: '2026-10-13T10:45', tone: 'orange' },
//     { value: 'porto', label: 'Mei is in Porto', start: '2026-10-13', end: '2026-10-15' },            // whole days
//   ])
//   <GlassEventCalendar
//     events={events}
//     onEventsChange={setEvents}
//     onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New event', ...slot })}
//     renderEvent={(event) => <Details {...event} />}
//   />
//
// `start` and `end` are what someone reads off their own wall, "2026-10-14T09:00": there is no time zone in
// them and nothing here converts one, so an event is at nine for everybody who looks. Bring times of a server
// into the visitor's zone before you hand them over. Without a time an event is on whole days, and `end` is
// the last of them. The arithmetic is in glass-event-days.ts.
//
// With `onEventsChange` (all of them) or `onEventChange` (the one, for a server) events can be moved, from
// the hours up to the whole days too, and stretched by their lower edge. With `onCreate` an empty place makes
// one: press it, draw over it, or hold a finger on it. Return the new event and it is added and opened;
// return nothing and open a form of your own. A press on an event opens its details (`renderEvent`).
// In a place narrower than 640 px a week is one day under a row of days, and a month is GlassCalendar with
// dots, over the list of the chosen day.
//
// The controls over it are glass, and so are what is held, what opens and the one pane all the days lie on
// (GlassPanel); the hours, the days and the events on that pane are plain. The glass that is lifted is GlassSortableList's, with its numbers. UI SDK owns
// the details' behaviour (GlassPopover's: the place, the focus, Escape, ARIA), the views and the arithmetic of
// days. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion nothing travels. Without WebGL2 the held
// event is a plain frosted one, and so is the pane.
// COPY VERBATIM. MIT, see LICENSE.

import { addDays, addMonths, endOfMonth, firstDayOfWeek, formatDate, formatDateRange, isISODate, monthGrid, startOfMonth, startOfWeek, todayDate, weekdayNames } from '@ui-sdk/react/date'
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger, createPopoverController, type PopoverProps } from '@ui-sdk/react/popover'
import { createContext, memo, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from 'react'
import { flushSync } from 'react-dom'

import { SPRINGS, clamp, getGlassEngine, stepSpring, type Spring } from './engine'
import { GlassButtonGroup, GlassButtonGroupItem } from './glass-button-group'
import { CALENDAR_TRAVEL, CalendarPage, GlassCalendar, type CalendarLeft, type GlassCalendarMark } from './glass-calendar'
import { GlassCard } from './glass-card'
import { dayOf, usePageLocale, weekdaysOf } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { DAY, byTime, carried, clockOf, columnsOf, dayAt, drawnFrom, drawnIn, hiddenIn, hoursFor, isLong, isOn, lanesOf, midnightOf, minuteOf, nudged, partOn, pressedAt, spanOf, startOf, stopsIn, stretched, timesOf, type EventColumn, type EventPart, type EventPlace, type EventSpan } from './glass-event-days'
import { GlassSwap } from './glass-layer'
import { GlassPanel } from './glass-panel'
import { EASE, FOCUS, FOCUS_INSIDE, FROST_STUCK, Glyph, INK, LIST_ROWS, PICKED, POP, QUIET, ROW_CORNERS, SLIDE, TONE, TRACED, softButton, useValue, boardHeight, fills, type GlassTone, Holding, useHoldsFocus } from './glass-parts'
import { useRoving } from './glass-roving'
import { GlassScrollArea } from './glass-scroll-area'
import { GlassSoftButton } from './glass-soft-button'
import { DOWN, PICTURE, RISE, SCROLL, START, drive, pull, raise, scrollersOf, still, toRest } from './glass-sortable'
import { LIFTED_GLASS, LIFTED_SLACK } from './glass-sortable-list'
import { SURFACE_CARD } from './glass-surface'
import { GlassTabs } from './glass-tabs'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type GlassEventCalendarView = 'day' | 'week' | 'month' | 'agenda'

export type GlassEventCalendarEvent = {
  /** Its own among all the events. */
  value: string
  /** Its name. */
  label: string
  /** When it begins, on the visitor's own clock: `"2026-10-14T09:00"`, or `"2026-10-14"` for whole days. */
  start: string
  /** When it ends: a time, or the last of its whole days. Default: an hour later, or the same day. */
  end?: string
  /** Its colour. Default `blue`. */
  tone?: GlassTone
  /** A second line in its details: a place, who comes. */
  description?: ReactNode
  /** It opens, but it cannot be moved or stretched. */
  locked?: boolean
}

/** An empty place that was chosen for a new event, as `start` and `end` of an event. */
export type GlassEventCalendarSlot = { start: string; end: string }

/** Every word the calendar brings itself. */
export type GlassEventCalendarLabels = {
  /** The button that goes back to the day it is. `Today` */
  today: string
  /** The arrow back, by a day, a week or a month. `Previous` */
  previous: string
  /** The arrow on. `Next` */
  next: string
  /** The accessible name of the choice of views. `View` */
  view: string
  /** The views themselves. `Day`, `Week`, `Month`, `Agenda` */
  day: string
  week: string
  month: string
  agenda: string
  /** Beside the events on whole days, and in place of a time. `All day` */
  allDay: string
  /** What is made, while it is drawn; and the name of an empty place, after its time. `New event` */
  newEvent: string
  /** Where a day has more than it has room for. `3 more` */
  more: (count: number) => string
  /** Where there is no event. `Nothing planned` */
  empty: string
  /** Read with an event that can be moved: how it is done. */
  help: string
  /** What a screen reader is told when an event is lifted, moved, let go and put back: its name, and when it is now. */
  lifted: (event: string, when: string) => string
  moved: (event: string, when: string) => string
  dropped: (event: string, when: string) => string
  cancelled: (event: string, when: string) => string
}

const LABELS: GlassEventCalendarLabels = {
  today: 'Today',
  previous: 'Previous',
  next: 'Next',
  view: 'View',
  day: 'Day',
  week: 'Week',
  month: 'Month',
  agenda: 'Agenda',
  allDay: 'All day',
  newEvent: 'New event',
  more: (count) => `${count} more`,
  empty: 'Nothing planned',
  help: 'Space lifts it. Then the arrow keys move it, and with Shift its end; Space again lets it go and Escape puts it back.',
  lifted: (event, when) => `${event} lifted, ${when}`,
  moved: (_, when) => when,
  dropped: (event, when) => `${event} let go, ${when}`,
  cancelled: (event, when) => `${event} put back, ${when}`,
}

export type GlassEventCalendarProps<T extends GlassEventCalendarEvent = GlassEventCalendarEvent> = {
  /** The events, in any order, when they are yours to keep. */
  events?: T[]
  /** The events at first, when the calendar keeps them itself. */
  defaultEvents?: T[]
  /** Runs with all the events after one was moved, stretched or made. */
  onEventsChange?: (events: T[]) => void
  /** Runs with the one event that was moved or stretched, as it is now and as it was: for your server. */
  onEventChange?: (event: T, was: T) => void
  /** Lets an empty place make an event, and runs with when it would be. Return the event to have it added and opened, or nothing to ask for more first. */
  onCreate?: (slot: GlassEventCalendarSlot) => T | null | undefined | void
  /** What an event opens. Default: its name, when it is, and its `description`. A GlassPopoverClose in it closes it. */
  renderEvent?: (event: T) => ReactNode
  /** How much shows, when that is yours to keep. */
  view?: GlassEventCalendarView
  /** What shows at first. Default `week`. */
  defaultView?: GlassEventCalendarView
  /** Runs with the view that was chosen. */
  onViewChange?: (view: GlassEventCalendarView) => void
  /** The views to choose from, in order. With one there is no choice. Default: all four. */
  views?: GlassEventCalendarView[]
  /** The day that shows, or one of the week or the month that does, `"2026-10-14"`, when that is yours to keep. */
  date?: string
  /** That day at first. Default: today. */
  defaultDate?: string
  /** Runs with the day the calendar goes to. */
  onDateChange?: (date: string) => void
  /** The first hour of a day, `"07:00"`. An event before it makes the day longer. Default `"00:00"`. */
  from?: string
  /** The last hour of a day, `"22:00"`. The same for a later event. Default `"24:00"`. */
  to?: string
  /** The minutes from one step to the next, for what is moved, stretched and drawn. Default 15. */
  step?: number
  /** The first day of the week, 0 for Sunday. Default: the language's. */
  weekStartsOn?: number
  /** A 12 or 24 hour clock. Default: the language's. */
  hourCycle?: 12 | 24
  /** The language of the days and the clock. Default: the page's. */
  locale?: string
  /** What time it is, `"2026-10-14T10:24"`: where the red line is, and which day is today. Default: the visitor's own clock. */
  now?: string
  /** Nothing can be moved or made. The events still open. Default false. */
  readOnly?: boolean
  /** The calendar's own words, in your language: those you give replace the English ones. */
  labels?: Partial<GlassEventCalendarLabels>
  /** On the whole: its height (`h-[38rem]` by default), its width, and how tall an hour is (`[--hour:4rem]`; 3.25rem). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

// ── Numbers ─────────────────────────────────────────────────────────────────

const VIEWS: GlassEventCalendarView[] = ['day', 'week', 'month', 'agenda']
/** In a place narrower than this (px) seven days do not fit side by side. */
const NARROW = 640
/** An event is drawn as tall as this many minutes at least: one line of words. */
const LEAST = 30
/** A lane (px), and what a day of a month has over its lanes: its number. */
const LANE = 24
const HEAD = 30
/** The whole days show this many lanes over the hours, at most. */
const LONG_LANES = 3
/** How the others make room: the kit's plain move. */
const MAKE_ROOM = SLIDE
/** Where events were changed by hand and are not, a moment later (ms), nobody has taken the change: it goes back. */
const REFUSED = 100

/** Under an event, light or dark as the pane is: the lines of the hours and the days do not run through its words. */
const GROUND = 'bg-[#f7f7f9]/85 dark:bg-[#08090a]/80 [[data-glass-tone=light]_&]:bg-[#f7f7f9]/85 [[data-glass-tone=dark]_&]:bg-[#08090a]/80'
const RULE = 'border-current/15'
const GUTTER = 'w-13'
/** Half of a lane's bar, which so has the round ends of every control of the kit; an event among the hours has the same corners. */
const CORNERS = 'rounded-[11px]'
/** An event, and what the pointer does to it. */
const EVENT = `absolute z-10 cursor-pointer ${CORNERS} p-0 text-start text-xs leading-4 select-none [-webkit-touch-callout:none] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-current/10 after:opacity-0 after:transition-opacity after:duration-150 hover:after:opacity-100 data-[open]:after:opacity-100 disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS} focus-visible:z-20`

type Item<T> = { event: T; span: EventSpan }
/** One thing the arrow keys can stand on. `at` is how far down its day it is. */
type Stop = { id: string; at: number }
type Bar<T> = Item<T> & { from: number; to: number; lane: number }
/** A row of days with what lies in lanes over them. */
type Row<T> = { day: number; bars: Bar<T>[]; more: number[]; lanes: number }
type Block<T> = Item<T> & { box: EventPart; place: EventColumn }

/** Before, or after, everything there is on a day. */
const FAR = 1e6

const slotId = (day: number, at: number) => `${day} ${at}`
const eventId = (day: number, value: string) => `${day}/${value}`
const moreId = (day: number) => `${day}+`

// ── The clock on the wall ───────────────────────────────────────────────────

const never = () => () => {}
const onMinute = (change: () => void) => {
  let timer = 0
  const wait = () => (timer = window.setTimeout(() => (change(), wait()), 60_000 - (Date.now() % 60_000) + 20))
  wait()
  document.addEventListener('visibilitychange', change)
  return () => {
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', change)
  }
}
/** What time it is, "2026-10-14T10:24", minute by minute. `null` on the server and while hydrating. */
const useNow = (now?: string) =>
  useSyncExternalStore(
    now ? never : onMinute,
    () => now ?? `${todayDate()}T${new Date().toTimeString().slice(0, 5)}`,
    () => now ?? null,
  )
/** Whether this is a browser: how wide its place is, and so what shows, no server knows. */
const useHere = () => useSyncExternalStore(never, () => true, () => false)

// ── What the parts share ────────────────────────────────────────────────────

type Words = { locale: string; clock: ReturnType<typeof clockOf>; labels: GlassEventCalendarLabels; when: (span: EventSpan) => string[]; help?: string }
const Shared = createContext<Words>(null as unknown as Words)

/** When an event is, in words: its days, then its time. */
function whenIn(locale: string, clock: Words['clock'], allDay: string) {
  const day = (at: number, width: 'long' | 'short') => formatDate(dayAt(at), locale, { weekday: width, day: 'numeric', month: width })
  return ({ from, to, whole }: EventSpan) => {
    const first = midnightOf(from)
    if (whole) return [to - from > DAY ? formatDateRange(dayAt(from), dayAt(to - DAY), locale, { weekday: 'short', day: 'numeric', month: 'long' }) : day(from, 'long'), allDay]
    if (to <= first + DAY) return [day(from, 'long'), clock.range(from - first, to - first)]
    return [`${day(from, 'short')}, ${clock.time(from - first)} –`, `${day(to, 'short')}, ${clock.time(to - midnightOf(to))}`]
  }
}

/** Its time on one of its days: a range, or what there is of it. */
const timeOn = ({ from, to, whole }: EventSpan, day: number, { clock, labels }: Words) =>
  whole || (from <= day && to >= day + DAY) ? labels.allDay : from >= day && to <= day + DAY ? clock.range(from - day, to - day) : from >= day ? `${clock.time(from - day)} –` : `– ${clock.time(to - day)}`

/** The time on an event: when it begins, and when it ends where there is room for that. */
const timesIn = (clock: Words['clock'], from: number, to?: number) => [clock.time(from - midnightOf(from)), ...(to === undefined ? [] : [`– ${clock.time(to - midnightOf(to))}`])]

// ── An event ────────────────────────────────────────────────────────────────

/** What does not fit on the line goes to one that is out of sight, whole. (The first too: something without a width stands before it.) */
const ONE_LINE = "flex h-4 flex-wrap content-start gap-x-1 overflow-hidden whitespace-nowrap before:-me-1 before:h-4 before:w-0 before:content-['']"

/** A name on several lines. No word is broken: one that is longer than its line is cut there with an ellipsis. (Safari sets none on a clamped text: there it is as high as its lines, and only cut below them.) */
const LINES =
  'line-clamp-(--lines) text-ellipsis supports-[font:-apple-system-body]:block supports-[font:-apple-system-body]:max-h-[calc(var(--lines)*1lh)]'
/** Side by side in a week there is no room for a word: one line of it. And where an ellipsis would take all there is (three and more), the first letters stand instead. */
const CUT = '@max-[36px]/words:[--lines:1]! @max-[36px]/words:whitespace-nowrap @max-[36px]/words:text-clip'

/** The colours of an event on the pane. (Neutral is the pane's own words, whose tone may not be the page's.) */
const washOf = (tone: GlassTone = 'blue') => (tone === 'neutral' ? 'bg-current/10' : `${TONE[tone].wash} ${TONE[tone].text}`)
const barOf = (tone: GlassTone = 'blue') => (tone === 'neutral' ? 'bg-current' : TONE[tone].solid)

/** What is on an event: the bar and the words, on a wash of its tone. `lines` is what its name may take; without them all is on one line. `full`: both its times, on two lines where one is too short, and none where not even one of them fits. (A finger is on the button, not on words that may change under it: a touch goes with its element.) */
function Face({ event, time = [], lines = 0, snug = false, full = false, plain = false, cut = '' }: { event: GlassEventCalendarEvent; time?: string[]; lines?: number; snug?: boolean; full?: boolean; plain?: boolean; cut?: string }) {
  return (
    <span className={`pointer-events-none flex size-full gap-1.5 overflow-hidden rounded-[inherit] px-1.5 font-medium ${snug ? 'py-0.5' : 'py-1'} ${cut} ${plain ? '' : `${washOf(event.tone)} ${TRACED}`}`}>
      {/* (Cut off at the side it came in from, it has no beginning here.) */}
      <span className={`w-[3px] shrink-0 rounded-full ${barOf(event.tone)} ${cut.includes('rounded-s') ? 'invisible' : ''}`} />
      {/* (`dir`: a name in the other script than the page's is cut at its end, too, and not at its beginning.) */}
      <span className={`@container/words min-w-0 flex-1 overflow-hidden ${lines ? '' : `${ONE_LINE} self-center`}`}>
        <span dir="auto" className={`w-fit max-w-full ${lines > 1 ? LINES : 'block truncate'} ${CUT}`} style={{ '--lines': lines } as CSSProperties}>
          {event.label}
        </span>
        {time.length > 0 && (
          <span className={`font-normal tabular-nums ${full ? 'flex flex-wrap gap-x-1 whitespace-nowrap @max-[2.75rem]/words:hidden' : ONE_LINE} ${plain ? QUIET : ''}`}>
            {time.map((part) => (
              <span key={part}>{part}</span>
            ))}
          </span>
        )}
      </span>
    </span>
  )
}

/** Not seen while the glass is: where it `lands`, or where it was taken from, and there only because a finger that is on it still speaks to it (`source`). */
type Unseen = 'lands' | 'source' | false
type PressProps = { 'data-glass-pick'?: ''; event: GlassEventCalendarEvent; id: string; span: EventSpan; tab: boolean; hidden?: Unseen; style?: CSSProperties; className: string; children: ReactNode }

/** The button an event is: it opens the details, and it is what the hand takes. (A choice on the glass, `data-glass-pick`, is only one that is a line tall: the light of a choice is as wide as it is high, and an event of three hours would light the whole pane.) */
function EventPress({ event, id, span, tab, hidden = false, className, children, ...rest }: PressProps) {
  const { when, help } = useContext(Shared)
  return (
    <PopoverTrigger
      payload={`e:${event.value}`}
      data-event-value={event.value}
      data-event-locked={event.locked ? '' : undefined}
      data-event-stop={id}
      data-event-room={hidden === 'lands' ? '' : undefined}
      aria-hidden={hidden === 'source' ? true : undefined}
      tabIndex={tab ? 0 : -1}
      aria-label={[event.label, ...when(span)].join(', ')}
      aria-describedby={event.locked ? undefined : help}
      className={`${className} ${hidden ? 'opacity-0' : ''} ${hidden === 'source' ? 'pointer-events-none' : ''}`}
      {...rest}
    >
      {children}
    </PopoverTrigger>
  )
}

/** One among the hours. */
const HourEvent = memo(function HourEvent({ event, id, from, to, start, top, height, column, columns, reach, tab, hidden, end }: { event: GlassEventCalendarEvent; id: string; from: number; to: number; start: number; top: number; height: number; column: number; columns: number; reach: number; tab: boolean; hidden: Unseen; end: boolean }) {
  const { clock } = useContext(Shared)
  const span = useMemo(() => ({ from, to, whole: false }), [from, to])
  // (52 px to an hour: 16 to a line, and 10 round them.)
  const lines = height < 45 ? 0 : Math.max(1, Math.floor((height * 52) / 60 / 16 - 0.6) - 1)
  return (
    <EventPress data-glass-pick={lines ? undefined : ''} event={event} id={id} span={span} tab={tab} hidden={hidden} style={boxed({ from: top, to: top + height }, start, { column, columns, reach })} className={`${EVENT} ${GROUND}`}>
      <Face event={event} lines={lines} snug={height < 50} time={timesIn(clock, from, lines ? to : undefined)} />
      {/* Its lower edge: what is pulled to make it longer. */}
      {end && <span data-event-end="" className="absolute inset-x-0 bottom-0 z-10 h-2 cursor-ns-resize" />}
    </EventPress>
  )
})

/** Where a part of an event is in the column of its day. */
const boxed = ({ from, to }: EventPart, start: number, { column, columns, reach }: EventColumn): CSSProperties => ({
  top: `calc((${from - start} / 60) * var(--hour) + 1px)`,
  height: `calc((${to - from} / 60) * var(--hour) - 2px)`,
  insetInlineStart: `${(column / columns) * 100}%`,
  width: `calc(${(reach / columns) * 100}% - 2px)`,
})

/** The box of a bar, in the cell of the first day it shows on: as wide as its days. */
const barred = ({ from, to, lane }: Bar<unknown>, head: number): CSSProperties => ({ top: `${head + lane * LANE}px`, height: `${LANE - 2}px`, insetInlineStart: '2px', width: `calc(${(to - from) * 100}% - 5px)` })
/** What has no beginning, or no end, in this row is cut off square there. */
const cutOf = (span: EventSpan, row: { day: number }, days: number) => `${span.from < row.day ? 'rounded-s-none' : ''} ${span.to > row.day + days * DAY ? 'rounded-e-none' : ''}`

const ROOM = `absolute ${CORNERS} bg-current/10`

// ── The hand ────────────────────────────────────────────────────────────────

type Point = { x: number; y: number }
type Box = Point & { w: number; h: number }
const SIDES = ['x', 'y', 'w', 'h'] as const
const boxOf = (el: Element): Box => {
  const { left: x, top: y, width: w, height: h } = el.getBoundingClientRect()
  return { x, y, w, h }
}
/** What is held, as the calendar shows it: where it was, and where it is now. `waits` until the change is taken, then it `lands`. */
type Held<T> = { event: T; was: EventSpan; span: EventSpan; fresh: boolean; led: boolean; phase: 'held' | 'waits' | 'lands' }
type Hand = {
  what: 'move' | 'end' | 'draw'
  /** Who holds it; nobody once it is let go. */
  by: 'pointer' | 'keys' | null
  /** The keys lifted it: the focus goes where it goes. */
  led: boolean
  span: EventSpan
  /** Which of its parts is held (one over midnight has two); −1 is the last. */
  part: number
  press: EventPlace
  pointer: Point
  grab: Point
  went: boolean
  /** Where the glass is in the window, how far that is from where it belongs, and how high it is (0–1). */
  at: Box
  off: Record<(typeof SIDES)[number], Spring>
  lift: Spring
  /** Where the pointer took it. */
  from: Point
  /** What scrolls around it, and how deep in its upper and its lower edge the pointer has been all along (px): from there on they pull. */
  boxes: { box: HTMLElement; deep: [number, number] }[]
  carry: number
  /** Until when what is under the glass moves, and when that was last pictured. */
  busy: number
  pictured: number
  waits: number
}
type HandDoes<T> = {
  root: RefObject<HTMLDivElement | null>
  events: T[]
  items: Item<T>[]
  step: number
  hours: RefObject<[number, number]>
  movable: boolean
  can: boolean
  change: (event: T, span: EventSpan) => void
  create: (span: EventSpan) => T | null
  fresh: (span: EventSpan) => T
  say: (what: 'lifted' | 'moved' | 'dropped' | 'cancelled', event: string, span: EventSpan) => void
  /** Brings the days it is on into sight. */
  show: (span: EventSpan) => void
  onLift: () => void
  month: boolean
}

const same = (a: EventSpan, b: EventSpan) => a.from === b.from && a.to === b.to && a.whole === b.whole
/** (A page that is on its way out leaves a copy: it has no part in this.) */
const all = (root: HTMLElement | null, what: string) => [...(root?.querySelectorAll<HTMLElement>(what) ?? [])].filter((el) => !el.closest('[data-glass-left]'))

/**
 * What takes an event, a new one or the end of one, and how it goes after the hand or the keys. The
 * calendar shows it at the step it is at, as a room (`data-event-room`), with the others beside it; the
 * glass is where the hand is, on the engine's frame, and goes to its room once it is let go.
 */
function useHand<T extends GlassEventCalendarEvent>(does: HandDoes<T>) {
  const [held, setHeld] = useState<Held<T> | null>(null)
  const pane = useRef<HTMLDivElement>(null)
  const hand = useRef<Hand | null>(null)
  const holding = useRef<AbortController | null>(null)
  const release = useRef<(() => void) | null>(null)
  /** The one that was made: it opens once it is there. */
  const opens = useRef<string | null>(null)
  const latest = useRef({ ...does, held, frame: (_: number) => false as boolean, drop: (_?: boolean) => {} })

  const roomOf = (h: Hand) => {
    const rooms = all(does.root.current, '[data-event-room]')
    return rooms.length ? rooms[h.part < 0 ? rooms.length - 1 : Math.min(h.part, rooms.length - 1)] : null
  }
  const run = () => void (release.current ??= drive((dt) => latest.current.frame(dt)))

  /** The day under a point, or nearest to it, and the minute where it has hours. */
  const placeAt = ({ x, y }: Point, only?: { whole: boolean; day?: number }): EventPlace | null => {
    const root = latest.current.root.current
    const top = root?.querySelector('[data-event-top]')?.getBoundingClientRect().bottom ?? -Infinity
    const box = root?.querySelector('[data-event-scroll]')?.getBoundingClientRect()
    let best: EventPlace | null = null
    let least = Infinity
    for (const cell of all(root, '[data-event-day]')) {
      const hours = cell.dataset.eventHours !== undefined
      const day = Number(cell.dataset.eventDay)
      if (only && (only.whole === hours || (only.day ?? day) !== day)) continue
      const r = cell.getBoundingClientRect()
      // (The hours go on under what stands over them, and past the edge they are cut off at.)
      const [from, to] = hours ? [Math.max(r.top, top), Math.min(r.bottom, box?.bottom ?? Infinity)] : [r.top, r.bottom]
      const far = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(from - y, 0, y - to))
      if (far >= least) continue
      least = far
      const [low, high] = latest.current.hours.current
      best = { day, minute: hours ? clamp(low + ((clamp(y, from, to) - r.top) / r.height) * (high - low), low, high) : null }
    }
    return best
  }

  /** Where it would be, by where the pointer is. */
  const aim = (h: Hand) => {
    const { held: it, step, hours, say } = latest.current
    if (!it) return
    const whole = h.press.minute === null
    const to = placeAt(h.pointer, h.what === 'move' ? undefined : { whole, day: whole ? undefined : h.press.day })
    if (!to) return
    const span = h.what === 'move' ? carried(it.was, h.press, to, step, hours.current) : h.what === 'end' ? stretched(it.was, to, step) : drawnFrom(h.press, to, step)
    if (same(span, h.span)) return
    h.span = span
    h.busy = performance.now() + MAKE_ROOM.duration + 50
    setHeld({ ...it, span })
    say('moved', it.event.label, span)
  }

  /** Scrolls what the pointer is at the upper or lower edge of: the innermost box that still can. An event that lies there can be taken and carried sideways, and nothing runs away under it. What is around the calendar only brings the rest of it into sight. */
  const scroll = (h: Hand, dt: number) => {
    const root = latest.current.root.current
    if (!root || (isLong(h.span) && !latest.current.month)) return false
    const top = root.querySelector('[data-event-top]')?.getBoundingClientRect().bottom ?? 0
    const whole = root.getBoundingClientRect()
    const y = h.pointer.y
    for (const { box, deep } of h.boxes) {
      const own = root.contains(box)
      const page = box === document.scrollingElement
      const r = box.getBoundingClientRect()
      const [from, to] = page ? [0, innerHeight] : [Math.max(0, r.top, own ? top : 0), Math.min(innerHeight, r.bottom)]
      if (to <= from) continue
      deep[0] = Math.min(deep[0], Math.max(0, from + SCROLL.edge - Math.max(y, h.from.y)))
      deep[1] = Math.min(deep[1], Math.max(0, Math.min(y, h.from.y) - to + SCROLL.edge))
      const way = pull(y, from - deep[0], to + deep[1])
      if (!way || box.scrollHeight <= box.clientHeight || (!own && (way < 0 ? whole.top >= from : whole.bottom <= to))) continue
      h.carry += way * SCROLL.speed * dt
      const by = Math.trunc(h.carry)
      const was = box.scrollTop
      if (by) box.scrollTo({ top: was + by, behavior: 'instant' })
      h.carry -= by
      if (by && box.scrollTop === was) continue
      h.busy = performance.now() + PICTURE
      return true
    }
    return false
  }

  const write = (h: Hand, gone: boolean) => {
    const el = pane.current
    if (!el) return
    const lift = clamp(h.lift.x)
    const { x, y, w, h: tall } = h.at
    Object.assign(el.style, { translate: `${x.toFixed(2)}px ${y.toFixed(2)}px`, width: `${w.toFixed(2)}px`, height: `${tall.toFixed(2)}px`, scale: still() ? '' : (1 + RISE * h.lift.x).toFixed(4), opacity: gone ? lift.toFixed(3) : '' })
    ;(el.firstElementChild as HTMLElement).style.opacity = lift.toFixed(3)
    // Let go, it sinks to where the others lie: under what stands over the hours, and cut where they are, though the page may scroll meanwhile.
    const lies = h.by || h.waits || gone || latest.current.month || isLong(h.span) ? 0 : 1 - lift
    const board = lies && latest.current.root.current?.querySelector('[data-event-scroll]')
    const over = board ? (board.querySelector('[data-event-top]')?.getBoundingClientRect().bottom ?? 0) - y : 0
    const under = board ? y + tall - board.getBoundingClientRect().bottom : 0
    const cut = (by: number) => (by > 0 ? `${(by * lies).toFixed(2)}px` : '-80px')
    el.style.clipPath = over > 0 || under > 0 ? `inset(${cut(over)} -80px ${cut(under)})` : ''
    el.querySelector('[data-glass-host]')?.dispatchEvent(new Event('glass-measure'))
    // What is under the glass moves, which it cannot know: told that the box it is in has scrolled, it takes a new picture of it.
    const now = performance.now()
    if (now > h.busy + PICTURE || now - h.pictured < PICTURE) return
    h.pictured = now
    el.dispatchEvent(new Event('scroll'))
  }

  const frame = (dt: number) => {
    const h = hand.current
    if (!h) {
      release.current = null
      return false
    }
    const t = clamp(dt, 1e-3, 1 / 30)
    let moving = false
    if (h.by === 'pointer' && h.went) {
      if (scroll(h, t)) moving = true
      aim(h)
    }
    const el = roomOf(h)
    const room = el && boxOf(el)
    if (h.by === 'pointer' && h.what === 'move') h.at = { ...h.at, x: h.pointer.x - h.grab.x, y: h.pointer.y - h.grab.y }
    else if (room) {
      for (const side of SIDES) {
        if (toRest(h.off[side], SPRINGS.slide, t)) moving = true
        h.at[side] = room[side] + h.off[side].x
      }
      // Among the hours the edge that is pulled is where the pointer is, between the steps too.
      if (h.by === 'pointer' && h.went && h.press.minute !== null) {
        const up = h.what === 'draw' && h.span.from < h.press.day + h.press.minute - latest.current.step
        const least = Math.min(room.h, 22)
        if (up) h.at.y = Math.min(h.pointer.y, room.y + room.h - least)
        h.at.h = up ? room.y + room.h - h.at.y : Math.max(least, h.pointer.y - room.y)
      }
    }
    // (Nowhere to land: it was not taken, or it is not on this page. It goes where it is.)
    const gone = !h.by && !h.waits && !room
    const down = !h.by && !h.waits && Math.abs(h.off.x.x) + Math.abs(h.off.y.x) + Math.abs(h.off.h.x) < DOWN
    if (stepSpring(h.lift, down || gone ? 0 : 1, down || gone ? SPRINGS.budIn : SPRINGS.press, t)) moving = true
    write(h, gone)
    if (h.waits || performance.now() < h.busy + 2 * PICTURE) moving = true
    if (!h.by && !moving) {
      hand.current = null
      release.current = null
      setHeld(null)
      return false
    }
    if (!moving) release.current = null
    return moving
  }

  const stop = () => {
    holding.current?.abort()
    holding.current = null
  }

  /** Lets it go where it is, or puts it back. */
  const drop = (back = false) => {
    const h = hand.current
    const { held: it, change, create, say, movable, can, show } = latest.current
    if (!h?.by || !it) return
    // (Let go in the same frame as it was thrown there.)
    if (h.by === 'pointer' && h.went && !back) aim(h)
    stop()
    // (The focus was on the event when the pointer took it, and that element goes: without it the next key would belong to the board.)
    if (h.by === 'pointer' && !it.fresh) h.led = true
    h.by = null
    back ||= it.fresh ? !can : !movable
    const span = back ? it.was : h.span
    if (!back || !it.fresh) say(back ? 'cancelled' : 'dropped', it.event.label, span)
    h.busy = performance.now() + MAKE_ROOM.duration + 50
    const waits = (next: Held<T>) => {
      h.waits = window.setTimeout(() => {
        h.waits = 0
        setHeld((now) => now && { ...now, phase: 'lands' })
      }, REFUSED)
      setHeld({ ...next, span, phase: 'waits' })
    }
    if (it.fresh) {
      const made = back ? null : create(span)
      if (made) waits({ ...it, event: made, fresh: false })
      else setHeld({ ...it, phase: 'lands' })
    } else if (same(span, it.was)) {
      show(span)
      setHeld({ ...it, span, phase: 'lands' })
    } else {
      waits(it)
      change(it.event, span)
    }
    run()
  }

  const begin = (what: Hand['what'], by: 'pointer' | 'keys', { event, span }: Item<T>, press: EventPlace, pointer: Point, from: Element | null, part: number) => {
    const { say, onLift, root } = latest.current
    // (One that is still landing is there now.)
    clearTimeout(hand.current?.waits)
    onLift()
    const spring = (): Spring => ({ x: 0, v: 0 })
    const at = from ? boxOf(from) : { x: 0, y: 0, w: 0, h: 0 }
    const h: Hand = { what, by, led: by === 'keys', span, part, press, pointer, grab: { x: pointer.x - at.x, y: pointer.y - at.y }, went: false, at, off: { x: spring(), y: spring(), w: spring(), h: spring() }, lift: spring(), from: pointer, boxes: [], carry: 0, busy: 0, pictured: 0, waits: 0 }
    hand.current = h
    // The glass and the room are there at once, or the event would be gone for a moment.
    flushSync(() => setHeld({ event, was: span, span, fresh: !from, led: h.led, phase: 'held' }))
    const room = roomOf(h)
    if (!from && room) {
      h.at = boxOf(room)
      h.grab = { x: pointer.x - h.at.x, y: pointer.y - h.at.y }
    }
    const el = pane.current
    if (el) raise(el, h.at)
    if (by === 'keys') el?.focus({ preventScroll: true })
    h.boxes = scrollersOf(root.current?.querySelector<HTMLElement>('[data-event-scroll]') ?? (root.current as HTMLElement)).map((box) => ({ box, deep: [Infinity, Infinity] }))
    write(h, false)
    say('lifted', event.label, span)
    run()
  }

  /** The click at the end of a drag is a press on nothing. It comes when the button is let go, whatever has ended the drag before, and after a finger a while later. */
  const hush = (touch: boolean) => {
    const over = new AbortController()
    const how = { signal: over.signal, capture: true }
    window.addEventListener(
      'click',
      (click) => {
        if (!click.detail) return
        click.stopPropagation()
        click.preventDefault()
      },
      how,
    )
    window.addEventListener('pointerup', () => setTimeout(() => over.abort(), touch ? 300 : 0), how)
    window.addEventListener('pointerdown', () => over.abort(), how)
  }

  const listen = () => {
    holding.current = new AbortController()
    const { signal } = holding.current
    return <K extends keyof WindowEventMap>(type: K, does: (event: WindowEventMap[K]) => void) => window.addEventListener(type, does, { signal, capture: true })
  }

  const press = (event: PointerEvent) => {
    if (event.defaultPrevented || event.button !== 0 || !event.isPrimary) return
    if (hand.current?.by) return drop()
    const { items, movable, can, fresh } = latest.current
    const target = event.target as HTMLElement
    const block = target.closest<HTMLElement>('[data-event-value]')
    const cell = target.closest<HTMLElement>('[data-event-day]')
    if (!cell || (!block && target.closest('button'))) return
    const item = block && items.find((one) => one.event.value === block.dataset.eventValue)
    if (block ? !item || !movable || item.event.locked || block.matches(':disabled') : !can) return
    stop()
    const touch = event.pointerType !== 'mouse'
    const from = { x: event.clientX, y: event.clientY }
    const at = placeAt(from, { whole: cell.dataset.eventHours === undefined })
    if (!at) return
    const lift = () => {
      if (item && block) {
        const parts = all(does.root.current, '[data-event-value]').filter((el) => el.dataset.eventValue === item.event.value)
        begin(target.closest('[data-event-end]') ? 'end' : 'move', 'pointer', item, at, from, block, target.closest('[data-event-end]') ? -1 : parts.indexOf(block))
      } else if (touch) {
        // A finger that rests on an empty place has an hour under it, and takes it along.
        const span = pressedAt(at)
        begin('move', 'pointer', { event: fresh(span), span }, at, from, null, 0)
      } else {
        const span = drawnFrom(at, at, latest.current.step)
        begin('draw', 'pointer', { event: fresh(span), span }, at, from, null, 0)
      }
      getGlassEngine()?.dim(event.pointerId)
      hush(touch)
    }
    const mine = () => hand.current?.by === 'pointer'
    let told = false
    const on = listen()
    const signal = (holding.current as AbortController).signal
    const wait = touch ? window.setTimeout(() => (target.isConnected ? lift() : stop()), START.hold) : 0
    signal.addEventListener('abort', () => clearTimeout(wait))
    on('pointermove', (move) => {
      if (move.pointerId !== event.pointerId) return
      // (A mouse let go where the page could not see it.)
      if (!touch && !move.buttons) return mine() ? drop() : stop()
      const now = { x: move.clientX, y: move.clientY }
      const far = Math.hypot(now.x - from.x, now.y - from.y)
      if (!mine()) {
        // A finger that moves before it has rested scrolls.
        if (touch && far > START.finger) stop()
        if (touch || far < START.mouse) return
        lift()
      }
      const h = hand.current
      if (!h) return
      move.stopPropagation()
      // (What waits below for this finger to rest, a context menu, or to go, is told that it is taken: it hears no more of it.)
      if (touch && !told && far > START.finger) {
        told = true
        document.dispatchEvent(new PointerEvent('pointercancel', { pointerId: event.pointerId, pointerType: event.pointerType }))
      }
      h.pointer = now
      h.went ||= far > START.mouse
      run()
    })
    window.addEventListener('touchmove', (move) => mine() && (move.cancelable && move.preventDefault(), move.stopPropagation()), { signal, capture: true, passive: false })
    on('pointerup', (up) => {
      if (up.pointerId !== event.pointerId) return
      if (hand.current?.went) hand.current.pointer = { x: up.clientX, y: up.clientY }
      if (mine()) drop()
      else stop()
    })
    on('pointercancel', (gone) => gone.isTrusted && gone.pointerId === event.pointerId && (mine() ? drop(true) : stop()))
    on('scroll', () => mine() && run())
    on('contextmenu', (menu) => touch && mine() && menu.preventDefault())
    on('keydown', keys)
    window.addEventListener('selectstart', (select) => mine() && select.preventDefault(), { signal, capture: true })
  }

  /** Space on an event. */
  const lift = (block: HTMLElement) => {
    const { items, movable } = latest.current
    const item = items.find((one) => one.event.value === block.dataset.eventValue)
    if (!item || !movable || item.event.locked) return
    stop()
    const { x, y } = boxOf(block)
    begin('move', 'keys', item, { day: midnightOf(item.span.from), minute: null }, { x, y }, block, 0)
    const on = listen()
    on('keydown', keys)
    // Whoever goes elsewhere has let it go. (Another window is not elsewhere.)
    on('focusout', (out) => {
      if (out.target !== pane.current || !document.hasFocus()) return
      if (hand.current) hand.current.led = false
      drop()
    })
  }

  const keys = (event: globalThis.KeyboardEvent) => {
    const h = hand.current
    const { held: it, month, step, say, show, root } = latest.current
    if (!h?.by || !it) return
    const own = () => {
      event.preventDefault()
      event.stopPropagation()
    }
    if (event.key === 'Escape') {
      own()
      return drop(true)
    }
    if (h.by !== 'keys') return
    if (event.key === ' ' || event.key === 'Enter') {
      own()
      return event.repeat ? undefined : drop()
    }
    const rtl = root.current && getComputedStyle(root.current).direction === 'rtl' ? -1 : 1
    const x = event.key === 'ArrowRight' ? rtl : event.key === 'ArrowLeft' ? -rtl : 0
    const y = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
    if (!x && !y) return
    own()
    const long = isLong(h.span)
    const end = event.shiftKey
    // With Shift the end alone: by the clock among the hours, by days where it lies over them.
    if (end && (month || long ? !x || !long : !y)) return
    const span = nudged(h.span, month ? { days: x || y * 7, end } : long ? { days: x, end } : { days: x, steps: y, end }, step)
    if (same(span, h.span)) return
    h.span = span
    h.part = end ? -1 : 0
    h.busy = performance.now() + MAKE_ROOM.duration + 50
    show(end ? { ...span, from: span.to - 1 } : span)
    setHeld({ ...it, span })
    say('moved', it.event.label, span)
    run()
  }

  latest.current = { ...does, held, frame, drop }

  // Its room is somewhere else now: the glass goes on to it from where it is seen.
  useLayoutEffect(() => {
    const h = hand.current
    const el = h && roomOf(h)
    if (!h || !el || (h.by === 'pointer' && h.what === 'move')) return
    if (h.by === 'keys') el.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    const room = boxOf(el)
    for (const side of SIDES) h.off[side].x = still() ? 0 : h.at[side] - room[side]
    if (h.led && held?.phase === 'lands') {
      h.led = false
      // (Not from where somebody has gone meanwhile.)
      const on = document.activeElement
      if (!on || on === document.body || does.root.current?.contains(on) || pane.current?.contains(on)) el.focus({ preventScroll: true })
    }
    run()
  })

  // The events have changed: what was let go is in its place. What is held may have been taken away.
  useLayoutEffect(() => {
    const h = hand.current
    const it = latest.current.held
    if (!h || !it || it.fresh) return
    if (h.waits) {
      clearTimeout(h.waits)
      h.waits = 0
    } else if (it.phase === 'lands' || does.events.some((one) => one.value === it.event.value)) return
    stop()
    h.by = null
    setHeld({ ...it, phase: 'lands' })
    run()
  }, [does.events])

  // Turned off while something is held: it goes back.
  useLayoutEffect(() => {
    const it = latest.current.held
    if (it && !(it.fresh ? does.can : does.movable)) latest.current.drop(true)
  }, [does.movable, does.can])

  useEffect(
    () => () => {
      stop()
      clearTimeout(hand.current?.waits)
      hand.current = null
      release.current?.()
      release.current = null
    },
    [],
  )

  // (There from the start: Safari does not hear one that is added once the finger is down.)
  const { root } = does
  useEffect(() => {
    const el = root.current
    const own = (event: TouchEvent) => hand.current?.by === 'pointer' && event.cancelable && event.preventDefault()
    el?.addEventListener('touchmove', own, { passive: false })
    return () => el?.removeEventListener('touchmove', own)
  }, [root])

  return { held, pane, press, lift, opens }
}

// ── The board ───────────────────────────────────────────────────────────────

type BoardProps<T extends GlassEventCalendarEvent> = {
  events: T[]
  setEvents: (events: T[]) => void
  view: GlassEventCalendarView
  narrow: boolean
  date: string
  setDate: (date: string) => void
  openDay: ((day: string) => void) | null
  now: string | null
  /** Counts the presses on Today: what shows goes back to the time it is. */
  recall: number
  hours: [number, number]
  step: number
  weekStartsOn: number
  movable: boolean
  words: Words
  control: ReturnType<typeof createPopoverController<string>>
} & Pick<GlassEventCalendarProps<T>, 'onEventChange' | 'onCreate' | 'renderEvent'>

const byLabel = (a: Item<GlassEventCalendarEvent>, b: Item<GlassEventCalendarEvent>) => Number(isLong(b.span)) - Number(isLong(a.span)) || byTime(a.span, b.span)

function Board<T extends GlassEventCalendarEvent>({ events, setEvents, onEventChange, onCreate, renderEvent, view, narrow, date, setDate, openDay, now, recall, hours: asked, step, weekStartsOn, movable, words, control }: BoardProps<T>) {
  const { locale, labels, clock, when } = words
  const root = useRef<HTMLDivElement>(null)
  const [said, setSaid] = useState('')
  const [spot, setSpot] = useState<{ day: number; at: number; id?: string } | null>(null)
  const [room, setRoom] = useState(3)
  const take = useRef(false)
  const lists = view === 'agenda' || (view === 'month' && narrow)
  const month = view === 'month' && !narrow
  const timed = view === 'day' || view === 'week'
  const today = dayOf(now)
  const items = useMemo(() => events.flatMap((event): Item<T>[] => (((span) => (span ? [{ event, span }] : []))(spanOf(event)))), [events])
  const here = startOf(date)
  const first = startOf(view === 'day' ? date : view === 'week' ? startOfWeek(date, weekStartsOn) : date)
  const frozen = useRef<[number, number]>(asked)

  const hand = useHand<T>({
    root,
    events,
    items,
    step,
    hours: frozen,
    movable,
    can: !!onCreate,
    month,
    change: (event, span) => {
      // (As it is by now: something else about it may have changed while it was held.)
      const was = events.find((one) => one.value === event.value) ?? event
      const next = { ...was, ...timesOf(span) }
      setEvents(events.map((one) => (one.value === event.value ? next : one)))
      onEventChange?.(next, was)
    },
    create: (span) => create(span),
    fresh: (span) => ({ value: '', label: labels.newEvent, ...timesOf(span) }) as T,
    say: (what, event, span) => setSaid(labels[what](event, when(span).join(', '))),
    show: ({ from }) => days.some((day) => day === midnightOf(from)) || setDate(dayAt(from)),
    onLift: () => control.close(),
  })
  const { held } = hand
  const create = (span: EventSpan) => {
    const made = onCreate?.(timesOf(span)) || null
    if (!made) return null
    hand.opens.current = made.value
    setEvents([...events, made])
    return made
  }

  // ── What shows ──

  /** Until the change is taken, the one that is held is where the hand has it, and the others make room for it there. */
  const draft = held && held.phase !== 'lands' ? held : null
  const shown = useMemo(() => {
    if (!draft) return items
    const one = { event: draft.event, span: draft.span }
    return items.some((item) => item.event.value === one.event.value) ? items.map((item) => (item.event.value === one.event.value ? one : item)) : [...items, one]
  }, [items, draft])
  const isRoom = (item: Item<T>) => !!draft && item.event === draft.event
  const isHidden = (item: Item<T>) => !!held && item.event.value === held.event.value

  const rowOf = (day: number, count: number, from: Item<T>[], most: number): Row<T> => {
    const spans = from.map((item) => item.span)
    const held = from.findIndex(isRoom)
    let lanes = lanesOf(spans, day, count)
    // (The one that is held shows, whatever has no room then.)
    if (hiddenIn(lanes, count, most).hidden.has(held)) lanes = lanesOf(spans, day, count, held)
    const { hidden, more } = hiddenIn(lanes, count, most)
    const bars = from.flatMap((item, i): Bar<T>[] => (lanes[i] && !hidden.has(i) ? [{ ...item, ...(lanes[i] as Bar<T>) }] : []))
    return { day, bars, more, lanes: Math.max(0, ...bars.map((bar) => bar.lane + 1), more.some(Boolean) ? most : 0) }
  }
  const weeks = useMemo(() => (month ? monthGrid(date, { weekStartsOn, fixedWeeks: false }).map((week) => week.map(startOf)) : []), [month, date.slice(0, 7), weekStartsOn])
  const days = view === 'day' ? [first] : view === 'week' ? Array.from({ length: 7 }, (_, i) => first + i * DAY) : weeks.flat()
  const rows = month ? weeks.map((week) => rowOf(week[0], 7, shown, room)) : timed ? [rowOf(first, days.length, shown.filter((item) => isLong(item.span)), LONG_LANES)] : []

  const parts = timed ? days.map((day) => shown.filter(({ span }) => !isLong(span) && isOn(span, day)).sort((a, b) => byTime(a.span, b.span))) : []
  // While the pointer has something, the hours stay as they are under it.
  if (timed && !(held?.phase === 'held' && !held.led)) frozen.current = hoursFor(days.flatMap((day, i) => parts[i].map(({ span }) => partOn(span, day))), ...asked)
  const [low, high] = frozen.current
  const columns = parts.map((list, i): Block<T>[] => {
    const boxes = list.map(({ span }) => drawnIn(partOn(span, days[i]), [low, high], LEAST))
    const places = columnsOf(boxes)
    return list.map((item, k) => ({ ...item, box: boxes[k], place: places[k] }))
  })

  const agenda = useMemo(() => {
    if (!lists) return []
    const from = view === 'agenda' ? startOf(startOfMonth(date)) : here
    const count = view === 'agenda' ? Number(endOfMonth(date).slice(8)) : 1
    return Array.from({ length: count }, (_, i) => from + i * DAY)
      .map((day) => ({ day, list: items.filter(({ span }) => isOn(span, day)).sort((a, b) => Number(span24(b, day)) - Number(span24(a, day)) || byTime(a.span, b.span)) }))
      .filter(({ list }) => list.length || view !== 'agenda')
  }, [items, view, lists, date, here])

  // ── What the arrow keys go through, day by day ──

  const stops = new Map<number, Stop[]>()
  for (const row of rows)
    for (let i = 0; i < (month ? 7 : days.length); i++) {
      const day = row.day + i * DAY
      const list: Stop[] = row.bars.filter((bar) => bar.from <= i && i < bar.to && !isRoom(bar)).map((bar) => ({ id: eventId(row.day + bar.from * DAY, bar.event.value), at: bar.lane - 100 }))
      if (row.more[i]) list.push({ id: moreId(day), at: -50 })
      if (month) list.unshift({ id: slotId(day, -200), at: -200 })
      else if (onCreate) list.push({ id: slotId(day, -1), at: -1 })
      stops.set(day, list.sort((a, b) => a.at - b.at))
    }
  columns.forEach((list, i) => {
    const own = list.filter((block) => !isRoom(block))
    stops.set(days[i], [...(stops.get(days[i]) ?? []), ...stopsIn(own.map(({ box }) => box), [low, high], !!onCreate).map(({ at, part }) => ({ at, id: part === undefined ? slotId(days[i], at) : eventId(days[i], own[part].event.value) }))])
  })
  for (const { day, list } of agenda) if (list.length) stops.set(day, list.map(({ event }, at) => ({ id: eventId(day, event.value), at })))

  const nearest = (list: Stop[] | undefined, at: number) => list?.reduce<Stop | undefined>((best, stop) => (!best || Math.abs(stop.at - at) < Math.abs(best.at - at) ? stop : best), undefined)
  const homes = [...stops.keys()].filter((day) => stops.get(day)?.length)
  const home = homes.find((day) => day === (spot?.day ?? here)) ?? homes.find((day) => day >= here) ?? homes.at(-1)
  const morning = today && startOf(today) === home ? (minuteOf(now?.slice(11)) ?? 480) : 480
  const list = home === undefined ? undefined : stops.get(home)
  const height = spot?.at ?? (timed ? morning : -200)
  const current = (spot?.id && spot.day === home && list?.find(({ id }) => id === spot.id)) || nearest(list, height)
  const tab = current?.id

  /** Space on it lifts it. (On any other it is a press.) */
  const lifts = ({ dataset }: HTMLElement) => movable && dataset.eventValue !== undefined && dataset.eventLocked === undefined
  const go = (day: number, at: number) => {
    take.current = true
    setSpot({ day, at, id: nearest(stops.get(day), at)?.id })
    setDate(dayAt(day))
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const stop = (event.target as HTMLElement).closest<HTMLElement>('[data-event-stop]')
    const page = event.key === 'PageDown' ? 1 : event.key === 'PageUp' ? -1 : 0
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return
    // (Nothing on this page: the board itself has the focus, and the pages turn on from there.)
    if (page && event.target === event.currentTarget) {
      event.preventDefault()
      return go(startOf(turned(date, view, page)), height)
    }
    if (!stop || home === undefined || !list || !current) return
    if (event.key === ' ' && lifts(stop)) {
      // (Its click, on the way up, is not one.)
      event.preventDefault()
      return event.repeat ? undefined : hand.lift(stop)
    }
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1
    const x = event.key === 'ArrowRight' ? rtl : event.key === 'ArrowLeft' ? -rtl : 0
    const y = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
    const row = startOf(startOfWeek(dayAt(home), weekStartsOn))
    if (y) {
      const next = list[list.indexOf(current) + y]
      const over = month ? home + 7 * y * DAY : view === 'agenda' ? homes[homes.indexOf(home) + y] : undefined
      if (next) go(home, next.at)
      else if (over !== undefined) go(over, -FAR * y)
    } else if (x && !lists) go(home + x * DAY, current.at)
    else if (page) go(startOf(turned(dayAt(home), view, page)), current.at)
    else if (event.key === 'Home' || event.key === 'End') {
      const end = event.key === 'End'
      if (month || view === 'week') go(end ? row + 6 * DAY : row, current.at)
      // (One day, or a list of them: its first and its last.)
      else go(view === 'agenda' ? (homes.at(end ? -1 : 0) as number) : home, end ? FAR : -FAR)
    }
    else return
    event.preventDefault()
  }

  // The focus goes where the keys have gone; and on, when what had it was taken away.
  const within = useRef(false)
  useLayoutEffect(() => {
    const at = document.activeElement
    const none = tab === undefined
    const lost = within.current && !held && (at === document.body || (at === root.current && !none))
    if (!take.current && !lost) return
    // (With nothing on the page the board has it, for the next key; not from the small month, which keeps its own.)
    const el = !none ? all(root.current, '[data-event-stop]').find((one) => one.dataset.eventStop === tab) : take.current || view !== 'month' ? root.current : null
    if (!el) return
    take.current = false
    el.focus({ preventScroll: true })
    if (!none) el.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  })

  // The one that was made opens, once it is there and has landed.
  useLayoutEffect(() => {
    const value = hand.opens.current
    if (!value || held) return
    if (!items.some(({ event }) => event.value === value)) return
    hand.opens.current = null
    // (On a day that has no room for it, it is one of those that are more.)
    all(root.current, '[data-event-value]').find((one) => one.dataset.eventValue === value)?.click()
  }, [items, held, hand.opens])

  useMakingRoom(root, `${view} ${month ? date.slice(0, 7) : first} ${low}`)

  // How many lanes a week of the month has room for.
  const count = weeks.length
  useLayoutEffect(() => {
    const el = root.current?.querySelector('[data-event-weeks]')
    if (!el || !count) return
    const watch = new ResizeObserver(() => setRoom(Math.max(1, Math.floor((el.clientHeight / count - HEAD) / LANE))))
    watch.observe(el)
    return () => watch.disconnect()
  }, [count, narrow])

  // ── The pointer ──

  const quiet = useRef(false)
  const shut = useRef(-Infinity)
  const make = (place: EventPlace) => {
    const span = pressedAt(place)
    // (Added, it takes the focus from the place it was made at.)
    if (create(span)) setSpot({ day: place.day, at: place.minute ?? -1 })
  }
  const onPointerDown = (event: PointerEvent) => {
    // (A press that closes the details has done what it was for. A mouse has closed them already, a finger does it as it lifts.)
    quiet.current = !!(event.target as Element).closest('[data-event-value]') || control.isOpen() || performance.now() - shut.current < 60 || !!root.current?.closest('fieldset')?.matches(':disabled')
    if (!quiet.current || (event.target as Element).closest('[data-event-value]')) hand.press(event)
  }
  const onClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement
    const cell = target.closest<HTMLElement>('[data-event-day]')
    if (!onCreate || !event.detail || quiet.current || !cell || target.closest('button')) return
    const { top, height } = cell.getBoundingClientRect()
    make({ day: Number(cell.dataset.eventDay), minute: cell.dataset.eventHours === undefined ? null : clamp(low + ((event.clientY - top) / height) * (high - low), low, high - 1) })
  }

  const props: ViewProps<T> = { days, rows, columns, hours: [low, high], tab, today: today ? startOf(today) : null, minute: minuteOf(now?.slice(11)), movable, make: onCreate ? make : null, isRoom, isHidden, openDay, items, held }
  const board = {
    onPointerDown,
    onClick,
    onKeyDown,
    onKeyUp: (event: KeyboardEvent) => event.key === ' ' && lifts(event.target as HTMLElement) && event.preventDefault(),
    onFocus: (event: { target: EventTarget }) => {
      const id = (event.target as HTMLElement).dataset.eventStop
      const day = homes.find((one) => stops.get(one)?.some((stop) => stop.id === id) && (one === home || !list?.some((stop) => stop.id === id)))
      within.current = true
      if (id && day !== undefined && id !== tab) setSpot({ day, at: stops.get(day)?.find((stop) => stop.id === id)?.at ?? 0, id })
    },
    onBlur: () => void setTimeout(() => (within.current = !!root.current?.contains(document.activeElement))),
  }

  // How tall the glass is, in minutes. (Carried up to the whole days it keeps the size it was taken at.) From 68 on there is room for three lines: the name and, one under the other, both times.
  const tall = !held || month || isLong(held.was) ? 0 : held.span.whole ? held.was.to - held.was.from : held.span.to - held.span.from

  // ── The details ──

  const [payload, setPayload] = useState('')
  const chosen = items.find(({ event }) => `e:${event.value}` === payload)
  const last = useRef<Item<T> | undefined>(undefined)
  if (chosen) last.current = chosen
  const details = payload.startsWith('e:') ? (chosen ?? last.current) : undefined
  const listed = payload.startsWith('d:') ? Number(payload.slice(2)) : null
  const inside = useRef<HTMLDivElement>(null)
  // They stand beside what was pressed; or, when the event is moved while they are open, beside it where it is now.
  const beside = useRef<HTMLElement | null>(null)
  const pressed = useRef(payload)
  pressed.current = payload
  const opener = () => {
    const now = all(root.current, '[data-event-stop][data-open]')[0] ?? (beside.current?.isConnected ? beside.current : all(root.current, '[data-event-value]').find((el) => `e:${el.dataset.eventValue}` === pressed.current))
    beside.current = now ?? beside.current
    return now
  }
  const anchor = useRef({ getBoundingClientRect: () => (opener() ?? beside.current ?? (root.current as HTMLElement)).getBoundingClientRect() })
  // Beside an event that leaves room for them on neither side (a bar over several days) they would lie past the window's edge.
  const [below, setBelow] = useState(false)
  const [opens, setOpens] = useState(0)
  useLayoutEffect(() => {
    if (!control.isOpen()) return
    const at = anchor.current.getBoundingClientRect()
    setBelow(at.left < DETAILS && document.documentElement.clientWidth - at.right < DETAILS)
  }, [payload, opens, control])
  // From a day's list on to one of its events: what had the focus is gone, and what opened has it.
  useEffect(() => {
    if (control.isOpen() && document.activeElement === document.body) inside.current?.closest<HTMLElement>('[role=dialog]')?.focus({ preventScroll: true })
  }, [payload, control])
  const [change, hold] = useHoldsFocus<boolean, Parameters<NonNullable<PopoverProps['onOpenChange']>>[1]>((open, { reason }) => {
    if (open) setOpens((n) => n + 1)
    else if (reason === 'outside-press') shut.current = performance.now()
  })
  // Its event was taken away: they close.
  useEffect(() => {
    if (payload.startsWith('e:') && !chosen) control.close()
  }, [payload, chosen, control])

  return (
    <Popover controller={control} onPayloadChange={(next) => setPayload(String(next ?? ''))} onOpenChange={change}>
      {/* (Cut 1 px inside the pane, whose line at the edge nothing may cover.) */}
      <div ref={root} {...board} {...(tab === undefined && { tabIndex: -1, role: 'group', 'aria-label': labels.empty })} className={`relative h-full overflow-clip rounded-[19px] ${RINGED}`}>
        {timed ? <Hours {...props} date={date} narrow={narrow} weekStartsOn={weekStartsOn} view={view} setDate={setDate} recall={recall} /> : month ? <Month {...props} month={date.slice(0, 7)} weekStartsOn={weekStartsOn} /> : <Agenda month={view === 'month'} date={date} setDate={setDate} groups={agenda} today={today} tab={tab} weekStartsOn={weekStartsOn} items={items} recall={recall} />}
        {held && (
          <div
            ref={hand.pane}
            tabIndex={-1}
            role="button"
            aria-label={held.event.label}
            aria-hidden={held.led ? undefined : true}
            className={`fixed top-0 left-0 ${held.phase === 'held' ? 'cursor-grabbing' : 'pointer-events-none'} overflow-visible ${CORNERS} border-0 bg-transparent p-0 text-start text-xs leading-4 text-inherit select-none ${FOCUS}`}
          >
            <div className="absolute inset-0 rounded-[inherit] opacity-0">
              <GlassCard {...SURFACE_CARD} optics={LIFTED_GLASS} slack={LIFTED_SLACK} className="size-full rounded-[inherit]">
                {/* A deeper shadow than a card's: it is off the page. */}
                <span className="absolute inset-0 -z-[3] rounded-[inherit] shadow-[0_12px_32px_rgb(0_0_0/0.18)]" />
              </GlassCard>
            </div>
            <span className="relative block size-full rounded-[inherit]">
              <Face event={held.event} lines={tall < 45 ? 0 : 1} snug={tall < 50} full={tall >= 68} time={held.span.whole ? undefined : timesIn(clock, held.span.from, held.span.to)} />
            </span>
          </div>
        )}
        <span id={words.help} hidden>
          {labels.help}
        </span>
        <span aria-live="assertive" className="sr-only">
          {said}
        </span>
      </div>
      <PopoverContent
        // The glass around it does not picture it.
        data-glass-skip=""
        aria-label={details ? details.event.label : listed === null ? undefined : formatDate(dayAt(listed), locale)}
        side={narrow || lists || below ? 'bottom' : 'end'}
        align={narrow ? 'center' : 'start'}
        sideOffset={8}
        anchor={anchor.current}
        finalFocus={() => opener() ?? all(root.current, '[data-event-stop]').find((el) => el.dataset.eventStop === tab)}
        render={<GlassCard {...SURFACE_CARD} className={`group/glass max-h-(--available-height) w-72 max-w-[calc(100vw-1rem)] rounded-[26px] text-start text-[15px] leading-5 wrap-break-word overflow-visible! outline-none ${POP}`} />}
      >
        <div ref={inside} onFocusCapture={hold.onFocusCapture} className={`overflow-y-auto overscroll-contain rounded-[inherit] p-4 ${NO_BARS} ${listed === null ? 'max-h-[inherit]' : 'max-h-[min(24rem,var(--available-height))]'}`}>
          {details ? (
            <Holding value={hold}>{renderEvent?.(details.event) ?? <Details {...details} />}</Holding>
          ) : listed === null ? null : (
            <DayList day={listed} items={items.filter(({ span }) => isOn(span, listed)).sort(byLabel)} open={(value) => void control.open({ payload: `e:${value}` })} />
          )}
        </div>
        <GlassScrollBar />
      </PopoverContent>
    </Popover>
  )
}

/** The board's own focus, drawn over what lies on it. */
const RINGED =
  "outline-none focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:inset-0 focus-visible:after:z-40 focus-visible:after:rounded-[inherit] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-solid focus-visible:after:outline-[#3291FF] focus-visible:after:content-['']"

/** The room the details take beside an event (px): their width, and 8 on either side. */
const DETAILS = 304

/** It takes up all of a day. */
const span24 = ({ span }: Item<GlassEventCalendarEvent>, day: number) => span.whole || (span.from <= day && span.to >= day + DAY)

/** The day a view goes to: one, a week or a month on, or back. */
const turned = (date: string, view: GlassEventCalendarView, way: number) => (view === 'day' ? addDays(date, way) : view === 'week' ? addDays(date, way * 7) : addMonths(date, way))

/**
 * Events that lie elsewhere than they did slide there from where they are seen. (Not on a new page: what
 * `on` says is what they are compared on, and in a place that is wider or narrower now they all do.)
 */
function useMakingRoom(root: RefObject<HTMLElement | null>, on: string) {
  const was = useRef<{ page: string; spots: Map<string, Point> }>({ page: '', spots: new Map() })
  const moves = useRef(new WeakMap<Element, Animation>())
  useLayoutEffect(() => {
    const page = `${on} ${root.current?.offsetWidth}`
    const spots = new Map<string, Point>()
    const slides = was.current.page === page && !still()
    for (const el of all(root.current, '[data-event-value]')) {
      const id = el.dataset.eventStop as string
      const now = { x: el.offsetLeft, y: el.offsetTop }
      spots.set(id, now)
      const old = slides && !el.hasAttribute('data-event-room') ? was.current.spots.get(id) : undefined
      if (!old || (old.x === now.x && old.y === now.y)) continue
      // (On its way already, it goes on from there.)
      const [x = 0, y = 0] = getComputedStyle(el).translate.split(' ').map((px) => parseFloat(px) || 0)
      moves.current.get(el)?.cancel()
      moves.current.set(el, el.animate({ translate: [`${old.x - now.x + x}px ${old.y - now.y + y}px`, '0 0'] }, MAKE_ROOM))
    }
    was.current = { page, spots }
  })
}

// ── The views ───────────────────────────────────────────────────────────────

type ViewProps<T extends GlassEventCalendarEvent> = {
  days: number[]
  rows: Row<T>[]
  columns: Block<T>[][]
  hours: [number, number]
  tab?: string
  today: number | null
  minute: number | null
  movable: boolean
  make: ((place: EventPlace) => void) | null
  isRoom: (item: Item<T>) => boolean
  isHidden: (item: Item<T>) => boolean
  openDay: ((day: string) => void) | null
  items: Item<T>[]
  held: Held<T> | null
}

/** An empty place the keys stand on: seen only with the focus on it. Enter, or a screen reader's press, makes an event there. */
function Slot({ day, at, make, style, className = '', label }: { day: number; at: number; make: () => void; style?: CSSProperties; className?: string; label?: string }) {
  const { clock, labels, locale } = useContext(Shared)
  const name = label ?? [formatDate(dayAt(day), locale, { weekday: 'long', day: 'numeric', month: 'long' }), at < 0 ? labels.allDay : clock.time(at), labels.newEvent].join(', ')
  return (
    // An event that is not there yet, as large as its place and with an event's corners; no pointer ever sees it
    <button type="button" data-event-stop={slotId(day, at)} aria-label={name} onClick={make} style={style} className={`pointer-events-none absolute flex items-center gap-1 ${CORNERS} bg-current/10 px-1.5 text-xs opacity-0 focus-visible:opacity-100 ${FOCUS_INSIDE} ${className}`}>
      <Glyph name="plus" className="size-3.5" />
      {at >= 0 && <span className="tabular-nums">{clock.time(at)}</span>}
    </button>
  )
}

/** What lies over one day of a row, from where it begins there: the bars, and how many more there are. */
function Bars<T extends GlassEventCalendarEvent>({ row, i, days, head, tab, movable, isRoom, isHidden, held, ends }: Pick<ViewProps<T>, 'tab' | 'movable' | 'isRoom' | 'isHidden' | 'held'> & { row: Row<T>; i: number; days: number; head: number; ends: boolean }) {
  const words = useContext(Shared)
  const day = row.day + i * DAY
  const source: Bar<T> | null = held && held.phase !== 'lands' && !held.fresh && Math.max(row.day, midnightOf(held.was.from)) === day && isOn(held.was, day) ? { event: held.event, span: held.was, from: i, to: i + 1, lane: 0 } : null
  return (
    <>
      {[...row.bars, ...(source ? [source] : [])].map((bar) => {
        if (bar.from !== i) return null
        if (bar !== source && isRoom(bar)) return <span key="room" data-event-room="" className={`${ROOM} ${cutOf(bar.span, row, days)}`} style={barred(bar, head)} />
        const plain = !isLong(bar.span)
        const cut = cutOf(bar.span, row, days)
        const id = bar === source ? '' : eventId(day, bar.event.value)
        return (
          <EventPress key={bar.event.value} data-glass-pick="" event={bar.event} id={id} span={bar.span} tab={tab === id} hidden={bar === source ? 'source' : isHidden(bar) && 'lands'} style={barred(bar, head)} className={`${EVENT} ${plain ? '' : GROUND} ${cut}`}>
            <Face event={bar.event} plain={plain} cut={cut} time={plain ? timesIn(words.clock, bar.span.from) : undefined} />
            {ends && movable && !bar.event.locked && bar.span.to <= row.day + days * DAY && <span data-event-end="" className="absolute inset-y-0 end-0 z-10 w-2 cursor-ew-resize" />}
          </EventPress>
        )
      })}
      {row.more[i] > 0 && (
        <PopoverTrigger
          payload={`d:${day}`}
          data-event-stop={moreId(day)}
          tabIndex={tab === moreId(day) ? 0 : -1}
          style={{ top: `${head + (row.lanes - 1) * LANE}px` }}
          data-glass-pick=""
          // (As tall as a lane, and no taller under a finger: the bar over it is another press.)
          className={`${softButton('sm', 'bare')} absolute! inset-x-0.5 z-10 h-[22px]! justify-start! px-1.5! text-xs! before:hidden! data-[open]:opacity-100`}
        >
          <span className="truncate">{words.labels.more(row.more[i])}</span>
        </PopoverTrigger>
      )}
    </>
  )
}

/** The chosen day is white once the disc is under it. (And has its colour itself when that has come to rest, as anything that reads the page expects.) */
// The kit's blue for words, a shade lighter in the dark: it stands on a frost over whatever the page has there.
const TODAY = 'font-semibold! text-blue-700 dark:text-blue-300 in-data-[glass-tone=light]:text-blue-700! in-data-[glass-tone=dark]:text-blue-300!'
const ON_DISC = `${PICKED} font-semibold! [transition:color_.1s_.1s,background-color_0s_.6s,scale_.15s]! motion-reduce:transition-none!`

/** The names and the numbers of seven days: a press opens the day. In a day's view the chosen one lies on a disc that travels, as Calendar's does. */
function Heads({ days, chosen, today, press }: { days: number[]; chosen: number | null; today: number | null; press: ((day: number) => void) | null }) {
  const { locale } = useContext(Shared)
  const row = useRef<HTMLDivElement>(null)
  useRoving(row, 'button')
  const at = chosen === null ? -1 : days.indexOf(chosen)
  return (
    <div ref={row} data-glass-weeks="" className="relative isolate grid h-full grid-cols-7">
      {at >= 0 && (
        <span aria-hidden className={`absolute start-0 top-6 -z-10 grid h-8 w-[calc(100%/7)] place-items-center [--way:1] rtl:[--way:-1] ${CALENDAR_TRAVEL}`} style={{ translate: `calc(${at * 100}% * var(--way))` }}>
          <span className={`size-8 rounded-full ${PICKED}`} />
        </span>
      )}
      {days.map((day) => {
        const name = formatDate(dayAt(day), locale, { weekday: weekdaysOf(locale) })
        const number = formatDate(dayAt(day), locale, { day: 'numeric' }).replace(/[^\p{N}]/gu, '')
        const look = `text-[15px]! tabular-nums ${day === chosen ? ON_DISC : day === today ? TODAY : 'font-medium!'}`
        return (
          <div key={day} role="columnheader" aria-current={day === today ? 'date' : undefined} className="flex flex-col items-center pt-1.5">
            <span aria-hidden={press ? true : undefined} className={`h-4.5 text-xs leading-4 font-medium ${QUIET}`}>
              {name}
            </span>
            {press ? (
              // (A day, as Calendar's: in the full ink, with the row's grey under a pointer. The name over it is pressed with it.)
              <GlassSoftButton variant="bare" iconOnly aria-label={formatDate(dayAt(day), locale, { weekday: 'long', day: 'numeric', month: 'long' })} aria-pressed={chosen === null ? undefined : day === chosen} onClick={() => press(day)} className={`opacity-100! before:absolute before:-inset-x-2! before:-top-5! before:-bottom-1! ${day === chosen ? '' : 'hover:bg-current/10'} ${look}`}>
                {number}
              </GlassSoftButton>
            ) : (
              <span className={`grid size-8 place-items-center rounded-full ${look}`}>{number}</span>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** A day or a week: the days over their hours. */
function Hours<T extends GlassEventCalendarEvent>({ days, rows: [row], columns, hours: [low, high], tab, today, minute, movable, make, isRoom, isHidden, openDay, items, held, date, narrow, weekStartsOn, view, setDate, recall }: ViewProps<T> & { date: string; narrow: boolean; weekStartsOn: number; view: GlassEventCalendarView; setDate: (date: string) => void; recall: number }) {
  const { clock, labels, locale } = useContext(Shared)
  const scroller = useRef<HTMLDivElement>(null)
  const left = { heads: useRef<CalendarLeft | null>(null), long: useRef<CalendarLeft | null>(null), hours: useRef<CalendarLeft | null>(null) }
  const one = view === 'day'
  const week = startOf(startOfWeek(date, weekStartsOn))
  const place = { far: one ? (0 as const) : (1 as const), when: days[0] }
  const weekPlace = { far: 0 as const, when: week }
  // (With nothing in it and nothing to put there, there is no row for the whole days.)
  const lanes = Math.max(row.lanes, movable || make ? 1 : 0)
  const tall = lanes ? lanes * LANE + 6 : 0
  const nowIn = minute !== null && minute >= low && minute <= high
  const seen = today !== null && days.includes(today) && nowIn

  // It opens on the time it is, or on the first event of the day, or at eight.
  const opened = useRef<number | null>(null)
  const firsts = items.flatMap(({ span }) => (isLong(span) || !days.includes(midnightOf(span.from)) ? [] : span.from - midnightOf(span.from))).filter((at) => at >= 300)
  // (A little over a whole hour, so that its words are not cut.)
  const start = Math.floor((seen ? minute - 60 : Math.min(480, ...firsts)) / 60) * 60 - 12
  useLayoutEffect(() => {
    const el = scroller.current
    const body = el?.querySelector<HTMLElement>('[data-event-body]')
    if (!el || !body || opened.current === recall) return
    const show = () => {
      if (!el.clientHeight) return false
      el.scrollTo({ top: ((start - low) / (high - low)) * body.offsetHeight, behavior: opened.current === null || still() ? 'instant' : 'smooth' })
      opened.current = recall
      return true
    }
    if (show()) return
    // (In a tab that is not shown it has no height yet.)
    const seen = new ResizeObserver(() => show() && seen.disconnect())
    seen.observe(el)
    return () => seen.disconnect()
  })

  // (One list with the others: the element that was taken has to stay the one it was.)
  const source: Block<T> | null = held && held.phase !== 'lands' && !held.fresh && !isLong(held.was) ? { event: held.event, span: held.was, box: { from: low, to: low + LEAST }, place: { column: 0, columns: 1, reach: 1 } } : null
  const y = (at: number) => `calc((${at - low} / 60) * var(--hour))`
  const lines = Array.from({ length: Math.ceil((high - low) / 60) }, (_, i) => Math.ceil(low / 60) * 60 + i * 60).filter((at) => at < high)
  return (
    <>
      {/* (A box that scrolls is a tab stop of its own in Firefox.) */}
      <div ref={scroller} tabIndex={-1} role="grid" aria-label={one ? formatDate(date, locale) : formatDateRange(dayAt(days[0]), dayAt(days[days.length - 1]), locale, { day: 'numeric', month: 'long', year: 'numeric' })} data-event-scroll="" className={`absolute inset-0 overflow-y-auto outline-none [overflow-anchor:none] ${NO_BARS}`} style={{ scrollPaddingTop: `${62 + tall + 8}px`, scrollPaddingBottom: '8px' }}>
        <div data-event-top="" className={`sticky top-0 z-30 border-b ${RULE}`}>
          <span aria-hidden className="pointer-events-none absolute inset-0 -z-1 overflow-clip">
            <span className={`absolute -inset-4 ${FROST_STUCK}`} />
          </span>
          <div role="row" className="flex h-[62px]">
            <span className={`${GUTTER} shrink-0`} />
            <div className="relative min-w-0 flex-1">
              <CalendarPage key={week} place={weekPlace} left={left.heads}>
                <Heads days={Array.from({ length: 7 }, (_, i) => week + i * DAY)} chosen={one ? days[0] : null} today={today} press={one ? (day) => setDate(dayAt(day)) : openDay && ((day) => openDay(dayAt(day)))} />
              </CalendarPage>
            </div>
          </div>
          {tall > 0 && (
            <div role="row" className={`flex transition-[height] ${EASE}`} style={{ height: tall }}>
              <span className={`${GUTTER} shrink-0 pt-2 pe-2 text-end text-xs leading-3.5 wrap-break-word hyphens-auto ${QUIET}`}>{labels.allDay}</span>
              <div className="relative min-w-0 flex-1">
                <CalendarPage key={`${place.far} ${place.when}`} place={place} left={left.long}>
                  <div data-glass-weeks="" className="flex h-full">
                    {days.map((day, i) => (
                      <div key={day} role="gridcell" aria-label={`${formatDate(dayAt(day), locale, { weekday: 'long', day: 'numeric', month: 'long' })}, ${labels.allDay}`} data-event-day={day} className={`relative min-w-0 flex-1 ${i ? `border-s ${RULE}` : ''}`}>
                        {make && tab === slotId(day, -1) && <Slot day={day} at={-1} make={() => make({ day, minute: null })} className="inset-x-0.5 inset-y-0.5" />}
                        <Bars {...{ row, i, tab, movable, isRoom, isHidden, held }} days={days.length} head={2} ends />
                      </div>
                    ))}
                  </div>
                </CalendarPage>
              </div>
            </div>
          )}
        </div>
        <div role="row" data-event-body="" className="relative flex" style={{ height: `calc(${(high - low) / 60} * var(--hour))` }}>
          <div aria-hidden className={`relative ${GUTTER} shrink-0 text-xs leading-4 tabular-nums`}>
            {lines.map((at) => at > low && !(seen && Math.abs(at - minute) < 14) && <span key={at} className={`absolute end-2 -translate-y-1/2 whitespace-nowrap ${QUIET}`} style={{ top: y(at) }}>{clock.hour(at)}</span>)}
            {seen && <span className={`absolute end-2 -translate-y-1/2 font-semibold whitespace-nowrap ${TONE.red.text}`} style={{ top: y(minute) }}>{clock.bare(minute)}</span>}
          </div>
          <div className="relative min-w-0 flex-1">
            {lines.map((at) => at > low && <span key={at} aria-hidden className={`absolute inset-x-0 border-t ${RULE}`} style={{ top: y(at) }} />)}
            <CalendarPage key={`${place.far} ${place.when}`} place={place} left={left.hours}>
              <div data-glass-weeks="" className="flex h-full">
                {days.map((day, i) => (
                  <div key={day} role="gridcell" aria-label={formatDate(dayAt(day), locale, { weekday: 'long', day: 'numeric', month: 'long' })} data-event-day={day} data-event-hours="" className={`relative min-w-0 flex-1 ${i ? `border-s ${RULE}` : ''}`}>
                    {/* (A strip at the end stays free, to press for a new one.) */}
                    <div className="absolute inset-y-0 start-0.5 end-1.5">
                      {[...columns[i], ...(source && isOn(source.span, day) ? [source] : [])].map((block) => {
                        if (block !== source && isRoom(block)) return <span key="room" data-event-room="" className={ROOM} style={boxed(block.box, low, block.place)} />
                        const { event, span, box, place: at } = block
                        const id = block === source ? '' : eventId(day, event.value)
                        return <HourEvent key={event.value} event={event} id={id} from={span.from} to={span.to} start={low} top={box.from} height={box.to - box.from} {...at} tab={tab === id} hidden={block === source ? 'source' : isHidden(block) && 'lands'} end={movable && !event.locked && span.to <= day + DAY} />
                      })}
                      {make && tab?.startsWith(`${day} `) && Number(tab.split(' ')[1]) >= 0 && <SlotAt key={tab} day={day} at={Number(tab.split(' ')[1])} low={low} make={make} />}
                    </div>
                    {day === today && nowIn && (
                      <span aria-hidden className="pointer-events-none absolute inset-x-0 z-20 -translate-y-1/2" style={{ top: y(minute) }}>
                        <span className={`block h-0.5 ${TONE.red.solid}`} />
                        <span className={`absolute start-0 top-1/2 size-2 -translate-y-1/2 rounded-full ltr:-translate-x-1/2 rtl:translate-x-1/2 ${narrow || one ? 'ltr:translate-x-0! rtl:translate-x-0!' : ''} ${TONE.red.solid}`} />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </CalendarPage>
          </div>
        </div>
      </div>
      {/* (Over the head that stays.) */}
      <GlassScrollBar className="z-40!" />
    </>
  )
}

const SlotAt = ({ day, at, low, make }: { day: number; at: number; low: number; make: (place: EventPlace) => void }) => <Slot day={day} at={at} make={() => make({ day, minute: at })} style={boxed({ from: at, to: at + 30 }, low, { column: 0, columns: 1, reach: 1 })} />

/** A month: its weeks, each with what lies over its days. */
function Month<T extends GlassEventCalendarEvent>({ days, rows, tab, today, movable, make, isRoom, isHidden, openDay, held, month, weekStartsOn }: ViewProps<T> & { month: string; weekStartsOn: number }) {
  const { locale } = useContext(Shared)
  const left = useRef<CalendarLeft | null>(null)
  return (
    <div role="grid" aria-label={formatDate(`${month}-01`, locale, { month: 'long', year: 'numeric' })} className="absolute inset-0 flex flex-col">
      <div role="row" className="grid h-8 shrink-0 grid-cols-7">
        {weekdayNames(locale, weekdaysOf(locale), weekStartsOn).map((name, i) => (
          <span key={i} role="columnheader" className={`truncate px-2.5 text-xs leading-8 font-medium ${QUIET}`}>
            {name}
          </span>
        ))}
      </div>
      <div data-event-weeks="" className="relative min-h-0 flex-1">
        <CalendarPage key={month} place={{ far: 2, when: startOf(`${month}-01`) }} left={left}>
          <div data-glass-weeks="" className="flex h-full flex-col">
            {rows.map((row, r) => (
              <div key={row.day} role="row" className={`grid min-h-0 flex-1 grid-cols-7 border-t ${RULE}`}>
                {days.slice(r * 7, r * 7 + 7).map((day, i) => {
                  const date = dayAt(day)
                  const long = formatDate(date, locale, { weekday: 'long', day: 'numeric', month: 'long' })
                  const number = formatDate(date, locale, { day: 'numeric' }).replace(/[^\p{N}]/gu, '')
                  const look = `absolute! start-0.5 top-px z-10 tabular-nums ${day === today ? TODAY : ''}`
                  const dim = date.startsWith(month) || day === today ? 'opacity-100!' : ''
                  const open = openDay && (() => openDay(date))
                  return (
                    <div key={day} role="gridcell" aria-current={day === today ? 'date' : undefined} data-event-day={day} className={`relative min-w-0 ${i ? `border-s ${RULE}` : ''}`}>
                      {tab === slotId(day, -200) && <Slot day={day} at={-200} label={make ? undefined : long} make={() => (make ? make({ day, minute: null }) : open?.())} className="inset-0.5 items-start justify-end py-1" />}
                      {/* (Where nothing can be written, the button over the day does the same under the same name: one of the two is said.) */}
                      {open ? (
                        <GlassSoftButton size="sm" variant="bare" iconOnly tabIndex={-1} aria-hidden={(!make && tab === slotId(day, -200)) || undefined} aria-label={long} onClick={open} className={`${look} ${dim} hover:bg-current/10`}>
                          {number}
                        </GlassSoftButton>
                      ) : (
                        <span className={`grid size-7 place-items-center text-[13px] font-medium ${look} ${dim || 'opacity-70'}`}>{number}</span>
                      )}
                      <Bars {...{ row, i, tab, movable, isRoom, isHidden, held }} days={7} head={HEAD} ends={false} />
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </CalendarPage>
      </div>
    </div>
  )
}

/** A row of two lines, 52 px, as Listbox's; a long name takes more. */
const ROWS = `flex min-h-13 w-full cursor-pointer items-stretch py-[7px] text-start transition-[background-color] duration-150 hover:bg-current/10 data-[open]:bg-current/10 ${LIST_ROWS.md.row}`

/** One event in a list: its time, its bar, its name. */
function Line<T extends GlassEventCalendarEvent>({ item: { event, span }, day }: { item: Item<T>; day: number }) {
  const words = useContext(Shared)
  return (
    <>
      <span className={`my-0.5 w-[3px] shrink-0 rounded-full ${barOf(event.tone)}`} />
      <span className="min-w-0 flex-1">
        <span className="block font-medium wrap-break-word">{event.label}</span>
        <span className={`block tabular-nums opacity-70 ${LIST_ROWS.md.second}`}>{timeOn(span, day, words)}</span>
      </span>
    </>
  )
}

/** The days that have something on them, one under another; or a small month with dots, over one day. */
function Agenda<T extends GlassEventCalendarEvent>({ month, date, setDate, groups, today, tab, weekStartsOn, items, recall }: { month: boolean; recall: number; date: string; setDate: (date: string) => void; groups: { day: number; list: Item<T>[] }[]; today: string | null; tab?: string; weekStartsOn: number; items: Item<T>[] }) {
  const { locale, labels } = useContext(Shared)
  const scroller = useRef<HTMLDivElement>(null)
  const id = useId()
  const marks = useMemo(() => {
    if (!month) return []
    const from = startOf(startOfWeek(startOfMonth(date), weekStartsOn))
    return Array.from({ length: 42 }, (_, i) => from + i * DAY).flatMap((day): GlassCalendarMark[] => items.filter(({ span }) => isOn(span, day)).sort(byLabel).map(({ event }) => ({ date: dayAt(day), tone: event.tone ?? 'blue', label: event.label })))
  }, [month, date, items, weekStartsOn])
  // The list opens on the day the calendar is at.
  const page = date.slice(0, 7)
  const at = useRef(date)
  at.current = date
  useLayoutEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>('[data-slot="scroll-area-viewport"]')
    const group = month ? null : [...(el?.querySelectorAll<HTMLElement>('[data-event-group]') ?? [])].find((one) => (one.dataset.eventGroup as string) >= at.current)
    if (el) el.scrollTop = group ? group.offsetTop : 0
  }, [page, month, recall])
  return (
    <div className="absolute inset-0 flex flex-col">
      {month && (
        <div className={`flex shrink-0 justify-center border-b py-1 ${RULE}`}>
          <GlassCalendar variant="plain" header={false} value={date} month={page} onMonthChange={(next) => next !== page && setDate(`${next}-01`)} onValueChange={(day) => day && setDate(day)} marks={marks} today={today ?? undefined} locale={locale} weekStartsOn={weekStartsOn} />
        </div>
      )}
      <GlassScrollArea ref={scroller} edges="line" className="min-h-0 flex-1 rounded-[inherit]" contentClassName="relative min-h-full p-1.5">
        {!groups.length && <GlassEmptyState size="sm" title={labels.empty} className="absolute inset-0" />}
        {groups.map(({ day, list }, i) => (
          <section key={day} data-event-group={dayAt(day)} aria-labelledby={`${id}-${i}`} className={`gap-2 @min-[640px]/events:flex ${i ? `mt-1.5 border-t pt-1.5 ${RULE}` : ''}`}>
            <h3 id={`${id}-${i}`} className={`shrink-0 px-3.5 pt-2 pb-1 text-[15px] leading-5 font-semibold @min-[640px]/events:w-52 @min-[640px]/events:pt-[7px] ${dayAt(day) === today ? TONE.blue.text : ''}`}>
              {formatDate(dayAt(day), locale, { weekday: 'long', day: 'numeric', month: 'long' })}
            </h3>
            {list.length ? (
              <ul role="list" className="min-w-0 flex-1">
                {list.map((item) => (
                  <li key={item.event.value}>
                    <EventPress data-glass-pick="" event={item.event} id={eventId(day, item.event.value)} span={item.span} tab={tab === eventId(day, item.event.value)} className={`${ROWS} ${ROW_CORNERS} ${FOCUS_INSIDE}`}>
                      <Line item={item} day={day} />
                    </EventPress>
                  </li>
                ))}
              </ul>
            ) : (
              <GlassEmptyState size="sm" title={labels.empty} />
            )}
          </section>
        ))}
      </GlassScrollArea>
    </div>
  )
}

// ── What opens ──────────────────────────────────────────────────────────────

function Details({ event, span }: Item<GlassEventCalendarEvent>) {
  const { when } = useContext(Shared)
  return (
    <div className="flex gap-3">
      <span className={`my-0.5 w-[3px] shrink-0 rounded-full ${barOf(event.tone)}`} />
      <div className="flex min-w-0 flex-col gap-1">
        <PopoverTitle className="text-base font-semibold tracking-tight text-pretty">{event.label}</PopoverTitle>
        <p className="text-sm tabular-nums opacity-70">
          {when(span).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        {event.description && <PopoverDescription className="text-sm text-pretty opacity-70">{event.description}</PopoverDescription>}
      </div>
    </div>
  )
}

/** All that is on one day, where the month had no room for it. A press goes on to the event's own details. */
function DayList({ day, items, open }: { day: number; items: Item<GlassEventCalendarEvent>[]; open: (value: string) => void }) {
  const { locale } = useContext(Shared)
  return (
    <div className="-m-2.5">
      <PopoverTitle className="px-3.5 pt-2 pb-1.5 text-base font-semibold tracking-tight">{formatDate(dayAt(day), locale, { weekday: 'long', day: 'numeric', month: 'long' })}</PopoverTitle>
      <ul role="list">
        {items.map((item) => (
          <li key={item.event.value}>
            {/* A row of two lines (LIST_ROWS), its corners the pane's 26 px less the 6 around it */}
            <button type="button" data-glass-item="" onClick={() => open(item.event.value)} className={`${ROWS} rounded-[20px] ${FOCUS_INSIDE}`}>
              <Line item={item} day={day} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ── The whole ───────────────────────────────────────────────────────────────

export function GlassEventCalendar<T extends GlassEventCalendarEvent = GlassEventCalendarEvent>({
  events: givenEvents,
  defaultEvents,
  onEventsChange,
  onEventChange,
  onCreate,
  renderEvent,
  view: givenView,
  defaultView = 'week',
  onViewChange,
  views = VIEWS,
  date: givenDate,
  defaultDate = '',
  onDateChange,
  from,
  to,
  step = 15,
  weekStartsOn: ownStart,
  hourCycle,
  locale: ownLocale,
  now: ownNow,
  readOnly = false,
  labels: ownLabels,
  className = '',
  ...rest
}: GlassEventCalendarProps<T>) {
  const root = useRef<HTMLDivElement>(null)
  const [none] = useState<T[]>([])
  const [events, setEvents] = useValue(givenEvents, defaultEvents ?? none, onEventsChange)
  const [view, setView] = useValue<GlassEventCalendarView>(givenView, defaultView, onViewChange)
  const [chosen, choose] = useValue(givenDate, defaultDate, onDateChange)
  const [control] = useState(() => createPopoverController<string>())
  const locale = usePageLocale(ownLocale)
  const now = useNow(isISODate(dayOf(ownNow)) ? ownNow : undefined)
  const here = useHere()
  const help = useId()
  const [narrow, setNarrow] = useState(false)
  const [recall, setRecall] = useState(0)
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const look = () => el.clientWidth && setNarrow(el.clientWidth < NARROW)
    look()
    const watch = new ResizeObserver(look)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  // (No day of yours, and no clock yet, on the server: any day, unseen.)
  const date = isISODate(chosen) ? chosen : (dayOf(now) ?? '2026-01-01')
  const setDate = (next: string) => next !== date && choose(next)
  const weekStartsOn = ownStart ?? firstDayOfWeek(locale)
  // Too narrow for a week, it shows a day of it.
  const shown = narrow && view === 'week' ? 'day' : view
  // (In a list there is no place to move an event to.)
  const lists = shown === 'agenda' || (shown === 'month' && narrow)
  const movable = !lists && !readOnly && (givenEvents === undefined || !!onEventsChange || !!onEventChange)
  const words = useMemo<Words>(() => {
    const labels = { ...LABELS, ...ownLabels }
    const clock = clockOf(locale, hourCycle)
    return { locale, clock, labels, when: whenIn(locale, clock, labels.allDay), help: movable ? help : undefined }
  }, [locale, hourCycle, ownLabels, movable, help])
  const { labels } = words

  const choices = narrow && views.includes('day') ? views.filter((one) => one !== 'week') : views
  const [first, last] = shown === 'week' ? [startOfWeek(date, weekStartsOn), addDays(startOfWeek(date, weekStartsOn), 6)] : [date, date]
  const title = formatDateRange(first, last, locale, { month: 'long', year: 'numeric' })
  return (
    <div ref={root} className={`@container/events flex min-w-0 flex-col gap-3 ${INK} ${fills(className)} ${boardHeight(className, 'h-[38rem]', '[contain-intrinsic-height:38rem]')} ${className.includes('[--hour:') ? '' : '[--hour:3.25rem]'} ${here ? '' : 'invisible'} [:where(&)]:text-start ${className}`} {...rest}>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
        {/* The arrows are buttons: this is what is read out as the days go by. */}
        <h2 aria-live={here ? 'polite' : undefined} className="relative me-auto truncate px-1 text-xl leading-10 font-semibold tracking-tight">
          <GlassSwap>{title}</GlassSwap>
        </h2>
        <GlassButtonGroup aria-label={title}>
          <GlassButtonGroupItem aria-label={labels.previous} onClick={() => setDate(turned(date, shown, -1))} className="w-8 px-0!">
            <Glyph name="chevron-left" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem
            onClick={() => {
              setDate(dayOf(now) ?? date)
              setRecall(recall + 1)
            }}
          >
            {labels.today}
          </GlassButtonGroupItem>
          <GlassButtonGroupItem aria-label={labels.next} onClick={() => setDate(turned(date, shown, 1))} className="w-8 px-0!">
            <Glyph name="chevron-right" />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        {choices.length > 1 && <GlassTabs aria-label={labels.view} value={choices.includes(shown) ? shown : view} onValueChange={setView} options={choices.map((one) => ({ value: one, label: labels[one] }))} className={narrow ? 'w-full *:flex-1' : ''} />}
      </div>
      <GlassPanel className="min-h-0 flex-1 p-px">
        <Shared.Provider value={words}>
          <Board<T>
            {...{ events, setEvents, onEventChange, renderEvent, narrow, date, setDate, now, recall, weekStartsOn, movable, words, control }}
            onCreate={readOnly ? undefined : onCreate}
            view={shown}
            openDay={
              views.includes('day')
                ? (day) => {
                    setDate(day)
                    setView('day')
                  }
                : null
            }
            hours={[minuteOf(from) ?? 0, minuteOf(to) ?? DAY]}
            step={clamp(Math.round(step) || 15, 1, 60)}
          />
        </Shared.Provider>
      </GlassPanel>
    </div>
  )
}

export default GlassEventCalendar
