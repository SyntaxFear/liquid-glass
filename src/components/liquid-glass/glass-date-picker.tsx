'use client'

// GlassDatePicker — a date in a form: typed into its parts, or chosen in the calendar that swells out
// of the field.
//
//   Due                                        press a part and type, or step it with ↑ and ↓;
//   ( 10 / 16 / 2026               [▦] )       the button opens the calendar
//   ( [Today] [Tomorrow] [Next Monday] )
//   (  ‹       October 2026 ⌄       ›  )       GlassCalendar's months, with its marks and week numbers
//   (            …                     )
//   (  [ Clear ]        [ Today ]      )
//
//   <GlassDatePicker aria-label="Due" name="due" value={due} onValueChange={setDue} />
//   <GlassDatePicker withTime min="2026-10-16T09:00" presets={[{ label: 'Tomorrow', value: (today) => addDays(today, 1) }]} />
//
// The value is a plain string, "2026-10-16", or "2026-10-16T09:00" with `withTime`: the day and the time
// on the visitor's own wall, never a Date (see glass-dates.ts). It is what the form gets under `name`.
// The parts stand in the order of the page's language. A GlassField around it gives it a label, and the
// message when a date is missing, half typed, out of `min` and `max` or `unavailable`.
// GlassDateReel is for a near date on wheels; this one is for any date, and for typing it.
// DateSegments (the typed parts, of a time too), DatePresets, PANE and FOOT are what GlassDateRangePicker
// is made of as well.
// UI SDK owns the behaviour (Date Input: the typed parts, the form, the checks; Date Picker: the popup, its
// focus, the calendar; ARIA); the kit's engine owns the material: the field is a GlassInputGroup, and the
// calendar one body with it, as Select's list is. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted field and a plain frosted panel.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { datePattern, formatDate, todayDate } from '@ui-sdk/react/date'
import { DateInput, DateInputSegment, createDateInputController, type DateInputSegmentData } from '@ui-sdk/react/date-input'
import { DatePicker, DatePickerClear, DatePickerContent, DatePickerPreset, DatePickerTrigger, createDatePickerController, type DatePickerOptions, type DatePickerValue } from '@ui-sdk/react/date-picker'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { TimeInput, TimeInputSegment } from '@ui-sdk/react/time-input'
import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactNode, type RefObject } from 'react'

import { tellForm, useReset } from './controls/shared'
import type { GlassTempo } from './engine'
import { GlassCalendarMonths, type GlassCalendarLook } from './glass-calendar'
import { dayOf, inFullYear, readDayHours, timeOf, usePageLocale, weekdaysOf } from './glass-dates'
import type { GlassInputSize } from './glass-input'
import { GlassInputGroup, GlassInputGroupButton } from './glass-input-group'
import { FIELD_BOX, Glyph, SURFACE_INK, softButton, upTo, useGoesAlong, useValue } from './glass-parts'
import { GlassPopupContext, GlassPopupSurface, useGlassPopup } from './glass-popup'
import type { GlassSurface } from './glass-surface'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

/** A press that chooses at once: `value` is a day, or says one from the day it is. */
export type GlassDatePreset = { label: ReactNode; value: string | ((today: string) => string) }

export type GlassDatePickerProps = {
  /** The date, `"2026-10-16"`, or `"2026-10-16T09:00"` with `withTime`. `null` is none. Pass it to control the picker. */
  value?: string | null
  /** What it starts with when it keeps its own value, and goes back to when its form resets. */
  defaultValue?: string | null
  /** Runs with the new value: a date that is whole, or `null` while there is none. */
  onValueChange?: (value: string | null) => void
  /** Also a time: typed after the date, and on a row under the calendar, which then stays open. Default `false`. */
  withTime?: boolean
  /** With `withTime`: the time a day chosen in the calendar has until another is typed. Default `'09:00'`. */
  defaultTime?: string
  /** With a time: a 12 or 24 hour clock. Default: the language's. */
  hourCycle?: 12 | 24
  /** Buttons over the calendar that choose a day at once. */
  presets?: GlassDatePreset[]
  /** The earliest date that can be chosen, with a time or without. */
  min?: string
  /** The latest date that can be chosen. */
  max?: string
  /** 32, 40 or 48 px tall, as GlassInput. Default `md`. */
  size?: GlassInputSize
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** The form gets the value under this name. Default: the name of the GlassField around it. */
  name?: string
  form?: string
  /** The accessible name of the calendar and, with the chosen date after it, of the button that opens it. Default `'Choose a date'`. */
  chooseLabel?: string
  /** The button that chooses today. Default `'Today'`. */
  todayLabel?: ReactNode
  /** The button that takes the date away. Default `'Clear'`. */
  clearLabel?: ReactNode
  /** The words before the time under the calendar. Default `'Time'`. */
  timeLabel?: string
  /** Whether the calendar is open. Pass it to control it. */
  open?: boolean
  /** Whether it starts open. Default `false`. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Which glass the field is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `quick`: it opens in 250 ms and shuts in 200. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  'aria-label'?: string
  'aria-labelledby'?: string
  /** Its width (`w-full`; 18rem by default) and its place. */
  className?: string
} & GlassCalendarLook &
  Pick<DatePickerOptions, 'unavailable' | 'locale' | 'weekStartsOn' | 'showOutsideDays' | 'today' | 'timeZone'> &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

// ── The parts ───────────────────────────────────────────────────────────────

/**
 * The parts of a date or a time, as UI SDK's Date Input and Time Input hand them to their children. Each
 * is a field as wide as its digits, so nothing moves while it is typed. Empty, the parts of a date say what
 * goes in them, in the letters of the language, at 12 px or three quarters of the digits, and are as wide as
 * those letters, or the room between them would not be even. (The field itself lies over that room and
 * asks for none: Firefox would give it the width of its `size`, twice as much.) A year of two digits that
 * stands before other parts, as in Swedish, is written out as it is left; `min` and `max` say which it is.
 * 14:30 is taken where the clock goes to twelve (`readDayHours`).
 */
export function DateSegments({ segments, locale, time = false, min, max }: { segments: DateInputSegmentData[]; locale: string; time?: boolean; min?: string; max?: string }) {
  const { fields, placeholder } = datePattern(locale)
  const letters: string[] = placeholder.match(/\p{L}+/gu) ?? []
  // (The two are one part with two names.)
  const Segment = time ? (TimeInputSegment as typeof DateInputSegment) : DateInputSegment
  // (Only on the way to the next part: UI SDK goes there by itself after a whole year. Once the date is whole its owner sees to it.)
  const writeOut = ({ currentTarget: input, relatedTarget }: FocusEvent<HTMLInputElement>) => {
    const parts = [...(input.closest('[role=group]')?.querySelectorAll('input:not([type=hidden])') ?? [])]
    if (!/^00\d\d$/.test(input.value) || !relatedTarget || parts[parts.indexOf(input) + 1] !== relatedTarget) return
    input.value = inFullYear(input.value, min, max)
    input.dispatchEvent(new Event('input'))
  }
  const part = (segment: DateInputSegmentData) => {
    if (!segment.editable) return <Segment key={segment.key} segment={segment} className="whitespace-pre opacity-60 select-none" />
    const hint = letters[(fields as string[]).indexOf(segment.type)]
    // A marked piece of a text and no control: rounder, its blue would cut the figures
    const cell = 'rounded-md px-(--glass-date-gap,2px) text-center [grid-area:1/1]'
    return (
      <span key={segment.key} ref={segment.type === 'hour' ? readDayHours : undefined} className="relative inline-grid shrink-0">
        {/* (Empty, it still says how tall the part is.) */}
        <span aria-hidden className={`invisible whitespace-pre ${cell} ${hint && segment.empty ? 'w-0 overflow-hidden px-0!' : ''}`}>
          {segment.type === 'dayPeriod' ? segment.text || '––' : segment.type === 'year' ? '0000' : '00'}
        </span>
        {segment.empty && (
          <span aria-hidden className={`invisible text-[max(0.75em,12px)] font-normal whitespace-pre ${cell}`}>
            {hint}
          </span>
        )}
        <Segment
          segment={segment}
          render={(props) => (
            <input
              {...props}
              placeholder={hint ?? props.placeholder}
              onBlur={(event) => {
                props.onBlur?.(event)
                if (segment.type === 'year') writeOut(event)
              }}
            />
          )}
          className={`absolute inset-0 w-full min-w-0 bg-transparent caret-transparent outline-none selection:bg-transparent focus:bg-[#1e6ef4] forced-colors:focus:bg-[Highlight] focus:text-white focus:placeholder:text-white/80 disabled:cursor-not-allowed ${hint ? 'placeholder:text-[max(0.75em,12px)]' : ''} placeholder:font-normal placeholder:text-current/50 ${cell}`}
        />
      </span>
    )
  }
  // In a text that runs right to left the date and the time each still read from the left, one after the other.
  // (Where they do not fit side by side the time goes under the date, AM and all; what stands between the two stays with the date.)
  const past = (types: string) => segments.reduce((end, { type }, i) => (types.includes(type) ? i + 1 : end), 0)
  const date = past('year month day')
  const from = Math.max(date, segments.findIndex(({ type }) => type === 'hour'))
  const to = Math.max(from, past('hour minute second'))
  const clock = date && segments[date]?.type === 'literal' ? date + 1 : date
  const run = (some: DateInputSegmentData[]) => (
    <span dir="ltr" className="inline-flex items-center">
      {some.map(part)}
    </span>
  )
  return (
    <>
      {run(segments.slice(0, date))}
      {segments.slice(date, clock).map(part)}
      <span className="inline-flex items-center">
        {segments.slice(clock, from).map(part)}
        {run(segments.slice(from, to))}
        {segments.slice(to).map(part)}
      </span>
    </>
  )
}

/** What a field of DateSegments has around them: a row as tall as the field, in digits of one width. */
export const SEGMENTS = 'flex h-full min-w-0 items-center font-medium tabular-nums'
/**
 * Two of them, or a date and a time, in a field too narrow for both: they go one under the other and the glass is
 * as tall as they are (GlassInputGroup's `data-input-group-lines`). Each is as tall as the field, so that one line is
 * pressed as ever, and lies over the next by what brings the figures of two lines together.
 */
export const LINES: Record<GlassInputSize, string> = {
  sm: 'flex-wrap py-[5px] *:-my-[5px] *:min-h-[30px]',
  md: 'flex-wrap py-[7px] *:-my-[7px] *:min-h-[38px]',
  lg: 'flex-wrap py-[9px] *:-my-[9px] *:min-h-[46px]',
}

/** A press beside the parts goes to the nearest one, which UI SDK's Date Input sees to; the group around it would send it to the first. */
export const toNearest = (event: MouseEvent) => event.stopPropagation()

/** Buttons that choose at once, over the calendar. The one that is chosen is blue. */
export function DatePresets({ presets }: { presets: { label: ReactNode; value: DatePickerValue }[] }) {
  return (
    <div className="flex flex-wrap gap-x-1.5 gap-y-3 pb-2">
      {presets.map(({ label, value }, i) => (
        <DatePickerPreset key={i} value={value} data-glass-pick="" className={({ selected }) => softButton('md', selected ? 'solid' : 'quiet')}>
          {label}
        </DatePickerPreset>
      ))}
    </div>
  )
}

/** A button under the calendar: Popover's, 40 px, round in the pane's round corner. (As classes, for UI SDK's own.) */
export const FOOT = `${softButton('lg')} flex-1`

/** The pane the calendar opens on, with its glass: DatePickerContent's props. */
export const PANE = {
  'data-glass-popup': '',
  'data-glass-skip': '',
  sideOffset: 12,
  className: `group/glass flex max-h-[max(var(--available-height),min(15rem,50dvh-4rem))] max-w-[calc(100vw-1rem)] flex-col rounded-[32px] ${SURFACE_INK}`,
} as const
/** What stands on it: as wide as the calendar (more presets than fit go on a second line), and it scrolls where the window has less room than it is tall, as on a phone in a dialog. */
export const INSIDE = `min-h-0 w-min max-w-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] p-3 ${NO_BARS}`
/**
 * UI SDK's date parts tell the form around them nothing of a change: it is told here, of what the
 * visitor types or chooses. (Not of what your code sets or a reset puts back, as with every control.)
 */
export const tellOf = (root: RefObject<HTMLElement | null>, { reason }: { reason: string }) => {
  if (!['imperative', 'reset', 'restore'].includes(reason)) tellForm(root.current?.querySelector('input[type="hidden"]:not([name=""])') ?? root.current, 'input', 'change')
}
/** The turn a part of it arrives in. */
export const turn = (i: number) => ({ 'data-glass-part': '', style: { '--glass-i': i } as CSSProperties })

// ── The whole ───────────────────────────────────────────────────────────────

export function GlassDatePicker({
  value: given,
  defaultValue,
  onValueChange,
  withTime = false,
  defaultTime = '09:00',
  hourCycle,
  presets,
  min,
  max,
  size = 'md',
  disabled,
  readOnly,
  required,
  name,
  form,
  chooseLabel = 'Choose a date',
  todayLabel = 'Today',
  clearLabel = 'Clear',
  timeLabel = 'Time',
  surface,
  tempo,
  marks,
  weekNumbers,
  weekLabel,
  previousLabel,
  nextLabel,
  locale: ownLocale,
  unavailable,
  today,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  onKeyDown,
  ...own
}: GlassDatePickerProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const locale = usePageLocale(ownLocale)
  const popup = useGlassPopup({ surface, tempo })
  const [field] = useState(createDateInputController)
  const { controller: picker, ...options } = useGoesAlong(own, createDatePickerController)
  const [value, setValue] = useValue(given, defaultValue ?? null, onValueChange)
  // The time a day gets: the one it has, or the last it had, or the first one said here before there was a day.
  const [clock, setClock] = useState(defaultTime)
  const time = value ? (timeOf(value) ?? '00:00') : clock
  const day = dayOf(value)
  // (Within `min` and `max` on their own days: what the calendar offers is never refused.)
  const timeOn = (date: string) => {
    const [first, last] = [min, max].map((end) => (dayOf(end) === date ? timeOf(end) : null))
    return first && time < first ? first : last && time > last ? last : time
  }
  const change = (asked: string | null, details: { reason: string }) => {
    const next = asked && details.reason === 'input-change' ? inFullYear(asked, min, max) : asked
    if (next === value) return
    setClock(timeOf(next) ?? time)
    setValue(next)
    tellOf(root, details)
  }
  // (UI SDK keeps what was typed in the hours of the old clock: 2:30 PM would read 02:30 on one of 24.)
  useLayoutEffect(() => void (value && field.setValue(value)), [hourCycle, locale])
  const first = defaultValue ?? null
  useReset(root, given !== undefined && defaultValue === undefined ? null : () => {
    // (With no date, what was half typed goes.)
    if (!value) field.clear()
    if (value === first) return
    setClock(timeOf(first) ?? time)
    setValue(first)
  })
  const now = today ?? todayDate(options.timeZone)
  const width = upTo(className, 'w-72')

  return (
    <DatePicker
      {...options}
      ref={root}
      controller={picker}
      value={day}
      onValueChange={(next, details) => change(next && withTime ? `${next as string}T${timeOn(next as string)}` : (next as string | null), details)}
      // (The field below is what the form reads.)
      name=""
      min={dayOf(min) ?? undefined}
      max={dayOf(max) ?? undefined}
      unavailable={unavailable}
      disabled={disabled}
      readOnly={readOnly}
      locale={locale}
      weekdayFormat={weekdaysOf(locale)}
      today={today}
      closeOnSelect={!withTime}
      fixedWeeks
      className={`${width} ${className}`}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        // As a browser's own date field opens.
        if (event.defaultPrevented || !event.altKey || event.key !== 'ArrowDown' || picker.isOpen() || disabled || readOnly) return
        event.preventDefault()
        void picker.open()
      }}
    >
      <GlassPopupContext.Provider value={popup}>
        <GlassInputGroup size={size} surface={surface} data-date-field={id} className="w-full">
          <DateInput
            // (A part that comes later is taken by UI SDK for one typed in, which would bring the focus here: with other parts it is another field.)
            key={withTime ? 'time' : 'day'}
            controller={field}
            value={value}
            onValueChange={change}
            granularity={withTime ? 'minute' : 'day'}
            hourCycle={hourCycle}
            min={min}
            max={max}
            unavailable={unavailable}
            locale={locale}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            name={name}
            form={form}
            aria-label={label}
            aria-labelledby={labelledBy}
            onClick={toNearest}
            data-input-group-lines={withTime ? '' : undefined}
            className={`-ms-0.5 flex-1 ${SEGMENTS} ${withTime ? `*:inline-flex *:items-center ${LINES[size]}` : ''}`}
          >
            {({ segments }) => <DateSegments segments={segments} locale={locale} min={min} max={max} />}
          </DateInput>
          <DatePickerTrigger aria-label={day ? `${chooseLabel}, ${formatDate(day, locale)}` : chooseLabel} disabled={disabled || readOnly} render={<GlassInputGroupButton className="px-0" />}>
            <Glyph name="calendar" />
          </DatePickerTrigger>
        </GlassInputGroup>
      </GlassPopupContext.Provider>
      <DatePickerContent {...PANE} anchor={`[data-date-field="${id}"]`} aria-label={chooseLabel}>
        <GlassPopupSurface popup={popup} />
        <div data-glass-list="" className={INSIDE}>
          {presets && (
            <div {...turn(0)}>
              <DatePresets presets={presets.map((preset) => ({ label: preset.label, value: typeof preset.value === 'function' ? preset.value(now) : preset.value }))} />
            </div>
          )}
          <div {...turn(presets ? 1 : 0)}>
            <GlassCalendarMonths value={day} control={picker} min={min} max={max} disabled={disabled} locale={locale} marks={marks} weekNumbers={weekNumbers} weekLabel={weekLabel} previousLabel={previousLabel} nextLabel={nextLabel} />
          </div>
          <div {...turn(presets ? 2 : 1)} className="flex flex-col gap-2 pt-2">
            {withTime && (
              // (A field of its own: the one around the picker is the date's.)
              <Field className={`${FIELD_BOX} justify-between text-[16px] sm:text-sm`}>
                <FieldLabel className="font-medium">{timeLabel}</FieldLabel>
                <TimeInput
                  value={time}
                  onValueChange={(next, details) => next && (day ? change(`${day}T${next}`, details) : setClock(next))}
                  hourCycle={hourCycle}
                  locale={locale}
                  disabled={disabled}
                  readOnly={readOnly}
                  name=""
                  className={SEGMENTS}
                >
                  {({ segments }) => <DateSegments time segments={segments} locale={locale} />}
                </TimeInput>
              </Field>
            )}
            <div className="flex gap-2">
              <DatePickerClear
                data-glass-pick=""
                className={FOOT}
                onClick={() => {
                  // (With no date yet, what was half typed goes.)
                  if (!value) field.clear()
                  picker.close()
                }}
              >
                {clearLabel}
              </DatePickerClear>
              <DatePickerPreset value={now} data-glass-pick="" className={FOOT}>
                {todayLabel}
              </DatePickerPreset>
            </div>
          </div>
        </div>
        <GlassScrollBar />
      </DatePickerContent>
    </DatePicker>
  )
}

export default GlassDatePicker
