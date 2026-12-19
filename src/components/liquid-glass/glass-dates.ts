'use client'

// What the kit's date components share. A day is a plain string, "2026-10-16", and a day with a time
// "2026-10-16T09:00": what someone reads off their own wall. There is no Date in it and no time zone, so
// nothing moves by a day between a server and a browser, or on the night the clocks change.
// The arithmetic is UI SDK's and is not written again here: addDays, addMonths, daysBetween, startOfWeek,
// firstDayOfWeek, monthGrid, formatDate… of `@ui-sdk/react/date` all take and give such strings, know the
// leap years, and take a locale. Here is what a component needs besides: the language of the page, the day
// it is, the number of a week, and the two halves of a day with a time.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { addDays, daysBetween, startOfWeek, todayDate, weekdayNames } from '@ui-sdk/react/date'
import { useSyncExternalStore } from 'react'

const onPageLang = (change: () => void) => {
  const watch = new MutationObserver(change)
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
  return () => watch.disconnect()
}
/** The language to write dates in: yours, else the page's (`<html lang>`, followed as it changes), else the browser's. English on the server and while hydrating. */
export function usePageLocale(locale?: string): string {
  return useSyncExternalStore(
    onPageLang,
    // (`en_US` is what some pages say, and no language to the browser: it throws at it.)
    () => (locale ?? (document.documentElement.lang || navigator.language)).replaceAll('_', '-'),
    () => (locale ?? 'en-US').replaceAll('_', '-'),
  )
}

const onReturn = (change: () => void) => {
  document.addEventListener('visibilitychange', change)
  return () => document.removeEventListener('visibilitychange', change)
}
/** Today, looked at again when the visitor comes back to the page. `null` on the server and while hydrating: its clock may be a day behind, and a page built last month a month. */
export function useToday(timeZone?: string): string | null {
  return useSyncExternalStore(
    onReturn,
    () => todayDate(timeZone),
    () => null,
  )
}

/** The ISO number of the week a day is in: weeks begin on Monday, and belong to the year their Thursday is in. */
export function weekNumber(date: string): number {
  const thursday = addDays(startOfWeek(date, 1), 3)
  return Math.floor(daysBetween(`${thursday.slice(0, 4)}-01-01`, thursday) / 7) + 1
}

/** How the names of the days stand over their columns: short, or by their letter where the short ones are whole words (Arabic, Persian, Thai). A column holds six letters. */
export const weekdaysOf = (locale: string) => (weekdayNames(locale, 'short', 0).some((name) => name.length > 6) ? ('narrow' as const) : ('short' as const))

/**
 * A year typed as two digits, 27, reaches us as the year 27 (`0027-01-05`), and 2027 is meant: from 79 years
 * back to 20 ahead, as UI SDK reads a pasted date; or the hundred years before or after those, where only
 * they lie within `min` and `max` (a birthday in 30 is 1930).
 */
export function inFullYear(date: string, min?: string, max?: string): string {
  const typed = Number(date.slice(0, 4))
  if (typed > 99) return date
  const last = new Date().getFullYear() + 20
  const [from, to] = [min, max].map((end) => (end ? Number(end.slice(0, 4)) : null))
  let year = last - ((((last - typed) % 100) + 100) % 100)
  if (to && year > to && year - 100 >= (from ?? 0)) year -= 100
  // (A year that was only meant to be a little later is to be told so, and not sent a hundred years on.)
  else if (from && year < from && year + 100 <= last + 40 && year + 100 <= (to ?? Infinity)) year += 100
  return `${year}${date.slice(4)}`
}

/** The day of "2026-10-16T09:00". */
export const dayOf = (value: string | null | undefined) => value?.slice(0, 10) || null
/** Its time, "09:00" (without the seconds, if it has them). */
export const timeOf = (value: string | null | undefined) => value?.slice(11, 16) || null
