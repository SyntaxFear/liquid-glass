'use client'

// GlassBookingSlots — an appointment out of the ones that are free: a month in which only the days with
// free times can be pressed, and the times of the day beside it.
//
//   (‹)   October 2026 ⌄   (›)      Friday, October 16
//   Mon Tue Wed Thu Fri Sat Sun     Morning
//    12  13  14  15 (16) 17  18     ( 9:00 AM ) ( 9:30 AM )
//    19  20  21  22  23  24  25     (10:00 AM )               under each other where there is no room beside
//                                   Afternoon
//                                   ( 1:00 PM ) ( 2:30 PM )
//
//   <GlassBookingSlots aria-label="Visit" slots={['2026-10-16T09:00', '2026-10-16T09:30']} onValueChange={setSlot} />
//   <GlassBookingSlots slots={slots} loading={loading} onMonthChange={load} name="slot" required />
//
// A time is a plain string, "2026-10-16T09:00": the day and the clock as they are where the appointment is,
// with no time zone. You say which are free; one that is taken is left out, or stands there `disabled`.
// Turning to another day only looks at it: what is chosen stays, with a blue dot under its day, until another
// time is pressed. A time that is no longer in `slots` is no longer chosen, and is not sent.
// The month is GlassCalendar's, on one pane with the times. UI SDK owns the days (Calendar); the times are
// a listbox. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion nothing travels. Without WebGL2 it
// is a plain frosted panel. COPY VERBATIM. MIT, see LICENSE.

import { formatDate, isISODate } from '@ui-sdk/react/date'
import { useFieldControl } from '@ui-sdk/react/field'
import { useCallback, useId, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode, type Ref } from 'react'

import { tellForm, useReset } from './controls/shared'
import { GlassCalendar } from './glass-calendar'
import { GlassCard } from './glass-card'
import { usePageLocale, useToday } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { clockOf } from './glass-event-days'
import { FRAMED, Glyph, noWider, ownHeight, across, ownWidth, softButton, useInputShake, useValue } from './glass-parts'
import { GlassScrollArea } from './glass-scroll-area'
import { GlassSkeleton } from './glass-skeleton'
import { useGrow } from './glass-grow'
import { SURFACE_CARD } from './glass-surface'

export type GlassBookingSlot =
  | string
  | {
      /** The day and the time, `"2026-10-16T09:00"`. */
      value: string
      /** What stands on it in place of the time: `"9:00 to 9:45"`. */
      label?: string
      /** It is there, and taken. */
      disabled?: boolean
    }

export type GlassBookingSlotsProps = {
  /** The times, in any order: a string for a free one, or `{ value, label, disabled }`. */
  slots: readonly GlassBookingSlot[]
  /** The time that is chosen, `"2026-10-16T09:00"`. `null` is none. Pass it to control it. */
  value?: string | null
  /** What it starts with when it keeps its own value, and goes back to when its form resets. */
  defaultValue?: string | null
  /** Runs with the time that was pressed. */
  onValueChange?: (value: string) => void
  /** The times are on their way: places for them stand there as long as there are none. Default `false`. */
  loading?: boolean
  /** Runs with the month that is turned to, `"2026-11"`, to fetch its times. Without it the months end where the times do. */
  onMonthChange?: (month: string) => void
  /** The first day that can be turned to, `"2026-10-16"`. Default: the first with a time. */
  min?: string
  /** The last day. Default: the last with a time, or none with `onMonthChange`. */
  max?: string
  /** `glass` (default): on a pane of the glass that opens over the page. `plain`: nothing under it, for a surface of your own. */
  variant?: 'glass' | 'plain'
  /** What stands under the times: whose clock it is, the price. */
  children?: ReactNode
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** The form gets the value under this name. Default: the name of the GlassField around it. */
  name?: string
  form?: string
  /** A 12 or 24 hour clock. Default: the language's. */
  hourCycle?: 12 | 24
  /** The day a week begins on, 0 for Sunday. Default: the language's. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
  /** The language of the names and of the clock. Default: the page's. */
  locale?: string
  /** Today, `"2026-10-16"`, which has a dot. Default: by the visitor's own clock. */
  today?: string
  /** What stands there when there is no time at all. Default `'No free times'`. */
  empty?: ReactNode
  /** The accessible name of the month. Default `'Day'`. */
  dayLabel?: string
  /** Before noon. Default `'Morning'`. */
  morningLabel?: string
  /** From noon. Default `'Afternoon'`. */
  afternoonLabel?: string
  /** From 5 in the afternoon. Default `'Evening'`. */
  eveningLabel?: string
  /** What the blue dot stands for, read out after its day. Default `'Chosen'`. */
  chosenLabel?: string
  /** The accessible name of the button that goes back a month. Default `'Previous'`. */
  previousLabel?: string
  /** The accessible name of the button that goes on. Default `'Next'`. */
  nextLabel?: string
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

type Slot = { value: string; day: string; clock: string; label?: string; disabled: boolean }

const TIME = /^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d/
/** A time as it is written here, or none: seconds and a zone after it are left out. */
const timeAt = (value: unknown) => (typeof value === 'string' && TIME.test(value) && isISODate(value.slice(0, 10)) ? value.slice(0, 16) : null)

const minuteOf = (clock: string) => +clock.slice(0, 2) * 60 + +clock.slice(3)

/** In order, each once, and nothing that is no time. */
function inOrder(slots: readonly GlassBookingSlot[]): Slot[] {
  const all = new Map<string, Slot>()
  for (const slot of slots) {
    const { value: given, label, disabled } = typeof slot === 'string' ? { value: slot } : slot
    const value = timeAt(given)
    if (value && !all.has(value)) all.set(value, { value, day: value.slice(0, 10), clock: value.slice(11), label, disabled: !!disabled })
  }
  return [...all.values()].sort((a, b) => (a.value < b.value ? -1 : 1))
}

export function GlassBookingSlots({
  slots,
  value: given,
  defaultValue,
  onValueChange,
  loading = false,
  onMonthChange,
  min,
  max,
  variant = 'glass',
  children,
  disabled,
  readOnly,
  required,
  name,
  form,
  hourCycle,
  weekStartsOn,
  locale: ownLocale,
  today,
  empty = 'No free times',
  dayLabel = 'Day',
  morningLabel = 'Morning',
  afternoonLabel = 'Afternoon',
  eveningLabel = 'Evening',
  chosenLabel = 'Chosen',
  previousLabel,
  nextLabel,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  ref,
  ...rest
}: GlassBookingSlotsProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const sent = useRef<HTMLInputElement>(null)
  const locale = usePageLocale(ownLocale)
  const field = useFieldControl()
  const off = !!(disabled || field?.disabled)
  useInputShake(root, true)
  // (Another day may have more times, under the month on a phone: the pane goes to its new height.)
  const inside = useRef<HTMLDivElement>(null)
  useGrow(root, inside, !ownHeight(className))

  const all = useMemo(() => inOrder(slots).filter(({ day }) => (!min || day >= min) && (!max || day <= max)), [slots, min, max])
  const [held, setValue] = useValue<string | null>(given, defaultValue ?? null, (next) => {
    // (A reset to none is no time that was pressed: only who keeps the value has to hear of it.)
    if (next !== null || given !== undefined) onValueChange?.(next as string)
  })
  // (One that was taken meanwhile is chosen no more: seen, read out and sent, it is none.)
  const chosen = all.find((slot) => slot.value === timeAt(held) && !slot.disabled) ?? null
  const value = chosen?.value ?? null

  // The day that is looked at: the one turned to, the chosen one, or the first with a free time. When its times have gone, the next that has some.
  const [turned, setTurned] = useState<string | null>(null)
  const [seen, setSeen] = useState<string | null>(null)
  // The month that is shown is that of the day, until it is turned to another. (Held here, it stays where it is while its times come and go.)
  const clocked = useToday()
  const [month, setMonth] = useState<string | null>(null)
  // (A time that you choose from outside is shown; one that was pressed here, and comes late, turns nothing back.)
  const [pressed, setPressed] = useState<string | null>(null)
  const [was, setWas] = useState(held)
  if (held !== was) {
    setWas(held)
    if (timeAt(held) !== pressed) {
      setPressed(null)
      if (held) {
        setTurned(null)
        setMonth(null)
      }
    }
  }
  const days = useMemo(() => new Set(all.map((slot) => slot.day)), [all])
  const wish = turned ?? chosen?.day ?? seen ?? all.find((slot) => !slot.disabled)?.day ?? all[0]?.day ?? null
  const day = wish && (days.has(wish) ? wish : ([...days].find((other) => other > wish) ?? [...days].at(-1) ?? null))
  const now = all.filter((slot) => slot.day === day)
  // (Times of somebody else may end before the month that was turned to: without `onMonthChange` nobody can be there.)
  const past = !!month && !onMonthChange && !!all.length && (month < (min ?? all[0].day).slice(0, 7) || month > (max ?? all.at(-1)!.day).slice(0, 7))
  const shown = (past ? null : month) ?? (day ?? seen ?? [min, today ?? clocked].filter((one) => !!one).sort().at(-1))?.slice(0, 7)
  // (Its times are on their way: places stand there for them, and its days are not yet said to be taken.)
  if (day && day !== seen) setSeen(day)
  const waits = loading && !all.some((slot) => slot.day.slice(0, 7) === shown)
  const clock = useMemo(() => clockOf(locale, hourCycle), [locale, hourCycle])
  const parts = [
    { name: morningLabel, from: '00:00', to: '12:00' },
    { name: afternoonLabel, from: '12:00', to: '17:00' },
    { name: eveningLabel, from: '17:00', to: '24:00' },
  ]
    .map((part) => ({ ...part, slots: now.filter((slot) => slot.clock >= part.from && slot.clock < part.to) }))
    .filter((part) => part.slots.length > 0)

  // One tab stop: the time that had the focus, the chosen one, or the first that is free.
  const [at, setAt] = useState<string | null>(null)
  const free = now.filter((slot) => !slot.disabled)
  const stop = (free.find((slot) => slot.value === at) ?? free.find((slot) => slot.value === value) ?? free[0])?.value
  const within = useRef(false)
  const optionOf = (time?: string) => list.current?.querySelector<HTMLElement>(`[data-slot-time="${time}"]`)
  // (The one with the focus was taken away: another has it.)
  useLayoutEffect(() => {
    if (!within.current || !document.activeElement?.matches('body, :disabled')) return
    if (stop || !now.length) return optionOf(stop)?.focus()
    // (None of this day is free any more: the day has it, and another is one arrow away.)
    within.current = false
    root.current?.querySelector<HTMLElement>('[role=gridcell][tabindex="0"]')?.focus()
  })

  const choose = (slot: Slot) => {
    if (readOnly || slot.value === value) return
    told.current = slot.value
    setPressed(slot.value)
    setTurned(slot.day)
    setValue(slot.value)
  }
  // The form is told once the value is held: one that is yours may come later, or not at all.
  const told = useRef<string | null>(null)
  useLayoutEffect(() => {
    // (By the browser's own setter: past React's, an `onChange` on the form would hear nothing of it.)
    if (sent.current) Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(sent.current, value ?? '')
    if (told.current && told.current === value) tellForm(sent.current, 'input', 'change')
    told.current = null
  }, [value])
  const first = defaultValue ?? null
  useReset(root, () => {
    if (held !== first && (given === undefined || defaultValue !== undefined)) setValue(first)
    setTurned(null)
    setSeen(null)
    setMonth(null)
  })
  const joined = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )

  /** Left and right one on, up and down to the nearest in the row above or under. */
  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const all = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=option]:not(:disabled)')]
    const from = all.indexOf(document.activeElement as HTMLElement)
    if (from < 0) return
    const forward = getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    let to = -1
    if (event.key === 'Home') to = 0
    else if (event.key === 'End') to = all.length - 1
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') to = Math.min(all.length - 1, Math.max(0, from + (event.key === forward ? 1 : -1)))
    else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const box = all[from].getBoundingClientRect()
      const way = event.key === 'ArrowDown' ? 1 : -1
      const far = all.map((el, i) => {
        const other = el.getBoundingClientRect()
        const down = (other.top - box.top) * way
        return { i, down, aside: Math.abs(other.left - box.left) }
      })
      const next = far.filter((one) => one.down > 1).sort((a, b) => (Math.abs(a.down - b.down) > 1 ? a.down - b.down : a.aside - b.aside))[0]
      to = next?.i ?? from
    }
    if (to < 0) return
    event.preventDefault()
    all[to].focus()
  }

  const heading = day && formatDate(day, locale, { weekday: 'long', month: 'long', day: 'numeric' })
  const said = { 'aria-label': label, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy }
  const names: HTMLAttributes<HTMLElement> = field ? field.props(said) : said
  const places = (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-2 pt-10">
      {Array.from({ length: 8 }, (_, i) => (
        <GlassSkeleton key={i} shape="block" className="h-10 rounded-full" />
      ))}
    </div>
  )
  const glass = variant === 'glass'
  const corners = !glass || /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[32px]'
  const room = !glass || /(^|\s)!?p-/.test(className) ? '' : 'p-3'
  const Root = glass ? GlassCard : 'div'
  return (
    <Root
      {...(glass ? SURFACE_CARD : {})}
      {...rest}
      ref={joined}
      role="group"
      aria-label={names['aria-label']}
      aria-labelledby={names['aria-labelledby']}
      aria-busy={loading || undefined}
      className={`group/glass [:where(&)]:relative ${ownWidth(className) ? across(className) : 'w-fit'} ${noWider(className)} ${corners} ${room} ${className}`}
    >
      <div className="h-full overflow-clip [overflow-clip-margin:0.75rem]">
        <div ref={inside} className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          <GlassCalendar
            variant="plain"
            aria-label={dayLabel}
            value={day}
            month={shown}
            onValueChange={setTurned}
            onMonthChange={(next) => {
              setMonth(next)
              onMonthChange?.(next)
            }}
            min={min ?? (onMonthChange ? undefined : all[0]?.day)}
            max={max ?? (onMonthChange ? undefined : all.at(-1)?.day)}
            unavailable={waits ? undefined : (date) => !days.has(date)}
            readOnly={waits}
            marks={chosen && chosen.day !== day ? [{ date: chosen.day, tone: 'blue', label: chosenLabel }] : undefined}
            weekStartsOn={weekStartsOn}
            locale={locale}
            today={today}
            disabled={off}
            previousLabel={previousLabel}
            nextLabel={nextLabel}
            className={`shrink-0 **:data-[glass-weeks]:transition-opacity ${waits ? '**:data-[glass-weeks]:opacity-40' : ''}`}
          />
          <div className="flex w-56 max-w-full shrink-0 grow flex-col text-start">
            {waits ? (
              places
            ) : day ? (
              <>
                <div id={`${id}-day`} className={`flex min-h-10 shrink-0 items-center px-2 text-[15px] font-semibold wrap-anywhere ${off ? 'opacity-40' : ''}`}>
                  {heading}
                </div>
                {/* (Room at its sides for the ring, and for the bar beside the times.) */}
                <GlassScrollArea key={day} className="-mx-3 -mb-1 transition-opacity duration-200 min-[38rem]:max-h-[18.25rem] starting:opacity-0" contentClassName="px-3 pb-1">
                  <div
                    ref={list}
                    role="listbox"
                    id={names.id ?? `${id}-times`}
                    aria-labelledby={`${names['aria-labelledby'] ? `${names['aria-labelledby']} ` : ''}${id}-day`}
                    aria-describedby={names['aria-describedby']}
                    aria-invalid={names['aria-invalid']}
                    aria-required={required || undefined}
                    aria-readonly={readOnly || undefined}
                    aria-disabled={off || undefined}
                    onKeyDown={keys}
                    tabIndex={-1}
                    // (A press on the label of the Field goes to the list, and from it to a time.)
                    onFocus={({ target }) => {
                      within.current = true
                      if (target === list.current) optionOf(stop)?.focus({ preventScroll: true })
                    }}
                    onBlurCapture={({ relatedTarget }) => void (within.current = !!list.current?.contains(relatedTarget) || !document.hasFocus())}
                  >
                    {parts.map((part, i) => (
                      <div key={part.from} role="group" aria-labelledby={`${id}-${i}`}>
                        <div id={`${id}-${i}`} role="presentation" className={`px-2 pb-1.5 text-xs font-medium ${off ? 'opacity-40' : 'opacity-60'} select-none ${i ? 'pt-3' : ''}`}>
                          {part.name}
                        </div>
                        <div role="presentation" className={`grid gap-2 ${now.some((slot) => slot.label) ? 'grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))]' : 'grid-cols-[repeat(auto-fill,minmax(6rem,1fr))]'}`}>
                          {part.slots.map((slot) => {
                            const on = slot.value === value
                            return (
                              // kit-ok: a soft button that is one of a listbox's options, of which there may be many
                              <button
                                key={slot.value}
                                type="button"
                                role="option"
                                aria-selected={on}
                                data-slot-time={slot.value}
                                data-glass-pick=""
                                tabIndex={slot.value === stop ? 0 : -1}
                                disabled={off || slot.disabled}
                                onFocus={() => setAt(slot.value)}
                                onClick={() => choose(slot)}
                                className={`${softButton('lg')} ${slot.label ? 'h-auto! min-h-10 rounded-[20px]! px-3! py-2 whitespace-normal!' : 'px-2!'} tabular-nums ${readOnly ? 'cursor-default!' : ''} ${on ? `bg-[#1e6ef4]! text-white! ${FRAMED}` : ''} ${slot.disabled ? 'line-through' : ''}`}
                              >
                                <span className="min-w-0 text-balance wrap-anywhere">{slot.label ?? clock.time(minuteOf(slot.clock))}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassScrollArea>
              </>
            ) : (
              <GlassEmptyState size="sm" icon={<Glyph name="calendar" />} title={empty} className="my-auto" />
            )}
            {children && <div className="px-2 pt-3 text-[13px] leading-5 opacity-70">{children}</div>}
          </div>
        </div>
      </div>
      {/* What a form reads and checks, and where the browser points if nothing is chosen. */}
      <input
        ref={sent}
        type="text"
        name={name ?? field?.name}
        form={form}
        defaultValue={value ?? ''}
        required={required}
        disabled={off}
        readOnly={readOnly}
        aria-hidden
        tabIndex={-1}
        onFocus={() => (optionOf(stop) ?? root.current?.querySelector<HTMLElement>('[role=gridcell] button, button'))?.focus({ preventScroll: true })}
        className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
      />
    </Root>
  )
}

export default GlassBookingSlots
