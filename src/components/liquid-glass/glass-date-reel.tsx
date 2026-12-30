'use client'

// GlassDateReel — a date and time picker of wheels that turn through one band across them.
//
//        Sep   24   2026    8   55   AM
//      ( Oct   25   2027    9   00   PM )      ← the band: one quiet fill across every reel
//        Nov   26   2028   10   05
//
//   <GlassDateReel aria-label="Send at" defaultValue="2026-12-10T09:00" />
//   <GlassDateReel mode="date" min="2026-01-01" max="2027-12-31" />
//   <GlassDateReel mode="time" minuteStep={5} hourCycle={24} />
//
// Every reel is a segment of UI SDK's Date Input (Time Input with `mode="time"`): the segment's
// own input lies over its reel, so the keyboard, typing, the form, the Field it is in and the ARIA
// (a group of spinbuttons) are UI SDK's, and the reels are drawn over them. The value is UI SDK's:
// an ISO string ("2026-12-10T09:00", "2026-12-10" or "09:00"), and `onValueChange` runs once a new
// entry stands in the band. Flick a reel and it glides on and lands on an entry; drag it past its first or
// last entry and it stretches and comes back; a tap above or below the band turns that entry in;
// the wheel turns it too. The month, the day, the hour and the minute go round; the year and AM/PM
// end. Needs @ui-sdk/core and @ui-sdk/react. COPY VERBATIM. MIT.
//
// The band is not glass: a flat fill, no engine, no picture of the page. Above it, a sharp copy of
// the reels shows what the band holds.
//
// The motion was measured frame by frame on Arc UI's Date reel (uiarc.dev/components/date-reel):
// its drum (20° a row, a radius of 3.36 rows, a perspective four radii away, opacity cos^1.5), its
// drag (one row per row of arc under the finger), its flick (friction of e^-3t that lands on an
// entry), its settle (a spring of ω 17.5, ζ 1.04), its stretch (`rubberBand`, 3 rows, 0.5) and its
// way in (each reel 70 ms after the last). Only what a recording of its page shows was taken; the
// code is the kit's own (DATE_REEL).

import { DateInput, DateInputSegment, createDateInputController, type DateInputSegmentData } from '@ui-sdk/react/date-input'
import { TimeInput, TimeInputSegment, createTimeInputController } from '@ui-sdk/react/time-input'
import { useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore, type ComponentProps, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react'

import { tellForm } from './controls/shared'
import { inFullYear, readDayHours } from './glass-dates'
import { inlineFit } from './glass-parts'
import { DATE_REEL, NODES, Reels, makeReel, mod, reelFade, reelIndex, reelValue, wheelPx, type ReelSpec } from './glass-reels'

export { DATE_REEL }

export type GlassDateReelMode = 'datetime' | 'date' | 'time'

type DateInputProps = ComponentProps<typeof DateInput>

export type GlassDateReelProps = {
  /** Which reels: date and time (default), the date alone, or the time alone. */
  mode?: GlassDateReelMode
  /** The value, as UI SDK's Date Input takes it: `"2026-12-10T09:00"`, `"2026-12-10"` or `"09:00"`. Pass it to control the picker. */
  value?: string | null
  /** The value it starts with when uncontrolled. Left out, the reels start at now, or at the nearest that `min` and `max` allow. */
  defaultValue?: string | null
  /** Runs once a new entry stands in the band, and on every change from the keyboard. */
  onValueChange?: DateInputProps['onValueChange']
  /** The earliest value (ISO). Also where the year reel begins (default: 100 years back). */
  min?: string
  /** The latest value (ISO). Also where the year reel ends (default: 20 years ahead). */
  max?: string
  /** A 12 or 24 hour clock. Defaults to the locale's. */
  hourCycle?: 12 | 24
  /** The language for the reels' order, month names and AM/PM. Defaults to the page's. */
  locale?: string
  /** Dates that can't be chosen (UI SDK's matchers). Date modes only. */
  unavailable?: DateInputProps['unavailable']
  /** Minutes between two entries of the minute reel: 1 (default), 5, 10, 15 or 30. */
  minuteStep?: 1 | 5 | 10 | 15 | 30
  /** The reels turn in, one after another, the first time the picker is seen. Default `true`. */
  intro?: boolean
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** Submits the ISO value under this name. */
  name?: string
  form?: string
  /** UI SDK's controller (`createDateInputController()`, or `createTimeInputController()` with `mode="time"`), to set the value from elsewhere: the reels turn to it. */
  controller?: { setValue: (value: string | null) => boolean; getValue: () => string | null }
  'aria-label'?: string
  'aria-labelledby'?: string
  /** On the picker: its width (it is as wide as its reels by default). */
  className?: string
}

/** The nearest value `min` and `max` allow, each of which may be a day alone. (A year reel ends with them: past its end it would show another year than the value's.) */
const within = (at: string, min?: string, max?: string) => {
  const to = (end: string) => (end + at.slice(end.length)).slice(0, at.length)
  return min && at < to(min) ? to(min) : max && at > to(max) ? to(max) : at
}
/** Calls `change` whenever the page's language (`<html lang>`) changes: a site that switches language without a reload. */
const onPageLang = (change: () => void) => {
  const watch = new MutationObserver(change)
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
  return () => watch.disconnect()
}
const pad2 = (v: number) => String(v).padStart(2, '0')
const daysIn = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate()

type Type = DateInputSegmentData['type']

/** What a part that is empty stands at, and takes once another is turned: now, minutes and seconds at 0. */
function partOf(type: Type, now: Date, twelve: boolean) {
  const hour = now.getHours()
  if (type === 'hour') return twelve ? hour % 12 || 12 : hour
  if (type === 'dayPeriod') return hour >= 12 ? 1 : 0
  if (type === 'day') return now.getDate()
  if (type === 'month') return now.getMonth() + 1
  return type === 'year' ? now.getFullYear() : 0
}

/** The ISO value for these segments with one of them changed (empty ones take now). */
function compose(segments: DateInputSegmentData[], mode: GlassDateReelMode, change: Partial<Record<Type, number>>, now: Date) {
  const f: Partial<Record<Type, number>> = {}
  for (const s of segments) if (s.editable) f[s.type] = change[s.type] ?? s.value ?? undefined
  const has = (t: Type) => segments.some((s) => s.type === t)
  const twelve = has('dayPeriod')
  const hour24 = !has('hour')
    ? 0
    : twelve
      ? ((f.hour ?? partOf('hour', now, true)) % 12) + ((f.dayPeriod ?? partOf('dayPeriod', now, true)) === 1 ? 12 : 0)
      : (f.hour ?? partOf('hour', now, false))
  let time = `${pad2(hour24)}:${pad2(f.minute ?? 0)}`
  if (has('second')) time += `:${pad2(f.second ?? 0)}`
  if (mode === 'time') return time
  const year = f.year ?? now.getFullYear()
  const month = f.month ?? now.getMonth() + 1
  const day = Math.min(f.day ?? now.getDate(), daysIn(year, month))
  const date = `${String(year).padStart(4, '0')}-${pad2(month)}-${pad2(day)}`
  return mode === 'date' ? date : `${date}T${time}`
}

/** Now, as the value of this mode, on the minute step. */
function nowValue(mode: GlassDateReelMode, step: number) {
  const d = new Date()
  d.setMinutes(Math.round(d.getMinutes() / step) * step, 0, 0)
  const time = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
  const date = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
  return mode === 'time' ? time : mode === 'date' ? date : `${date}T${time}`
}

/** The reels of a date: a part that is still empty takes now, within `min` and `max`. */
class DateReels extends Reels<Type> {
  now = () => new Date()
}

/** The names of a type's entries in this locale. */
function specOf(segment: DateInputSegmentData, locale: string | undefined, step: number, years: [number, number]): ReelSpec<Type> {
  const { type } = segment
  if (type === 'month') {
    const fmt = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
    const names = Array.from({ length: 12 }, (_, m) => fmt.format(Date.UTC(2001, m, 1)))
    return { type, min: 1, count: 12, step: 1, cyclic: true, label: (v) => names[v - 1] ?? '' }
  }
  if (type === 'year') return { type, min: years[0], count: years[1] - years[0] + 1, step: 1, cyclic: false, label: String }
  if (type === 'dayPeriod') {
    const fmt = new Intl.DateTimeFormat(locale, { hour: 'numeric', hour12: true, timeZone: 'UTC' })
    const name = (h: number) => fmt.formatToParts(Date.UTC(2001, 0, 1, h)).find((p) => p.type === 'dayPeriod')?.value ?? (h < 12 ? 'AM' : 'PM')
    const names = [name(9), name(21)]
    return { type, min: 0, count: 2, step: 1, cyclic: false, label: (v) => names[v] ?? '' }
  }
  const s = type === 'minute' ? step : 1
  const twoDigits = type === 'minute' || type === 'second' || (type === 'hour' && segment.min === 0)
  return {
    type,
    min: segment.min,
    count: Math.floor((segment.max - segment.min) / s) + 1,
    step: s,
    cyclic: true,
    label: (v) => (twoDigits ? pad2(v) : String(v)),
  }
}

export function GlassDateReel({
  mode = 'datetime',
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  hourCycle,
  locale,
  unavailable,
  minuteStep = 1,
  intro = true,
  controller,
  className = '',
  ...rest
}: GlassDateReelProps) {
  const own = useMemo(() => (mode === 'time' ? createTimeInputController() : createDateInputController()), [mode])
  const ctl = controller ?? own
  const reels = useMemo(() => new DateReels(), [])
  // Month names and AM/PM in the page's language; English on the server and while hydrating, as UI SDK's segments are.
  // Followed while the picker is on the page, and handed to UI SDK too: it reads the page's language once, when the
  // picker mounts, and its hour cycle (whether there is an AM/PM reel) comes from it.
  const names = useSyncExternalStore(
    onPageLang,
    () => locale ?? (document.documentElement.lang || navigator.language),
    () => locale ?? 'en-US',
  )
  const [start] = useState(() => (value === undefined && defaultValue === undefined ? within(nowValue(mode, minuteStep), min, max) : defaultValue))
  // Another mode is another field (its `key`), which would begin at `start` again: what was chosen goes over to it.
  const [was, setWas] = useState<{ mode: GlassDateReelMode; ctl: typeof ctl; left?: string | null; time?: string }>({ mode, ctl })
  if (was.mode !== mode || was.ctl !== ctl) {
    // (A day alone has no hour: the one it had is kept for when it is asked for again.)
    const had = was.ctl.getValue(), time = had?.slice(10) || was.time
    setWas({ mode, ctl, time, left: value === undefined && was.mode !== mode && was.mode !== 'time' && mode !== 'time' ? had && mode === 'datetime' ? had.slice(0, 10) + (time ?? '') : had : undefined })
  }
  const segmentsRef = useRef<DateInputSegmentData[]>([])
  const root = useRef<HTMLDivElement>(null)
  const [, look] = useReducer((n: number) => n + 1, 0)
  const [introState, setIntro] = useState<'wait' | 'play' | 'done'>(intro ? 'wait' : 'done')

  // UI SDK's date input tells the form around it nothing of a change: it is told here, of what the
  // reels set and of what is typed or stepped. (Not of what your code sets, as with every control.)
  const tell = () => tellForm(root.current?.querySelector('input[type="hidden"]') ?? root.current, 'input', 'change')
  const reel = {
    getValue: () => ctl.getValue(),
    setValue: (next: string | null) => {
      const done = ctl.setValue(next)
      if (done) tell()
      return done
    },
  }
  reels.now = () => (mode === 'time' ? new Date() : new Date(within(nowValue('datetime', 1), min, max)))
  reels.commit = (type, v) => {
    reel.setValue(compose(segmentsRef.current, mode, { [type]: v }, reels.now()))
    // (Refused by code of yours that draws nothing anew for it, it turns back. One that answers late has this long, in ms.)
    if (value !== undefined) setTimeout(look, 600)
  }

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const read = () => (reels.reduced = media.matches)
    read()
    media.addEventListener('change', read)
    return () => {
      media.removeEventListener('change', read)
      reels.stop()
    }
  }, [reels])

  // The way in: the first time half of it is on screen, each reel turns in from DATE_REEL.intro rows
  // back (a reel that ends comes from its other end), one after another, as it fades in.
  useEffect(() => {
    if (introState !== 'wait' || !root.current) return
    const el = root.current
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        reels.enter()
        setIntro('play')
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [introState, reels])

  useLayoutEffect(() => void (was.left !== undefined && was.ctl.setValue(was.left)), [was])
  // (UI SDK keeps what was typed in the hours of the old clock: 2:30 PM would read 02:30 on one of 24.)
  useLayoutEffect(() => void (ctl.getValue() && ctl.setValue(ctl.getValue())), [hourCycle, names, mode])
  const thisYear = new Date().getFullYear()
  const years: [number, number] = [min ? Number(min.slice(0, 4)) || thisYear - 100 : thisYear - 100, max ? Number(max.slice(0, 4)) || thisYear + 20 : thisYear + 20]

  const shared = {
    value,
    defaultValue: start,
    onValueChange: (...[next, details]: Parameters<NonNullable<GlassDateReelProps['onValueChange']>>) => {
      // 27 is typed for 2027: that is what it is set to instead.
      const whole = next && mode !== 'time' && details.reason === 'input-change' ? inFullYear(next, min, max) : next
      if (whole !== next) {
        details.cancel()
        return void reel.setValue(whole)
      }
      onValueChange?.(next, details)
      if (!['imperative', 'reset', 'restore'].includes(details.reason)) tell()
    },
    min,
    max,
    hourCycle,
    locale: names,
    controller: ctl,
    className: 'relative isolate flex',
    ...rest,
  }

  const render = ({ segments, disabled, readOnly }: { segments: DateInputSegmentData[]; disabled: boolean; readOnly: boolean }) => {
    segmentsRef.current = segments
    return <ReelRow segments={segments} disabled={disabled} readOnly={readOnly} reels={reels} locale={names} step={minuteStep} years={years} mode={mode} ctl={reel} playing={introState === 'play'} />
  }

  return (
    <div ref={root} data-reel-intro={introState === 'wait' ? '' : undefined} className={`[:where(&)]:relative ${inlineFit(className)} select-none ${className}`}>
      {mode === 'time' ? (
        <TimeInput {...(shared as ComponentProps<typeof TimeInput>)}>{render as never}</TimeInput>
      ) : (
        <DateInput key={mode} {...(shared as DateInputProps)} granularity={mode === 'date' ? 'day' : 'minute'} unavailable={unavailable}>
          {render as never}
        </DateInput>
      )}
    </div>
  )
}

function ReelRow({
  segments,
  disabled,
  readOnly,
  reels,
  locale,
  step,
  years,
  mode,
  ctl,
  playing,
}: {
  segments: DateInputSegmentData[]
  disabled: boolean
  readOnly: boolean
  reels: DateReels
  locale: string | undefined
  step: number
  years: [number, number]
  mode: GlassDateReelMode
  ctl: { getValue: () => string | null; setValue: (value: string | null) => boolean }
  playing: boolean
}) {
  const editable = segments.filter((s) => s.editable)
  const height = 2 * DATE_REEL.radius * DATE_REEL.row

  // A value that changed from outside the reels (a key, a typed digit, the controller, a month that
  // shortens the day) turns the reels to it on the spring, the shorter way round, one after another.
  // A key or a typed digit turns them on the spring a release lands on; the controller, on a softer one.
  useLayoutEffect(() => {
    const pace = performance.now() - reels.keyAt < 250 ? DATE_REEL.spring : DATE_REEL.set
    let order = 0
    for (const s of editable) {
      const reel = reels.reels.get(s.type)
      if (!reel || s.value === null) continue
      // A value past a reel that ends (a year typed outside its wheel) holds the reel at its end.
      const want = reel.spec.cyclic ? reelIndex(reel.spec, s.value) : Math.max(0, Math.min(reel.spec.count - 1, reelIndex(reel.spec, s.value)))
      const current = reel.spec.cyclic ? mod(reel.target, reel.spec.count) : reel.target
      const same = reel.value === s.value
      reel.value = s.value
      if (want === current) continue
      // (On its way to where the finger sent it, it goes on: what another reel has set is no news of this one.)
      if (reel.motion === 'drag' || (reel.commit && same)) continue
      let to = want
      if (reel.spec.cyclic) {
        const n = reel.spec.count
        let d = mod(want - current, n)
        if (d > n / 2) d -= n
        to = reel.target + d
      }
      reels.settle(reel, to, { wait: order * DATE_REEL.stagger, pace })
      order++
    }
  })

  return (
    <>
      {/* The band: one flat fill across every reel, behind the entry each one holds. */}
      <div
        aria-hidden
        className="pointer-events-none relative z-[1] -me-[100%] w-full shrink-0 rounded-xl bg-black/[0.05] dark:bg-white/[0.1]"
        style={{ height: DATE_REEL.row, marginBlock: (height - DATE_REEL.row) / 2 }}
      />
      {editable.map((s, i) => (
        <ReelColumn key={s.type} segment={s} disabled={disabled} readOnly={readOnly} order={i} reels={reels} locale={locale} step={step} years={years} mode={mode} ctl={ctl} height={height} playing={playing} twelve={editable.some((part) => part.type === 'dayPeriod')} />
      ))}
      {/* The text between segments (slashes, a colon) is UI SDK's and stays out of sight: reels stand side by side. */}
      {segments
        .filter((s) => !s.editable)
        .map((s) => (
          <Segment key={s.key} mode={mode} segment={s} className="hidden" />
        ))}
    </>
  )
}

function Segment({ mode, ...props }: { mode: GlassDateReelMode } & ComponentProps<typeof DateInputSegment>) {
  return mode === 'time' ? <TimeInputSegment {...(props as ComponentProps<typeof TimeInputSegment>)} /> : <DateInputSegment {...props} />
}

function ReelColumn({
  segment,
  disabled,
  readOnly,
  order,
  reels,
  locale,
  step,
  years,
  mode,
  ctl,
  height,
  playing,
  twelve,
}: {
  segment: DateInputSegmentData
  disabled: boolean
  readOnly: boolean
  order: number
  reels: DateReels
  locale: string | undefined
  step: number
  years: [number, number]
  mode: GlassDateReelMode
  ctl: { getValue: () => string | null; setValue: (value: string | null) => boolean }
  height: number
  playing: boolean
  /** The clock goes to twelve. */
  twelve: boolean
}) {
  const el = useRef<HTMLDivElement>(null)
  const drum = useRef<HTMLSpanElement>(null)
  const lens = useRef<HTMLSpanElement>(null)
  const spec = useMemo(
    () => specOf(segment, locale, step, years),
    [segment.type, segment.min, segment.max, locale, step, years[0], years[1]],
  )

  // The reel's model: made once, its entries kept up to date (a month changes the days).
  useLayoutEffect(() => {
    let reel = reels.reels.get(segment.type)
    // (An empty one stands at now, which is what it takes once another is turned.)
    const raw = reelIndex(spec, segment.value ?? partOf(segment.type, reels.now(), twelve))
    const at = spec.cyclic ? raw : Math.max(0, Math.min(spec.count - 1, raw))
    if (!reel) {
      reel = makeReel(spec, at, segment.value)
      reels.reels.set(segment.type, reel)
    } else if (reel.spec !== spec) {
      const resting = reel.motion === 'rest'
      reel.spec = spec
      if (resting) reel.pos = reel.target = reel.spring.x = at
    }
    reel.el = el.current
    reel.drum = Array.from(drum.current?.children ?? []) as HTMLElement[]
    reel.lens = Array.from(lens.current?.children ?? []) as HTMLElement[]
    reel.shown = []
    reels.draw(reel)
  }, [reels, segment.type, spec])

  useEffect(() => () => void reels.reels.delete(segment.type), [reels, segment.type])

  // The wheel turns the reel too (not the page); it lands on the nearest entry once the wheel stops.
  useEffect(() => {
    const node = el.current
    if (!node) return
    const onWheel = (e: WheelEvent) => {
      const reel = reels.reels.get(segment.type)
      if (!reel || disabled || readOnly) return
      e.preventDefault()
      reels.roll(reel, wheelPx(e, node.clientHeight))
    }
    node.addEventListener('wheel', onWheel, { passive: false })
    return () => node.removeEventListener('wheel', onWheel)
  }, [reels, segment.type, disabled, readOnly])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const reel = reels.reels.get(segment.type)
    if (!reel || disabled || e.button !== 0) return
    // The press focuses the reel's input (for the keyboard) without placing a caret or selecting,
    // and without the focus ring: an input shows it however it was focused, so a press marks it
    // (`data-pressed`) and the ring waits for a key.
    e.preventDefault()
    const input = e.currentTarget.querySelector('input') as HTMLInputElement | null
    if (input) {
      input.dataset.pressed = ''
      input.focus({ preventScroll: true })
    }
    if (readOnly) return
    e.currentTarget.setPointerCapture(e.pointerId)
    reels.grab(reel, e.clientY, e.pointerId)
    e.currentTarget.closest('[data-slot]')?.setAttribute('data-dragging', '')
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const reel = reels.reels.get(segment.type)
    if (reel?.drag?.pointer === e.pointerId) reels.pull(reel, e.clientY)
  }

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const reel = reels.reels.get(segment.type)
    if (reel?.drag?.pointer !== e.pointerId) return
    e.currentTarget.closest('[data-slot]')?.removeAttribute('data-dragging')
    const box = e.currentTarget.getBoundingClientRect()
    reels.letGo(reel, e.type === 'pointerup' ? e.clientY - (box.top + box.height / 2) : undefined)
  }

  // Keys the reel takes over from UI SDK. With a minute step, the arrow keys go from entry to entry
  // (UI SDK steps by one minute), and a typed minute between two entries is taken to the nearer one
  // when the reel is left, or a form sent from it. The year reel ends where its wheel ends (UI SDK's year runs from 1 to
  // 9999 and goes round): Home and End go to its first and last year, and the arrows stop there.
  const onKeyDownCapture = (e: KeyboardEvent) => {
    reels.keyAt = performance.now()
    if (e.key !== 'Shift' && e.target instanceof HTMLElement) delete e.target.dataset.pressed
    if (e.key === 'Enter') onStep()
    if (readOnly || disabled || segment.value === null) return
    const at = reelIndex(spec, segment.value)
    let to: number | null = null
    if (spec.type === 'year') {
      const by = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key]
      if (e.key === 'Home') to = 0
      else if (e.key === 'End') to = spec.count - 1
      else if (by) to = Math.max(0, Math.min(spec.count - 1, at + by))
    } else if (spec.step > 1) {
      const by = { ArrowUp: 1, ArrowDown: -1, PageUp: 3, PageDown: -3 }[e.key]
      if (by) to = at + by
    }
    if (to === null) return
    e.preventDefault()
    e.stopPropagation()
    ctl.setValue(compose(reelSegments(reels), mode, { [spec.type]: reelValue(spec, to) }, reels.now()))
  }
  /** Takes a typed minute between two entries to the nearer one. */
  const onStep = () => {
    const now = ctl.getValue()
    const typed = Number(now?.match(/(?:^|T)\d\d:(\d\d)/)?.[1])
    if (spec.type !== 'minute' || readOnly || disabled || !now || !(typed % spec.step)) return
    // (58 is the last entry, not the first of the same hour.)
    const near = reelValue(spec, Math.min(spec.count - 1, reelIndex(spec, typed)))
    ctl.setValue(now.replace(/((?:^|T)\d\d:)\d\d/, `$1${String(near).padStart(2, '0')}`))
  }
  const onBlur = (e: FocusEvent<HTMLInputElement>) => {
    delete e.currentTarget.dataset.pressed
    // (The digit that ends the minute takes the focus on, to AM and PM, before React has drawn it: what was typed is read right after that, and before another key can come.)
    queueMicrotask(onStep)
  }

  const labels = useMemo(() => Array.from({ length: Math.min(spec.count, 400) }, (_, i) => spec.label(spec.min + i * spec.step)), [spec])
  const item = 'absolute inset-x-0 top-1/2 text-center whitespace-nowrap will-change-transform'
  const itemStyle: CSSProperties = { height: DATE_REEL.row, marginTop: -DATE_REEL.row / 2, lineHeight: `${DATE_REEL.row}px`, opacity: 0 }

  return (
    <div
      ref={el}
      data-reel={segment.type}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDownCapture={onKeyDownCapture}
      className="relative cursor-grab touch-none px-2 text-lg tabular-nums in-data-dragging:cursor-grabbing in-data-disabled:cursor-default in-data-disabled:opacity-50"
      style={{ height, '--reel-i': order } as CSSProperties}
    >
      {/* As wide as its widest entry. (And 14 typed in it is taken where the clock goes to twelve.) */}
      <span ref={segment.type === 'hour' ? readDayHours : undefined} aria-hidden className="invisible grid font-medium" style={{ height: DATE_REEL.row, lineHeight: `${DATE_REEL.row}px`, marginTop: height / 2 - DATE_REEL.row / 2 }}>
        {labels.map((l, i) => (
          <span key={i} className="col-start-1 row-start-1 whitespace-nowrap">
            {l}
          </span>
        ))}
      </span>
      {/* The drum: every row, faint, under the band. */}
      <span
        ref={drum}
        aria-hidden
        data-reel-drum=""
        className="pointer-events-none absolute inset-x-2 inset-y-0 z-0 text-neutral-500 in-data-reel-intro:opacity-0 dark:text-neutral-400"
        style={{ transition: reelFade(playing ? order : 0) }}
      >
        {Array.from({ length: NODES }, (_, i) => (
          <span key={i} data-reel-item="" className={item} style={itemStyle} />
        ))}
      </span>
      {/* What the band holds, sharp, over it. */}
      <span
        ref={lens}
        aria-hidden
        data-reel-drum=""
        data-reel-window=""
        className={`pointer-events-none absolute inset-x-2 z-[2] overflow-hidden font-medium ${segment.value === null ? 'text-neutral-500 dark:text-neutral-400' : 'text-neutral-900 dark:text-white'} in-data-reel-intro:opacity-0 in-data-invalid:text-[#FF3B30] dark:in-data-invalid:text-[#FF453A]`}
        style={{ top: height / 2 - DATE_REEL.row / 2, height: DATE_REEL.row, transition: reelFade(playing ? order : 0) }}
      >
        {Array.from({ length: NODES }, (_, i) => (
          <span key={i} data-reel-item="" className={item} style={{ ...itemStyle, top: DATE_REEL.row / 2 }} />
        ))}
      </span>
      {/* UI SDK's segment: the spinbutton the keyboard, the form and assistive technology use, over the
          whole reel, its text out of sight. No on-screen keyboard: on a phone the reel is turned.
          UI SDK selects the segment's text whenever its value changes while it has focus. iOS draws
          that selection itself, over the page, and ignores ::selection on a field: a dark box at the
          start of the reel, in the band, all the while it turns. It leaves out the selection of a
          field that is fully transparent, so a field focused by a press is (`data-pressed`). */}
      <Segment
        mode={mode}
        segment={segment}
        inputMode="none"
        onBlur={onBlur}
        className="absolute inset-0 z-[3] size-full cursor-[inherit] appearance-none rounded-xl bg-transparent text-transparent caret-transparent forced-color-adjust-none outline-none! selection:bg-transparent data-pressed:opacity-0 focus-visible:not-data-pressed:ring-2 focus-visible:not-data-pressed:ring-[#3291FF]"
      />
    </div>
  )
}

/** The segments as the reels last saw them (for composing a value from a key the reel took over). */
function reelSegments(reels: DateReels): DateInputSegmentData[] {
  return Array.from(reels.reels.values()).map(
    (r) => ({ type: r.spec.type, value: r.value, editable: true, key: r.spec.type, text: '', min: r.spec.min, max: r.spec.min + (r.spec.count - 1) * r.spec.step, empty: r.value === null, label: '' }) as DateInputSegmentData,
  )
}

export default GlassDateReel
