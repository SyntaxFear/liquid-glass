'use client'

// What the clocks of the kit share (GlassAnalogClock, GlassFlipClock): what time it is, and what a clock on
// the wall of a place shows at that moment. No look, no element.
//
// It goes by the clock and never counts by itself: a tab in the background or a phone that slept is right
// once it is seen again. Every time comes from the browser's own time zones at that very moment, so the
// nights on which a place changes its clocks are right too.
// COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useMemo, useRef, useSyncExternalStore, type RefObject } from 'react'

const MINUTE = 60_000

// ── The time it is ──────────────────────────────────────────────────────────

const clocks = new Set<() => void>()
let timer = 0
/** Every clock of the page looks at the time as a second begins, by one timer. (Not at the next minute: timers stand still while a machine sleeps, and one set for it would come late by as much.) */
const tick = () => {
  clearTimeout(timer)
  if (!clocks.size || document.hidden) return
  timer = window.setTimeout(tick, 1005 - (Date.now() % 1000))
  clocks.forEach((look) => look())
}
const onSecond = (look: () => void) => {
  if (!clocks.size) document.addEventListener('visibilitychange', tick)
  clocks.add(look)
  if (clocks.size === 1) tick()
  return () => {
    clocks.delete(look)
    if (clocks.size) return
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', tick)
  }
}
const never = () => () => {}

/** Now, in whole minutes or, with `seconds` and while `root` is in view, whole seconds. `null` on the server, while hydrating, and for a clock that `stands`. */
export function useNow(seconds: boolean, stands: boolean, root: RefObject<Element | null>) {
  const away = useRef(false)
  const hear = useCallback(
    (look: () => void) => {
      const stop = onSecond(look)
      const watch = new IntersectionObserver((entries) => {
        away.current = !entries.at(-1)!.isIntersecting
        look()
      })
      if (root.current) watch.observe(root.current)
      return () => {
        stop()
        watch.disconnect()
      }
    },
    [root],
  )
  return useSyncExternalStore(
    stands ? never : hear,
    () => {
      const step = seconds && !away.current ? 1000 : MINUTE
      return stands ? null : Math.floor(Date.now() / step) * step
    },
    () => null,
  )
}

/** The visitor's own time zone. `null` on the server and while hydrating. */
export const useOwnZone = () =>
  useSyncExternalStore(
    never,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => null,
  )

// ── What a clock shows ──────────────────────────────────────────────────────

/** A formatter, or `null` where the browser does not know the time zone (it throws at one). */
export const formatter = (locale: string, options: Intl.DateTimeFormatOptions) => {
  try {
    return new Intl.DateTimeFormat(locale, options)
  } catch {
    return null
  }
}
/** A time in its parts. (Some languages set a narrow space round the half of the day, a server's another than the browser's, and a screen reader may read it as nothing: here it is a plain one.) */
export const partsOf = (face: Intl.DateTimeFormat, at: number) => face.formatToParts(at).map((part) => ({ ...part, value: part.value.replace(/\s/g, ' ') }))
const walls = new Map<string, Intl.DateTimeFormat | null>()
/** What the clock on the wall shows there, in ms, as if it were UTC: two of these can be taken from each other. `null` for a zone that is none. */
export const wallOf = (timeZone: string, at: number) => {
  let wall = walls.get(timeZone)
  if (wall === undefined) walls.set(timeZone, (wall = formatter('en-US-u-ca-gregory-nu-latn', { timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })))
  if (!wall) return null
  const is = Object.fromEntries(wall.formatToParts(at).map((part) => [part.type, +part.value]))
  return Date.UTC(is.year, is.month - 1, is.day, is.hour, is.minute, is.second)
}

export type ClockTime = {
  /** The moment, in ms. */
  at: number
  /** What the clock on the wall shows there (`wallOf`). */
  wall: number
  /** The time as the language writes it, in parts and whole. */
  parts: Intl.DateTimeFormatPart[]
  text: string
}
export type ClockOptions = {
  /** The moment, where it is not now. */
  at?: Date | number | string
  timeZone?: string
  seconds: boolean
  hour12?: boolean
  locale: string
  root: RefObject<Element | null>
}
/** What a clock shows: `null` while that is not known yet (on the server), `undefined` where there is none, for a zone or a moment that is none. */
export function useClock({ at, timeZone: ownZone, seconds, hour12, locale, root }: ClockOptions): ClockTime | null | undefined {
  const now = useNow(seconds, at !== undefined, root)
  const own = useOwnZone()
  const timeZone = ownZone ?? own
  const face = useMemo(
    () => timeZone && formatter(locale, { timeZone, hour: 'numeric', minute: '2-digit', second: seconds ? '2-digit' : undefined, hourCycle: hour12 === undefined ? undefined : hour12 ? 'h12' : 'h23' }),
    [locale, timeZone, seconds, hour12],
  )
  const moment = at === undefined ? now : new Date(at).getTime()
  if (moment === null || !timeZone) return null
  const wall = Number.isNaN(moment) || !face ? null : wallOf(timeZone, moment)
  if (wall === null || !face) return undefined
  const parts = partsOf(face, moment)
  return { at: moment, wall, parts, text: parts.map((part) => part.value).join('') }
}
