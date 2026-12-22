'use client'

// GlassDurationPicker — how long something takes, turned in on wheels: hours and minutes, or whichever
// units you name, side by side under one band.
//
//          0          25
//        ( 1  hr      30  min )
//          2          35
//
//   <GlassDurationPicker aria-label="Cook for" defaultValue={90 * 60000} step={5} onValueChange={setTime} />
//   <GlassDurationPicker units={['minutes', 'seconds']} min={30000} max={600000} />
//
// The wheels are GlassWheelPicker's: flick one, tap above or below the band, or use the keys. The lower
// ones go round. A length of time is a number of milliseconds, as GlassStopwatch and GlassNumberTicker have
// it. What `min` and `max` leave out is fainter and is not come to rest on, and if a turn of the hours goes
// over an end, the minutes turn back to it.
//
// A value of yours between two steps, or past the last hour there is, has a row of its own rather than
// showing another one. `null` is no time yet: the wheels are quiet, and nothing is sent until one is
// turned or tapped. In a form it is one field, with the milliseconds under `name`.
//
// Needs @ui-sdk/core and @ui-sdk/react. Not glass: a flat band on whatever it lies on. Under reduced motion
// the wheels go to an entry at once. COPY VERBATIM. MIT, see LICENSE.

import { useFieldControl } from '@ui-sdk/react/field'
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type Ref } from 'react'

import { tellForm, useReset } from './controls/shared'
import { usePageLocale } from './glass-dates'
import { useAnswers } from './glass-parts'
import { GlassWheel, GlassWheelPicker } from './glass-wheel-picker'

export type GlassDurationUnit = 'days' | 'hours' | 'minutes' | 'seconds'

export type GlassDurationPickerProps = {
  /** The length of time in ms; `null` for none. Pass it to control the picker. */
  value?: number | null
  /** What it starts with when it keeps its own value, and goes back to when its form resets. Default `null`. */
  defaultValue?: number | null
  /** Runs once a wheel stands on a new entry, and on every key, with the whole of it in ms. */
  onValueChange?: (value: number) => void
  /** Which wheels there are, the largest first. Default hours and minutes. */
  units?: readonly GlassDurationUnit[]
  /** How far apart the entries of the last wheel are, in its unit. Default 1. */
  step?: number
  /** The shortest there may be, in ms. Default 0. */
  min?: number
  /** The longest there may be, in ms: the first wheel ends with it. Default: under a day, or under 31 of them with `days`. */
  max?: number
  /** A form gets the milliseconds under this name. Default: the name of the GlassField around it. */
  name?: string
  form?: string
  /** With `null`, the form asks for a time before it is sent. */
  required?: boolean
  disabled?: boolean
  /** It can be read, and not turned. */
  readOnly?: boolean
  /** The wheels turn in the first time they are seen. Default `true`. */
  intro?: boolean
  /** The language of the numbers and the units. Default: the page's. */
  locale?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  /** On the picker: its width (it is as wide as its wheels by default). */
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'role'>

const LENGTH: Record<GlassDurationUnit, number> = { days: 86400000, hours: 3600000, minutes: 60000, seconds: 1000 }
const ORDER = Object.keys(LENGTH) as GlassDurationUnit[]
/** The first wheel's entries, where no `max` says how many: up to 30 days, 23 hours, 59 minutes or seconds. */
const MOST: Record<GlassDurationUnit, number> = { days: 30, hours: 23, minutes: 59, seconds: 59 }

/** A length of time, or none for what is no number. Less than nothing is nothing. */
const real = (ms: number | null | undefined) => (ms == null || !Number.isFinite(ms) ? null : Math.max(0, ms))

type Wheel = { unit: GlassDurationUnit; length: number; step: number; last: number }
/** The wheels, the largest first; each lower one goes up to where the one before it goes on. */
const wheelsOf = (units: readonly GlassDurationUnit[], step: number, max: number | undefined): Wheel[] => {
  const all = ORDER.filter((unit) => units.includes(unit))
  if (!all.length) all.push('minutes')
  return all.map((unit, i) => {
    const length = LENGTH[unit]
    return {
      unit,
      length,
      step: i === all.length - 1 && step >= 1 ? Math.floor(step) : 1,
      last: i ? LENGTH[all[i - 1]] / length - 1 : max === undefined ? MOST[unit] : Math.floor(max / length),
    }
  })
}
/** How many of each wheel there are in a length of time. What is less than the last one's unit is left over. */
const partsOf = (wheels: Wheel[], ms: number) => {
  let rest = ms
  return wheels.map(({ length }) => {
    const n = Math.floor(rest / length)
    rest -= n * length
    return n
  })
}
const sumOf = (wheels: Wheel[], parts: number[]) => parts.reduce((all, n, i) => all + n * wheels[i].length, 0)
const upTo = (last: number, step: number) => Array.from({ length: Math.floor(last / step) + 1 }, (_, i) => i * step)

export function GlassDurationPicker({
  value: givenValue,
  defaultValue,
  onValueChange,
  units = ['hours', 'minutes'],
  step = 1,
  min: ownMin,
  max: ownMax,
  name,
  form,
  required = false,
  disabled = false,
  readOnly = false,
  intro,
  locale: ownLocale,
  className,
  ref,
  ...rest
}: GlassDurationPickerProps) {
  const field = useFieldControl()
  const id = useId()
  const locale = usePageLocale(ownLocale)
  const which = units.join()
  const max = real(ownMax) ?? undefined
  const wheels = useMemo(() => wheelsOf(which.split(',') as GlassDurationUnit[], step, max), [which, step, max])
  const grain = wheels[wheels.length - 1].length * wheels[wheels.length - 1].step
  // The ends, on a step.
  const low = Math.ceil((real(ownMin) ?? 0) / grain) * grain
  const high = max === undefined ? Infinity : Math.max(low, Math.floor(max / grain) * grain)

  const words = useMemo(() => {
    const number = new Intl.NumberFormat(locale, { useGrouping: false })
    const unit = (of: GlassDurationUnit, unitDisplay: 'short' | 'long') =>
      new Intl.NumberFormat(locale, { style: 'unit', unit: of.slice(0, -1), unitDisplay })
        .formatToParts(5)
        .filter((part) => part.type === 'unit')
        .map((part) => part.value)
        .join(' ')
    return { number, unit }
  }, [locale])

  // ── The value ─────────────────────────────────────────────────────────────

  // What is shown: yours, but for the moment between a turn and your answer.
  const value = givenValue === undefined ? undefined : real(givenValue)
  const [held, setHeld] = useState<number | null>(value !== undefined ? value : real(defaultValue))
  const latest = useRef({ held, value })
  latest.current = { held, value }
  const answers = useAnswers<number | null>(
    value,
    () => latest.current.held,
    () => latest.current.value !== undefined && setHeld(latest.current.value),
  )
  const parts = held === null ? null : partsOf(wheels, held)
  // With no time the wheels stand quiet where they last stood, and that is what a turn of one of them goes on from.
  const stood = useRef<number | null>(null)
  if (held !== null) stood.current = held
  const stands = held ?? stood.current ?? low
  // (A reset puts them back to where they began, with no motion.)
  const [resets, setResets] = useState(0)

  const sent = useRef<HTMLInputElement>(null)
  const tells = useRef(false)
  /** A wheel stands on `n`. (From what was last turned to and not from what was last drawn: two wheels may land together.) */
  const turn = (i: number, n: number) => {
    const now = partsOf(wheels, latest.current.held ?? stood.current ?? low)
    now[i] = n
    const next = Math.min(high, Math.max(low, sumOf(wheels, now)))
    if (next === latest.current.held) return
    latest.current.held = next
    tells.current = true
    answers(next)
    setHeld(next)
    onValueChange?.(next)
  }

  // ── The entries ───────────────────────────────────────────────────────────

  // A value between two steps, or past the last entry, has a row of its own, and keeps it: the wheel would jump if it went.
  const [odd, setOdd] = useState<{ of: Wheel[]; rows: number[][] }>({ of: wheels, rows: [] })
  const rows = odd.of === wheels ? odd.rows : []
  const more = wheels.map(({ step, last }, i) => {
    const n = parts?.[i]
    const had = rows[i] ?? []
    return n === undefined || (n <= last && n % step === 0) || had.includes(n) ? had : [...had, n]
  })
  if (odd.of !== wheels || more.some((had, i) => had !== (rows[i] ?? had) || had.length !== (rows[i]?.length ?? 0))) setOdd({ of: wheels, rows: more })

  const options = wheels.map((wheel, i) => {
    const all = upTo(wheel.last, wheel.step)
    const numbers = more[i].length ? [...new Set([...all, ...more[i]])].sort((a, b) => a - b) : all
    // What the wheels before this one hold, and the most that those after it can add.
    const now = partsOf(wheels, stands)
    const before = sumOf(wheels, now.map((n, k) => (k < i ? n : 0)))
    const after = i === wheels.length - 1 ? 0 : wheel.length - grain
    return numbers.map((n) => ({ value: n, label: words.number.format(n), disabled: before + n * wheel.length + after < low || before + n * wheel.length > high }))
  })

  // ── The form ──────────────────────────────────────────────────────────────

  const off = disabled || !!field?.disabled
  const fill = () => {
    // (By the browser's own setter: past React's, an `onChange` on the form would hear nothing of it.)
    if (sent.current) Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(sent.current, held === null ? '' : String(held))
  }
  useLayoutEffect(() => {
    fill()
    if (tells.current) tellForm(sent.current, 'input', 'change')
    tells.current = false
  }, [held])
  const root = useRef<HTMLDivElement | null>(null)
  const began = useRef(real(defaultValue))
  useReset(root, () => {
    if (value === undefined) {
      stood.current = null
      latest.current.held = began.current
      setHeld(began.current)
      setResets((n) => n + 1)
    }
    fill()
  })
  // The wheels have fields of their own: the form hears of one, this one.
  useEffect(() => {
    const el = root.current
    if (!el) return
    const quiet = (event: Event) => event.target !== sent.current && event.stopPropagation()
    for (const type of ['input', 'change']) el.addEventListener(type, quiet)
    return () => {
      for (const type of ['input', 'change']) el.removeEventListener(type, quiet)
    }
  }, [])

  return (
    <GlassWheelPicker
      {...rest}
      ref={(el) => {
        root.current = el
        if (typeof ref === 'function') return ref(el)
        if (ref) ref.current = el
      }}
      intro={intro}
      disabled={disabled}
      readOnly={readOnly}
      className={className}
    >
      {wheels.map(({ unit }, i) => (
        <GlassWheel
          key={`${unit} ${resets}`}
          // (Named by itself: a Field around it would give the first wheel its own name, which is that of them all.)
          id={`${id}-${unit}`}
          aria-labelledby={`${id}-${unit}`}
          aria-label={words.unit(unit, 'long')}
          unit={words.unit(unit, 'short')}
          loop={i > 0}
          form={form}
          options={options[i]}
          value={parts ? parts[i] : null}
          onValueChange={(n) => turn(i, n)}
        />
      ))}
      {/* What a form reads and checks, and where the browser points if there is no time yet. */}
      <input
        ref={sent}
        type="text"
        name={held === null ? undefined : (name ?? field?.name)}
        form={form}
        required={required}
        disabled={off}
        defaultValue={held === null ? '' : String(held)}
        aria-hidden
        tabIndex={-1}
        onFocus={() => root.current?.querySelector<HTMLElement>('[data-wheel]')?.focus({ preventScroll: true })}
        className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
      />
    </GlassWheelPicker>
  )
}

export default GlassDurationPicker
