'use client'

// GlassAnalogClock — what time it is, on a face with hands.
//
//   <GlassAnalogClock seconds />                                               // now, where the visitor is
//   <GlassAnalogClock label="Tokyo" timeZone="Asia/Tokyo" size="md" />         // 68, 96 or 132 px
//   <GlassAnalogClock at="2026-10-16T09:00Z" className="w-52" />               // a moment of yours, in a size of yours
//
// The face is a GlassPanel, round; nested in a card or a panel it is a quiet fill, and with `variant="bare"`
// nothing at all. All that is on it is drawn in shares of the face, so it is the same clock in any width.
// The second hand ticks on the kit's spring. The minute hand creeps, as in life, where the seconds are shown.
// For a clock that is read across a room take GlassFlipClock, and for several places in a list GlassWorldClock.
//
// It goes by the clock, not by counting (glass-clock.ts). The server does not know the time: until the page
// is awake the face is there without its hands. With `at` and `timeZone` they are there from the start.
//
// Needs @ui-sdk/core and @ui-sdk/react (for the page's language). Under reduced motion the hands are simply
// where they belong. Without WebGL2 the face is a frosted one. COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useRef, type HTMLAttributes, type ReactNode, type Ref } from 'react'

import { useClock } from './glass-clock'
import { usePageLocale } from './glass-dates'
import { GlassPanel } from './glass-panel'
import { inline, givesWay, INK, noContent, noWider, ownWidth, SPRING } from './glass-parts'

export type GlassAnalogClockSize = 'sm' | 'md' | 'lg'

export type GlassAnalogClockProps = {
  /** The moment it shows, where that is not now: a Date, its milliseconds, or a string with its zone (`2026-10-16T09:00Z`). */
  at?: Date | number | string
  /** Where the clock hangs: an IANA name, `Asia/Tokyo`. Default: the visitor's own time zone. */
  timeZone?: string
  /** Whether it has a second hand. Default `false`. */
  seconds?: boolean
  /** The hours as numbers, in the language's digits. Default: at `lg`, where there is room for them. */
  numerals?: boolean
  /** 68, 96 or 132 px across. Default `lg`. */
  size?: GlassAnalogClockSize
  /** `panel` (default): the face is a pane of glass. `bare`: nothing under the hands, for a surface of yours. */
  variant?: 'panel' | 'bare'
  /** Its name, under it: a city, a person. */
  label?: ReactNode
  /** Colour of the second hand, in any CSS colour. Default: the kit's blue. */
  color?: string
  /** What a screen reader hears where there is no time: `at` is no moment, or the browser does not know the zone. Default `'No time'`. */
  emptyLabel?: string
  /** The language of the numbers and of the time that is read out. Default: the page's. */
  locale?: string
  ref?: Ref<HTMLDivElement>
  /** Its width, with which all of it grows, and its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

// ── The numbers, in hundredths of the face ──────────────────────────────────

/** Gauge's three sizes. The smaller the face, the stronger its marks. */
const SIZES: Record<GlassAnalogClockSize, { width: string; own: string; marks: number }> = {
  sm: { width: 'w-17', own: '[--glass-own:68px]', marks: 2.4 },
  md: { width: 'w-24', own: '[--glass-own:96px]', marks: 2 },
  lg: { width: 'w-33', own: '[--glass-own:132px]', marks: 1.4 },
}
/** The marks end here; the numbers stand on this circle, 12 px tall at `lg`. */
const EDGE = 45
const NUMBERS = { radius: 36.5, size: 9.2 }
/** Where there are numbers the two hands end before them. */
const HAND = { hour: { to: 23, width: 5 }, minute: { to: 36, width: 3.4 }, second: { from: -9, to: 40, width: 1.2 } }
const SHORT = { hour: 20, minute: 30 }

const round = (n: number) => +n.toFixed(3)
/** A stroke along each of these hours (or minutes: `of` 60) from one circle to another. */
const strokes = (of: number, from: number, skip: (n: number) => boolean = () => false) =>
  Array.from({ length: of }, (_, n) => {
    if (skip(n)) return ''
    const [x, y] = [Math.sin((n / of) * 2 * Math.PI), -Math.cos((n / of) * 2 * Math.PI)]
    return `M${round(x * from)} ${round(y * from)}L${round(x * EDGE)} ${round(y * EDGE)}`
  }).join('')
const HOURS = strokes(12, 40)
const MINUTES = strokes(60, 43.5, (n) => n % 5 === 0)
const HOURS_SHORT = strokes(12, 43.5)

/** The kit's blue, by the page and by the tone of the glass around it. */
const BLUE = 'text-[#0088ff] dark:text-[#0091ff] [[data-glass-tone=light]_&]:text-[#0088ff] [[data-glass-tone=dark]_&]:text-[#0091ff]'
const LAYER = 'pointer-events-none absolute inset-0 size-full!'

/** One hand: a layer of its own as large as the face, which the compositor turns while the page is busy. */
function Hand({ angle, ticks, from = 0, to, width }: { angle: number; ticks: boolean; from?: number; to: number; width: number }) {
  // The way it turned last, added up: from 59 to 60 it goes on and not all the way back, and to another time the shorter way.
  // (From a small number: a browser keeps no fractions of a degree in one of ten digits.)
  const at = useRef(angle % 360)
  const by = ((((angle - at.current) % 360) + 540) % 360) - 180
  at.current += by
  return (
    <svg
      aria-hidden="true"
      viewBox="-50 -50 100 100"
      data-clock-hand=""
      // kit-ok: a clock's hand: it ticks on the kit's spring, and goes to another time as any plain part moves
      className={`${LAYER} transition-[rotate] motion-reduce:transition-none ${ticks ? 'duration-[600ms]' : 'duration-[250ms]'}`}
      style={{ rotate: `${round(at.current)}deg`, transitionTimingFunction: ticks ? SPRING : 'cubic-bezier(0.2,0.8,0.2,1)' }}
    >
      <path d={`M0 ${-from}V${-to}`} stroke="currentColor" strokeWidth={width} strokeLinecap="round" />
    </svg>
  )
}

export function GlassAnalogClock({
  at,
  timeZone,
  seconds = false,
  size = 'lg',
  numerals = size === 'lg',
  variant = 'panel',
  label,
  color,
  emptyLabel = 'No time',
  locale: ownLocale,
  className = '',
  ref,
  ...rest
}: GlassAnalogClockProps) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const time = useClock({ at, timeZone, seconds, locale, root })
  const s = SIZES[size]
  const joined = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  const digits = new Intl.NumberFormat(locale)
  const wall = time ? time.wall / 1000 : 0
  // Whether it goes on by itself, by no more than a minute, or to another time: all hands do the same, and arrive together.
  const last = useRef({ wall, ticks: true })
  if (last.current.wall !== wall) last.current = { wall, ticks: Math.abs(wall - last.current.wall) <= 60 }
  const { ticks } = last.current

  const face = (
    <>
      <svg aria-hidden="true" viewBox="-50 -50 100 100" className={LAYER} stroke="currentColor" strokeLinecap="round">
        <path d={numerals ? HOURS_SHORT : HOURS} strokeWidth={s.marks} className="opacity-60" />
        {numerals && (
          <>
            <path d={MINUTES} strokeWidth={0.7} className="opacity-40" />
            {Array.from({ length: 12 }, (_, i) => {
              const turn = ((i + 1) / 12) * 2 * Math.PI
              return (
                <text key={i} x={round(Math.sin(turn) * NUMBERS.radius)} y={round(-Math.cos(turn) * NUMBERS.radius)} dy="0.355em" textAnchor="middle" fontSize={NUMBERS.size} stroke="none" fill="currentColor" className="font-medium">
                  {digits.format(i + 1)}
                </text>
              )
            })}
          </>
        )}
      </svg>
      {time === undefined && (
        <span aria-hidden className="absolute inset-0 grid place-items-center text-xl opacity-40">
          –
        </span>
      )}
      {time && (
        // (They fade in as the page wakes and learns the time, apart from their turning.)
        <span className="absolute inset-0 overflow-clip transition-opacity duration-150 starting:opacity-0">
          <Hand ticks={ticks} angle={wall / 120} {...HAND.hour} {...(numerals && { to: SHORT.hour })} />
          <Hand ticks={ticks} angle={wall / 10} {...HAND.minute} {...(numerals && { to: SHORT.minute })} />
          <span className={seconds ? BLUE : ''} style={seconds ? { color } : undefined}>
            {seconds && <Hand ticks={ticks} angle={wall * 6} {...HAND.second} />}
            <svg aria-hidden="true" viewBox="-50 -50 100 100" className={LAYER}>
              <circle r={3.4} fill="currentColor" />
            </svg>
          </span>
        </span>
      )}
    </>
  )
  const box = `aspect-square shrink-0 rounded-full ${ownWidth(className) ? 'w-full' : `${s.width} max-w-full`}`
  return (
    // (A name of yours wants something to be the name of.)
    <div ref={joined} role={rest['aria-label'] || rest['aria-labelledby'] ? 'group' : undefined} className={`${inline(className)} min-h-fit ${noWider(className)} ${noContent(className, s.own)} shrink-0 flex-col items-center gap-2 ${givesWay(className)} ${className}`} {...rest}>
      {variant === 'panel' ? <GlassPanel className={box}>{face}</GlassPanel> : <span className={`relative block ${box} ${INK}`}>{face}</span>}
      {label != null && label !== '' && <span className={`max-w-full text-center text-[13px] leading-5 font-medium text-pretty wrap-anywhere ${INK}`}>{label}</span>}
      {time !== null && (time ? <time dateTime={new Date(time.at).toISOString()} className="sr-only fixed!">{time.text}</time> : <span className="sr-only fixed!">{emptyLabel}</span>)}
    </div>
  )
}

export default GlassAnalogClock
