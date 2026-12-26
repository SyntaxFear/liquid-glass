'use client'

// GlassDateRangePicker — from one day to another: one field with both dates in it, and two months side by
// side to choose them in.
//
//   Stay
//   ( 10 / 16 / 2026  →  10 / 20 / 2026   [▦] )
//   ( [Weekend] [Next week]                              )
//   ( ‹   October 2026 ⌄          November 2026 ⌄      › )      press the first day, then the last: a band
//   (    (16)▒▒▒17▒▒▒▒18▒▒ …                             )      stretches from the one to the pointer
//   ( Oct 16 – 20 · 4 nights                   [ Clear ] )
//
//   <GlassDateRangePicker aria-label="Stay" value={stay} onValueChange={setStay} nights />
//   <GlassDateRangePicker startName="from" endName="to" max={today} presets={[{ label: 'Last 7 days', value: (today) => [addDays(today, -6), today] }]} />
//
// The value is `[first, last]`, two plain strings ("2026-10-16"), or `null` until both are there: a range is
// whole or it is not. The dates can be typed, one part after another, the last after the first; while the
// range is being chosen in the calendar the field says it as it goes. One month under 640 px, and on a phone
// the calendar comes up in a GlassSheet.
// It is GlassDatePicker for two dates, made of the same parts: the field, the calendar, the presets.
// UI SDK owns the behaviour (Date Input, twice: the typed parts and their checks; Date Picker: the range and
// its rules, the popup, the form; ARIA); the kit's engine owns the material. Needs @ui-sdk/core and
// @ui-sdk/react. Without WebGL2 it is a plain frosted field and a plain frosted panel.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { daysBetween, formatDateRange, todayDate } from '@ui-sdk/react/date'
import { DateInput, createDateInputController } from '@ui-sdk/react/date-input'
import { DatePicker, DatePickerClear, DatePickerContent, DatePickerTrigger, createDatePickerController, type DateMatcher } from '@ui-sdk/react/date-picker'
import { useFieldControl } from '@ui-sdk/react/field'
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode, type RefObject } from 'react'

import { GlassCalendarMonths, monthToOpen } from './glass-calendar'
import { useReset } from './controls/shared'
import { DatePresets, DateSegments, FOOT, INSIDE, LINES, PANE, SEGMENTS, tellOf, toNearest, turn, type GlassDatePickerProps } from './glass-date-picker'
import { inFullYear, usePageLocale, weekdaysOf } from './glass-dates'
import { GlassInputGroup, GlassInputGroupButton } from './glass-input-group'
import { Glyph, QUIET_ON_GLASS, upTo, useValue, useOpenAlong } from './glass-parts'
import { GlassPopupContext, GlassPopupSurface, useGlassPopup } from './glass-popup'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from './glass-sheet'
import { GlassScrollBar } from './glass-scroll-bar'

/** The first day and the last, both in it. */
export type GlassDateRange = [first: string, last: string]

/** A press that chooses at once: `value` is a range, or says one from the day it is. */
export type GlassDateRangePreset = { label: ReactNode; value: GlassDateRange | ((today: string) => GlassDateRange) }

export type GlassDateRangePickerProps = {
  /** The range, `["2026-10-16", "2026-10-20"]`, both days in it. `null` is none. Pass it to control the picker. */
  value?: GlassDateRange | null
  /** What it starts with when it keeps its own value, and goes back to when its form resets. */
  defaultValue?: GlassDateRange | null
  /** Runs with the new range once it is whole, and with `null` when it no longer is. */
  onValueChange?: (value: GlassDateRange | null) => void
  /** Buttons over the calendar that choose a range at once. */
  presets?: GlassDateRangePreset[]
  /** The fewest days a range may have, both ends counted: two nights are 3. */
  minDays?: number
  /** The most days it may have. */
  maxDays?: number
  /** Whether a range may have `unavailable` days inside it. Default `false`. */
  allowUnavailable?: boolean
  /** Counts the nights under the calendar. `true` says `4 nights`; pass a function to say it in the page's language. Default `false`. */
  nights?: boolean | ((nights: number) => string)
  /** How many months stand side by side from 640 px on. Default 2. */
  months?: number
  /** The form gets both days under this name, one after the other. Default: the name of the GlassField around it. */
  name?: string
  /** The name of the first day alone. */
  startName?: string
  /** The name of the last day alone. */
  endName?: string
  /** The accessible name of the first date. Default `'First day'`. */
  startLabel?: string
  /** The accessible name of the last date. Default `'Last day'`. */
  endLabel?: string
  /** Its width (`w-full`; 20rem by default) and its place. */
  className?: string
} & Omit<GlassDatePickerProps, 'value' | 'defaultValue' | 'onValueChange' | 'presets' | 'withTime' | 'defaultTime' | 'hourCycle' | 'timeLabel' | 'todayLabel' | 'name' | 'className'>

const useMedia = (query: string) =>
  useSyncExternalStore(
    (change) => {
      const media = matchMedia(query)
      media.addEventListener('change', change)
      return () => media.removeEventListener('change', change)
    },
    () => matchMedia(query).matches,
    () => false,
  )

type Ends = [string | null, string | null]
const NONE: Ends = [null, null]
const nightsOf = (count: number) => (count === 1 ? '1 night' : `${count} nights`)

/**
 * The typing goes on from the last part of the first date to the last date, as UI SDK has it from part to
 * part (they are two inputs to it), and Backspace in the empty last date goes back.
 */
function useTypedOn(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const life = new AbortController()
    const how = { signal: life.signal, capture: true }
    const parts = (end: 0 | 1) => [...el.querySelectorAll<HTMLInputElement>(`[data-date-end="${end}"] input:not([type=hidden])`)]
    // The part the typing has just come to: what separates the two dates may be typed there, and says nothing.
    let come: EventTarget | null = null
    // The part that has been written in since the focus came to it: only there does a separator end the date.
    let written: EventTarget | null = null
    const before = (event: InputEvent) => {
      if (come === event.target && /^[\s/.,:\-–]$/.test(event.data ?? '')) event.preventDefault()
      else come = null
    }
    const after = (event: InputEvent | CompositionEvent) => {
      const part = event.target as HTMLInputElement
      const first = parts(0)
      if (/\d$/.test(event.data ?? '')) written = part
      else if (written !== part || !/[\s/.,:\-–]$/.test(event.data ?? '')) return
      if (part !== first.at(-1)) return
      // (A moment later, when React has the date and the parts say it. One that is still being typed is short.)
      queueMicrotask(() => {
        if (document.activeElement !== part || first.some(({ value, dataset }) => value.length < (dataset.type === 'year' ? 4 : 2))) return
        const [next] = parts(1)
        next?.focus({ preventScroll: true })
        come = next ?? null
      })
    }
    const back = (event: globalThis.KeyboardEvent) => {
      const part = event.target as HTMLInputElement
      if (event.key !== 'Backspace' || event.altKey || event.ctrlKey || event.metaKey || part !== parts(1)[0] || part.value) return
      event.preventDefault()
      parts(0).at(-1)?.focus({ preventScroll: true })
    }
    el.addEventListener('beforeinput', before, how)
    el.addEventListener('focusout', () => (come = written = null), how)
    el.addEventListener('keydown', back, how)
    // (On a phone a letter may only be known once it is in.)
    el.addEventListener('beforeinput', after, { signal: life.signal })
    el.addEventListener('input', after as EventListener, { signal: life.signal })
    el.addEventListener('compositionend', after, { signal: life.signal })
    return () => life.abort()
  }, [root])
}

export function GlassDateRangePicker({
  value: given,
  defaultValue,
  onValueChange,
  presets,
  min,
  max,
  minDays,
  maxDays,
  allowUnavailable,
  nights = false,
  months = 2,
  size = 'md',
  disabled,
  readOnly,
  required,
  name,
  startName,
  endName,
  form,
  chooseLabel = 'Choose the dates',
  startLabel = 'First day',
  endLabel = 'Last day',
  clearLabel = 'Clear',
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
  open: givenOpen,
  defaultOpen = false,
  onOpenChange,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  onKeyDown,
  ...options
}: GlassDateRangePickerProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const locale = usePageLocale(ownLocale)
  const popup = useGlassPopup({ surface, tempo })
  const around = useFieldControl()
  const narrow = useMedia('(max-width: 639px)')
  const phone = useMedia('(max-width: 639px) and (pointer: coarse)')
  const shows = narrow ? 1 : months
  const [picker] = useState(createDatePickerController)
  const [fields] = useState(() => [createDateInputController(), createDateInputController()])
  const [value, setValue] = useValue(given, defaultValue ?? null, onValueChange)
  const [asked, setOpen] = useValue(givenOpen, defaultOpen, onOpenChange)
  const open = useOpenAlong(asked, () => turnOpen(false))
  // The dates as they stand in the field while they are no range: one of them, or two that do not go together.
  const [typed, setTyped] = useState<Ends>(NONE)
  const [choosing, setChoosing] = useState<GlassDateRange | null>(null)
  const ends: Ends = choosing ? [choosing[0], choosing[1] === choosing[0] ? null : choosing[1]] : (value ?? typed)
  // (Clear writes to both of them at once.)
  const latest = useRef(ends)
  latest.current = ends
  // Two dates and no range: the last one is refused, and its field says so.
  const refused = !value && typed[0] && typed[1]

  const change = (next: GlassDateRange | null) => {
    setTyped(NONE)
    if (String(next) !== String(value)) setValue(next)
  }
  const type = (end: 0 | 1, next: string | null) => {
    const both: Ends = [...latest.current]
    both[end] = next
    latest.current = both
    if (String(both) === String(value)) return
    // (UI SDK takes the two if they go together, and says it to `change`.)
    if (both[0] && both[1] && both[0] <= both[1] && picker.setValue([both[0], both[1]])) return
    if (value) setValue(null)
    setTyped(both)
  }
  useReset(root, () => {
    fields.forEach((field, end) => ends[end] || field.clear())
    // (A range that is yours stays; one date typed beside it goes.)
    if (given !== undefined && defaultValue === undefined) setTyped(NONE)
    else change(defaultValue ?? null)
  })
  const turnOpen = (next: boolean) => {
    // Shut half way, a range that has only begun is forgotten.
    if (!next && choosing) picker.setValue(value)
    setOpen(next)
  }

  useTypedOn(root)

  // One date typed alone is where the calendar opens.
  useEffect(() => {
    const begun = typed[0] ?? typed[1]
    if (!open || value || !begun) return
    picker.setMonth(monthToOpen(begun, shows, min, max))
    picker.focus(begun)
  }, [open])

  const input = (end: 0 | 1) => (
    <DateInput
      controller={fields[end]}
      value={ends[end]}
      onValueChange={(next, details) => {
        type(end, next && details.reason === 'input-change' ? inFullYear(next, (end === 1 && ends[0]) || min, max) : next)
        tellOf(root, details)
      }}
      min={(end === 1 && ends[0]) || min}
      max={max}
      unavailable={end === 1 && refused ? [...([unavailable ?? []].flat() as DateMatcher[]), refused] : unavailable}
      locale={locale}
      disabled={disabled}
      readOnly={readOnly}
      // (One date asks for the other, or the form would go without the one that is seen.)
      required={required || (!value && !!(typed[0] || typed[1])) || undefined}
      // (Half a range is not submitted: the picker below submits both, or none.)
      name=""
      form={form}
      id={`${id}-${end}`}
      data-date-end={end}
      aria-labelledby={`${id}-${end}-name`}
      onClick={toNearest}
      className={`${end === 0 ? '' : 'flex-auto'} ${SEGMENTS}`}
    >
      {({ segments }) => <DateSegments segments={segments} locale={locale} min={(end === 1 && ends[0]) || min} max={max} />}
    </DateInput>
  )

  const shown = choosing ?? value
  const count = shown ? daysBetween(...shown) : 0
  const now = today ?? todayDate(options.timeZone)
  const inside = useMemo(
    () => (
      <GlassCalendarMonths
        value={value}
        mode="range"
        months={shows}
        control={picker}
        min={min}
        max={max}
        disabled={disabled}
        locale={locale}
        marks={marks}
        weekNumbers={weekNumbers}
        weekLabel={weekLabel}
        previousLabel={previousLabel}
        nextLabel={nextLabel}
        onChoosing={setChoosing}
      />
    ),
    [value, shows, picker, min, max, disabled, locale, marks, weekNumbers, weekLabel, previousLabel, nextLabel],
  )
  const parts = (
    <>
      {presets && (
        <div {...turn(0)}>
          <DatePresets presets={presets.map((preset) => ({ label: preset.label, value: typeof preset.value === 'function' ? preset.value(now) : preset.value }))} />
        </div>
      )}
      <div {...turn(presets ? 1 : 0)}>{inside}</div>
      <div {...turn(presets ? 2 : 1)} className="flex items-center justify-between gap-2 pt-2 text-sm font-medium">
        <span aria-live="polite" className="ps-2 tabular-nums">
          {shown && formatDateRange(shown[0], shown[1], locale, { month: 'short', day: 'numeric' })}
          {/* (The first day alone has none to count yet.) */}
          {shown && nights && (count > 0 || !choosing) && <span className={`font-normal ${QUIET_ON_GLASS}`}> · {(nights === true ? nightsOf : nights)(count)}</span>}
        </span>
        <DatePickerClear
          data-glass-pick=""
          className={`${FOOT} flex-none!`}
          // (With no range yet, what was typed or begun goes.)
          onClick={() => {
            if (value) return
            setChoosing(null)
            fields.forEach((field) => field.clear())
          }}
        >
          {clearLabel}
        </DatePickerClear>
      </div>
    </>
  )
  const names = { 'aria-label': label, 'aria-labelledby': labelledBy }
  const width = upTo(className, 'w-80')

  return (
    <DatePicker
      {...options}
      ref={root}
      mode="range"
      controller={picker}
      value={value}
      onValueChange={(next, details) => {
        change(next as GlassDateRange | null)
        tellOf(root, details)
      }}
      open={open}
      onOpenChange={turnOpen}
      min={min}
      max={max}
      minDays={minDays}
      maxDays={maxDays}
      allowUnavailable={allowUnavailable}
      unavailable={unavailable}
      months={shows}
      defaultMonth={monthToOpen(value?.[0] ?? now, shows, min, max)}
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      startName={startName}
      endName={endName}
      form={form}
      locale={locale}
      weekdayFormat={weekdaysOf(locale)}
      today={today}
      fixedWeeks
      className={`${width} ${className}`}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        // As a browser's own date field opens.
        if (event.defaultPrevented || !event.altKey || event.key !== 'ArrowDown' || open || disabled || readOnly) return
        event.preventDefault()
        turnOpen(true)
      }}
    >
      <GlassPopupContext.Provider value={popup}>
        <GlassInputGroup size={size} surface={surface} data-date-field={id} className="w-full" role="group" {...(around ? around.props(names) : names)}>
          <span id={`${id}-0-name`} className="hidden">
            {startLabel}
          </span>
          <span id={`${id}-1-name`} className="hidden">
            {endLabel}
          </span>
          {/* Two dates in the 16 px a phone needs are wider than a card on one: there they stand closer, without the arrow, and in a narrow column one under the other. (Its own width is what it would have in a field as wide as its content.) */}
          <span data-input-group-lines="" className="@container min-w-0 flex-1 [contain-intrinsic-inline-size:16rem]">
            <span className={`-ms-0.5 flex items-center gap-x-2 @max-[14.75rem]:ms-0 @max-[14.75rem]:[--glass-date-gap:0px] ${LINES[size]}`}>
              {input(0)}
              <Glyph name="arrow-right" className="opacity-60 @max-[14.75rem]:hidden" />
              {input(1)}
            </span>
          </span>
          <DatePickerTrigger aria-label={value ? `${chooseLabel}, ${formatDateRange(value[0], value[1], locale)}` : chooseLabel} disabled={disabled || readOnly} render={<GlassInputGroupButton className="px-0" />}>
            <Glyph name="calendar" />
          </DatePickerTrigger>
        </GlassInputGroup>
      </GlassPopupContext.Provider>
      {phone ? (
        <GlassSheet open={open} onOpenChange={turnOpen}>
          <GlassSheetContent>
            <GlassSheetTitle className="text-center">{chooseLabel}</GlassSheetTitle>
            <div className="mx-auto w-min">{parts}</div>
          </GlassSheetContent>
        </GlassSheet>
      ) : (
        <DatePickerContent {...PANE} anchor={`[data-date-field="${id}"]`} aria-label={chooseLabel}>
          <GlassPopupSurface popup={popup} />
          <div data-glass-list="" className={INSIDE}>
            {parts}
          </div>
          <GlassScrollBar />
        </DatePickerContent>
      )}
    </DatePicker>
  )
}

export default GlassDateRangePicker
