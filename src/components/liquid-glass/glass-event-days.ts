'use client'

// The arithmetic of GlassEventCalendar, without a look: when an event is, which days it is on, how those
// that overlap stand side by side, which lane a long one takes in a week, and where one goes that is moved,
// stretched or drawn. It knows no element and no pointer.
//
// A time is what someone reads off their own wall, "2026-10-14T09:00": no Date and no time zone. Here it
// is one whole number, the minutes since a day long gone, and every day has 1440 of them, also the two in a
// year on which the clocks change: an event from 01:30 to 03:30 is two hours tall on each of them.
// Midnight is the first minute of a day. "24:00" is read as the 00:00 it is, and what ends there is not on
// the next day.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { addDays, dateFormatter, daysBetween, isISODate } from '@ui-sdk/react/date'

export const DAY = 1440
const ZERO = '1970-01-01'

/** From one minute to another, the last one not in it. `whole`: it is on days, not at a time. */
export type EventSpan = { from: number; to: number; whole: boolean }
/** Where a hand is: the first minute of a day, and the minute of that day (0–1440), or `null` where there are only days. */
export type EventPlace = { day: number; minute: number | null }
/** The part of an event that is on one day, in minutes of that day. */
export type EventPart = { from: number; to: number }
/** Where a part stands among those it overlaps: from which column, how many columns there are, and over how many it reaches. */
export type EventColumn = { column: number; columns: number; reach: number }
/** Where an event lies in a row of days: over which of them (`to` is not among them), and how far down. */
export type EventLane = { from: number; to: number; lane: number }

// ── Reading and writing ─────────────────────────────────────────────────────

export const startOf = (day: string) => daysBetween(ZERO, day) * DAY
export const dayAt = (at: number) => addDays(ZERO, Math.floor(at / DAY))
export const midnightOf = (at: number) => Math.floor(at / DAY) * DAY
const two = (n: number) => String(n).padStart(2, '0')
const timeAt = (at: number) => `${two(Math.floor((at - midnightOf(at)) / 60))}:${two((at - midnightOf(at)) % 60)}`
/** "2026-10-14T09:00". */
export const momentAt = (at: number) => `${dayAt(at)}T${timeAt(at)}`

/** The minute of the day in "09:30" (or "24:00"), and `null` where there is none. */
export function minuteOf(time: string | null | undefined) {
  const [, hours, minutes] = /^(\d{2}):(\d{2})/.exec(time ?? '') ?? []
  const minute = Number(hours) * 60 + Number(minutes)
  return hours && Number(minutes) < 60 && minute <= DAY ? minute : null
}

/** (What comes after the minutes is not read: seconds, and a "Z" or "+04:00", which would be a time zone.) */
function read(value: string | null | undefined) {
  const day = value?.slice(0, 10)
  if (!isISODate(day)) return null
  const minute = minuteOf(value?.slice(11))
  return { day: startOf(day), minute }
}

/**
 * When an event is. A start without a time is on whole days, and its end is the last of them. With a time
 * and no end it lasts an hour. One that ends before it starts has no length. `null` where the start is no date.
 */
export function spanOf({ start, end }: { start: string; end?: string }): EventSpan | null {
  const first = read(start)
  if (!first) return null
  const last = read(end)
  if (first.minute === null) return { from: first.day, to: Math.max(first.day, last?.day ?? 0) + DAY, whole: true }
  const from = first.day + first.minute
  // (An end that is only a day is the end of that day.)
  const to = last ? last.day + (last.minute ?? DAY) : from + 60
  return { from, to: Math.max(from, to), whole: false }
}

/** The two strings of an event. */
export const timesOf = ({ from, to, whole }: EventSpan) => (whole ? { start: dayAt(from), end: dayAt(to - DAY) } : { start: momentAt(from), end: momentAt(to) })

/** It has a lane over the hours, not a place among them: whole days, or a day and more. */
export const isLong = ({ from, to, whole }: EventSpan) => whole || to - from >= DAY

/** Whether it is on that day. (One without length is on the day it begins.) */
export const isOn = ({ from, to }: EventSpan, day: number) => from < day + DAY && (to > day || from === day)

/** The part of it that is on that day. */
export const partOn = ({ from, to }: EventSpan, day: number): EventPart => ({ from: Math.max(0, from - day), to: Math.min(DAY, to - day) })

/** What comes first in a day: by its start, then the longer one. */
export const byTime = (a: EventSpan, b: EventSpan) => a.from - b.from || b.to - a.to

// ── Side by side ────────────────────────────────────────────────────────────

/** The hours that show: those asked for, and as many whole ones more as it takes to hold every part. */
export function hoursFor(parts: EventPart[], from: number, to: number): [number, number] {
  const [low, high] = from < to ? [from, to] : [0, DAY]
  return [Math.min(low, ...parts.map((part) => Math.floor(part.from / 60) * 60)), Math.max(high, ...parts.map((part) => Math.min(DAY, Math.max(Math.ceil(part.to / 60) * 60, Math.floor(part.from / 60) * 60 + 60))))]
}

/** As it is drawn: at least `least` minutes tall, and inside the hours that show. */
export function drawnIn({ from, to }: EventPart, [low, high]: [number, number], least: number): EventPart {
  const top = Math.max(low, Math.min(from, high - least))
  return { from: top, to: Math.min(high, Math.max(to, top + least)) }
}

/**
 * Parts that overlap stand side by side, each in the first column that is free by then; all that hang
 * together have the same number of columns, and one with nothing beside it to its end reaches over them.
 * (Give the parts as they are drawn. The answers are in the order the parts came in.)
 */
export function columnsOf(parts: EventPart[]): EventColumn[] {
  const placed: EventColumn[] = []
  const order = parts.map((_, i) => i).sort((a, b) => parts[a].from - parts[b].from || parts[b].to - parts[a].to || a - b)
  const overlaps = (a: EventPart, b: EventPart) => a.from < b.to && b.from < a.to
  let group: number[] = []
  let ends: number[] = []
  const close = () => {
    for (const i of group) {
      const { column } = placed[i]
      const next = group.filter((other) => placed[other].column > column && overlaps(parts[i], parts[other])).map((other) => placed[other].column)
      placed[i] = { column, columns: ends.length, reach: Math.min(ends.length, ...next) - column }
    }
    group = []
    ends = []
  }
  for (const i of order) {
    if (parts[i].from >= Math.max(...ends)) close()
    const free = ends.findIndex((end) => end <= parts[i].from)
    const column = free < 0 ? ends.length : free
    ends[column] = parts[i].to
    placed[i] = { column, columns: 0, reach: 0 }
    group.push(i)
  }
  close()
  return placed
}

// ── One under another ───────────────────────────────────────────────────────

/**
 * The lanes of the events in a row of days: what begins first is highest, then what is longer, then whole
 * days, then the time; the `held` one is over all of them. Each has the highest lane that is free on all of
 * its days. `null` for one that is on none of them.
 */
export function lanesOf(spans: EventSpan[], day: number, days: number, held = -1): (EventLane | null)[] {
  const lanes = spans.map((span): EventLane | null => {
    if (!(isOn(span, day) || (span.from >= day && span.from < day + days * DAY))) return null
    const from = Math.max(0, Math.floor((span.from - day) / DAY))
    return { from, to: Math.max(from + 1, Math.min(days, Math.ceil((span.to - day) / DAY))), lane: 0 }
  })
  const order = lanes.flatMap((lane, i) => (lane ? i : []))
  const rank = (i: number) => (i === held ? 0 : 1)
  const at = (i: number) => lanes[i] as EventLane
  order.sort((a, b) => rank(a) - rank(b) || at(a).from - at(b).from || at(b).to - at(b).from - (at(a).to - at(a).from) || Number(spans[b].whole) - Number(spans[a].whole) || spans[a].from - spans[b].from || a - b)
  const taken: boolean[][] = []
  for (const i of order) {
    const { from, to } = at(i)
    let lane = 0
    while (taken[lane]?.slice(from, to).some(Boolean)) lane++
    taken[lane] ??= []
    for (let on = from; on < to; on++) taken[lane][on] = true
    at(i).lane = lane
  }
  return lanes
}

/** What there is room for: with `room` lanes, which events do not show, and how many of them each day has. (Where some do not, the last lane is for the words that say so.) */
export function hiddenIn(lanes: (EventLane | null)[], days: number, room: number) {
  const hidden = new Set(lanes.flatMap((lane, i) => (lane && lane.lane >= room ? i : [])))
  const more = Array.from({ length: days }, () => 0)
  for (let was = -1; was !== hidden.size; ) {
    was = hidden.size
    more.fill(0)
    for (const i of hidden) for (let on = (lanes[i] as EventLane).from; on < (lanes[i] as EventLane).to; on++) more[on]++
    lanes.forEach((lane, i) => lane && lane.lane === room - 1 && more.slice(lane.from, lane.to).some(Boolean) && hidden.add(i))
  }
  return { hidden, more }
}

// ── Moved, stretched, drawn ─────────────────────────────────────────────────

const snap = (at: number, step: number) => Math.round(at / step) * step
/** The time it had, for a hand that has hardly gone up or down (09:10 stays 09:10 on another day), else the nearest step. */
const near = (at: number, was: number, step: number) => (Math.abs(at - was) * 2 < step ? was : snap(at, step))

/** An event that was taken at one place and is held at another. The hours that show are `low` to `high`. */
export function carried(span: EventSpan, grab: EventPlace, to: EventPlace, step: number, [low, high]: [number, number] = [0, DAY]): EventSpan {
  const length = span.to - span.from
  if (to.minute === null || (isLong(span) && !span.whole)) {
    // Out of the hours into the days: it has no time any more.
    if (grab.minute !== null) return { from: to.day, to: to.day + Math.max(1, Math.ceil(length / DAY)) * DAY, whole: true }
    const by = to.day - grab.day
    return { ...span, from: span.from + by, to: span.to + by }
  }
  if (grab.minute === null) {
    // Down among the hours: it has an hour there.
    const from = to.day + Math.max(low, Math.min(high - step, Math.floor(to.minute / step) * step))
    return { from, to: Math.min(to.day + DAY, from + 60), whole: false }
  }
  const at = to.day + to.minute - (grab.day + grab.minute - span.from)
  let from = near(at, span.from + snap(at - span.from, DAY), step)
  // Held by the day it begins on, it begins on the day the hand is on: a step before its end at the latest, or when it did (23:50).
  if (midnightOf(span.from) === grab.day) from = Math.max(to.day + low, Math.min(to.day + Math.max(high - step, span.from - grab.day), from))
  return { from, to: from + length, whole: false }
}

/** The same event with its end taken elsewhere. It keeps one step, or one day, at least. */
export function stretched(span: EventSpan, to: EventPlace, step: number): EventSpan {
  // (An end at midnight is that of the day before.)
  const last = to.minute === null ? to.day + (span.whole ? DAY : ((((span.to - 1) % DAY) + DAY) % DAY) + 1) : near(to.day + to.minute, span.to, step)
  return { ...span, to: Math.max(last, span.whole ? midnightOf(span.from) + DAY : span.from + step) }
}

/** A new one, from the place that was pressed to the one the hand is at, before it or after it. */
export function drawnFrom(press: EventPlace, to: EventPlace, step: number): EventSpan {
  if (press.minute === null || to.minute === null) return { from: Math.min(press.day, to.day), to: Math.max(press.day, to.day) + DAY, whole: true }
  const first = Math.min(DAY - step, Math.floor(press.minute / step) * step)
  const last = snap(to.minute, step)
  return { from: press.day + Math.min(first, last), to: press.day + Math.max(first + step, last), whole: false }
}

/** A new one at a place that was only pressed: the day, or an hour from the half hour before. */
export function pressedAt({ day, minute }: EventPlace): EventSpan {
  if (minute === null) return { from: day, to: day + DAY, whole: true }
  const from = day + Math.min(DAY - 30, Math.floor(minute / 30) * 30)
  return { from, to: Math.min(day + DAY, from + 60), whole: false }
}

/** One press of an arrow key on an event that is held: by days, or to the next step of the clock; `end` moves its end alone. */
export function nudged(span: EventSpan, by: { days?: number; steps?: number; end?: boolean }, step: number): EventSpan {
  const { days = 0, steps = 0, end = false } = by
  const to = (at: number) => at + days * DAY + (steps > 0 ? step * (Math.floor(at / step) + 1) - at : steps < 0 ? step * (Math.ceil(at / step) - 1) - at : 0)
  if (end) return { ...span, to: Math.max(to(span.to), span.from + (span.whole ? DAY : Math.min(step, span.to - span.from || step))) }
  return { ...span, from: to(span.from), to: to(span.from) + span.to - span.from }
}

// ── The keys ────────────────────────────────────────────────────────────────

/** The places of a day the arrow keys go through, from its morning on: its parts (`part` is which), and the half hours nothing is on. */
export function stopsIn(parts: EventPart[], [low, high]: [number, number], free: boolean): { at: number; part?: number }[] {
  const stops: { at: number; part?: number }[] = parts.map(({ from }, part) => ({ at: from, part }))
  if (free) for (let at = Math.ceil(low / 30) * 30; at + 30 <= high; at += 30) if (!parts.some(({ from, to }) => from < at + 30 && at < Math.max(to, from + 1))) stops.push({ at })
  return stops.sort((a, b) => a.at - b.at || (a.part ?? 0) - (b.part ?? 0))
}

// ── In words ────────────────────────────────────────────────────────────────

/** The clock of a language, or the 12 or 24 hours you ask for: a time ("09:30", "9:30 AM"), the same without its half of the day ("9:30"), a whole hour ("09:00", "9 AM"), and from one to another. */
export function clockOf(locale: string, hourCycle?: 12 | 24) {
  const cycle = hourCycle && ({ hourCycle: hourCycle === 12 ? 'h12' : 'h23' } as const)
  const twelve = /h1[12]/.test(dateFormatter(locale, { hour: 'numeric', ...cycle }).resolvedOptions().hourCycle ?? '')
  const full = dateFormatter(locale, { hour: twelve ? 'numeric' : '2-digit', minute: '2-digit', ...cycle })
  const short = twelve ? dateFormatter(locale, { hour: 'numeric', ...cycle }) : full
  // (The spaces of a server and of a browser are not the same ones.)
  const words = (text: string) => text.replace(/[\s\u2009\u202f]/g, ' ')
  const on = (minute: number) => Date.UTC(2001, 0, 1, 0, minute)
  return {
    time: (minute: number) => words(full.format(on(minute))),
    bare: (minute: number) => words(full.formatToParts(on(minute)).map((part) => (part.type === 'dayPeriod' ? '' : part.value)).join('')).trim(),
    hour: (minute: number) => words((minute % 60 ? full : short).format(on(minute))),
    // (Past midnight `formatRange` would write the two days as well.)
    range: (from: number, to: number) => (from === to ? words(full.format(on(from))) : from < to && to < DAY ? words(full.formatRange(on(from), on(to))) : `${words(full.format(on(from)))} – ${words(full.format(on(to)))}`),
  }
}
