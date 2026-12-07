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
import { flushSync } from 'react-dom'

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
 * On a clock of twice twelve hours, a time typed as on one of twenty-four: 14:30 or 1430 is 02:30 PM, 00:30 is
 * 12:30 AM. (UI SDK's own typing takes the 4 of 14 for the hour, and four in the morning is what is sent.)
 * After a 2 it is already at the minutes, because no hour here has it for its first digit; that it was twenty-
 * something is said by a colon after two digits (21:), or by a fourth digit (2130), which with seconds is already
 * at those. `part` is an element in the field: a `ref`.
 */
export function readDayHours(part: HTMLElement | null) {
  const root = part?.closest('[role=group]')
  if (!root) return
  const field = (type: string) => root.querySelector<HTMLInputElement>(`input[data-type="${type}"]`)
  // Whether what is heard is what is written here, and not typed (by somebody, or by a test, whose keys are a script's too).
  let writing = false
  // (Each is taken, by a value that is yours to keep too, before the next one is written.)
  const send = (type: string, event: Event) => {
    writing = true
    try {
      flushSync(() => void field(type)?.dispatchEvent(event))
    } finally {
      writing = false
    }
  }
  const write = (type: string, data: string | null) => send(type, new InputEvent('beforeinput', { data, inputType: data ? 'insertText' : 'deleteContentForward', bubbles: true, cancelable: true }))
  // The digits typed one after the other since the hour was begun.
  let run = ''
  const turn = (event: Event, minute: string | null) => {
    event.preventDefault()
    const hour = Number(run.slice(0, 2))
    // (Its own keys and digits, so that all it does with them is done.)
    send('dayPeriod', new KeyboardEvent('keydown', { key: hour < 12 ? 'Home' : 'End', bubbles: true, cancelable: true }))
    write('hour', String(hour % 12 || 12).padStart(2, '0'))
    if (minute !== '') write('minute', minute)
    run = ''
  }
  const onType = (event: Event) => {
    const { data, inputType, isComposing, target } = event as InputEvent
    if (writing || isComposing || !inputType.startsWith('insert') || !(target instanceof HTMLInputElement)) return
    if (target.readOnly || !field('dayPeriod')) return
    const { type } = target.dataset
    const digit = /^\d$/.test(data ?? '')
    if (digit && type === 'hour') {
      // (One digit alone in it is one that waits for a second.)
      run = (target.value.length === 1 ? target.value : '') + data
      if (/^(1[3-9]|00)$/.test(run)) turn(event, '')
    } else if (digit && type === 'minute' && /^2\d?$/.test(run)) run += data
    // (In Korean the minutes are the last part, or the seconds.)
    else if (digit && (type === 'dayPeriod' || type === 'minute' || type === 'second') && /^2[0-3][0-5]$/.test(run)) turn(event, run[2] + data)
    else if (/^[:.\s]$/.test(data ?? '') && type === 'minute' && /^2[0-3]$/.test(run) && target.value.length === 1) turn(event, null)
    else run = ''
  }
  const onKey = ({ key }: KeyboardEvent) => {
    if (!writing && key.length > 1 && !/^(Shift|Unidentified|Process)$/.test(key)) run = ''
  }
  const onPress = () => {
    run = ''
  }
  const life = new AbortController()
  const { signal } = life
  // (In the capture phase: before UI SDK's own, which are on the inputs.)
  root.addEventListener('beforeinput', onType, { capture: true, signal })
  root.addEventListener('keydown', onKey as EventListener, { capture: true, signal })
  root.addEventListener('pointerdown', onPress, { capture: true, signal })
  return () => life.abort()
}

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
