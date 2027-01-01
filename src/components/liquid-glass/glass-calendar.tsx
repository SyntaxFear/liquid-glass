'use client'

// GlassCalendar — a month of days on a pane of glass. The day that is chosen lies under a blue disc,
// which travels to the next one as Tabs' lens does.
//
//        (‹)     October 2026 ⌄     (›)       press the title: the months, then the years
//        Mon Tue Wed Thu Fri Sat Sun
//         12  13  14  15 (16) 17  18          one day, several, or a range with a band between its ends
//         19  20  21  22  23  24  25          a dot under today, and one for each of your `marks`
//                  •       •
//
//   <GlassCalendar value={day} onValueChange={setDay} />
//   <GlassCalendar mode="range" months={2} min="2026-10-16" />
//
// A day is a plain string, "2026-10-16", never a Date: see glass-dates.ts. The names, the order of the
// week and its first day are the page's language's (`locale`, `weekStartsOn`). It always shows six weeks,
// so it keeps its size from month to month, and the months slide by the way time goes.
// `variant="plain"` leaves the glass out, for a calendar that stands in a popover, a sheet or a panel of
// your own. GlassCalendarMonths is the inside of it under any root of UI SDK's that has a calendar: it is
// what GlassDatePicker and GlassDateRangePicker open.
// UI SDK owns the behaviour (what a press and a key do, the focus that moves from day to day, ranges and
// their rules, ARIA); the kit owns the months and years behind the title, the motion and the material.
// Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion nothing travels: the disc jumps and the
// months fade. Without WebGL2 it is a plain frosted panel.
// COPY VERBATIM. MIT, see LICENSE.

import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  createCalendarController,
  type CalendarController,
  type CalendarGridState,
  type CalendarMode,
  type CalendarOptions,
  type CalendarState,
  type CalendarValue,
} from '@ui-sdk/react/calendar'
import { addMonths, daysBetween, formatDate, weekday } from '@ui-sdk/react/date'
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentProps, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode, type RefObject } from 'react'

import { clamp } from './engine'
import { GlassCard } from './glass-card'
import { usePageLocale, useToday, weekNumber, weekdaysOf } from './glass-dates'
import { FOCUS, FRAMED, Glyph, PICKED, QUIET_ON_GLASS, TONE, softButton, type GlassTone } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { SURFACE_CARD } from './glass-surface'

export { createCalendarController } from '@ui-sdk/react/calendar'

/** A dot under a day. */
export type GlassCalendarMark = {
  /** The day it stands under, `"2026-10-16"`. A day takes three at most. */
  date: string
  /** Its colour. Default `orange`. */
  tone?: GlassTone
  /** What it stands for, read out after the date (`"Rent is due"`). */
  label?: string
}

/** What GlassCalendar and the pickers that open one all take. */
export type GlassCalendarLook = {
  /** Dots under days: what is on that day. */
  marks?: GlassCalendarMark[]
  /** The ISO number of each week, before it. Default `false`. */
  weekNumbers?: boolean
  /** The accessible name of a week's number. Default `Week 42`. */
  weekLabel?: (week: number) => string
  /** The accessible name of the button that goes back a month (a year, twelve years). Default `'Previous'`. */
  previousLabel?: string
  /** The accessible name of the button that goes on. Default `'Next'`. */
  nextLabel?: string
}

type Change<Mode extends CalendarMode> = (value: CalendarValue<Mode>, details: Parameters<NonNullable<CalendarOptions['onValueChange']>>[1]) => void

/** UI SDK's options come with it: `month`, `onMonthChange`, `min`, `max`, `unavailable`, `months`, `weekStartsOn`, `showOutsideDays`, `minDays`, `maxDays`, `allowUnavailable`, `deselectable`, `disabled`, `readOnly`, `today`, `controller`… */
export type GlassCalendarProps<Mode extends CalendarMode = 'single'> = {
  /** How many days are chosen: one (`single`, the default), any number (`multiple`), or a `range` from one to another. */
  mode?: Mode
  /** The chosen day, `"2026-10-16"`; a list of them; or `[first, last]`. Pass it to control the calendar. */
  value?: CalendarValue<Mode>
  /** What it starts with when it keeps its own value. */
  defaultValue?: CalendarValue<Mode>
  /** Runs with the new value; a range changes once both its ends are chosen. `details.cancel()` keeps the old one. */
  onValueChange?: Change<Mode>
  /** `glass` (default): on a pane of the glass that opens over the page. `plain`: nothing under it, for a surface of your own. */
  variant?: 'glass' | 'plain'
  /** The title and the arrows over the days. Without them something of yours turns the months. Default `true`. */
  header?: boolean
  className?: string
} & GlassCalendarLook &
  Omit<CalendarOptions, 'mode' | 'value' | 'defaultValue' | 'onValueChange' | 'fixedWeeks' | 'monthFormat' | 'debug'> &
  Omit<ComponentProps<'div'>, 'children' | 'className' | 'defaultValue' | 'onChange'>

/**
 * A day is 40 px, 44 on a phone (as large as fits on a narrow one), and the weeks stand 4 px apart.
 * `--week` is the column of their numbers, `--page` the names of the days and six weeks (with no space after the last), `--way` the way the days go.
 */
const SIZE =
  '[--day:min(2.75rem,calc((100vw-5rem-var(--week))/7))] [--page:calc(1.25rem+(var(--day)+0.25rem)*6)] [--way:1] sm:[--day:2.5rem] rtl:[--way:-1]'
/** How the disc and the band go from day to day: the spring of Tabs' lens (`SPRINGS.slide` in engine.ts) as a CSS timing function. */
const TRAVEL =
  'transition-[translate,scale,opacity] duration-[600ms] ease-[linear(0,0.071,0.229,0.412,0.586,0.732,0.844,0.924,0.976,1.007,1.023,1.028,1.027,1.023,1.018,1.013,1.009,1.005,1.003,1.001,1)] motion-reduce:transition-none'
/** How a month goes by and the next one comes (ms): a little way, out of a blur. */
const TURN = { in: 200, out: 150, by: 24, scale: 0.06, blur: 4, easing: 'cubic-bezier(0.2,0.8,0.2,1)' }

// ── A page that turns ───────────────────────────────────────────────────────

/** Where a page is: how far out (the days, the months, the years), and when. */
type Place = { far: 0 | 1 | 2; when: number }
type Left = Place & { copy: HTMLElement; from: Record<'page' | 'weeks', Keyframe[]> }

/** What moves when one month takes another's place: the weeks, not the names of the days over them. */
const weeksOf = (page: HTMLElement) => {
  const weeks = [...page.querySelectorAll<HTMLElement>('[data-glass-weeks]')]
  return weeks.length ? weeks : [page]
}
/** As it stands at this moment, half way through a turn too. */
const looks = (part: HTMLElement): Keyframe => {
  const { opacity, translate, scale, filter } = getComputedStyle(part)
  return { opacity, translate, scale, filter }
}

/**
 * One page (a month of days, a year of months, twelve years), made anew for each. As it goes it leaves
 * a copy of itself, which slides out the way time goes while the next one comes in; a page of another
 * scale comes and goes by growing. Turned again half way, it leaves from where it is.
 */
function Page({ place, left, children }: { place: Place; left: RefObject<Left | null>; children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const page = el.current
    if (!page) return
    const last = left.current
    left.current = null
    if (last && (last.far !== place.far || last.when !== place.when)) turn(page, last, place)
    return () => {
      const copy = page.cloneNode(true) as HTMLElement
      for (const one of copy.querySelectorAll('[id]')) one.removeAttribute('id')
      copy.dataset.glassLeft = ''
      copy.inert = true
      copy.setAttribute('aria-hidden', 'true')
      left.current = { ...place, copy, from: { page: [looks(page)], weeks: weeksOf(page).map(looks) } }
    }
    // (A page has one place for as long as it lives: its key says it.)
  }, [])
  return (
    <div ref={el} className="absolute inset-0">
      {children}
    </div>
  )
}

function turn(page: HTMLElement, last: Left, place: Place) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const whole = last.far !== place.far
  const way = Math.sign(place.when - last.when) * (getComputedStyle(page).direction === 'rtl' ? -1 : 1)
  const grown = place.far > last.far ? 1 : -1
  const off = (side: 1 | -1): Keyframe => (still ? { opacity: 0 } : { opacity: 0, filter: `blur(${TURN.blur}px)`, ...(whole ? { scale: String(1 + side * grown * TURN.scale) } : { translate: `${side * way * TURN.by}px` }) })
  const parts = (one: HTMLElement) => (whole ? [one] : weeksOf(one))
  const { copy, from } = last
  page.parentElement?.append(copy)
  // (The names of the days stand still: those of the new month are there already.)
  if (!whole) for (const names of copy.querySelectorAll<HTMLElement>('thead')) names.style.visibility = 'hidden'
  parts(copy).forEach((part, i) => {
    const leaving = part.animate([from[whole ? 'page' : 'weeks'][i], off(-1)], { duration: TURN.out, easing: TURN.easing, fill: 'forwards' })
    leaving.onfinish = () => copy.remove()
  })
  for (const part of parts(page)) part.animate([off(1), { opacity: 1 }], { duration: TURN.in, easing: TURN.easing })
}

// ── What is chosen ──────────────────────────────────────────────────────────

/** What is chosen, for the disc and the band alone: a pointer that stretches a range renders them and no day. */
const Chosen = createContext<CalendarValue>(null)

/**
 * The range as it is being chosen, from the first day to the pointer or the focus. UI SDK has it on the
 * days it shows (`data-preview`); the day it began on may have gone by with its month, so it is kept.
 */
function useChoosing(root: RefObject<HTMLElement | null>, on: boolean, tell?: (range: [string, string] | null) => void) {
  const [range, setRange] = useState<[string, string] | null>(null)
  const told = useRef(tell)
  told.current = tell
  const over = useRef(() => {})
  useLayoutEffect(() => {
    const el = root.current
    if (!on || !el) return
    let first: string | null = null
    let was = ''
    const read = () => {
      const days = (what: string) => [...el.querySelectorAll<HTMLElement>(what)].filter((day) => !day.closest('[data-glass-left]')).map((day) => day.dataset.value ?? '')
      const shown = days('[data-preview]')
      const [start] = days('[data-preview][data-range-start]')
      const [end] = days('[data-preview][data-range-end]')
      // (Where both its ends are one day, it begins there, whatever was begun before.)
      if (shown.length) first = start && start === end ? start : (first ?? shown[0])
      // None shows it: it is over, unless that day has gone by with its month and nothing else says so.
      else if (first && days(`[data-value="${first}"],[data-selected]`).length) first = null
      const all = first ? [first, ...shown].sort() : []
      say(all.length ? [all[0], all[all.length - 1]] : null)
    }
    const say = (now: [string, string] | null) => {
      if (String(now) === was) return
      was = String(now)
      setRange(now)
      told.current?.(now)
    }
    // Escape takes it back also where no day shows it.
    over.current = () => {
      first = null
      say(null)
    }
    const watch = new MutationObserver(read)
    watch.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-preview', 'data-selected'] })
    read()
    // A month that turns under a pointer at rest brings it over another day, and the browser says it came
    // there: that stretches nothing, or a range the keys are making would jump to the pointer.
    let rest = ''
    const onPoint = (event: PointerEvent) => {
      const spot = `${event.clientX} ${event.clientY}`
      if (event.type !== 'pointerenter') rest = spot
      else if (spot === rest) event.stopPropagation()
    }
    el.addEventListener('pointermove', onPoint, { capture: true, passive: true })
    el.addEventListener('pointerdown', onPoint, { capture: true, passive: true })
    el.addEventListener('pointerenter', onPoint, { capture: true, passive: true })
    return () => {
      watch.disconnect()
      for (const type of ['pointermove', 'pointerdown', 'pointerenter'] as const) el.removeEventListener(type, onPoint, { capture: true })
      over.current = () => {}
      setRange(null)
      told.current?.(null)
    }
  }, [root, on])
  return [range, over] as const
}

/** Holds the months, and hands what is chosen to what lies under the days. */
function Choice({ value, range, min = '', max = '9999', onChoosing, className, children }: { value: CalendarValue; range: boolean; min?: string; max?: string; onChoosing?: (range: [string, string] | null) => void; className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const [choosing, over] = useChoosing(root, range, onChoosing)
  // (UI SDK takes the key on a day while a range is half chosen, and says nothing of it.)
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && event.defaultPrevented && (event.target as Element).closest('[data-value]')) over.current()
  }
  // A day the range that has only begun cannot reach begins another: without a keyboard nothing else lets go of it.
  const onPress = (event: MouseEvent) => {
    const day = choosing && (event.target as Element).closest<HTMLElement>('[data-value][data-disabled]:not([data-unavailable])')
    const date = day ? day.dataset.value! : ''
    if (day && date >= min && date <= max) day.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
  }
  return (
    <div ref={root} onKeyDown={onKeyDown} onClickCapture={onPress} className={className}>
      <Chosen.Provider value={choosing ?? value}>{children}</Chosen.Provider>
    </div>
  )
}

const at = (i: number): CSSProperties => ({ translate: `calc(var(--day) * ${i % 7} * var(--way)) calc((var(--day) + 0.25rem) * ${Math.floor(i / 7)})` })

/** The disc of a chosen day: one element, moved to another day; a new one comes up where it is. */
const Disc = ({ i }: { i: number }) => <span style={at(i)} className={`absolute start-0 top-0 size-(--day) rounded-full starting:scale-75 starting:opacity-0 ${PICKED} ${TRAVEL}`} />

/**
 * What lies under the days of one month: the discs, and a range's band. Each week has its share of the
 * band, a window with round ends made of two shutters that slide over each other, so its two ends move
 * without a layout; a week the band has not come to has its window shut at the end it will come from.
 */
function Under({ weeks, mode }: { weeks: CalendarGridState['weeks']; mode: CalendarMode }) {
  const chosen = useContext(Chosen)
  const days = weeks.flat()
  const first = days.findIndex((day) => !day.hidden)
  const last = days.length - 1 - [...days].reverse().findIndex((day) => !day.hidden)
  const dates = [chosen ?? []].flat()
  const spots = dates.map((date) => daysBetween(days[0].date, date))
  const shows = (i: number) => i >= first && i <= last
  if (mode !== 'range') return spots.map((i, n) => shows(i) && <Disc key={mode === 'multiple' ? dates[n] : 'one'} i={i} />)
  if (spots.length < 2) return null
  const from = Math.max(first, spots[0])
  const to = Math.min(last, spots[1]) + 1
  return (
    <>
      <span className="opacity-100 transition-opacity duration-200 starting:opacity-0">
        {weeks.map((_, week) => {
          const a = clamp(from - week * 7, 0, 7)
          const b = Math.max(a, clamp(to - week * 7, 0, 7))
          return (
            <span key={week} className={`absolute inset-x-0 h-(--day) overflow-hidden rounded-full ${TRAVEL}`} style={{ top: `calc((var(--day) + 0.25rem) * ${week})`, translate: `calc(var(--day) * ${b - 7} * var(--way))` }}>
              <span className={`block h-full rounded-full ${TONE.blue.wash} ${FRAMED} ${TRAVEL}`} style={{ translate: `calc(var(--day) * ${a - b + 7} * var(--way))` }} />
            </span>
          )
        })}
      </span>
      {spots.map((i, n) => shows(i) && <Disc key={n} i={i} />)}
    </>
  )
}

// ── The days ────────────────────────────────────────────────────────────────

const DAY =
  'group/day relative flex size-(--day) shrink-0 cursor-pointer items-center justify-center rounded-full p-0 text-sm font-medium tabular-nums select-none transition-[background-color,scale] duration-150 hover:bg-current/10 motion-safe:not-data-[disabled]:active:scale-[0.97] focus-visible:z-10 data-[outside]:opacity-60 data-[selected]:opacity-100 data-[selected]:hover:bg-transparent data-[today]:font-semibold data-[today]:text-blue-700 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40! data-[disabled]:hover:bg-transparent data-[unavailable]:line-through dark:data-[today]:text-blue-400 [[data-glass-tone=light]_&[data-today]]:text-blue-700 [[data-glass-tone=dark]_&[data-today]]:text-blue-400'
/** White once the disc has come; ink again at once, with the disc still leaving. */
const ON_DISC = {
  one: 'data-[selected]:text-white! data-[selected]:[transition:color_.1s_.1s,scale_.15s] motion-reduce:transition-none!',
  range: 'data-[range-start]:text-white! data-[range-start]:[transition:color_.1s_.1s,scale_.15s] data-[range-end]:text-white! data-[range-end]:[transition:color_.1s_.1s,scale_.15s] motion-reduce:transition-none!',
}
const DOT = 'size-1 rounded-full'
/** On the disc a dot is as white as the number over it. */
const DOT_ON_DISC = {
  one: 'group-data-[selected]/day:bg-current!',
  range: 'group-data-[range-start]/day:bg-current! group-data-[range-end]/day:bg-current!',
}

function Days({ grid, table, mode, disabled }: { grid: CalendarGridState; table: ReactNode; mode: CalendarMode; disabled?: boolean }) {
  return (
    <>
      {/* Under the days, and moving with them. */}
      <div aria-hidden data-glass-weeks="" className={`pointer-events-none absolute start-(--week) top-6 w-[calc(var(--day)*7)] ${disabled ? 'opacity-40' : ''}`}>
        <Under weeks={grid.weeks} mode={mode} />
      </div>
      {table}
    </>
  )
}

/** The weeks of a month: UI SDK's days in rows of the kit's own, so that a week can have its number. */
function Weeks({ grid, mode, locale, marks, weekNumbers, weekLabel }: { grid: CalendarGridState; mode: CalendarMode; locale: string; marks: Map<string, GlassCalendarMark[]>; weekNumbers: boolean; weekLabel: (week: number) => string }) {
  const look = mode === 'range' ? 'range' : 'one'
  // (In the digits the days have.)
  const digits = new Intl.NumberFormat(locale)
  return (
    <>
      <CalendarWeekdays className="block [&>tr]:flex">
        {(index) => (
          <>
            {weekNumbers && index === 0 && <td aria-hidden className="w-(--week) p-0" />}
            <CalendarWeekday index={index} className={`h-6 w-(--day) shrink-0 p-0 text-center text-xs leading-5 font-medium ${QUIET_ON_GLASS}`} />
          </>
        )}
      </CalendarWeekdays>
      <tbody data-glass-weeks="" className="relative flex flex-col gap-1">
        {grid.weeks.map((week) => {
          const gone = week.every((day) => day.hidden)
          const number = weekNumbers ? weekNumber((week.find((day) => weekday(day.date) === 4) ?? week[0]).date) : 0
          return (
            <tr key={week[0].date} role="row" className="flex">
              {weekNumbers && (
                <th role="rowheader" scope="row" aria-hidden={gone || undefined} aria-label={weekLabel(number)} className={`flex w-(--week) items-center p-0 text-xs font-medium tabular-nums ${QUIET_ON_GLASS}`}>
                  {!gone && digits.format(number)}
                </th>
              )}
              {week.map((cell) => {
                if (cell.hidden) return <td key={cell.date} aria-hidden className="size-(--day) shrink-0 p-0" />
                const own = marks.get(cell.date) ?? []
                const said = own.flatMap((mark) => mark.label ?? [])
                return (
                  <CalendarDay
                    key={cell.date}
                    value={cell.date}
                    // (UI SDK says which day the keys reach; without one of its own it warns each time the month turns.)
                    tabIndex={-1}
                    data-glass-pick=""
                    aria-label={said.length ? [formatDate(cell.date, locale), ...said].join(', ') : undefined}
                    className={`${DAY} ${ON_DISC[look]} ${FOCUS}`}
                  >
                    {(day) => (
                      <>
                        {/* (`16日`: the sign takes the room between two days, and stands in the day's name.) */}
                        {String(day.label).replace(/[日일]$/, '')}
                        {(day.today || own.length > 0) && (
                          <span aria-hidden className="absolute inset-x-0 bottom-[5px] flex justify-center gap-0.5">
                            {day.today && <span className={`${DOT} bg-current`} />}
                            {own.slice(0, 3).map((mark, i) => (
                              <span key={i} className={`${DOT} ${TONE[mark.tone ?? 'orange'].solid} ${DOT_ON_DISC[look]}`} />
                            ))}
                          </span>
                        )}
                      </>
                    )}
                  </CalendarDay>
                )
              })}
            </tr>
          )
        })}
      </tbody>
    </>
  )
}

// ── The months and the years, behind the title ──────────────────────────────

const yearOf = (month: string) => Number(month.slice(0, 4))
const pad = (n: number, digits: number) => String(n).padStart(digits, '0')
/** A month by its number, counted from the year 0, and back. */
const monthAt = (n: number) => `${pad(Math.floor(n / 12), 4)}-${pad((n % 12) + 1, 2)}`
const numberOf = (month: string) => yearOf(month) * 12 + Number(month.slice(5, 7)) - 1

/** Twelve things to choose from: the months of a year, or twelve years. Each is a number, and so is the first of the page and the one the keys stand on. */
type Twelve = { of: 'months' | 'years'; first: number; on: number }

/** The page that holds `n`: a year begins with January, and twelve years where the first page of them did. */
const pageWith = (twelve: Twelve, n: number): Twelve => ({ ...twelve, first: twelve.first + Math.floor((n - twelve.first) / 12) * 12, on: n })

/** The arrows: Toast's close, a bare button of the surface. (As classes, for UI SDK's own.) */
const STEP = `${softButton('md', 'bare', true)} justify-self-center`

/** The one it is today, as a day is marked. */
const NOW = 'relative font-semibold! not-aria-selected:text-blue-700 dark:not-aria-selected:text-blue-400 [[data-glass-tone=light]_&]:not-aria-selected:text-blue-700 [[data-glass-tone=dark]_&]:not-aria-selected:text-blue-400'

/** (`now` is marked; without `onBack`, Escape is for what it stands in; `find` says where a typed letter goes.) */
function Choices({ twelve, name, chosen, now, least, most, locale, take, onMove, onTake, onBack, find }: { twelve: Twelve; name: string; chosen: number; now?: number; least: number; most: number; locale: string; take: RefObject<boolean>; onMove: (n: number) => void; onTake: (n: number) => void; onBack?: () => void; find?: (key: string, names: string[], on: number) => number | undefined }) {
  const box = useRef<HTMLDivElement>(null)
  // The focus goes to the one the keys stand on, when it was a key or the title that brought it there.
  useEffect(() => {
    if (!take.current) return
    take.current = false
    box.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({ preventScroll: true })
  })
  const { first, on, of } = twelve
  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const way = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1
    const row = first + Math.floor((on - first) / 3) * 3
    const typed = event.key.length === 1 && event.key !== ' ' ? find?.(event.key, Array.from({ length: 12 }, (_, i) => (first + i < least || first + i > most ? '' : text(first + i, 'long'))), on - first) : undefined
    const to = typed !== undefined && typed >= 0 ? first + typed : { ArrowLeft: on - way, ArrowRight: on + way, ArrowUp: on - 3, ArrowDown: on + 3, Home: row, End: row + 2, PageUp: on - 12, PageDown: on + 12 }[event.key]
    if (event.key === 'Escape' && onBack) onBack()
    else if (to !== undefined) {
      take.current = true
      onMove(clamp(to, least, most))
    } else return
    event.preventDefault()
  }
  // (There is no year before 1 or after 9999.)
  const text = (n: number, month: 'short' | 'long') => (of === 'years' ? (n > 0 && n < 1e4 ? formatDate(`${pad(n, 4)}-01-01`, locale, { year: 'numeric' }) : '') : formatDate(`${monthAt(n)}-01`, locale, month === 'short' ? { month } : { month, year: 'numeric' }))
  return (
    <div ref={box} role="grid" aria-label={name} onKeyDown={keys} className="grid h-(--page) w-full content-stretch pt-2">
      {[0, 3, 6, 9].map((row) => (
        <div key={row} role="row" className="grid grid-cols-3 items-center gap-1">
          {[0, 1, 2].map((column) => {
            const n = first + row + column
            const off = n < least || n > most
            return (
              // A cell of a grid that is picked, as a day is: a day's grey and blue, 40 px
              <button
                key={n}
                type="button"
                role="gridcell"
                aria-label={text(n, 'long')}
                aria-selected={n === chosen}
                aria-disabled={off || undefined}
                aria-current={n === now ? 'date' : undefined}
                tabIndex={n === on ? 0 : -1}
                data-glass-pick=""
                onClick={() => off || onTake(n)}
                className={`h-10 cursor-pointer rounded-full px-1 text-sm font-medium tabular-nums select-none transition-[background-color,color,scale] duration-150 motion-safe:not-aria-disabled:active:scale-[0.97] aria-disabled:cursor-not-allowed aria-disabled:opacity-40 ${n === chosen ? PICKED : 'hover:bg-current/10 aria-disabled:hover:bg-transparent'} ${n === now ? NOW : ''} ${FOCUS}`}
              >
                {text(n, 'short')}
                {n === now && <span aria-hidden className={`absolute inset-x-0 bottom-[5px] mx-auto ${DOT} bg-current`} />}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

/** One month with its head: the title between the two arrows, and under it the days, the months or the years. */
function Month({ grid, table, offset, months, control, value, min, max, locale, disabled, mode, header, previousLabel, nextLabel }: { grid: CalendarGridState; table: ReactElement; offset: number; months: number; header: boolean; previousLabel: string; nextLabel: string } & Omit<GlassCalendarMonthsProps, 'months' | 'onChoosing'>) {
  const [twelve, setTwelve] = useState<Twelve | null>(null)
  const left = useRef<Left | null>(null)
  const title = useRef<HTMLButtonElement>(null)
  const take = useRef(false)
  const month = numberOf(grid.month)
  const year = yearOf(grid.month)

  const years = twelve?.of === 'years'
  const least = years ? yearOf(min ?? '0001') : min ? numberOf(min) : 12
  const most = years ? yearOf(max ?? '9999') : max ? numberOf(max) : 9999 * 12 + 11
  const span = (n: number) => formatDate(`${pad(clamp(n, 1, 9999), 4)}-01-01`, locale, { year: 'numeric' })
  const name = !twelve ? grid.label : years ? `${span(twelve.first)} – ${span(twelve.first + 11)}` : span(twelve.first / 12)
  const place: Place = !twelve ? { far: 0, when: month } : { far: years ? 2 : 1, when: twelve.first }

  const open = (next: Twelve | null) => {
    take.current = next !== null
    setTwelve(next)
  }
  // The title goes out a step each time: the months of this year, twelve years with this one among them, and the days again.
  const further = () => open(!twelve ? { of: 'months', first: year * 12, on: month } : !years ? { of: 'years', first: Math.floor(twelve.on / 12) - 4, on: Math.floor(twelve.on / 12) } : null)
  const choose = (n: number) => {
    if (years) return open({ of: 'months', first: n * 12, on: clamp(n * 12 + (month % 12), min ? numberOf(min) : 0, max ? numberOf(max) : Infinity) })
    open(null)
    const next = monthAt(n)
    control.setMonth(addMonths(`${next}-01`, -offset).slice(0, 7))
    // The keys go on from the chosen day, if it is in this month, or from its first.
    control.focus([value ?? []].flat().find((date) => date.startsWith(next)) ?? `${next}-01`)
  }
  const step = (way: 1 | -1) => {
    if (!twelve) return null
    const label = way < 0 ? previousLabel : nextLabel
    const off = way < 0 ? twelve.first <= least : twelve.first + 11 >= most
    return (
      <GlassSoftButton variant="bare" iconOnly aria-label={label} aria-disabled={off || undefined} onClick={() => off || setTwelve(pageWith(twelve, clamp(twelve.on + way * 12, least, most)))} className={`justify-self-center ${way < 0 ? 'col-start-1' : 'col-start-3'}`}>
        <Glyph name={way < 0 ? 'chevron-left' : 'chevron-right'} />
      </GlassSoftButton>
    )
  }
  return (
    <div className="w-[calc(var(--week)+var(--day)*7)]">
      <div className={`mb-1 ${header ? 'grid' : 'hidden'} h-10 grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center`}>
        {twelve ? step(-1) : (
          offset === 0 && (
            <CalendarPrevious data-glass-pick="" aria-label={previousLabel} className={`${STEP} col-start-1`}>
              <Glyph name="chevron-left" />
            </CalendarPrevious>
          )
        )}
        <GlassSoftButton
          ref={title}
          variant="bare"
          aria-expanded={!!twelve}
          disabled={disabled}
          onClick={further}
          className="group/title col-start-2 row-start-1 gap-1! justify-self-center ps-3! pe-2! text-[15px]! tabular-nums not-disabled:opacity-100!"
        >
          {name}
          <Glyph name="chevron-down" className={`opacity-60 transition-[rotate,opacity] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/title:opacity-100 motion-reduce:transition-none ${twelve ? 'rotate-180' : ''}`} />
        </GlassSoftButton>
        {twelve ? step(1) : (
          // (One under the other on a phone, the first month has both arrows; side by side the last one has its own.)
          (offset === 0 || offset === months - 1) && (
            <CalendarNext data-glass-pick="" aria-label={nextLabel} className={`${STEP} col-start-3 row-start-1 ${months > 1 ? (offset === 0 ? 'sm:hidden' : 'max-sm:hidden') : ''}`}>
              <Glyph name="chevron-right" />
            </CalendarNext>
          )
        )}
      </div>
      <div className="relative isolate h-(--page)">
        <Page key={`${place.far} ${place.when}`} place={place} left={left}>
          {twelve ? (
            <Choices
              twelve={twelve}
              name={name}
              chosen={years ? year : month}
              least={least}
              most={most}
              locale={locale}
              take={take}
              onMove={(n) => setTwelve(pageWith(twelve, n))}
              onTake={choose}
              onBack={() => {
                open(null)
                title.current?.focus()
              }}
            />
          ) : (
            <Days grid={grid} table={table} mode={mode ?? 'single'} disabled={disabled} />
          )}
        </Page>
      </div>
    </div>
  )
}

// ── The parts and the whole ─────────────────────────────────────────────────

/** The first of the months shown, where nothing else says which: the one `day` is in, or earlier, so that `max` is in the last of them and not a month with nothing to choose. */
export function monthToOpen(day: string, months: number, min?: string, max?: string) {
  const latest = max ? addMonths(`${max.slice(0, 7)}-01`, 1 - months).slice(0, 7) : '9999-12'
  const month = day.slice(0, 7) < latest ? day.slice(0, 7) : latest
  return min && month < min.slice(0, 7) ? min.slice(0, 7) : month
}

export type GlassCalendarMonthsProps = {
  /** What is chosen, as the root around it has it. */
  value: CalendarValue
  /** The root's controller: the months behind the title turn the calendar with it. */
  control: Pick<CalendarController, 'setMonth' | 'focus'>
  /** The language of the names, the same as the root's (`usePageLocale` of glass-dates.ts). */
  locale: string
  /** The range as it is being chosen, on every move of the pointer or the focus, and `null` once it is over. */
  onChoosing?: (range: [string, string] | null) => void
  /** The title and the arrows over the days. Without them something of yours turns the months. Default `true`. */
  header?: boolean
} & Pick<CalendarOptions, 'mode' | 'months' | 'min' | 'max' | 'disabled'> &
  GlassCalendarLook

/** The months themselves, in UI SDK's Calendar or Date Picker: what the root is told of `mode`, `months`, `min`, `max` and `locale`, tell it too, and give that root `fixedWeeks`. */
export function GlassCalendarMonths({ value, mode = 'single', months = 1, onChoosing, marks, weekNumbers = false, header = true, weekLabel = (week) => `Week ${week}`, previousLabel = 'Previous', nextLabel = 'Next', ...rest }: GlassCalendarMonthsProps) {
  const dots = useMemo(() => {
    const map = new Map<string, GlassCalendarMark[]>()
    for (const mark of marks ?? []) map.set(mark.date, [...(map.get(mark.date) ?? []), mark])
    return map
  }, [marks])
  return (
    <Choice value={value} range={mode === 'range'} min={rest.min} max={rest.max} onChoosing={onChoosing} className={`relative flex w-fit flex-col gap-6 sm:flex-row ${weekNumbers ? '[--week:1.75rem]' : '[--week:0rem]'} ${SIZE}`}>
      {/* The titles are buttons: this is what is read out as the months go by. */}
      {header && <CalendarHeading className="sr-only" />}
      {Array.from({ length: months }, (_, offset) => (
        <CalendarGrid
          key={offset}
          offset={offset}
          className="relative block border-collapse"
          render={(props, grid) => <Month grid={grid} table={<table {...props} />} offset={offset} months={months} value={value} mode={mode} header={header} previousLabel={previousLabel} nextLabel={nextLabel} {...rest} />}
        >
          {(grid) => <Weeks grid={grid} mode={mode} locale={rest.locale} marks={dots} weekNumbers={weekNumbers} weekLabel={weekLabel} />}
        </CalendarGrid>
      ))}
    </Choice>
  )
}

export function GlassCalendar<Mode extends CalendarMode = 'single'>({
  mode,
  value,
  defaultValue,
  onValueChange,
  variant = 'glass',
  months = 1,
  marks,
  weekNumbers,
  header,
  weekLabel,
  previousLabel,
  nextLabel,
  locale: ownLocale,
  today: ownToday,
  controller,
  className = '',
  ...rest
}: GlassCalendarProps<Mode>) {
  const [own] = useState(createCalendarController)
  const control = controller ?? own
  const locale = usePageLocale(ownLocale)
  const now = useToday(rest.timeZone)
  const today = ownToday ?? now ?? undefined
  // The month it opens on is today's when nothing else says which. The server cannot know it: it lays out
  // an empty one of the same size, unseen, and the browser begins anew with the right one.
  const day = [value ?? defaultValue ?? []].flat()[0] ?? today
  const known = !!(rest.month ?? rest.defaultMonth ?? day)
  const options = { mode, value, defaultValue, onValueChange } as Pick<CalendarOptions, 'mode' | 'value' | 'defaultValue' | 'onValueChange'>
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[32px]'
  return (
    <Calendar
      key={known ? 'known' : 'unknown'}
      role="group"
      weekdayFormat={weekdaysOf(locale)}
      {...rest}
      {...options}
      defaultMonth={rest.month === undefined ? (rest.defaultMonth ?? monthToOpen(day ?? '2000-01-01', months, rest.min, rest.max)) : undefined}
      months={months}
      locale={locale}
      today={today}
      controller={control}
      fixedWeeks
      className={`w-fit ${known ? '' : 'invisible'} ${variant === 'glass' ? `group/glass p-3 ${corners}` : ''} ${className}`}
      render={variant === 'glass' ? <GlassCard {...SURFACE_CARD} /> : undefined}
    >
      {(state: CalendarState) => (
        <GlassCalendarMonths
          value={state.value}
          mode={state.mode}
          disabled={state.disabled}
          months={months}
          min={rest.min}
          max={rest.max}
          locale={locale}
          control={control}
          marks={marks}
          weekNumbers={weekNumbers}
          header={header}
          weekLabel={weekLabel}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
        />
      )}
    </Calendar>
  )
}

/** A page that turns the way time goes, and how a disc travels, for what shows days in another way (GlassEventCalendar). */
export { Page as CalendarPage, TRAVEL as CALENDAR_TRAVEL, type Left as CalendarLeft }
/** The twelve months of a year, and twelve years, for what chooses no day (GlassMonthPicker). */
export { Choices as CalendarChoices, monthAt, numberOf, pageWith, type Twelve }

export default GlassCalendar
