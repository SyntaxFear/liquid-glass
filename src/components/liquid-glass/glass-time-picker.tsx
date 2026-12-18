'use client'

// GlassTimePicker — a time in a form: typed into its parts, or chosen from the list that swells out of
// the field.
//
//   Pick-up                                Pick-up
//   ( 09 : 30  AM    [◷] )                 ( 09 : 30  AM    [◷] )
//   (  09:00 AM          )                 (  08   20   [AM] )
//   ( [09:30 AM]       ✓ )                 ( [09]  25    PM  )      `variant="columns"`: any minute, part by part
//   (  10:00 AM          )                 (  10  [30]       )
//
//   <GlassTimePicker aria-label="Pick-up" name="pickup" min="09:00" max="18:00" step={15} />
//   <GlassTimePicker variant="columns" presets={[{ label: 'Now', value: (now) => now }]} />
//
// The value is a plain string on a 24 hour clock, "14:30", or "14:30:15" with `withSeconds`: what the
// form gets under `name`, whichever clock the field shows. That one is the language's: 12 or 24 hours,
// and its own words for AM and PM. The list has a time every `step` minutes from `min` to `max`, and opens
// with the chosen one in its middle, or the first that is still to come today. Any time can be typed.
// A GlassField around it gives it a label, and the message when a time is missing, half typed or out of
// `min` and `max`. GlassDateReel with `mode="time"` is wheels, for a near time on a phone; a time that
// belongs to a day is GlassDatePicker's `withTime`.
// UI SDK owns the behaviour (Time Input: the typed parts, the form, the checks; Popover: what opens and
// its focus; Listbox: the rows, the keys; ARIA); the kit's engine owns the material: the field is a
// GlassInputGroup, and the list one body with it, as Select's is. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted field and a plain frosted list.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Field, useFieldControl } from '@ui-sdk/react/field'
import { Listbox, ListboxItem, createListboxController } from '@ui-sdk/react/listbox'
import { Popover, PopoverContent, PopoverTrigger, createPopoverController } from '@ui-sdk/react/popover'
import { TimeInput, createTimeInputController } from '@ui-sdk/react/time-input'
import { useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type HTMLAttributes, type KeyboardEvent, type ReactNode, type RefObject } from 'react'

import type { GlassTempo } from './engine'
import { useReset } from './controls/shared'
import { DateSegments, PANE, SEGMENTS, tellOf, toNearest, turn } from './glass-date-picker'
import { usePageLocale } from './glass-dates'
import { LIST_ROW, ListCheck, placed } from './glass-field-list'
import type { GlassInputSize } from './glass-input'
import { GlassInputGroup, GlassInputGroupButton } from './glass-input-group'
import { glide } from './glass-listbox'
import { FOCUS_INSIDE, Glyph, LINE, LIST_SURFACE, OPENED_ROOM, PICKED, upTo, useGoesAlong, useValue } from './glass-parts'
import { GlassPopupContext, GlassPopupSurface, useGlassPopup } from './glass-popup'
import { GlassSoftButton } from './glass-soft-button'
import type { GlassSurface } from './glass-surface'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

/** A press that chooses at once: `value` is a time, or says one from the time it is. */
export type GlassTimePreset = { label: ReactNode; value: string | ((now: string) => string) }

export type GlassTimePickerProps = {
  /** The time on a 24 hour clock, `"14:30"`, or `"14:30:15"` with `withSeconds`. `null` is none. Pass it to control the picker. */
  value?: string | null
  /** What it starts with when it keeps its own value, and goes back to when its form resets. */
  defaultValue?: string | null
  /** Runs with the new value: a time that is whole, or `null` while there is none. */
  onValueChange?: (value: string | null) => void
  /** What opens: a `list` of times, or `columns` of hours and minutes, for any time. Default `list`. */
  variant?: 'list' | 'columns'
  /** The minutes from one row to the next. Default 30 in a list, 5 in columns. */
  step?: number
  /** The earliest time, `"09:00"`. The list begins with it. */
  min?: string
  /** The latest time. It comes after `min`: a range cannot go over midnight. */
  max?: string
  /** Also seconds: typed, and in a column of their own, five apart. Default `false`. */
  withSeconds?: boolean
  /** A 12 or 24 hour clock. Default: the language's. */
  hourCycle?: 12 | 24
  /** Buttons over the list that choose a time at once. */
  presets?: GlassTimePreset[]
  /** 32, 40 or 48 px tall, as GlassInput. Default `md`. */
  size?: GlassInputSize
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** The form gets the value under this name. Default: the name of the GlassField around it. */
  name?: string
  form?: string
  /** The accessible name of the list and, with the chosen time after it, of the button that opens it. Default `'Choose a time'`. */
  chooseLabel?: string
  /** The button that takes the time away. There is none where one is `required`. Default `'Clear'`. */
  clearLabel?: ReactNode
  /** The accessible name of the column of hours. Default `'Hour'`. */
  hourLabel?: string
  /** The same of the minutes. Default `'Minute'`. */
  minuteLabel?: string
  /** The same of the seconds. Default `'Second'`. */
  secondLabel?: string
  /** The same of the two halves of a 12 hour day. Default `'AM/PM'`. */
  periodLabel?: string
  /** Whether the list is open. Pass it to control it. */
  open?: boolean
  /** Whether it starts open. Default `false`. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** The language whose clock it shows. Default: the page's. */
  locale?: string
  /** Which glass the field is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `quick`: it opens in 250 ms and shuts in 200. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  'aria-label'?: string
  'aria-labelledby'?: string
  /** Its width (`w-full`; 11rem by default, `lg` and with seconds 13rem) and its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

// ── The clock ───────────────────────────────────────────────────────────────
// A time is a string, "14:30" or "14:30:15", so that two of them compare as they are.

const two = (n: number) => String(n).padStart(2, '0')
const minutesOf = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))
const timeAt = (minutes: number) => `${two(Math.floor(minutes / 60))}:${two(minutes % 60)}`
const full = (time: string) => `${time}:00`.slice(0, 8)
const DAY = 24 * 60

const never = () => () => {}
const timeNow = () => new Date().toTimeString().slice(0, 5)
/** The time it is, on the visitor's own wall. `null` on the server and while hydrating. */
const useNow = () => useSyncExternalStore(never, timeNow, () => null)

/** Every `step` minutes from `min` to `max`. */
function timesOf(step: number, min = '00:00', max = '23:59') {
  const times: string[] = []
  for (let at = minutesOf(min); at <= Math.min(minutesOf(max), DAY - 1); at += Math.max(1, Math.round(step))) times.push(timeAt(at))
  return times
}

/** A time as the field shows it, in Latin digits as there; `short` is what is typed to find it. */
function clockFormat(locale: string, hourCycle?: 12 | 24) {
  const cycle = hourCycle && ({ hourCycle: hourCycle === 12 ? 'h12' : 'h23' } as const)
  const format = (hour: '2-digit' | 'numeric') => new Intl.DateTimeFormat(locale, { hour, minute: '2-digit', timeZone: 'UTC', numberingSystem: 'latn', ...cycle })
  const [long, short] = [format('2-digit'), format('numeric')]
  const at = (time: string) => Date.UTC(2001, 0, 1, 0, minutesOf(time))
  // (The space before AM is not the same one on every server and in every browser.)
  const text = (format: Intl.DateTimeFormat) => (time: string) => format.format(at(time)).replace(/\s/g, ' ')
  return {
    twelve: /h1[12]/.test(long.resolvedOptions().hourCycle ?? ''),
    text: text(long),
    short: text(short),
    period: (time: string) => long.formatToParts(at(time)).find((part) => part.type === 'dayPeriod')?.value ?? '',
    /** AM and PM stand before the hour (Korean, Chinese). */
    leads: long.formatToParts(0).findIndex((part) => part.type === 'dayPeriod') === 0,
  }
}

// ── What opens ──────────────────────────────────────────────────────────────

/** The row a list opens on carries this mark: it is what takes the focus, too. */
const FIRST = 'data-time-first'

/** The list opens with that row in its middle, and goes there again when `value` moves it out of sight. */
function useMiddle(list: RefObject<HTMLElement | null>, value: string | null) {
  // Where the list was put, until somebody scrolls it.
  const put = useRef<number | null>(null)
  // (With whole rows over it.)
  const middle = (el: HTMLElement, row: HTMLElement) => row.offsetTop - Math.floor((el.clientHeight / row.offsetHeight - 1) / 2) * row.offsetHeight
  const rowOf = (el: HTMLElement) => el.querySelector<HTMLElement>(`[${FIRST}]`)
  // (It has no size yet as it is put on the page, and may take its last one a moment later, where there is little room.)
  useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    const size = new ResizeObserver(() => {
      const row = rowOf(el)
      if (!el.clientHeight || !row || (put.current !== null && Math.abs(put.current - el.scrollTop) > 1)) return
      el.scrollTop = middle(el, row)
      put.current = el.scrollTop
    })
    size.observe(el)
    return () => size.disconnect()
  }, [list])
  useLayoutEffect(() => {
    const el = list.current
    const row = el && rowOf(el)
    if (!el || !row || put.current === null) return
    const seen = row.offsetTop >= el.scrollTop && row.offsetTop + row.offsetHeight <= el.scrollTop + el.clientHeight
    if (!seen) el.scrollTo({ top: middle(el, row), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [list, value])
}

type Clock = ReturnType<typeof clockFormat>
type PaneProps = { value: string | null; now: string | null; min?: string; max?: string; clock: Clock }

type Row = { value: string; text: string; disabled: boolean }

/** A time every so often: Select's rows. */
function Times({ value, now, times, clock, label, onTake }: PaneProps & { times: string[]; label: string; onTake: (time: string) => void }) {
  const list = useRef<HTMLDivElement>(null)
  useMiddle(list, value)
  const chosen = value?.slice(0, 5) ?? null
  // The chosen time, or the one before it that is in the list; with none, the next to come today, else the first.
  const first = chosen ? times.filter((time) => time <= chosen).length - 1 : times.findIndex((time) => now !== null && time >= now)
  const start = Math.max(0, first)
  const [control] = useState(() => createListboxController<string>())
  const digits = useDigits(
    times.map((time) => ({ value: time, text: clock.text(time), disabled: false })),
    (next) => control.highlight(next),
  )
  return (
    <>
      <Listbox<string>
        ref={list}
        controller={control}
        onKeyDown={digits}
        aria-label={label}
        activation="manual"
        // (The chosen one pressed again shuts the list too.)
        deselectable
        value={chosen !== null && times.includes(chosen) ? chosen : null}
        onValueChange={(next) => onTake(next ?? chosen ?? times[start])}
        // (Rows that rise as they come in are no reason to scroll: `overflow-anchor`.)
        className={`relative max-h-72 min-h-0 overflow-y-auto overscroll-contain rounded-[18px] outline-none [overflow-anchor:none] ${NO_BARS}`}
      >
        {times.map((time, i) => (
          <ListboxItem
            key={time}
            value={time}
            label={clock.short(time)}
            {...{ [FIRST]: i === start ? '' : undefined }}
            // (The first row in sight is the first to come in.)
            style={placed(Math.max(0, i - start + 3))}
            // One row is marked at a time, the pointer's or the keys', as in Select. (A list that scrolls under a still pointer does not count as a move.)
            onPointerMove={(event) => event.pointerType === 'mouse' && (event.movementX || event.movementY) && event.currentTarget.focus({ preventScroll: true })}
            className={`${LIST_ROW} tabular-nums`}
          >
            {clock.text(time)}
            <ListCheck />
          </ListboxItem>
        ))}
      </Listbox>
      <GlassScrollBar />
    </>
  )
}

/** A row of a column (px). */
const TALL = 40

/** The blue under the chosen row of a column travels to the next one as Listbox's highlight does, and hurries where it is sent on before it has come. (The rows are all as tall, so its place is a sum.) */
function useMark(at: number) {
  const mark = useRef<HTMLSpanElement>(null)
  const was = useRef(-1)
  useLayoutEffect(() => {
    const el = mark.current
    if (!el) return
    const goes = was.current >= 0 && at >= 0 && at !== was.current
    if (goes) {
      el.style.transition = el.getAnimations().length ? 'translate .15s cubic-bezier(0.23,1,0.32,1)' : `translate .6s ${glide((at - was.current) * TALL)}`
    } else if (was.current !== at) el.style.transition = 'none'
    if (at >= 0) el.style.translate = `0 ${at * TALL}px`
    el.style.visibility = at < 0 ? 'hidden' : ''
    was.current = at
  }, [at])
  return mark
}

/** The row a typed number means: 9 is 09, 09 is too, and 3 is 30 where there is no 03. What follows joins it while the typing goes on. (Letters are UI SDK's.) */
function useDigits(rows: Row[], go: (value: string) => void) {
  const typed = useRef({ digits: '', at: -Infinity })
  return (event: KeyboardEvent<HTMLElement>) => {
    if (!/^[\d:.]$/.test(event.key) || event.altKey || event.ctrlKey || event.metaKey) return
    // (Between the hours and the minutes nothing needs to be typed, as in the field: 1430 is 14:30.)
    if (/\D/.test(event.key)) return event.preventDefault()
    const before = event.timeStamp - typed.current.at < 800 ? typed.current.digits : ''
    // (From the row one is on, and with the first digit from the next.)
    const at = [...event.currentTarget.querySelectorAll('[role=option]')].indexOf(event.target as Element)
    for (const digits of [before + event.key, event.key]) {
      const from = digits.length > 1 ? Math.max(0, at) : at + 1
      const open = [...rows.slice(from), ...rows.slice(0, from)].filter((row) => !row.disabled)
      const says = (of: 'text' | 'value') => {
        const all = open.map((row) => [row, row[of].replace(/\D/g, '')] as const)
        return (all.find(([, said]) => said === digits || said === `0${digits}`) ?? all.find(([, said]) => said.startsWith(digits) || said.startsWith(`0${digits}`)))?.[0]
      }
      // (1430 finds 02:30 PM too.)
      const row = says('text') ?? (digits.length > 1 ? says('value') : undefined)
      if (!row) continue
      event.preventDefault()
      typed.current = { digits, at: event.timeStamp }
      return go(row.value)
    }
  }
}

/** One part of the time: a press or an arrow key chooses, and the rows come to rest whole. */
function Column({ label, rows, value, first, order, onTake }: { label: string; rows: Row[]; value: string | null; first: string; order: number; onTake: (value: string) => void }) {
  const list = useRef<HTMLDivElement>(null)
  const [control] = useState(() => createListboxController<string>())
  useMiddle(list, value)
  // The row it opens on: the chosen one, or the last one before a time that has none (typed between two rows).
  const at = value ?? first
  const here = rows.findIndex((row) => row.value === at)
  const open = rows.filter((row) => !row.disabled)
  const start = here >= 0 ? here : rows.indexOf(open.filter((row) => row.value < at).at(-1) ?? open[0] ?? rows[0])
  // With no row chosen, Tab and the arrow keys begin there too.
  const begin = rows[start].value
  const none = value === null || here < 0
  const mark = useMark(none ? -1 : here)
  const digits = useDigits(rows, (next) => {
    control.highlight(next)
    onTake(next)
  })
  useLayoutEffect(() => {
    if (none) control.highlight(begin)
  }, [control, none, begin])
  return (
    <Listbox<string>
      ref={list}
      controller={control}
      aria-label={label}
      value={value}
      onValueChange={(next) => next !== null && onTake(next)}
      onKeyDown={digits}
      // (Five rows and a half, and half a row of room after the last: the half says that there are more, and the columns stand row by row at their ends too.)
      className="relative max-h-[220px] w-14 snap-y snap-mandatory overflow-y-auto overscroll-contain pb-5 outline-none [overflow-anchor:none] [scrollbar-width:none]"
    >
      {/* (It comes in with its row, on an element of its own: the way in moves that.) */}
      <span aria-hidden data-glass-part="" style={placed(Math.max(0, here - start + 3) + order)} className="pointer-events-none absolute inset-x-0 top-0">
        <span ref={mark} data-time-mark="" className={`block h-10 rounded-full motion-reduce:transition-none! ${PICKED}`} />
      </span>
      {rows.map(({ value, text, disabled }, i) => (
        <ListboxItem
          key={value}
          value={value}
          disabled={disabled}
          {...{ [FIRST]: i === start ? '' : undefined }}
          style={placed(Math.max(0, i - start + 3) + order)}
          className={`relative flex h-10 cursor-pointer snap-start items-center justify-center rounded-full font-medium whitespace-nowrap tabular-nums select-none transition-[background-color] duration-150 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 not-data-[selected]:not-data-[disabled]:hover:bg-current/10 data-[selected]:font-semibold data-[selected]:text-white data-[selected]:[transition:color_.1s_.1s] motion-reduce:transition-none! ${FOCUS_INSIDE} data-[selected]:-outline-offset-4! data-[selected]:outline-white!`}
        >
          {text}
        </ListboxItem>
      ))}
    </Listbox>
  )
}

const every = (from: number, to: number, step = 1) => Array.from({ length: Math.ceil((to - from) / step) }, (_, i) => from + i * step)

/** Hours, minutes, seconds, and the half of the day: any time, part by part. */
function Columns({ value, now, min, max, clock, step, withSeconds, labels, onTake }: PaneProps & { step: number; withSeconds: boolean; labels: Record<'hour' | 'minute' | 'second' | 'period', string>; onTake: (time: string) => void }) {
  const [from, to] = [full(min ?? '00:00'), full(max ?? '23:59:59')]
  const within = (time: string) => (time < from ? from : time > to ? to : time)
  /** Whether some time that begins so can be chosen. */
  const reach = (part: string) => `${part}${':59:59'.slice(part.length - 2)}` >= from && `${part}${':00:00'.slice(part.length - 2)}` <= to
  // (With nothing chosen the columns open where the clock is, and the first part pressed takes the rest from there.)
  const near = within(full(value ?? now ?? '09:00'))
  const [hour, minute, second] = [near.slice(0, 2), near.slice(3, 5), near.slice(6, 8)]
  const half = Number(hour) >= 12 ? 12 : 0
  const take = (time: string) => onTake(within(time))
  const chosen = (part: string) => (value === null ? null : part)
  const rows = (parts: number[], time: (part: number) => string): Row[] => parts.map((part) => ({ value: two(part), text: two(part), disabled: !reach(time(part)) }))
  const spaced = Math.max(1, Math.round(step))

  // An arrow key goes to the column beside it, as they stand.
  const keys = (event: KeyboardEvent<HTMLElement>) => {
    const way = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!way) return
    const lists = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=listbox]')].sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left)
    const next = lists[lists.findIndex((list) => list.contains(event.target as Node)) + way]
    if (!next) return
    event.preventDefault()
    next.querySelector<HTMLElement>('[role=option][tabindex="0"]')?.focus()
  }
  const period = clock.twelve && (
    <Column
      label={labels.period}
      rows={[0, 12].map((part) => ({ value: two(part), text: clock.period(`${two(part)}:00`), disabled: !every(part, part + 12).some((hour) => reach(two(hour))) }))}
      value={chosen(two(half))}
      first={two(half)}
      order={withSeconds ? 3 : 2}
      onTake={(part) => take(`${two((Number(hour) % 12) + Number(part))}:${minute}:${second}`)}
    />
  )
  return (
    <div onKeyDown={keys} className="flex min-h-0 gap-1">
      {clock.leads && period}
      {/* (The hours stand before the minutes in every language.) */}
      <div dir="ltr" className="flex gap-1">
        {clock.twelve ? (
          <Column
            label={labels.hour}
            // 12, 1, 2 … 11.
            rows={every(0, 12).map((part) => ({ value: two(part), text: two(part || 12), disabled: !reach(two(part + half)) }))}
            value={chosen(two(Number(hour) % 12))}
            first={two(Number(hour) % 12)}
            order={0}
            onTake={(part) => take(`${two(Number(part) + half)}:${value === null ? '00' : minute}:${second}`)}
          />
        ) : (
          <Column label={labels.hour} rows={rows(every(0, 24), two)} value={chosen(hour)} first={hour} order={0} onTake={(part) => take(`${part}:${value === null ? '00' : minute}:${second}`)} />
        )}
        <Column label={labels.minute} rows={rows(every(0, 60, spaced), (part) => `${hour}:${two(part)}`)} value={chosen(minute)} first={minute} order={1} onTake={(part) => take(`${hour}:${part}:${second}`)} />
        {withSeconds && <Column label={labels.second} rows={rows(every(0, 60, 5), (part) => `${hour}:${minute}:${two(part)}`)} value={chosen(second)} first={second} order={2} onTake={(part) => take(`${hour}:${minute}:${part}`)} />}
      </div>
      {!clock.leads && period}
    </div>
  )
}

/** What stands on the glass. (A field of its own: the one around the picker is the typed time's.) */
function Pane({ presets, variant, step, onTake, onDone, clearLabel, onClear, times, label, withSeconds, labels, ...shared }: Omit<PaneProps, 'now'> & { presets?: GlassTimePreset[]; variant: 'list' | 'columns'; step: number; times: string[]; label: string; withSeconds: boolean; labels: Parameters<typeof Columns>[0]['labels']; onTake: (time: string) => void; onDone: () => void; clearLabel: ReactNode; onClear?: () => void }) {
  const now = useNow()
  const done = (time: string) => {
    onTake(time)
    onDone()
  }
  const columns = variant === 'columns'
  return (
    <Field data-glass-list="" className={`flex min-h-0 flex-col ${columns ? 'overflow-clip rounded-[inherit] p-3 pb-0' : ''}`}>
      {presets && (
        <div {...turn(0)} className={`flex w-0 min-w-full flex-wrap gap-x-1.5 gap-y-3 ${columns ? 'pb-2' : 'pb-1.5'}`}>
          {presets.map(({ label, value }, i) => {
            const time = () => (typeof value === 'function' ? value(now ?? timeNow()) : value)
            const chosen = now !== null && shared.value !== null && full(time()) === full(shared.value)
            return (
              <GlassSoftButton key={i} variant={chosen ? 'solid' : 'quiet'} aria-pressed={chosen} onClick={() => done(time())}>
                {label}
              </GlassSoftButton>
            )
          })}
        </div>
      )}
      {columns ? <Columns {...shared} now={now} step={step} withSeconds={withSeconds} labels={labels} onTake={onTake} /> : <Times {...shared} now={now} times={times} label={label} onTake={done} />}
      {onClear && (
        <div {...turn(8)} className={`flex ${columns ? 'relative w-0 min-w-full py-3' : 'pt-1.5'}`}>
          {/* (The columns end in half a row, which would be cut by nothing.) */}
          {columns && <span aria-hidden className={`absolute inset-x-0 top-0 h-px ${LINE}`} />}
          <GlassSoftButton
            size="lg"
            className="flex-1"
            onClick={() => {
              onClear()
              onDone()
            }}
          >
            {clearLabel}
          </GlassSoftButton>
        </div>
      )}
    </Field>
  )
}

// ── The whole ───────────────────────────────────────────────────────────────

export function GlassTimePicker({
  value: given,
  defaultValue,
  onValueChange,
  variant = 'list',
  step = variant === 'list' ? 30 : 5,
  min,
  max,
  withSeconds = false,
  hourCycle,
  presets,
  size = 'md',
  disabled,
  readOnly,
  required,
  name,
  form,
  chooseLabel = 'Choose a time',
  clearLabel = 'Clear',
  hourLabel = 'Hour',
  minuteLabel = 'Minute',
  secondLabel = 'Second',
  periodLabel = 'AM/PM',
  open,
  defaultOpen,
  onOpenChange,
  locale: ownLocale,
  surface,
  tempo,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  onKeyDown,
  ...rest
}: GlassTimePickerProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const locale = usePageLocale(ownLocale)
  const clock = clockFormat(locale, hourCycle)
  const columns = variant === 'columns'
  const popup = useGlassPopup({ matchWidth: !columns, surface, tempo })
  const [field] = useState(createTimeInputController)
  const pane = useGoesAlong({ open, defaultOpen, onOpenChange: (next: boolean) => onOpenChange?.(next) }, createPopoverController)
  const popover = pane.controller
  const [value, setValue] = useValue(given, defaultValue ?? null, onValueChange)
  const off = !!useFieldControl()?.disabled || disabled
  // (UI SDK keeps what was typed in the hours of the old clock: 2:30 PM would read 02:30 on one of 24.)
  useLayoutEffect(() => void (value && field.setValue(value)), [hourCycle, locale])

  const change = (next: string | null, details: { reason: string }) => {
    if (next === value) return
    setValue(next)
    tellOf(root, details)
  }
  const take = (time: string) => change(withSeconds ? full(time) : time.slice(0, 5), { reason: 'item-press' })
  const first = defaultValue ?? null
  useReset(root, given !== undefined && defaultValue === undefined ? null : () => {
    // (With no time, what was half typed goes.)
    if (!value) field.clear()
    if (value !== first) setValue(first)
  })
  const width = upTo(className, size === 'lg' || withSeconds ? 'w-52' : 'w-44')

  return (
    <div
      {...rest}
      ref={root}
      // (A row, or the line of text it would stand on made it taller than a small field.)
      className={`flex ${width} ${className}`}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        // As a browser's own time field opens.
        if (event.defaultPrevented || !event.altKey || event.key !== 'ArrowDown' || popover.isOpen() || off || readOnly) return
        event.preventDefault()
        void popover.open()
      }}
    >
      <Popover {...pane}>
        <GlassPopupContext.Provider value={popup}>
          <GlassInputGroup size={size} surface={surface} disabled={disabled} data-time-field={id} className="w-full">
            <TimeInput
              // (As in Date Picker: another field with other parts, or the seconds would bring the focus here.)
              key={withSeconds ? 'seconds' : 'minutes'}
              controller={field}
              value={value}
              onValueChange={change}
              granularity={withSeconds ? 'second' : 'minute'}
              hourCycle={hourCycle}
              min={min}
              max={max}
              locale={locale}
              disabled={disabled}
              readOnly={readOnly}
              required={required}
              name={name}
              form={form}
              aria-label={label}
              aria-labelledby={labelledBy}
              onClick={toNearest}
              className={`-ms-0.5 flex-1 ${SEGMENTS}`}
            >
              {({ segments }) => <DateSegments time segments={segments} locale={locale} />}
            </TimeInput>
            <PopoverTrigger disabled={off || readOnly} aria-label={value ? `${chooseLabel}, ${clock.text(value)}` : chooseLabel} render={<GlassInputGroupButton className="px-0" />}>
              <Glyph name="clock" />
            </PopoverTrigger>
          </GlassInputGroup>
        </GlassPopupContext.Provider>
        <PopoverContent
          {...PANE}
          align="start"
          anchor={`[data-time-field="${id}"]`}
          aria-label={chooseLabel}
          initialFocus={`[${FIRST}]`}
          onKeyDown={(event) => {
            // (An arrow key has chosen already: Enter is done with it.)
            if (!columns || event.key !== 'Enter' || (event.target as Element).closest('button')) return
            event.preventDefault()
            popover.close()
          }}
          // (Where there is little room it is as tall as the room, down to four rows: with less than those it opens on the other side.)
          className={columns ? `${PANE.className} text-[15px]` : `${LIST_SURFACE} flex ${OPENED_ROOM} w-(--anchor-width) max-w-[calc(100vw-1rem)] flex-col`}
        >
          <GlassPopupSurface popup={popup} />
          <Pane
            {...{ value, min, max, clock, presets, variant, step, withSeconds }}
            times={columns ? [] : timesOf(step, min, max)}
            label={label ?? chooseLabel}
            labels={{ hour: hourLabel, minute: minuteLabel, second: secondLabel, period: periodLabel }}
            onTake={take}
            clearLabel={clearLabel}
            onClear={
              required
                ? undefined
                : () => {
                    // (With no time yet, what was half typed goes.)
                    if (!value) field.clear()
                    change(null, { reason: 'item-press' })
                  }
            }
            onDone={() => popover.close()}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default GlassTimePicker
