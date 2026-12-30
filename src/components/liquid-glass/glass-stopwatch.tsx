'use client'

// GlassStopwatch — how long something takes, with its laps.
//
//          02:14.37
//    ( Lap )      ( Stop )        Start and Stop are one button, and so are Lap and Reset
//    ───────────────────────
//    Lap 3             00:12.05   the lap that runs, on top
//    Lap 2  Slowest    01:10.90
//    Lap 1  Fastest    00:51.42
//
//   <GlassStopwatch onLapsChange={setLaps} />
//   <GlassStopwatch precision={0} variant="plain" />        // whole seconds, whose digits roll
//
// It reckons with the clock, not with frames: a tab in the background or a phone that slept has lost
// nothing. The digits are written straight to the page, so nothing around them is drawn again while it runs,
// and nothing is written while it is off the screen. An hour or a hundred of them make the number smaller,
// never the card wider. A length of time is a number of milliseconds.
//
// A screen reader hears the time when it stops and at each lap, and may ask for it in between. Needs
// @ui-sdk/core and @ui-sdk/react. Under reduced motion only whole seconds go by, and the rest is there once it
// stops. Without WebGL2 the card is a frosted one. COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type Ref } from 'react'

import { GlassCard } from './glass-card'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { heightOf, INK, slideHeight, still, tellGlass, TONE, upTo, useAnswers, useValue } from './glass-parts'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'

export type GlassStopwatchProps = {
  /** What it starts with when time has gone by already, in ms, and goes back to nothing from on Reset. Default 0. */
  defaultValue?: number
  /** Whether it runs. Pass it to control it. */
  running?: boolean
  /** Whether it runs from the start. Default `false`. */
  defaultRunning?: boolean
  /** Runs at Start and at Stop, with the time on it in ms. */
  onRunningChange?: (running: boolean, ms: number) => void
  /** How long each lap took, in ms, the first one first. Pass it to control them. */
  laps?: number[]
  /** The laps it starts with when it keeps them itself. */
  defaultLaps?: number[]
  /** Runs with every lap, and with none on Reset. */
  onLapsChange?: (laps: number[]) => void
  /** Runs at Reset. */
  onReset?: () => void
  /** How many places it has after the second. With 0 its digits roll. Default 2. */
  precision?: 0 | 1 | 2
  /** Whether it takes laps. Default `true`. */
  lappable?: boolean
  /** A number 32, 48 or 56 px tall. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `glass` (default): on a GlassCard. `plain`: nothing under it, for a surface of your own. */
  variant?: 'glass' | 'plain'
  disabled?: boolean
  /** Default `'Start'`. */
  startLabel?: string
  /** Default `'Stop'`. */
  stopLabel?: string
  /** Default `'Lap'`. */
  lapLabel?: string
  /** Default `'Reset'`. */
  resetLabel?: string
  /** The name of a lap. Default `Lap 3`. */
  lapName?: (lap: number) => string
  /** The accessible name of the list. Default `'Laps'`. */
  lapsLabel?: string
  /** What stands at the fastest of three laps or more. Default `'Fastest'`. */
  fastestLabel?: string
  /** What stands at the slowest. Default `'Slowest'`. */
  slowestLabel?: string
  /** The language of the digits and of what is read out. Default: the page's. */
  locale?: string
  /** Its width (18rem by default) and its place. */
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onReset'>

const SIZE = {
  sm: { width: 'w-60', number: 32, button: 'lg' },
  md: { width: 'w-72', number: 48, button: 'xl' },
  lg: { width: 'w-80', number: 56, button: 'xl' },
} as const
/** How long a parent may take to say that it runs or stands, for the moment of the press to count (ms). */
const ANSWER = 2000

/** A length of time, or nothing for what is none. */
const real = (ms: number | undefined) => (ms && ms > 0 && Number.isFinite(ms) ? ms : 0)
const sum = (laps: readonly number[]) => laps.reduce((all, lap) => all + real(lap), 0)
/** Side by side, and one under the other where the words are too long for that. */
const HALF = 'min-w-fit max-w-full grow basis-[calc(50%-0.25rem)]'

/** The clock's face in a language's digits: `02:14.37`, `1:02:14.37`. */
function faceOf(locale: string) {
  const plain = new Intl.NumberFormat(locale, { useGrouping: false })
  const two = new Intl.NumberFormat(locale, { useGrouping: false, minimumIntegerDigits: 2 })
  const digits = Array.from({ length: 10 }, (_, i) => plain.format(i))
  const point = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).formatToParts(0.1).find((part) => part.type === 'decimal')?.value ?? '.'
  const pair = (n: number) => (n < 100 ? digits[Math.floor(n / 10)] + digits[n % 10] : two.format(n))
  const unit = (n: number, of: string, most = 0) => new Intl.NumberFormat(locale, { style: 'unit', unit: of, unitDisplay: 'long', maximumFractionDigits: most }).format(n)
  const cut = (ms: number, places: number) => Math.floor(ms / 10 ** (3 - places)) / 10 ** places
  return {
    whole: (ms: number) => {
      const s = Math.floor(ms / 1000)
      return `${s >= 3600 ? `${plain.format(Math.floor(s / 3600))}:` : ''}${pair(Math.floor(s / 60) % 60)}:${pair(s % 60)}`
    },
    rest: (ms: number, places: number) => {
      const c = Math.floor(ms / 10) % 100
      return places === 0 ? '' : point + digits[Math.floor(c / 10)] + (places === 2 ? digits[c % 10] : '')
    },
    /** In words: "2 minutes, 14.37 seconds". */
    words: (ms: number, places: number) => {
      const h = Math.floor(ms / 3600000)
      const m = Math.floor(ms / 60000) % 60
      return new Intl.ListFormat(locale, { type: 'unit' }).format([h ? unit(h, 'hour') : '', h || m ? unit(m, 'minute') : '', unit(cut(ms % 60000, places), 'second', places)].filter(Boolean))
    },
  }
}
/** How wide a face is, in em: a figure and a colon or a point. */
const widthOf = (face: string) => [...face].reduce((em, sign) => em + (/\p{Nd}/u.test(sign) ? 0.66 : 0.32), 0)

export function GlassStopwatch({
  defaultValue,
  running: givenRunning,
  defaultRunning = false,
  onRunningChange,
  laps: givenLaps,
  defaultLaps,
  onLapsChange,
  onReset,
  precision = 2,
  lappable = true,
  size = 'md',
  variant = 'glass',
  disabled,
  startLabel = 'Start',
  stopLabel = 'Stop',
  lapLabel = 'Lap',
  resetLabel = 'Reset',
  lapName = (lap) => `Lap ${lap}`,
  lapsLabel = 'Laps',
  fastestLabel = 'Fastest',
  slowestLabel = 'Slowest',
  locale: ownLocale,
  className = '',
  ref,
  ...rest
}: GlassStopwatchProps) {
  const locale = usePageLocale(ownLocale)
  const face = useMemo(() => faceOf(locale), [locale])
  const [running, setRunning] = useValue(givenRunning, defaultRunning)
  const [laps, setLaps] = useValue(givenLaps, defaultLaps ?? [], onLapsChange)
  const s = SIZE[size]

  // ── The time ──
  // What had gone by when it last stopped, and since when it runs.
  const time = useRef({ before: real(defaultValue), from: null as number | null, seen: 0 })
  const elapsed = (at = Date.now()) => {
    const t = time.current
    if (t.from === null) return t.before
    // (A clock that was set back takes nothing away.)
    if (at < t.seen) t.from -= t.seen - at
    t.seen = at
    return t.before + at - t.from
  }
  // The moment of the press counts, not the one at which the page is drawn anew.
  const press = useRef({ on: false, at: 0 })
  useLayoutEffect(() => {
    const t = time.current
    const now = Date.now()
    const at = press.current.on === running && now - press.current.at < ANSWER ? press.current.at : now
    if (running && t.from === null) Object.assign(t, { from: at, seen: at })
    else if (!running && t.from !== null) {
      t.before = Math.max(t.before, t.before + at - t.from)
      t.from = null
    }
  }, [running])

  // ── What is seen ──
  const whole = useRef<HTMLSpanElement>(null)
  const part = useRef<HTMLSpanElement>(null)
  const lapNow = useRef<HTMLSpanElement>(null)
  // (What React writes, once. From then on `paint` does, on every render and as the time goes by.)
  const [first] = useState(() => ({ whole: face.whole(time.current.before), part: face.rest(time.current.before, precision), em: widthOf(face.whole(time.current.before) + face.rest(time.current.before, precision)) }))
  const [second, setSecond] = useState(Math.floor(time.current.before / 1000))
  const [moved, setMoved] = useState(time.current.before > 0)
  const latest = useRef({ laps, precision, running, face })
  latest.current = { laps, precision, running, face }
  const paint = useCallback(() => {
    const { laps, precision, running, face } = latest.current
    const ms = elapsed()
    const quiet = running && still()
    const write = (el: HTMLElement | null, text: string) => void (el && el.textContent !== text && (el.textContent = text))
    const [a, b] = [face.whole(ms), face.rest(ms, precision)]
    write(whole.current, a)
    write(part.current, b)
    if (part.current) part.current.style.visibility = quiet ? 'hidden' : ''
    const box = whole.current?.parentElement ?? null
    box?.style.setProperty('--em', widthOf(a + b).toFixed(2))
    const lap = Math.max(0, ms - sum(laps))
    write(lapNow.current, face.whole(lap) + (quiet ? '' : face.rest(lap, precision)))
    setSecond(precision === 0 ? Math.floor(ms / 1000) : 0)
    return ms
  }, [])
  useLayoutEffect(() => void paint())

  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = root.current
    if (!running || !el) return
    setMoved(true)
    let frame = 0
    let timer = 0
    let there = false
    const next = () => {
      const ms = paint()
      const step = precision === 0 || still() ? 1000 : 100
      // raf-ok: digits written as text, which change on every frame while it runs; no glass moves with them
      if (precision === 2 && step === 100) frame = requestAnimationFrame(next)
      else timer = window.setTimeout(next, step - (ms % step))
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
    // Nothing is written where nobody sees it.
    const watch = new IntersectionObserver((entries) => {
      const seen = entries.at(-1)?.isIntersecting ?? true
      if (seen === there) return
      there = seen
      stop()
      if (there) next()
    })
    watch.observe(el)
    return () => {
      watch.disconnect()
      stop()
    }
  }, [running, precision, paint])

  // ── What is pressed ──
  const [said, setSaid] = useState('')
  // (Laps may come quicker than a parent of yours answers: the next one is added to those that were told.)
  const told = useRef(laps)
  const box = useRef<HTMLDivElement>(null)
  const high = useRef<number | undefined>(undefined)
  const answers = useAnswers(givenLaps, () => told.current, () => void (told.current = latest.current.laps))
  useLayoutEffect(() => {
    if (givenLaps === undefined || laps.length === 0) told.current = laps
    if (box.current && slideHeight(box.current, high.current)) tellGlass(box.current)
    high.current = undefined
  }, [laps.length])
  const put = (next: number[]) => {
    high.current = heightOf(box.current)
    told.current = next
    answers(next)
    setLaps(next)
  }
  const toggle = () => {
    const at = Date.now()
    const ms = elapsed(at)
    press.current = { on: !running, at }
    if (running) setSaid(face.words(ms, precision))
    else setSaid('')
    setRunning(!running)
    onRunningChange?.(!running, ms)
  }
  const other = () => {
    if (running) {
      const lap = Math.max(0, elapsed() - sum(told.current))
      setSaid(`${lapName(told.current.length + 1)}, ${face.words(lap, precision)}`)
      return put([...told.current, lap])
    }
    time.current = { before: 0, from: null, seen: 0 }
    setMoved(false)
    setSaid('')
    if (told.current.length) put([])
    paint()
    onReset?.()
  }

  // With two there is a faster one, and that is seen without a word.
  const [least, most] = laps.length > 2 ? [Math.min(...laps.map(real)), Math.max(...laps.map(real))] : [NaN, NaN]
  const idle = !running && !moved && !laps.length
  const joined = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  const row = 'flex min-h-10 items-center gap-2 py-2 text-sm tabular-nums'
  const inside = (
    <>
      <div className="@container w-full">
        <div
          role="timer"
          dir="ltr"
          style={{ '--em': first.em.toFixed(2), fontSize: `min(${s.number}px, calc(100cqw / var(--em)))`, height: s.number * 1.2 } as React.CSSProperties}
          className="flex items-center justify-center leading-[1.2] font-semibold tracking-tight whitespace-nowrap tabular-nums"
        >
          {precision === 0 ? (
            <GlassCounter value={second} text={face.whole(second * 1000)} follow="near" />
          ) : (
            <>
              <span ref={whole}>{first.whole}</span>
              <span ref={part}>{first.part}</span>
            </>
          )}
        </div>
      </div>
      <div className="flex w-full flex-wrap gap-2 pt-4">
        {(lappable || !running) && (
          <GlassSoftButton size={s.button} disabled={disabled} aria-disabled={idle || undefined} className={`${HALF} aria-disabled:opacity-40`} onClick={() => idle || other()}>
            {lappable && (running || idle) ? lapLabel : resetLabel}
          </GlassSoftButton>
        )}
        <GlassSoftButton size={s.button} variant={running ? 'destructive' : 'solid'} disabled={disabled} className={HALF} onClick={toggle}>
          {running ? stopLabel : startLabel}
        </GlassSoftButton>
      </div>
      {/* (On the card the bar has the room beside the times. On a surface of yours there may be none.) */}
      <div ref={box} className={`relative overflow-clip ${variant === 'glass' ? '-mx-3 w-[calc(100%+1.5rem)]' : 'w-full'}`}>
        {laps.length > 0 && (
          <>
            {/* (Half a row at its foot says that there are more.) */}
            <ul role="list" aria-label={lapsLabel} className={`mt-4 max-h-[13.75rem] overflow-y-auto text-start ${variant === 'glass' ? 'px-3' : ''} ${NO_BARS}`}>
              <li className={`${row} border-t border-current/15`}>
                <span className="min-w-0 flex-1 wrap-anywhere">{lapName(laps.length + 1)}</span>
                <span ref={lapNow} dir="ltr" />
              </li>
              {laps
                .map((lap, i) => (
                  <li key={i} className={`${row} border-t border-current/10 transition-opacity duration-200 starting:opacity-0`}>
                    <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 wrap-anywhere">
                      <span className="min-w-0">{lapName(i + 1)}</span>
                      {real(lap) === least && least < most && <span className={`text-xs font-medium ${TONE.green.text}`}>{fastestLabel}</span>}
                      {real(lap) === most && least < most && <span className={`text-xs font-medium ${TONE.red.text}`}>{slowestLabel}</span>}
                    </span>
                    <span dir="ltr">{face.whole(real(lap)) + face.rest(real(lap), precision)}</span>
                  </li>
                ))
                .reverse()}
            </ul>
            <GlassScrollBar />
          </>
        )}
      </div>
      <span role="status" className="sr-only fixed!">
        {said}
      </span>
    </>
  )
  const own = `flex flex-col items-center ${upTo(className, s.width)}`
  return variant === 'glass' ? (
    <GlassCard {...{ ...rest, ref: joined }} role="group" className={`${own} ${/(^|\s)!?p-/.test(className) ? '' : 'p-5'} ${className}`}>
      {inside}
    </GlassCard>
  ) : (
    <div {...rest} ref={joined} role="group" className={`${own} ${INK} ${className}`}>
      {inside}
    </div>
  )
}

export default GlassStopwatch
