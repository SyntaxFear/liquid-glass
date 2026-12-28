'use client'

// GlassWorldClock — what time it is in several places at once.
//
//   | ☀  Lisbon                 9:41 AM |      the sun from six to six, the moon for the rest
//   |    Today, same time               |
//   |    ────────────────────────────── |
//   | ☾  Tokyo                  5:41 PM |      the day there, and how far it is from here
//   |    Today, +8h                     |
//
//   <GlassWorldClock cities={[{ timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo', name: 'Office' }]} />
//   <GlassWorldClock at={meeting} home="Europe/Lisbon" cities={cities} />     // a time of yours, not now: each has its day of the week
//
// The rows are GlassItems and the digits GlassCounter's drums, which turn the shorter way round. Every
// time, its day and its distance come from the browser's own time zones at that very moment, so the weeks
// in which one place has changed its clocks and another has not are right too. A zone the browser does not
// know shows a dash.
//
// It goes by the clock: a tab in the background or a phone that slept is right once it is seen again. The
// server does not know the time, nor where you are: until the page is awake their places are kept free.
// With `at` and `home` they are there from the start.
//
// Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion the digits are simply the new ones. Without
// WebGL2 the pane is a frosted one. COPY VERBATIM. MIT, see LICENSE.

import { useMemo, useSyncExternalStore } from 'react'

import { Icon } from './controls/Icon'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassItem, GlassItemGroup, type GlassItemGroupProps } from './glass-item'
import { Glyph } from './glass-parts'

export type GlassWorldClockCity = {
  /** Where its clock is: an IANA name, `Asia/Tokyo`. */
  timeZone: string
  /** What it is called. Default: the city in `timeZone`. */
  name?: string
}

export type GlassWorldClockProps = {
  /** The places, in the order they stand in. */
  cities: readonly GlassWorldClockCity[]
  /** The moment they show, where that is not now: a Date, its milliseconds, or a string with its zone (`2026-10-16T09:00Z`). */
  at?: Date | number | string
  /** The time zone the others are measured from. Default: the visitor's own. */
  home?: string
  /** Whether the seconds are shown. Default `false`. */
  seconds?: boolean
  /** Twelve hours twice (`true`) or twenty-four. Default: as the language has it. */
  hour12?: boolean
  /** Runs when somebody takes a place off the list: then each row has a menu, and on a touch screen a swipe, for it. Give `cities` back without it. */
  onRemove?: (city: GlassWorldClockCity) => void
  /** Default `'Remove'`. */
  removeLabel?: string
  /** What a screen reader says for the menu's button, before the name. Default `'More'`. */
  moreLabel?: string
  /** What stands at a place whose clock shows the same. Default `'same time'`. */
  sameLabel?: string
  /** What stands there without any place. Default `'No places yet'`. */
  emptyLabel?: string
  /** Rows of 48, 56 or 64 px, with a time of 17, 20 or 24 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `panel` (default): on a pane of its own. `bare`: nothing under it, for a GlassCard or a panel of yours. */
  variant?: 'panel' | 'bare'
  /** The language of the times and the days. Default: the page's. */
  locale?: string
  /** On the list: its width (that of its place by default), its corners. */
  className?: string
} & Omit<GlassItemGroupProps, 'children' | 'variant' | 'size' | 'className'>

const TIME = { sm: 'text-[17px]', md: 'text-xl', lg: 'text-2xl' } as const
const PERIOD = { sm: 'text-xs', md: 'text-[13px]', lg: 'text-sm' } as const
const MINUTE = 60000
const DAY = 86400000

// ── The clock ───────────────────────────────────────────────────────────────

/** Looks at the clock as each second begins, and when the page is seen again. (Timers stand still while a machine sleeps: one set for the next minute would come late by as much.) */
const onSecond = (look: () => void) => {
  let timer = 0
  const next = () => {
    timer = window.setTimeout(() => {
      look()
      next()
    }, 1005 - (Date.now() % 1000))
  }
  next()
  document.addEventListener('visibilitychange', look)
  return () => {
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', look)
  }
}
const never = () => () => {}
/** This minute, or this second. `null` on the server and while hydrating. */
const useNow = (step: number, stands: boolean) =>
  useSyncExternalStore(
    stands ? never : onSecond,
    () => (stands ? null : Math.floor(Date.now() / step) * step),
    () => null,
  )
const useOwnZone = () =>
  useSyncExternalStore(
    never,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => null,
  )

// ── The zones ───────────────────────────────────────────────────────────────

/** A formatter of a zone, or `null` where the browser has no such zone (it throws at one). */
const formatter = (locale: string, options: Intl.DateTimeFormatOptions) => {
  try {
    return new Intl.DateTimeFormat(locale, options)
  } catch {
    return null
  }
}
const walls = new Map<string, Intl.DateTimeFormat | null>()
/** What the clock on the wall shows there, as if it were UTC: two of these can be taken from each other. */
const wallOf = (timeZone: string, at: number) => {
  let wall = walls.get(timeZone)
  if (wall === undefined) walls.set(timeZone, (wall = formatter('en-US-u-ca-gregory-nu-latn', { timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' })))
  if (!wall) return null
  const is = Object.fromEntries(wall.formatToParts(at).map((part) => [part.type, +part.value]))
  return Date.UTC(is.year, is.month - 1, is.day, is.hour, is.minute)
}
/** `America/Argentina/Buenos_Aires`: Buenos Aires. */
const cityOf = (timeZone: string) => timeZone.slice(timeZone.lastIndexOf('/') + 1).replaceAll('_', ' ')

/** How a language writes the day there and the way to it. */
function wordsOf(locale: string) {
  const days = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  const weekdays = new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' })
  const first = (text: string) => text.replace(/^./u, (letter) => letter.toLocaleUpperCase(locale))
  const unit = (n: number, of: 'hour' | 'minute', long: boolean, signed: boolean) => new Intl.NumberFormat(locale, { style: 'unit', unit: of, unitDisplay: long ? 'long' : 'narrow', signDisplay: signed ? 'always' : 'never' }).format(n)
  const lists = [false, true].map((long) => new Intl.ListFormat(locale, { type: 'unit', style: long ? 'long' : 'narrow' }))
  // (Between the first two of three: between two of two some languages say "and".)
  const comma = new Intl.ListFormat(locale, { type: 'unit', style: 'short' }).formatToParts(['1', '2', '3'])[1].value.replace(/\p{L}/gu, '')
  return {
    /** What the language puts between the day and the way there. */
    comma,
    day: (n: number) => first(days.format(n, 'day')),
    weekday: (wall: number) => first(weekdays.format(wall)),
    /** +5h 30m, or in whole words. */
    away: (minutes: number, long: boolean) => {
      const [h, m] = [Math.trunc(minutes / 60), minutes % 60]
      // (It goes to the next line whole.)
      return lists[+long].format([h ? unit(h, 'hour', long, true) : '', m ? unit(m, 'minute', long, !h) : ''].filter(Boolean)).replaceAll(' ', '\u00a0')
    },
  }
}

export function GlassWorldClock({
  cities,
  at,
  home: ownHome,
  seconds = false,
  hour12,
  onRemove,
  removeLabel = 'Remove',
  moreLabel,
  sameLabel = 'same time',
  emptyLabel = 'No places yet',
  size = 'md',
  variant = 'panel',
  locale: ownLocale,
  className = '',
  ...rest
}: GlassWorldClockProps) {
  const locale = usePageLocale(ownLocale)
  const words = useMemo(() => wordsOf(locale), [locale])
  const now = useNow(seconds ? 1000 : MINUTE, at !== undefined)
  const zone = useOwnZone()
  const home = ownHome ?? zone
  const moment = at === undefined ? now : new Date(at).getTime()
  const seen = new Map<string, number>()

  return (
    <GlassItemGroup size={size} variant={variant} className={className} {...rest}>
      {cities.length === 0 && <GlassItem title={<span className="font-normal opacity-70">{emptyLabel}</span>} />}
      {cities.map((city) => {
        const name = city.name ?? cityOf(city.timeZone)
        // (Two places may share a zone, and a list may have one twice.)
        const one = `${city.timeZone} ${name}`
        const nth = (seen.get(one) ?? 0) + 1
        seen.set(one, nth)
        return (
          <GlassItem
            key={`${one} ${nth}`}
            title={name}
            {...rowOf(city.timeZone)}
            moreLabel={moreLabel}
            swipeActions={onRemove && [{ label: removeLabel, icon: <Glyph name="trash" />, tone: 'red', onSelect: () => onRemove(city) }]}
          />
        )
      })}
    </GlassItemGroup>
  )

  /** The mark, the line and the time of a place. */
  function rowOf(timeZone: string) {
    const known = moment === null || moment === moment
    const there = moment !== null && known ? wallOf(timeZone, moment) : null
    const here = moment !== null && known && home ? wallOf(home, moment) : null
    const face = there === null ? null : formatter(locale, { timeZone, hour: 'numeric', minute: '2-digit', second: seconds ? '2-digit' : undefined, hourCycle: hour12 === undefined ? undefined : hour12 ? 'h12' : 'h23' })
    const media = <span className="grid size-5 place-items-center opacity-60">{there !== null && <Icon name={isDay(there) ? 'sun' : 'moon'} size={18} />}</span>
    if (!face || moment === null || there === null) {
      // (Nothing is known yet, or never will be: the row is as tall as it will be.)
      const none = moment !== null
      return { media, description: '\u00a0', actions: <span className={`${TIME[size]} font-semibold tabular-nums ${none ? 'opacity-40' : 'invisible'}`}>{none ? '–' : seconds ? '00:00:00' : '00:00'}</span> }
    }
    // Now it is today there, or tomorrow; for a moment of yours, which may be next week, it is a day of the week.
    const day = at !== undefined ? words.weekday(there) : here === null ? '' : words.day(Math.floor(there / DAY) - Math.floor(here / DAY))
    const minutes = here === null ? null : Math.round((there - here) / MINUTE)
    const parts = face.formatToParts(moment)
    // The half of the day stands beside the digits, on the side the language has it.
    const half = parts.findIndex((part) => part.type === 'dayPeriod')
    const digits = parts.filter((part, i) => part.type !== 'dayPeriod' && !(part.type === 'literal' && (i === half - 1 || i === half + 1) && !part.value.trim()))
    const text = digits.map((part) => part.value).join('')
    const period = half >= 0 && <span className={`${PERIOD[size]} font-medium opacity-70`}>{parts[half].value}</span>
    return {
      media,
      description:
        minutes === null ? (
          day || '\u00a0'
        ) : minutes === 0 ? (
          day + words.comma + sameLabel
        ) : (
          <>
            <span aria-hidden dir="auto">
              {day + words.comma}
              <span dir="ltr">{words.away(minutes, false)}</span>
            </span>
            <span className="sr-only fixed!">{day + words.comma + words.away(minutes, true)}</span>
          </>
        ),
      actions: (
        <time dateTime={new Date(moment).toISOString()} className="flex items-baseline gap-1 whitespace-nowrap">
          <span aria-hidden className="contents">
            {half === 0 && period}
            <GlassCounter value={moment} text={text} follow="near" className={`${TIME[size]} font-semibold tabular-nums`} />
            {half > 0 && period}
          </span>
          <span className="sr-only fixed!">{parts.map((part) => part.value).join('').replace(/\s/g, ' ')}</span>
        </time>
      ),
    }
  }
}
/** From six to six. (When the sun really rises there is not something a time zone knows.) */
const isDay = (wall: number) => {
  const hour = new Date(wall).getUTCHours()
  return hour >= 6 && hour < 18
}

export default GlassWorldClock
