'use client'

// GlassNumberTicker — a number that moves by itself: it counts up as it comes into view, or down to a day.
//
//   <GlassNumberTicker value={12480} className="text-5xl font-semibold" />
//   <GlassNumberTicker value={0.986} from={0.5} format={{ style: 'percent' }} />
//   <GlassNumberTicker value={12480} compact suffix=" guests" />                 // 12.5K guests
//   <GlassNumberTicker until="2027-01-01T00:00" onEnd={open} />                  // 8 days 04 hours 31 min 09 sec
//
// The digits roll on GlassCounter's drums, which is what it is made of. For a number that changes because
// something happened (a slider, a new order) use GlassCounter, or GlassStat: this one makes a show of a
// number that stands still. It counts once, when half of it is in view; a new `key` has it count again.
// It has the room of its final width from the start, so nothing beside it moves (counting down from a number
// with more digits, it gives up their room as it sets off). Its size, weight and colour are those of the text
// around it.
//
// `until` is a time: the days, hours, minutes and seconds to it stand in cells, named in the page's
// language. Each cell a small plate, or with `variant="glass"` on one GlassCard, for over a picture.
//
// A screen reader hears the final number, once, and the time that is left when it is asked for. It needs
// UI SDK's packages, which the page's language (glass-dates.ts) is built on. Under reduced motion the number
// is simply there. COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'

import { GlassCard } from './glass-card'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { inlineFit, INK, noWider, PLATE, QUIET } from './glass-parts'

export type GlassNumberTickerUnit = 'days' | 'hours' | 'minutes' | 'seconds'

type Shared = {
  /** Runs once, when the drums stand still on the number, or when the time has come: at once for a time that has passed. */
  onEnd?: () => void
  /** The language of the number and of the names of the units. Default: the page's (`<html lang>`). */
  locale?: string
  /** On the whole of it: the size, weight and colour of the number; its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'className' | 'prefix'>

export type GlassNumberTickerCountProps = Shared & {
  /** The number it counts to. */
  value: number
  /** Where it begins. Default 0. */
  from?: number
  /** How long it takes, from the first digit setting off to the last standing still, in ms: about a second at the least, for the landing keeps its own time. Default 1800. */
  duration?: number
  /** How it is written: the options of Intl.NumberFormat (`{ style: 'currency', currency: 'EUR' }`), or a function. */
  format?: Intl.NumberFormatOptions | ((value: number) => string)
  /** Short: 12.5K for 12,480. Default false. */
  compact?: boolean
  /** Before the number, and still. */
  prefix?: ReactNode
  /** After the number, and still. */
  suffix?: ReactNode
  until?: undefined
}

export type GlassNumberTickerUntilProps = Shared & {
  /** The time it counts down to: a Date, a number of milliseconds or a string ("2027-01-01T00:00" is by the visitor's own clock, with a `Z` or `+04:00` by that one). */
  until: Date | number | string
  /** Which cells there are. The first takes what is over: without `days`, 52 hours. Default all four. */
  units?: GlassNumberTickerUnit[]
  /** The cells: 56, 64 or 80 px wide, and more for a long name or number. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `plain`: a small plate for each cell. `glass`: all of them on one GlassCard, for over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  value?: undefined
}

export type GlassNumberTickerProps = GlassNumberTickerCountProps | GlassNumberTickerUntilProps

export function GlassNumberTicker(props: GlassNumberTickerProps) {
  return props.until !== undefined ? <Until {...props} /> : <Count {...(props as GlassNumberTickerCountProps)} />
}

// ── Up to a number ──────────────────────────────────────────────────────────

function Count({ value, from = 0, duration = 1800, format, compact = false, prefix, suffix, onEnd, locale: ownLocale, className = '', until: _, ...rest }: GlassNumberTickerCountProps) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLSpanElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = root.current
    if (!el || seen) return
    const watch = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && setSeen(true), { threshold: 0.5 })
    watch.observe(el)
    return () => watch.disconnect()
  }, [seen])

  const written = typeof format === 'function' ? format : new Intl.NumberFormat(locale, { signDisplay: 'negative' as 'auto', ...(compact ? { notation: 'compact', maximumFractionDigits: 1 } : {}), ...format }).format
  const write = (number: number) => (Number.isNaN(number) ? '–' : written(number))
  const last = write(value)
  // Nothing is noughts in every place, so that its unit, its sign and its decimals stand from the start.
  const first = from === 0 ? last.replace(/\d/g, '0') : write(from)
  const text = seen ? last : first

  // It has ended once the drums stand still on the number: said once, and `null` from then on.
  const ended = useRef<typeof onEnd | null>(onEnd)
  if (ended.current !== null) ended.current = onEnd
  const finish = () => {
    if (!seen || ended.current === null) return
    const end = ended.current
    ended.current = null
    end?.()
  }
  useEffect(() => {
    // (The same at both ends: no drum turns, and none comes to rest.)
    if (first === last) finish()
  }, [seen])

  return (
    <span ref={root} className={`${inlineFit(className, 'block')} whitespace-nowrap tabular-nums ${className}`} {...rest}>
      <span className="sr-only fixed!">
        {prefix}
        {last}
        {suffix}
      </span>
      <span aria-hidden>
        {prefix}
        {/* The room of the final number, and the counter at the end of it, where the last digit will be. (On paper the number itself: nobody has scrolled there.) */}
        <span className="inline-grid justify-items-end [&>*]:col-start-1 [&>*]:row-start-1">
          <span className="invisible leading-[1.2] print:visible">{last}</span>
          <GlassCounter value={seen ? value : from} text={text} follow duration={duration} onRest={finish} className="leading-[1.2] print:hidden" />
        </span>
        {suffix}
      </span>
    </span>
  )
}

// ── Down to a time ──────────────────────────────────────────────────────────

const UNITS: GlassNumberTickerUnit[] = ['days', 'hours', 'minutes', 'seconds']
const SECONDS: Record<GlassNumberTickerUnit, number> = { days: 86400, hours: 3600, minutes: 60, seconds: 1 }
const CELLS = {
  sm: { cell: 'w-14 rounded-[14px] px-1 py-1.5', number: 'text-lg', name: 'text-xs leading-4' },
  md: { cell: 'w-16 rounded-2xl px-1 py-2.5', number: 'text-[28px]', name: 'text-xs' },
  lg: { cell: 'w-20 rounded-[20px] px-3 py-3', number: 'text-[40px]', name: 'text-[13px] leading-5' },
}

/** The seconds that are left, up to the last one begun, or null before the clock is known (on the server, and while hydrating). */
function useLeft(time: number, onEnd?: () => void) {
  const [left, setLeft] = useState<number | null>(null)
  const ended = useRef(onEnd)
  ended.current = onEnd
  // The time that was told to have come: each is told once.
  const told = useRef<number>(undefined)
  useEffect(() => {
    if (Number.isNaN(time)) return setLeft(null)
    let timer = 0
    const tick = () => {
      const ms = Math.max(0, time - Date.now())
      setLeft(Math.ceil(ms / 1000))
      if (!ms) {
        if (told.current !== time) ended.current?.()
        told.current = time
        return
      }
      // (On the second, not a second later. A timer sleeps for no more than 24 days, and this one for no more than a second.)
      timer = window.setTimeout(tick, ms % 1000 || 1000)
    }
    tick()
    return () => clearTimeout(timer)
  }, [time])
  return left
}

function Until({ until, units = UNITS, size = 'md', variant = 'plain', onEnd, locale: ownLocale, className = '', value: _, ...rest }: GlassNumberTickerUntilProps) {
  const locale = usePageLocale(ownLocale)
  const left = useLeft(new Date(until).getTime(), onEnd)
  const glass = variant === 'glass'
  const s = CELLS[size]
  let over = left ?? 0
  const cells = UNITS.filter((unit) => units.includes(unit)).map((unit) => {
    const many = Math.floor(over / SECONDS[unit])
    over -= many * SECONDS[unit]
    const named = new Intl.NumberFormat(locale, { style: 'unit', unit: unit.slice(0, -1), unitDisplay: 'long' })
    const name = named
      .formatToParts(many)
      .filter(({ type }) => type === 'unit')
      .map(({ value }) => value)
      .join('')
    return { unit, name, said: named.format(many), digits: new Intl.NumberFormat(locale, { minimumIntegerDigits: 2, useGrouping: false }).format(many) }
  })
  const inside = (
    <>
      <span className="sr-only fixed!">{left !== null && new Intl.ListFormat(locale, { type: 'unit' }).format(cells.map(({ said }) => said))}</span>
      {cells.map(({ unit, name, digits }, i) => (
        <span
          key={unit}
          aria-hidden
          className={`relative flex min-w-min flex-1 flex-col items-center whitespace-nowrap ${s.cell} ${glass ? (i ? 'before:absolute before:inset-y-3 before:start-0 before:w-px before:bg-current/15' : '') : PLATE}`}
        >
          {/* (Before the clock is known its place is kept, and then it is there: only the time that goes by rolls.) */}
          <span className={`font-semibold tracking-tight tabular-nums ${s.number} ${left === null ? 'invisible' : ''}`}>
            <GlassCounter key={left === null ? 'unknown' : 'known'} value={left ?? 0} text={digits} follow="near" className="block leading-[1.2]" />
          </span>
          <span className={`font-medium ${s.name} ${glass ? '' : QUIET}`}>{name}</span>
        </span>
      ))}
    </>
  )
  const box = `${inlineFit(className)} ${noWider(className)} ${glass ? 'px-2' : `gap-2 ${INK}`} ${className}`
  return glass ? (
    <GlassCard role="timer" className={box} {...(rest as HTMLAttributes<HTMLDivElement>)}>
      {inside}
    </GlassCard>
  ) : (
    <span role="timer" className={box} {...rest}>
      {inside}
    </span>
  )
}

export default GlassNumberTicker
