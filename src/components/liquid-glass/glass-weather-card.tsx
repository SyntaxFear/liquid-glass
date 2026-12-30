'use client'

// GlassWeatherCard — the weather of one place: how it is now, the hours that follow, and the days.
//
//   <GlassWeatherCard place="Lisbon" temperature={16} condition="cloudy" high={19} low={12} />
//   <GlassWeatherCard
//     place="Lisbon" temperature={16} condition="cloudy" high={19} low={12}
//     hours={[{ time: '2026-10-16T15:00', temperature: 17, condition: 'rain', rain: 0.4 }]}
//     days={[{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 }]}
//   />
//   <GlassWeatherCard variant="glass" … />                       // a pane over a picture
//
// It asks no service: the weather is your app's, and it draws what it is given. A `time` and a `date` are what the
// wall and the calendar of that place say, as weather services send them, so no time zone moves them; words of
// yours ("Now", "Today") stand as they are. The numbers are written as they come: `unit` says what they are in and
// changes none. A number that is missing is a dash. The bar of a day lies where its low and high are among those
// of all the days shown.
//
// It is read, not pressed: it rests on one GlassPanel (in a dialog or a card a quiet fill), or lies on a GlassCard.
// More hours than there is room for scroll sideways (GlassScrollArea). Needs @ui-sdk/core and @ui-sdk/react. The
// number rolls to a new one (GlassCounter); under reduced motion it is simply there. Without WebGL2 it is a plain
// frosted panel. COPY VERBATIM. MIT, see LICENSE.

import { useId, type HTMLAttributes, type ReactNode, type Ref } from 'react'

import { GlassCard } from './glass-card'
import { formatter, partsOf } from './glass-clock'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassPanel } from './glass-panel'
import { Glyph, LINE, noContent, noWider, ownWidth, QUIET } from './glass-parts'
import { GlassScrollArea } from './glass-scroll-area'

export type GlassWeather = 'clear' | 'partly-cloudy' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'storm' | 'wind'

export type GlassWeatherHour = {
  /** `2026-10-16T15:00`, as the clocks of the place say, or words of yours: "Now". */
  time: string
  temperature: number | null
  condition: GlassWeather
  /** A moon in place of the sun. */
  night?: boolean
  /** How likely rain is: a share, 0.4 for 40%. */
  rain?: number
}
export type GlassWeatherDay = {
  /** `2026-10-17`, or words of yours: "Today". */
  date: string
  condition: GlassWeather
  high: number | null
  low: number | null
  /** How likely rain is: a share, 0.4 for 40%. */
  rain?: number
}

export type GlassWeatherCardProps = {
  /** Where it is. It names the card. */
  place: ReactNode
  /** How warm it is now. `null`: not known yet, and a dash stands in its place. */
  temperature: number | null
  /** What the sky does. */
  condition: GlassWeather
  /** It is night there: a moon in place of the sun. */
  night?: boolean
  /** The warmest of the day. */
  high?: number | null
  /** The coldest of the day. */
  low?: number | null
  /** The hours that follow, side by side. */
  hours?: readonly GlassWeatherHour[]
  /** The days that follow, one under the other. */
  days?: readonly GlassWeatherDay[]
  /** A line at the foot: when it was looked up, and by whom. */
  note?: ReactNode
  /** What your numbers are in, for a screen reader. Default `celsius`. */
  unit?: 'celsius' | 'fahrenheit'
  /** The hours of the day by twelve or by twenty-four. Default: as the language has it. */
  hour12?: boolean
  /** The words for what the sky does, those of yours over the English ones: `{ rain: 'Pluie' }`. */
  conditionLabels?: Partial<Record<GlassWeather, string>>
  /** What a screen reader says before the warmest. Default `High`. */
  highLabel?: string
  /** The same before the coldest. Default `Low`. */
  lowLabel?: string
  /** The same before how likely rain is. Default `Chance of rain`. */
  rainLabel?: string
  /** What it calls the hours. Default `Hour by hour`. */
  hoursLabel?: string
  /** What it calls the days. Default `Day by day`. */
  daysLabel?: string
  /** What it says where a number is missing. Default `No data`. */
  emptyLabel?: string
  /** The language of the numbers, hours and days. Default: the page's (`<html lang>`). */
  locale?: string
  /** `glass`: a pane over a picture. Default `plain`: a GlassPanel on the page. */
  variant?: 'plain' | 'glass'
  ref?: Ref<HTMLDivElement>
  /** On the whole of it: its width (that of its place, up to 20rem, and no less than 11), its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

// ── The sky ─────────────────────────────────────────────────────────────────

const CONDITIONS: Record<GlassWeather, string> = {
  clear: 'Clear',
  'partly-cloudy': 'Partly cloudy',
  cloudy: 'Cloudy',
  fog: 'Fog',
  drizzle: 'Drizzle',
  rain: 'Rain',
  snow: 'Snow',
  storm: 'Thunderstorm',
  wind: 'Windy',
}

const CLOUD = 'M7.5 19a4.5 4.5 0 0 1-.6-8.96 5.5 5.5 0 0 1 10.6 1.5A3.75 3.75 0 0 1 17 19z'
/** The same cloud, higher: for what falls out of it. */
const CLOUD_UP = 'M7.5 15a4.5 4.5 0 0 1-.6-8.96 5.5 5.5 0 0 1 10.6 1.5A3.75 3.75 0 0 1 17 15z'
/** Drawn as the kit's Glyphs are: one line, round ends, on 24 px. */
const SKY: Record<GlassWeather | 'moon' | 'moon-cloud', string> = {
  clear: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1',
  moon: 'M20 14.2A8.2 8.2 0 1 1 9.8 4a6.5 6.5 0 0 0 10.2 10.2',
  'partly-cloudy': 'M8.8 20a3.8 3.8 0 0 1-.4-7.58 4.7 4.7 0 0 1 9 1.3A3.2 3.2 0 0 1 17 20zM4.6 12.6A4.2 4.2 0 0 1 12.2 9M9 3.2v1.3M3.6 5.4l.9.9M14.4 5.4l-.9.9M1.8 10.8h1.3',
  'moon-cloud': 'M8.8 20a3.8 3.8 0 0 1-.4-7.58 4.7 4.7 0 0 1 9 1.3A3.2 3.2 0 0 1 17 20zM15.2 8.4a5.6 5.6 0 0 0 6-1.6 6 6 0 0 1-2.6 4.6M15.2 8.4A5.6 5.6 0 0 1 15.4 3a6 6 0 0 0-4.7 5.4',
  cloudy: CLOUD,
  fog: `${CLOUD_UP}M5 18.5h14M8 22h8`,
  drizzle: `${CLOUD_UP}M8.5 18.5v.6M12 20.5v.6M15.5 18.5v.6`,
  rain: `${CLOUD_UP}M8.8 18l-1.2 3M12.6 18l-1.2 3M16.4 18l-1.2 3`,
  snow: `${CLOUD_UP}M8 18.5h.01M12 18.5h.01M16 18.5h.01M10 21.5h.01M14 21.5h.01`,
  storm: `${CLOUD_UP}M12.8 15l-2.6 3.6h3.6L11.2 22`,
  wind: 'M3 9h11.5a2.75 2.75 0 1 0-2.6-3.6M3 13h15.5a2.75 2.75 0 1 1-2.6 3.6M3 17h7.5a2 2 0 1 1-1.9 2.6',
}

function Sky({ condition, night, className }: { condition: GlassWeather; night?: boolean; className: string }) {
  const path = SKY[night && condition === 'clear' ? 'moon' : night && condition === 'partly-cloudy' ? 'moon-cloud' : condition]
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={className.includes('size-10') ? 1.5 : 1.8} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {path && <path d={path} />}
    </svg>
  )
}

// ── What is written ─────────────────────────────────────────────────────────

const isNumber = (value: number | null | undefined): value is number => typeof value === 'number' && Number.isFinite(value)
/** (Whole degrees, and never "-0°".) */
const whole = (value: number) => Math.round(value) + 0
/** What the wall says, as if it were UTC. `null` for words. */
const wall = (text: string) => {
  const found = /^(\d{4})-(\d\d)-(\d\d)(?:[T ](\d\d):(\d\d))?/.exec(text)
  if (!found) return null
  const [y, m, d, h, min] = found.slice(1).map((part) => Number(part ?? 0))
  return Date.UTC(y, m - 1, d, h, min)
}
/** "3 PM", and "3:30 PM" for one that is not whole; "Fri"; or your words. */
function written(text: string, locale: string, options: (at: number) => Intl.DateTimeFormatOptions) {
  const at = wall(text)
  const face = at === null ? null : formatter(locale, { timeZone: 'UTC', ...options(at) })
  return face ? partsOf(face, at!).map(({ value }) => value).join('') : text
}

export function GlassWeatherCard({
  place,
  temperature,
  condition,
  night,
  high,
  low,
  hours = [],
  days = [],
  note,
  unit = 'celsius',
  hour12,
  conditionLabels,
  highLabel = 'High',
  lowLabel = 'Low',
  rainLabel = 'Chance of rain',
  hoursLabel = 'Hour by hour',
  daysLabel = 'Day by day',
  emptyLabel = 'No data',
  locale: ownLocale,
  variant = 'plain',
  className = '',
  ref,
  ...rest
}: GlassWeatherCardProps) {
  const id = useId()
  const locale = usePageLocale(ownLocale)
  const glass = variant === 'glass'
  // (On clear glass 70% would not read over every picture.)
  const quiet = glass ? '' : QUIET
  // (The sign by itself: some languages, Arabic for one, write a word for `degree` however narrow it is asked for.)
  const digits = new Intl.NumberFormat(locale, { maximumFractionDigits: 0, useGrouping: false })
  const degrees = (value: number) => `${digits.format(whole(value))}°`
  const spoken = new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'long', maximumFractionDigits: 0 })
  const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 })
  const nameOf = (one: GlassWeather) => conditionLabels?.[one] ?? CONDITIONS[one] ?? one

  // (Words for a screen reader stand in their own item, which is `relative`: loose in what scrolls they would widen the page.)
  const degree = (value: number | null | undefined, before?: string) => (
    <>
      {/* (The minus stays before the number in every direction.) */}
      <span aria-hidden dir="ltr">
        {isNumber(value) ? degrees(value) : '–'}
      </span>
      <span className="sr-only">{` ${before ?? ''} ${isNumber(value) ? spoken.format(whole(value)) : emptyLabel} `}</span>
    </>
  )
  const some = (rain: number | undefined) => isNumber(rain) && rain > 0
  const chance = (rain: number | undefined) =>
    some(rain) && (
      <span className={`text-xs leading-4 font-medium tabular-nums ${quiet}`}>
        <span className="sr-only">{` ${rainLabel} `}</span>
        {percent.format(Math.min(1, rain!))}
      </span>
    )
  const wet = hours.some(({ rain }) => some(rain))

  // The bars: from the coldest to the warmest of all the days.
  const all = days.flatMap(({ low, high }) => [low, high]).filter(isNumber)
  const coldest = Math.min(...all)
  const span = Math.max(...all) - coldest
  const bar = ({ low, high }: GlassWeatherDay) => {
    if (!isNumber(low) || !isNumber(high)) return null
    const from = span ? (Math.min(low, high) - coldest) / span : 0
    const to = span ? (Math.max(low, high) - coldest) / span : 1
    return { insetInlineStart: `min(${+(from * 100).toFixed(2)}%, 100% - 4px)`, width: `max(4px, ${+((to - from) * 100).toFixed(2)}%)` }
  }

  const inside = (
    <>
      {/* (Neither the number nor a word is broken: where both have no room side by side, the sky goes under the number.) */}
      <div className="flex flex-wrap items-start justify-between gap-2 px-4 pt-4 pb-3.5">
        <div className="max-w-full min-w-min flex-[3_1_0%]">
          <p id={`${id}-place`} className="text-[15px] leading-5 font-semibold wrap-anywhere">
            {place}
          </p>
          {/* (A large figure has air before it: it begins in line with the name.) */}
          <p className="relative mt-1 text-[44px] ltr:-ms-[3px] leading-none font-light tracking-[-0.04em] whitespace-nowrap tabular-nums">
            {isNumber(temperature) ? (
              <>
                <span aria-hidden>
                  <GlassCounter value={whole(temperature)} text={degrees(temperature)} follow className="block leading-none" />
                </span>
                <span className="sr-only">{spoken.format(whole(temperature))}</span>
              </>
            ) : (
              degree(null)
            )}
          </p>
        </div>
        <div className="flex max-w-full min-w-min flex-[2_1_0%] flex-col items-end text-end text-[13px] leading-5 font-medium">
          <Sky condition={condition} night={night} className="-me-0.5 mb-1 size-10" />
          <p className="max-w-full wrap-break-word">{nameOf(condition)}</p>
          {(isNumber(high) || isNumber(low)) && (
            <p className={`relative flex flex-wrap items-center justify-end gap-x-2 tabular-nums ${quiet}`}>
              {isNumber(high) && (
                <span className="flex items-center gap-0.5">
                  <Glyph name="arrow-up" strokeWidth={2.5} className="size-3" />
                  {degree(high, highLabel)}
                </span>
              )}
              {isNumber(low) && (
                <span className="flex items-center gap-0.5">
                  <Glyph name="arrow-down" strokeWidth={2.5} className="size-3" />
                  {degree(low, lowLabel)}
                </span>
              )}
            </p>
          )}
        </div>
      </div>
      {hours.length > 0 && (
        <>
          <span aria-hidden className={`mx-4 h-px ${LINE}`} />
          <span aria-hidden className="grid h-0 grid-cols-[minmax(0,20rem)]" />
          <GlassScrollArea orientation="horizontal" aria-label={hoursLabel} className="w-0 min-w-full">
            <ul className="flex gap-4 px-4 py-3 text-[13px] leading-5 font-medium">
              {hours.map((hour, i) => (
                <li key={i} className="relative flex min-w-8 flex-col items-center gap-1 whitespace-nowrap tabular-nums">
                  <span className={quiet}>{written(hour.time, locale, (at) => ({ hour: 'numeric', hour12, ...(at % 3_600_000 ? { minute: '2-digit' } : {}) }))}</span>
                  <Sky condition={hour.condition} night={hour.night} className="size-5" />
                  <span className="sr-only">{` ${nameOf(hour.condition)} `}</span>
                  {/* (Where one of them may bring rain, the numbers of all stay in one line.) */}
                  {wet && <span className="h-4">{chance(hour.rain)}</span>}
                  <span className="font-semibold">{degree(hour.temperature)}</span>
                </li>
              ))}
            </ul>
          </GlassScrollArea>
        </>
      )}
      {days.length > 0 && (
        <>
          <span aria-hidden className={`mx-4 h-px ${LINE}`} />
          <div className="@container">
            <ul aria-label={daysLabel} className="grid grid-cols-[fit-content(35%)_auto_auto_minmax(0,1fr)_auto] gap-x-3 px-4 @max-[13rem]:grid-cols-[minmax(0,1fr)_auto_auto_auto] @max-[13rem]:gap-x-2 py-2 text-[13px] leading-5 font-medium">
              {days.map((day, i) => {
                const lies = bar(day)
                return (
                  <li key={i} className="relative col-span-full grid min-h-8 grid-cols-subgrid items-center tabular-nums">
                    <span className="min-w-0 truncate">{written(day.date, locale, () => ({ weekday: 'short' }))}</span>
                    <span className="flex min-w-5 flex-col items-center">
                      <Sky condition={day.condition} className="size-5" />
                      <span className="sr-only">{` ${nameOf(day.condition)} `}</span>
                      {chance(day.rain)}
                    </span>
                    <span className={`text-end ${quiet}`}>{degree(day.low, lowLabel)}</span>
                    <span aria-hidden className="relative h-1 min-w-0 rounded-full bg-current/10 @max-[13rem]:hidden">
                      {lies && <span className="absolute inset-y-0 rounded-full bg-current forced-colors:bg-[CanvasText] [print-color-adjust:exact]" style={lies} />}
                    </span>
                    <span className="text-end">{degree(day.high, highLabel)}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </>
      )}
      {note != null && note !== '' && typeof note !== 'boolean' && <p className={`px-4 pb-3.5 text-xs leading-4 wrap-anywhere ${days.length || !hours.length ? '' : 'pt-0.5'} ${quiet}`}>{note}</p>}
    </>
  )
  const root = {
    role: 'group',
    'aria-labelledby': rest['aria-label'] ? undefined : `${id}-place`,
    ...rest,
    ref,
    className: `not-prose isolate flex min-w-[min(100%,11rem)] flex-col text-start ${ownWidth(className) ? '' : 'w-full'} ${noWider(className, 'max-w-[min(100%,20rem)]')} ${noContent(className, '[--glass-own:20rem]')} ${className}`,
  }
  return glass ? <GlassCard {...root}>{inside}</GlassCard> : <GlassPanel {...root}>{inside}</GlassPanel>
}

export default GlassWeatherCard
