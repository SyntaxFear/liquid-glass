'use client'

// A moment as people say it: now, 3 hours ago, yesterday, 4 December. In the language of the page, and it
// keeps up as time goes by; the whole date is in a tooltip. GlassTimeline, GlassCommentThread and
// GlassActivityFeed say their times with it.
//
//   const [tips] = useState(createTooltipController)
//   <GlassAgo time="2026-12-24T06:30" tips={tips} />
//   <GlassTooltipShared controller={tips} />               one tooltip for all of a list
//
// The server says the date alone: it knows neither the visitor's clock nor their zone.
// Needs @ui-sdk/core and @ui-sdk/react. COPY VERBATIM. MIT, see LICENSE.

import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { useMemo, useSyncExternalStore } from 'react'

import { usePageLocale } from './glass-dates'
import type { createTooltipController } from './glass-tooltip'

/** An ISO string (`2026-12-24T06:30`, or with its zone, or a day alone), milliseconds or a Date. */
export type GlassMoment = string | number | Date

const beat = (change: () => void) => {
  const timer = setInterval(change, 15_000)
  document.addEventListener('visibilitychange', change)
  return () => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', change)
  }
}
/** The minute it is, as it goes by. `null` on the server and while hydrating: its clock and its zone are not the visitor's. */
export const useMinute = () => useSyncExternalStore(beat, () => Math.floor(Date.now() / 6e4), () => null)

const MINUTE = 6e4
export const DAY = 864e5
/** What a clock on the wall says at a moment, as if it hung in Greenwich: with days and hours made like this there is no zone left to mind. */
const wallOf = (at: number) => at - new Date(at).getTimezoneOffset() * MINUTE
export const dayOf = (wall: number) => Math.floor(wall / DAY)

export type When = { /** The moment. */ at: number; wall: number; /** A day, with no hour. */ whole: boolean; iso: string }
/** `here`: in the visitor's zone. (On the server a moment is told as Greenwich has it; a time written with no zone is the same everywhere.) */
export function readTime(time: GlassMoment | undefined | null, here: boolean): When | null {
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

export function useWords(locale: string) {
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

export type GlassAgoProps = {
  /** When it was. What cannot be read as a time is shown as it stands. */
  time: GlassMoment
  /** The tooltip that says the whole date: one for a list, on a GlassTooltipShared. */
  tips: ReturnType<typeof createTooltipController>
  /** The hour alone, under a heading that says the day. Default false. */
  hour?: boolean
  /** The language. Default: the page's. */
  locale?: string
  className?: string
}

export function GlassAgo({ time, tips, hour = false, locale: ownLocale, className }: GlassAgoProps) {
  const locale = usePageLocale(ownLocale)
  const now = useMinute()
  const words = useWords(locale)
  const when = readTime(time, now !== null)
  if (!when) return typeof time === 'string' ? <span className={className}>{time}</span> : null
  const said = hour ? words.clock(when) : words.ago(when, now)
  // (A day alone has no hour.)
  if (!said) return null
  return (
    <TooltipTrigger
      controller={tips}
      payload={words.exact(when)}
      render={({ type: _, children: __, 'aria-describedby': ___, ...props }) => (
        // (The clock of the page and the server's: the words are put right as it wakes. The label is for UI SDK, which finds no name in a `<time>` and would warn you. It names no tooltip as its description: that is on the page only while it shows.)
        <time suppressHydrationWarning aria-label={said} {...(props as object)} dateTime={when.iso} className={`[unicode-bidi:isolate] ${className ?? ''}`}>
          {said}
        </time>
      )}
    />
  )
}
