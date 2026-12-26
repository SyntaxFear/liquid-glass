'use client'

// GlassRating — a row of stars, given by hand or shown.
//
//   ★ ★ ★ ★ ☆               move along it and the stars fill up to the pointer; press, and the one
//                           pressed swells and settles
//   ★ ★ ★ ★ ⯪  4.3 (128)    shown: the last star is as full as the figure says
//
//   <GlassRating aria-label="Your rating" value={stars} onValueChange={setStars} />
//   <GlassRating allowHalf defaultValue={3.5} aria-label="The food" />
//   <GlassRating readOnly value={4.3} count={128} />
//   <GlassRating icon={<HeartIcon />} tone="red" max={3} aria-label="How much you liked it" />
//
// The value is a number, or `null` while there is none; the same star pressed again takes it away.
// `icon` is any svg drawn in the text's colour: it is an outline where the row is empty, and filled
// with the tone where it is full.
//
// It is plain, since it is mostly read. The full stars are a second row over the empty ones, cut off
// where the score ends: one edge moves along the row, whatever the fraction. UI SDK's Rating owns the
// behaviour (a radio for each star or half star, the arrow keys, the form, ARIA). In a GlassField it
// needs no name of its own. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion nothing swells.
// COPY VERBATIM. MIT, see LICENSE.

import { Rating, RatingItem, type RatingState } from '@ui-sdk/react/rating'
import { useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { tellForm } from './controls/shared'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { hugs, INK, QUIET, SPRING, useInputShake, useValue, type GlassTone } from './glass-parts'

export type GlassRatingSize = 'sm' | 'md' | 'lg'

export type GlassRatingProps = {
  /** The score, when it is yours to keep. `null`: none yet. */
  value?: number | null
  /** The score at first, when the row keeps it itself. */
  defaultValue?: number | null
  /** Runs with the new score, or `null` when it is taken away. */
  onValueChange?: (value: number | null) => void
  /** How many stars there are. Default 5. */
  max?: number
  /** A press on the first half of a star gives half of it. Default false. */
  allowHalf?: boolean
  /** The star that is the score, pressed again, takes it away. Default true, and false where a score is `required`. */
  clearable?: boolean
  /** Only shows the score, to its last fraction. Default false. */
  readOnly?: boolean
  /** How many people have rated: the score and this are written after the stars, `4.3 (128)`. */
  count?: number
  /** Stars of 16, 24 or 32 px. Default `md`. */
  size?: GlassRatingSize
  /** Something else than a star: an svg that is drawn in the text's colour. */
  icon?: ReactNode
  /** The colour of what is full: `yellow` (default) or one of the kit's. */
  tone?: GlassTone | 'yellow'
  disabled?: boolean
  /** The form is not sent without a score. Default false. */
  required?: boolean
  /** The score is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** What a score is called, for each star and for a row that is only shown. Default `4 of 5 stars`. */
  valueLabel?: (value: number, max: number) => string
  /** What `count` is called. Default `128 ratings`. */
  countLabel?: (count: number) => string
  /** The language of the figures. Default: the page's (`<html lang>`). */
  locale?: string
  /** On the whole of it: its place, and the size of the figures. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'children' | 'className' | 'onChange'>

/**
 * The star, and the space between two of them: it is part of both, so there is no gap to fall into. Stars
 * to press stand further apart than stars to read, which makes the smallest 24 px wide.
 */
const SIZE: Record<GlassRatingSize, { star: number; read: number; press: number; box: string; text: string }> = {
  sm: { star: 16, read: 2, press: 8, box: '[&_svg]:size-4', text: 'gap-1.5 text-[13px] leading-5' },
  md: { star: 24, read: 4, press: 8, box: '[&_svg]:size-6', text: 'gap-2 text-[15px] leading-5' },
  lg: { star: 32, read: 4, press: 8, box: '[&_svg]:size-8', text: 'gap-2.5 text-[17px] leading-6' },
}

/**
 * The colour of a full star, and of the line round it: darker than the fill on a light page, where yellow on
 * its own is 1.5:1 (the line is 3.9:1 or more), and the fill's own on a dark one.
 */
const FULL: Record<GlassTone | 'yellow', string> = {
  yellow: 'text-[#a36a00] dark:text-[#ffd60a] [[data-glass-tone=light]_&]:text-[#a36a00] [[data-glass-tone=dark]_&]:text-[#ffd60a] [&_svg_*]:fill-[#ffcc00] dark:[&_svg_*]:fill-[#ffd60a]',
  orange: 'text-[#b34d00] dark:text-[#ff9230] [[data-glass-tone=light]_&]:text-[#b34d00] [[data-glass-tone=dark]_&]:text-[#ff9230] [&_svg_*]:fill-[#ff8d28] dark:[&_svg_*]:fill-[#ff9230]',
  red: 'text-[#c4161c] dark:text-[#ff4245] [[data-glass-tone=light]_&]:text-[#c4161c] [[data-glass-tone=dark]_&]:text-[#ff4245] [&_svg_*]:fill-[#ff383c] dark:[&_svg_*]:fill-[#ff4245]',
  green: 'text-[#1d7a35] dark:text-[#30d158] [[data-glass-tone=light]_&]:text-[#1d7a35] [[data-glass-tone=dark]_&]:text-[#30d158] [&_svg_*]:fill-[#34c759] dark:[&_svg_*]:fill-[#30d158]',
  blue: 'text-[#0062c4] dark:text-[#0091ff] [[data-glass-tone=light]_&]:text-[#0062c4] [[data-glass-tone=dark]_&]:text-[#0091ff] [&_svg_*]:fill-[#0088ff] dark:[&_svg_*]:fill-[#0091ff]',
  neutral: `${INK} [&_svg_*]:fill-current`,
}

/** The chosen star grows by this much in the time of a press and comes back on the spring. */
const SWELL = { by: 1.25, up: 150, ms: 750 }

/** (As wide as its box: a fraction of the box is a fraction of the star.) */
const STAR = (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
    <path d="M11.17 2.88Q12 .95 12.83 2.88L14.78 7.41Q15.14 8.23 16.03 8.32L20.94 8.77Q23.03 8.97 21.45 10.35L17.75 13.6Q17.07 14.2 17.27 15.08L18.36 19.89Q18.82 21.93 17.01 20.86L12.77 18.35Q12 17.89 11.23 18.35L6.99 20.86Q5.18 21.93 5.64 19.89L6.73 15.08Q6.93 14.2 6.25 13.6L2.55 10.35Q.97 8.97 3.06 8.77L7.97 8.32Q8.86 8.23 9.22 7.41Z" />
  </svg>
)

export function GlassRating({
  value: givenValue,
  defaultValue = null,
  onValueChange,
  max = 5,
  allowHalf = false,
  required = false,
  clearable = !required,
  readOnly = false,
  count,
  size = 'md',
  icon = STAR,
  tone = 'yellow',
  valueLabel = (score, of) => `${score} of ${of} stars`,
  countLabel = (ratings) => `${ratings} ${ratings === 1 ? 'rating' : 'ratings'}`,
  locale: ownLocale,
  className = '',
  'aria-label': label,
  ...rest
}: GlassRatingProps) {
  // (The average of nothing, 0 / 0, is no score.)
  const given = Number.isNaN(givenValue) ? null : givenValue
  // (UI SDK keeps the score itself where it is not yours; this follows it, for the figures.)
  const [score, setScore] = useValue(given, defaultValue, onValueChange)
  const [yours, setYours] = useState(false)
  if (given !== undefined && !yours) setYours(true)
  // The score that was just taken away: the pointer is still on it, and the row is to show that it is gone.
  const [cleared, setCleared] = useState<number | null>(null)
  const row = useRef<HTMLDivElement>(null)
  const running = useRef<Animation[]>([])
  const locale = usePageLocale(ownLocale)
  useInputShake(row, !readOnly)
  const s = SIZE[size]
  const gap = readOnly ? s.read : s.press
  const wide = s.star + gap

  const choose = (next: number | null, { reason }: { reason: string }) => {
    // (A form's reset is no change that somebody made: nothing plays, and the field is not checked for it.)
    const back = ['imperative', 'reset', 'restore'].includes(reason)
    setCleared(next === null && !back ? score : null)
    setScore(next)
    // (UI SDK tells the form through the radio of the score it has at that moment: where that is none, this does.)
    if (!back && (given === undefined ? next : given) === null) {
      const input = row.current?.querySelector('input')
      tellForm(input, 'input', 'change')
    }
    for (const animation of running.current) animation.cancel()
    running.current = []
    if (back || next === null || !row.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const last = Math.ceil(next)
    // (The empty star swells under the full one: a half is one star.)
    for (const star of row.current.querySelectorAll<HTMLElement>(`[data-star="${last}"]`)) {
      running.current.push(star.animate([{ scale: 1, easing: 'ease-out' }, { scale: SWELL.by, offset: SWELL.up / SWELL.ms, easing: SPRING }, { scale: 1 }], SWELL.ms))
    }
  }

  /** Where the full stars end, `score` along the row: between two stars after a whole one, which leaves it room to swell. */
  const end = (score: number) => {
    const whole = Math.floor(score)
    if (whole >= max) return '-8px'
    return `calc(100% - ${whole * wide + (score > whole ? gap / 2 + (score - whole) * s.star : 0)}px)`
  }
  const stars = (star: (i: number) => ReactNode) => Array.from({ length: max }, (_, i) => star(i + 1))
  const cell = { width: wide, paddingInline: gap / 2 }

  const rating = (
    <Rating
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      {...rest}
      ref={row}
      value={yours ? score : given}
      defaultValue={given === undefined ? defaultValue : undefined}
      onValueChange={choose}
      max={max}
      step={allowHalf ? 0.5 : 1}
      deselectable={clearable}
      readOnly={readOnly}
      required={required}
      getValueLabel={valueLabel}
      // (A row that is only shown is an image named by its score: a name of yours comes before it.)
      aria-label={readOnly && label ? `${label}, ${valueLabel(score ?? 0, max)}` : label}
      onPointerLeave={(event) => {
        rest.onPointerLeave?.(event)
        setCleared(null)
      }}
      render={(props: HTMLAttributes<HTMLDivElement>, { value, highlighted }: RatingState) => (
        <div {...props}>
          {props.children}
          <span
            aria-hidden
            style={{ '--glass-rating': end((highlighted !== cleared ? highlighted : null) ?? value ?? 0) } as CSSProperties}
            className={`pointer-events-none absolute inset-0 flex transition-[clip-path] duration-150 ease-out [clip-path:inset(-8px_var(--glass-rating)_-8px_-8px)] motion-reduce:transition-none rtl:[clip-path:inset(-8px_-8px_-8px_var(--glass-rating))] ${FULL[tone]}`}
          >
            {stars((i) => (
              <span key={i} className="flex shrink-0 items-center" style={cell}>
                <span data-star={i} className="relative">
                  {icon}
                </span>
              </span>
            ))}
          </span>
        </div>
      )}
      // (The first and the last star stand at the row's two ends, not half a gap in.)
      style={{ marginInline: -gap / 2, ...rest.style }}
      className={`relative inline-flex w-fit shrink-0 ${s.box}`}
    >
      <RatingItem
        data-glass-pick={readOnly ? undefined : ''}
        style={cell}
        // (A star to press is as tall as it is wide, with the room beside it: the ring is a circle, clear of the star and of its neighbours.)
        className={`flex shrink-0 items-center rounded-full ${readOnly ? '' : '-my-1 py-1'} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-0 has-[:focus-visible]:outline-[#3291FF] has-[:focus-visible]:outline-solid [&>[role=radio]]:cursor-pointer [&>[role=radio]]:outline-none [&>[role=radio]]:after:absolute [&>[role=radio]]:after:-inset-y-2.5 [&>[role=radio]]:after:inset-x-0 data-[disabled]:[&>[role=radio]]:cursor-not-allowed`}
      >
        {({ index }) => (
          <span data-star={index} className={QUIET}>
            {icon}
          </span>
        )}
      </RatingItem>
    </Rating>
  )
  if (count === undefined) return <div className={`flex ${hugs(className)} has-data-disabled:opacity-40 ${className}`}>{rating}</div>
  const written = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 })
  // (What is only shown stands in tables by the hundred: plain figures. Under one's own press they turn.)
  const figure = (n: number) => (readOnly ? written.format(n) : <GlassCounter value={n} text={written.format(n)} follow />)
  return (
    <div className={`relative flex ${hugs(className)} items-center has-data-disabled:opacity-40 ${s.text} ${className}`}>
      {rating}
      <span aria-hidden className={`font-medium tabular-nums ${INK}`}>
        {score !== null && <>{figure(score)} </>}
        <span className={`font-normal ${QUIET}`}>({figure(count)})</span>
      </span>
      <span className="sr-only">{countLabel(count)}</span>
    </div>
  )
}

export default GlassRating
