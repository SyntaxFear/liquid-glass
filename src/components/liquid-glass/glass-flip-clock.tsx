'use client'

// GlassFlipClock — what time it is, in digits that fall, for reading across a room.
//
//   <GlassFlipClock />                                                 // now, where the visitor is
//   <GlassFlipClock seconds size="lg" className="w-full" />            // 56, 80 or 120 px a plate, or any width of yours
//   <GlassFlipClock label="Tokyo" timeZone="Asia/Tokyo" hour12={false} />
//
// A plate each for the hours, the minutes and, with `seconds`, the seconds. When one changes, the upper half
// of it falls over its middle and brings the new number down. A number that comes while one is falling makes
// it fall faster, and then only the last one falls. All of it grows with the width.
// The plates are the kit's small ones (PLATE), clear by half: over a picture put it on a GlassCard.
// For the time until something take GlassNumberTicker with `until`, for a face with hands GlassAnalogClock,
// and for several places in a list GlassWorldClock.
//
// It goes by the clock, not by counting (glass-clock.ts). The server does not know the time: until the page
// is awake the plates are there without it. With `at` and `timeZone` it is there from the start.
//
// Needs @ui-sdk/core and @ui-sdk/react (for the page's language). Under reduced motion the new number is
// simply there. COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode, type Ref } from 'react'

import { formatter, partsOf, useClock } from './glass-clock'
import { usePageLocale } from './glass-dates'
import { givesWay, INK, isShown, LINE, noContent, noWider, mostly, onlyMost, across, ownWidth, PLATE, SHAPED, still } from './glass-parts'

export type GlassFlipClockSize = 'sm' | 'md' | 'lg'

export type GlassFlipClockProps = {
  /** The moment it shows, where that is not now: a Date, its milliseconds, or a string with its zone (`2026-10-16T09:00Z`). */
  at?: Date | number | string
  /** Where the clock stands: an IANA name, `Asia/Tokyo`. Default: the visitor's own time zone. */
  timeZone?: string
  /** Whether it has a plate for the seconds. Default `false`. */
  seconds?: boolean
  /** Twelve hours twice (`true`) or twenty-four. Default: as the language has it. */
  hour12?: boolean
  /** Plates of 56, 80 or 120 px. Default `md`. */
  size?: GlassFlipClockSize
  /** Its name, under it: a city, a person. */
  label?: ReactNode
  /** What a screen reader hears where there is no time: `at` is no moment, or the browser does not know the zone. Default `'No time'`. */
  emptyLabel?: string
  /** The language of the digits and of the half of the day. Default: the page's. */
  locale?: string
  ref?: Ref<HTMLDivElement>
  /** Its width, with which all of it grows, and its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

// ── A plate ─────────────────────────────────────────────────────────────────

const PLATES: Record<GlassFlipClockSize, { plate: number; gap: number; period: number }> = {
  sm: { plate: 56, gap: 6, period: 12 },
  md: { plate: 80, gap: 8, period: 14 },
  lg: { plate: 120, gap: 12, period: 20 },
}
/** How long a half takes to fall, how it sets off and lands (REEL's curve, GlassCounter's), and how much faster it falls when the next one is waiting. */
// kit-ok: REEL.ease, which is GlassCounter's: a falling thing sets off slowly and lands at speed.
const FALL = { duration: 500, easing: 'cubic-bezier(0.35,-0.02,0.43,1)' }
const HURRY = 3
/** The eye stands three plates away from it. */
const EYE = 3
/** Half of the slit in the numbers, in shares of the plate. */
const SLIT = 0.75

const UPPER = `inset(0 0 calc(50% + ${SLIT}cqw))`
const LOWER = `inset(calc(50% + ${SLIT}cqw) 0 0)`
/*
 * The plates are clear, so what lies under the falling half has to end where that half does: its edge, seen
 * from the eye, is at every step where the new upper half begins and the old lower one ends.
 */
const STEPS = 24
const steps = Array.from({ length: STEPS + 1 }, (_, i) => {
  const turn = (i / STEPS) * Math.PI
  const edge = Math.min(50, (50 * Math.cos(turn) * EYE) / (EYE - Math.sin(turn) / 2))
  return { edge: +edge.toFixed(2), side: +Math.sin(turn).toFixed(3) }
})
const FRAMES: Record<'above' | 'below' | 'front' | 'back' | 'ground', Keyframe[]> = {
  above: steps.map(({ edge }) => ({ clipPath: `inset(0 0 calc(50% + max(${SLIT}cqw, ${Math.max(0, edge)}%)))` })),
  below: steps.map(({ edge }) => ({ clipPath: `inset(calc(50% + max(${SLIT}cqw, ${Math.max(0, -edge)}%)) 0 0)` })),
  front: [{ transform: `perspective(${EYE * 100}cqw) rotateX(0deg)` }, { transform: `perspective(${EYE * 100}cqw) rotateX(-180deg)` }],
  back: [{ transform: `perspective(${EYE * 100}cqw) rotateX(180deg)` }, { transform: `perspective(${EYE * 100}cqw) rotateX(0deg)` }],
  ground: steps.map(({ side }) => ({ opacity: side })),
}

const LAYER = 'absolute inset-0 grid place-items-center'
/** The ground of the falling half: it is on its way to the eye, over a clear plate. */
// kit-ok: the ground of the chosen pill on a plain track (GlassTabs' CHOSEN.plain), there only while it falls.
const LEAF = 'absolute inset-0 rounded-[inherit] bg-white opacity-0 shadow-[0_0_8px_rgb(0_0_0/0.12)] dark:bg-neutral-700 [[data-glass-tone=light]_&]:bg-white [[data-glass-tone=dark]_&]:bg-neutral-700'

/** Two digits on a plate. `text` is what they are now: `null` while nobody knows. */
function Plate({ text }: { text: string | null }) {
  const root = useRef<HTMLSpanElement>(null)
  /** What it falls from and to: the same while it rests. */
  const [turn, setTurn] = useState({ from: text, to: text })
  const last = useRef(text)
  last.current = text
  const falling = turn.from !== turn.to
  const running = useRef<Animation[]>([])

  useLayoutEffect(() => {
    if (text === turn.to) return
    // (Nothing falls out of nothing: once the time is known it is there.)
    const jumps = turn.to === null || text === null || still() || !root.current || !isShown(root.current)
    if (jumps) setTurn({ from: text, to: text })
    else if (!falling) setTurn({ from: turn.to, to: text })
    else running.current.forEach((animation) => animation.updatePlaybackRate(HURRY))
  }, [text, turn, falling])

  useLayoutEffect(() => {
    if (!falling || !root.current) return
    const animations = [...root.current.querySelectorAll<HTMLElement>('[data-flip]')].map((el) => el.animate(FRAMES[el.dataset.flip as keyof typeof FRAMES], { ...FALL, fill: 'both' }))
    running.current = animations
    animations[0].onfinish = () => setTurn(({ to }) => ({ from: to, to }))
    return () => {
      running.current = []
      animations.forEach((animation) => animation.cancel())
    }
  }, [turn, falling])

  const digits = (of: string | null, half: 'above' | 'below', moves = true) => (
    <span className={LAYER} style={{ clipPath: half === 'above' ? UPPER : LOWER }} {...(moves && falling && { 'data-flip': half })}>
      {of}
    </span>
  )
  return (
    <span ref={root} data-flip-plate="" className="relative block aspect-square min-w-0 flex-1 [container-type:inline-size]">
      <span className={`absolute inset-0 rounded-[22cqw] text-[62cqw] leading-none font-semibold tracking-tight whitespace-nowrap tabular-nums ${PLATE} ${SHAPED}`}>
        <span className={`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 ${LINE}`} />
        {digits(turn.to, 'above')}
        {digits(turn.from, 'below')}
        {falling &&
          (['front', 'back'] as const).map((side) => (
            // (The whole plate each, cut at its middle, about which it turns.)
            <span key={side} data-flip={side} className="absolute inset-0 rounded-[inherit] backface-hidden" style={{ clipPath: side === 'front' ? 'inset(-8px -8px 50%)' : 'inset(50% -8px -8px)' }}>
              <span data-flip="ground" className={LEAF} />
              {digits(side === 'front' ? turn.from : turn.to, side === 'front' ? 'above' : 'below', false)}
            </span>
          ))}
      </span>
    </span>
  )
}

/** About how wide a word is, in shares of its size: enough for the width the plates come out at. */
const wide = (word: string) => [...word].reduce((sum, letter) => sum + (/[\s.]/.test(letter) ? 0.28 : /\p{Script=Han}|\p{Script=Hangul}|\p{Script=Hiragana}/u.test(letter) ? 1 : 0.76), 0)

export function GlassFlipClock({
  at,
  timeZone,
  seconds = false,
  hour12,
  size = 'md',
  label,
  emptyLabel = 'No time',
  locale: ownLocale,
  className = '',
  style,
  ref,
  ...rest
}: GlassFlipClockProps) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const time = useClock({ at, timeZone, seconds, hour12, locale, root })
  const joined = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  /** The halves of the day in this language, for the room of the longer one, and whether they stand before the hour. */
  const day = useMemo(() => {
    const face = formatter(locale, { hour: 'numeric', hourCycle: hour12 === undefined ? undefined : hour12 ? 'h12' : 'h23', timeZone: 'UTC' })
    const parts = [9, 21].map((hour) => (face ? partsOf(face, Date.UTC(2026, 0, 1, hour)) : []))
    const words = parts.map((of) => of.find((part) => part.type === 'dayPeriod')?.value ?? '')
    return { words: words[0] ? words : [], first: parts[0][0]?.type === 'dayPeriod' }
  }, [locale, hour12])
  const s = PLATES[size]
  const plates = (['hour', 'minute', ...(seconds ? ['second'] : [])] as const).map((type) => ({ type, text: time ? (time.parts.find((part) => part.type === type)?.value ?? '') : time === null ? null : '–' }))
  const now = time ? (time.parts.find((part) => part.type === 'dayPeriod')?.value ?? '') : ''
  const longest = Math.max(0, ...day.words.map(wide))
  // Everything is a share of this width; a width of yours takes its place.
  const own = plates.length * s.plate + (plates.length - 1) * s.gap + (longest ? s.gap + Math.ceil(longest * s.period) : 0)
  const share = (px: number) => `${+((px / own) * 100).toFixed(2)}cqw`

  const period = day.words.length > 0 && (
    <span className="grid shrink-0 self-end font-medium whitespace-nowrap" style={{ fontSize: `max(12px, ${share(s.period)})`, lineHeight: 1.4 }}>
      {[...new Set([...day.words, now])].map((word) => (
        <span key={word} className={`col-start-1 row-start-1 ${word === now ? '' : 'invisible'}`}>
          {word}
        </span>
      ))}
    </span>
  )
  return (
    // (A name of yours wants something to be the name of.)
    <div
      ref={joined}
      role={rest['aria-label'] || rest['aria-labelledby'] ? 'group' : undefined}
      className={`${/(^|[\s:])!?mx?-auto/.test(className) ? '[:where(&)]:block' : '[:where(&)]:inline-block'} min-h-fit [container-type:inline-size] ${INK} ${ownWidth(className) ? across(className) : onlyMost(className) ? mostly(className, 'w-[min(var(--glass-own),100%)]') : 'w-(--glass-own)'} ${noWider(className)} ${noContent(className, '')} shrink-0 ${givesWay(className)} ${className}`}
      style={{ '--glass-own': `${own}px`, ...style } as CSSProperties}
      {...rest}
    >
      <span aria-hidden className={`flex ${time === undefined ? 'opacity-40' : ''}`} style={{ gap: share(s.gap) }}>
        {day.first && period}
        {/* (Digits stand from the left in every language.) */}
        <span dir="ltr" className="flex min-w-0 flex-1" style={{ gap: share(s.gap) }}>
          {plates.map(({ type, text }) => (
            <Plate key={type} text={text} />
          ))}
        </span>
        {!day.first && period}
      </span>
      {label != null && label !== '' && <span className="mt-2 block text-center text-[13px] leading-5 font-medium text-pretty wrap-anywhere">{label}</span>}
      {time !== null && (time ? <time dateTime={new Date(time.at).toISOString()} className="sr-only fixed!">{time.text}</time> : <span className="sr-only fixed!">{emptyLabel}</span>)}
    </div>
  )
}

export default GlassFlipClock
