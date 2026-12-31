'use client'

// GlassMonthPicker — a month of a year in a form: a field that says it, and the twelve months that swell
// out of the field.
//
//   Billing month
//   ( October 2026         [▦] )       press anywhere on it
//   (  ‹       2026 ⌄       ›  )       the title goes to the years, the arrows a year on or back
//   (   Jan     Feb     Mar    )
//   (   Apr     May     Jun    )
//   (   Jul     Aug     Sept   )
//   (  (Oct)    Nov     Dec    )       one press chooses and shuts
//   (  [ Clear ] [ This month ])
//
//   <GlassMonthPicker aria-label="Billing month" name="month" value={month} onValueChange={setMonth} />
//   <GlassMonthPicker min="2025-03" max="2026-12" required />
//
// The value is a plain string, "2026-10", as a native `<input type="month">` has it: never a Date, so nothing
// moves by a month between a server and a browser (see glass-dates.ts). It is what the form gets under `name`.
// The names are the page's language's. A GlassField around it gives it a label, and the message when a month is
// missing or out of `min` and `max`. From one month to another is two of them, the first the `min` of the second.
// The months are GlassCalendar's own, the ones behind its title.
// UI SDK owns the behaviour of what opens (Popover: the focus, Escape, a press outside, ARIA); the kit's engine
// owns the material: the field is Input's glass, and the months one body with it. Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion it fades. Without WebGL2 it is a plain frosted field and a plain frosted panel.
// COPY VERBATIM. MIT, see LICENSE.

import { createTypeahead } from '@ui-sdk/core'
import { formatDate, isISODate } from '@ui-sdk/react/date'
import { useFieldControl } from '@ui-sdk/react/field'
import { Popover, PopoverContent, PopoverTrigger, createPopoverController } from '@ui-sdk/react/popover'
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode, type Ref } from 'react'

import { tellForm, useReset } from './controls/shared'
import { clamp, type GlassTempo } from './engine'
import { CalendarChoices, CalendarPage, monthAt, numberOf, pageWith, type CalendarLeft, type Twelve } from './glass-calendar'
import { INSIDE, PANE, turn } from './glass-date-picker'
import { usePageLocale, useToday } from './glass-dates'
import { INPUT_GLASS, INPUT_SIZES, type GlassInputSize } from './glass-input'
import { FOCUS, Glyph, upTo, useGoesAlong, useInputShake, useValue } from './glass-parts'
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from './glass-popup'
import { GlassScrollBar } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'
import type { GlassSurface } from './glass-surface'

export type GlassMonthPickerProps = {
  /** The month, `"2026-10"`. `null` is none. Pass it to control the picker. */
  value?: string | null
  /** What it starts with when it keeps its own value, and goes back to when its form resets. */
  defaultValue?: string | null
  /** Runs with the new month, or `null` when it is taken away. */
  onValueChange?: (value: string | null) => void
  /** The earliest month that can be chosen, `"2025-03"`. */
  min?: string
  /** The latest month that can be chosen. */
  max?: string
  /** 32, 40 or 48 px tall, as GlassInput. Default `md`. */
  size?: GlassInputSize
  /** What the field says while there is no month. Default: `chooseLabel`. */
  placeholder?: string
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** The form gets the value under this name. Default: the name of the GlassField around it. */
  name?: string
  form?: string
  /** The accessible name of what opens. Default `'Choose a month'`. */
  chooseLabel?: string
  /** The button that chooses the month it is. Default `'This month'`. */
  currentLabel?: ReactNode
  /** The button that takes the month away. There is none where one is `required`. Default `'Clear'`. */
  clearLabel?: ReactNode
  /** The accessible name of the button that goes back a year, or twelve. Default `'Previous'`. */
  previousLabel?: string
  /** The accessible name of the button that goes on. Default `'Next'`. */
  nextLabel?: string
  /** Whether the months are open. Pass it to control it. */
  open?: boolean
  /** Whether it starts open. Default `false`. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** The language of the names. Default: the page's. */
  locale?: string
  /** Today, `"2026-10-16"`. Default: by the visitor's own clock. */
  today?: string
  /** Which glass the field is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `quick`: it opens in 250 ms and shuts in 200. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  'aria-label'?: string
  'aria-labelledby'?: string
  /** Its width (`w-full`; 14rem by default) and its place. */
  className?: string
  /** The element around the field. */
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

/** A month as it is written, or none: "2026-10-16" says one too, "2026-13" does not. */
const monthOf = (value: string | null | undefined) => (value && isISODate(`${value.slice(0, 7)}-01`) ? value.slice(0, 7) : null)

type MonthsProps = {
  value: string | null
  /** The month it is. */
  now: string
  min: string | null
  max: string | null
  locale: string
  label: string
  previousLabel: string
  nextLabel: string
  onTake: (month: string) => void
}

/** A year of months and, behind its title, twelve years: GlassCalendar's pages without its days. */
function Months({ value, now, min, max, locale, label, previousLabel, nextLabel, onTake }: MonthsProps) {
  // (There is no year before 1 or after 9999.)
  const [first, last] = [numberOf(min ?? '0001-01'), numberOf(max ?? '9999-12')]
  const [twelve, setTwelve] = useState<Twelve>(() => {
    const on = clamp(numberOf(value ?? now), first, Math.max(first, last))
    return { of: 'months', first: Math.floor(on / 12) * 12, on }
  })
  const left = useRef<CalendarLeft | null>(null)
  const take = useRef(false)
  const [find] = useState(createTypeahead)

  const years = twelve.of === 'years'
  const [least, most] = years ? [Math.floor(first / 12), Math.floor(last / 12)] : [first, last]
  const yearName = (year: number) => formatDate(`${monthAt(clamp(year, 1, 9999) * 12)}-01`, locale, { year: 'numeric' })
  const name = years ? `${yearName(twelve.first)} – ${yearName(twelve.first + 11)}` : yearName(twelve.first / 12)

  const open = (next: Twelve) => {
    take.current = true
    find.reset()
    setTwelve(next)
  }
  const toMonths = (year: number) => open({ of: 'months', first: year * 12, on: clamp(year * 12 + (years ? numberOf(value ?? now) % 12 : 0), first, Math.max(first, last)) })
  const step = (way: 1 | -1) => {
    const off = way < 0 ? twelve.first <= least : twelve.first + 11 >= most
    return (
      <GlassSoftButton
        variant="bare"
        iconOnly
        aria-label={way < 0 ? previousLabel : nextLabel}
        aria-disabled={off || undefined}
        onClick={() => off || setTwelve(pageWith(twelve, clamp(twelve.on + way * 12, least, most)))}
        className="justify-self-center"
      >
        <Glyph name={way < 0 ? 'chevron-left' : 'chevron-right'} />
      </GlassSoftButton>
    )
  }
  return (
    <div className="[--page:12.5rem]">
      {/* (The title is a button: this is what is read out as the years go by.) */}
      <span role="status" className="sr-only fixed!">
        {name}
      </span>
      <div className="mb-1 grid h-10 grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center">
        {step(-1)}
        <GlassSoftButton
          variant="bare"
          aria-expanded={years}
          onClick={() => (years ? toMonths(twelve.on) : open({ of: 'years', first: Math.floor(twelve.on / 12) - 4, on: Math.floor(twelve.on / 12) }))}
          className="gap-1! justify-self-center ps-3! pe-2! text-[15px]! tabular-nums opacity-100!"
        >
          {name}
          <Glyph name="chevron-down" className={`opacity-60 transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${years ? 'rotate-180' : ''}`} />
        </GlassSoftButton>
        {step(1)}
      </div>
      <div className="relative isolate h-(--page)">
        <CalendarPage key={`${twelve.of} ${twelve.first}`} place={{ far: years ? 2 : 1, when: twelve.first }} left={left}>
          <CalendarChoices
            twelve={twelve}
            name={years ? name : `${label}, ${name}`}
            chosen={value ? (years ? Math.floor(numberOf(value) / 12) : numberOf(value)) : -1}
            now={years ? Math.floor(numberOf(now) / 12) : numberOf(now)}
            least={least}
            most={most}
            locale={locale}
            take={take}
            find={years ? undefined : find}
            onMove={(n) => setTwelve(pageWith(twelve, n))}
            onTake={(n) => (years ? toMonths(n) : onTake(monthAt(n)))}
            // (From the years back to the months; from the months the key is the popup's.)
            onBack={years ? () => toMonths(Math.floor(numberOf(value ?? now) / 12)) : undefined}
          />
        </CalendarPage>
      </div>
    </div>
  )
}

export function GlassMonthPicker({
  value: given,
  defaultValue,
  onValueChange,
  min: ownMin,
  max: ownMax,
  size = 'md',
  chooseLabel = 'Choose a month',
  placeholder = chooseLabel,
  disabled,
  readOnly,
  required,
  name,
  form,
  currentLabel = 'This month',
  clearLabel = 'Clear',
  previousLabel = 'Previous',
  nextLabel = 'Next',
  open,
  defaultOpen,
  onOpenChange,
  locale: ownLocale,
  today: ownToday,
  surface,
  tempo,
  id,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  ref,
  onKeyDown,
  ...rest
}: GlassMonthPickerProps) {
  const made = useId()
  const s = INPUT_SIZES[size]
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const sent = useRef<HTMLInputElement>(null)
  const locale = usePageLocale(ownLocale)
  const popup = useGlassPopup({ surface, tempo })
  const pane = useGoesAlong({ open, defaultOpen, onOpenChange: (next: boolean) => onOpenChange?.(next) }, createPopoverController)
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const fixed = !!(off || readOnly)
  useInputShake(root, true)

  const [held, setValue] = useValue(given, defaultValue ?? null, onValueChange)
  const value = monthOf(held)
  const [min, max] = [monthOf(ownMin), monthOf(ownMax)]
  const clock = useToday()
  const now = monthOf(ownToday ?? clock)
  const within = (month: string) => (!min || month >= min) && (!max || month <= max)

  // The form is told once the field holds what was chosen: a `value` that is yours may come later, or not at all.
  const chosen = useRef<string | null | undefined>(undefined)
  const change = (next: string | null) => {
    if (next !== value && !fixed) {
      chosen.current = next
      setValue(next)
    }
    pane.controller.close()
  }
  useLayoutEffect(() => {
    // (By the browser's own setter: past React's, an `onChange` on the form would hear nothing of it.)
    if (sent.current) Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(sent.current, value ? `${value}-01` : '')
    if (chosen.current === value) tellForm(sent.current, 'input', 'change')
    chosen.current = undefined
  }, [value])
  // (Turned off, or made read-only, while it is open: there is nothing left to choose.)
  useEffect(() => {
    if (fixed) pane.controller.close()
  }, [fixed, pane.controller])
  const first = defaultValue ?? null
  useReset(root, () => {
    if (held !== first && (given === undefined || defaultValue !== undefined)) setValue(first)
  })
  const joined = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )

  const text = value && formatDate(`${value}-01`, locale, { month: 'long', year: 'numeric' })
  // (For a narrow field, by its class: the text of the field stays one.)
  const short = value && formatDate(`${value}-01`, locale, { month: 'short', year: 'numeric' })
  // (A field as wide as its content, `w-fit`, has it all; and so have the words that stand in for a month.)
  const narrow = text && !/(^|\s)!?w-(fit|auto|max)(\s|$)/.test(className)
  const long = text && text.length > 14
  const said = { id, 'aria-label': label && `${label}, ${text ?? placeholder}`, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy }
  const names = field ? field.props(said) : said
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-full'
  const press = {
    ...names,
    // (A label alone would hide the month from who listens.)
    'aria-labelledby': names['aria-labelledby'] && `${names['aria-labelledby']} ${made}`,
    ref: trigger,
    type: 'button' as const,
    disabled: off,
    'data-glass-host': '',
    style: { height: s.h, paddingInline: s.pad },
    className: `group/glass relative flex w-full min-w-0 items-center gap-2 rounded-[inherit] font-medium select-none ${readOnly ? '' : 'cursor-pointer'} disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS} ${s.text} ${s.icon} ${INPUT_GLASS.fallback.clear}`,
    children: (
      <>
        <GlassPopupAnchor popup={popup} field glass={INPUT_GLASS} />
        <span id={made} className={`min-w-0 flex-1 truncate text-start ${narrow ? '@container [contain-intrinsic-inline-size:8.5em]' : ''} ${text ? '' : 'font-normal opacity-60'}`}>
          {narrow ? <><span className={long ? '@max-[10.5em]:hidden' : '@max-[8em]:hidden'}>{text}</span><span data-short={short} className={`before:content-[attr(data-short)] ${long ? '@min-[10.5em]:hidden' : '@min-[8em]:hidden'}`} /></> : text || placeholder}
        </span>
        <Glyph name="calendar" className="opacity-60" />
      </>
    ),
  }
  return (
    <div
      {...rest}
      ref={joined}
      data-month-field={made}
      className={`[:where(&)]:relative flex ${upTo(className, 'w-56')} ${corners} ${className}`}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        // As a select opens.
        if (event.defaultPrevented || event.target !== trigger.current || !/^Arrow(Down|Up)$/.test(event.key) || off || readOnly) return
        event.preventDefault()
        void pane.controller.open()
      }}
    >
      <Popover {...pane}>
        {/* kit-ok: the field itself, as the trigger beside it, on Input's glass; read-only, it opens nothing */}
        {readOnly ? <button {...press} aria-disabled /> : <PopoverTrigger {...press} />}
        <PopoverContent {...PANE} align="start" anchor={`[data-month-field="${made}"]`} aria-label={label ?? chooseLabel} initialFocus="[role=gridcell][tabindex='0']">
          <GlassPopupSurface popup={popup} />
          <div data-glass-list="" className={INSIDE}>
            <div {...turn(0)} className="w-[min(17.5rem,calc(100vw-2.5rem))]">
              {now && <Months value={value} now={now} min={min} max={max} locale={locale} label={label ?? chooseLabel} previousLabel={previousLabel} nextLabel={nextLabel} onTake={change} />}
            </div>
            <div {...turn(1)} className="flex gap-2 pt-2">
              {!required && (
                <GlassSoftButton size="lg" className="flex-1" onClick={() => change(null)}>
                  {clearLabel}
                </GlassSoftButton>
              )}
              <GlassSoftButton size="lg" className="flex-1" disabled={!now || !within(now)} onClick={() => now && change(now)}>
                {currentLabel}
              </GlassSoftButton>
            </div>
          </div>
          <GlassScrollBar />
        </PopoverContent>
      </Popover>
      {/* What a form reads, and what it checks: the first of the month as a date, whose own rules say what is wrong with it. */}
      <input type="hidden" name={name ?? field?.name} form={form} value={value ?? ''} disabled={off} />
      <input
        ref={sent}
        type="date"
        form={form}
        defaultValue={value ? `${value}-01` : ''}
        min={min ? `${min}-01` : undefined}
        max={max ? `${max}-01` : undefined}
        required={required}
        disabled={off}
        readOnly={readOnly}
        aria-hidden
        tabIndex={-1}
        onFocus={() => trigger.current?.focus({ preventScroll: true })}
        className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
      />
    </div>
  )
}

export default GlassMonthPicker
