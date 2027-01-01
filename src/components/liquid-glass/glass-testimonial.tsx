'use client'

// GlassTestimonial — what somebody says about it, and who that is.
//
//   <GlassTestimonial name="Ana Beridze" description="Runs a bakery" src="/people/ana.jpg" rating={5}>
//     We were open again by noon.
//   </GlassTestimonial>
//   <GlassTestimonial size="lg" variant="glass" name="Mateo Silva">…</GlassTestimonial>    // the one that matters, over a picture
//   <GlassTestimonial variant="plate" lines={4} name="Hana Mori">…</GlassTestimonial>      // one of many
//
// The words stand in quotation marks as the language of the page has them. Side by side in a row they are as tall as
// the tallest, and the names stand in one line at the foot. A long one can be cut after some `lines`, with a button
// for the rest (GlassReadMore). Only real words of real people: ask them, and give the page they said it on as `href`.
//
// It is read, so it rests on a GlassPanel. Where there are many of them, or where they move (a GlassMarquee), take
// `plate`: it looks the same and draws no glass. A `<figure>` with a `<blockquote>`. Needs @ui-sdk/core and
// @ui-sdk/react, for the picture and the stars. Without WebGL2 it is a plain frosted panel.
// COPY VERBATIM. MIT, see LICENSE.

import type { HTMLAttributes, ReactNode, Ref } from 'react'

import { GlassAvatar } from './glass-avatar'
import { GlassCard } from './glass-card'
import { GlassReadMore } from './glass-collapsible'
import { GlassPanel } from './glass-panel'
import { fills, INK, PLATE, QUIET } from './glass-parts'
import { GlassRating } from './glass-rating'
import { GlassLink } from './glass-typography'

export type GlassTestimonialProps = {
  /** What is said: one paragraph, without quotation marks. */
  children: ReactNode
  /** Who says it. */
  name: string
  /** What they do, and where. */
  description?: ReactNode
  /** Their picture. Without one, their initials. */
  src?: string
  /** In place of the picture; `null` for none. */
  avatar?: ReactNode
  /** Where they said it. The name becomes a link to it. */
  href?: string
  /** How many stars of five they gave. */
  rating?: number | null
  /** What a screen reader says for them. Default `4 of 5 stars`. */
  ratingLabel?: (value: number, max: number) => string
  /** At the end of the line with the name: a date, the mark of their firm. */
  trailing?: ReactNode
  /** Cut after so many lines, with a button for the rest. Default: all of it. */
  lines?: number
  /** What that button says. Default `Read more`. */
  moreLabel?: string
  /** What it says once all of it shows. Default `Show less`. */
  lessLabel?: string
  /** The words at 15 or 20 px. Default `md`. */
  size?: 'md' | 'lg'
  /** `plain` (default): on a GlassPanel. `plate`: without a canvas, for many of them and for ones that move. `glass`: a pane over a picture. */
  variant?: 'plain' | 'plate' | 'glass'
  /** `false`: no quotation marks, where the words bring their own. Default true. */
  marks?: boolean
  ref?: Ref<HTMLElement>
  /** On the whole of it: its width, its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

const SIZES = {
  md: { room: 'gap-4 p-5', text: 'text-[15px] leading-[22px]' },
  lg: { room: 'gap-5 p-6', text: 'text-xl leading-7 font-medium tracking-[-0.01em]' },
}

const isWords = (what: ReactNode) => what != null && what !== '' && typeof what !== 'boolean'

export function GlassTestimonial({
  children,
  name,
  description,
  src,
  avatar,
  href,
  rating,
  ratingLabel,
  trailing,
  lines,
  moreLabel,
  lessLabel,
  size = 'md',
  variant = 'plain',
  marks = true,
  className = '',
  ref,
  ...rest
}: GlassTestimonialProps) {
  const s = SIZES[size]
  // (On clear glass 70% would not read over every picture.)
  const quiet = variant === 'glass' ? '' : QUIET
  const words = <p className={`text-pretty wrap-anywhere ${marks ? "before:content-[open-quote] after:content-[close-quote] [&:lang(is,ka,mk)]:[quotes:'„'_'“'] [&:lang(be,hy,sq)]:[quotes:'«'_'»']" : ''}`}>{children}</p>
  // (Its glass, and the glass around it, must be the first child of the pane: the figure lies in it.)
  const inside = (
    <figure className={`flex h-full min-w-0 flex-col ${s.room}`}>
      {rating != null && !Number.isNaN(rating) && <GlassRating readOnly size="sm" value={rating} valueLabel={ratingLabel} />}
      <blockquote cite={href} className={s.text}>
        {lines ? (
          <GlassReadMore lines={lines} moreLabel={moreLabel} lessLabel={lessLabel}>
            {words}
          </GlassReadMore>
        ) : (
          words
        )}
      </blockquote>
      {/* (What is at the end goes under the name as soon as both have no room in one line.) */}
      <figcaption className="mt-auto flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-[13px] leading-5">
        <span className="flex min-w-0 flex-auto items-center gap-3">
          {/* (The name is said once, by the words beside it.) */}
          {avatar === undefined ? <GlassAvatar aria-hidden name={name} src={src} size="lg" className="shrink-0" /> : avatar}
          <span className="min-w-0 flex-1 wrap-break-word">
            <span className="block text-[15px] font-semibold">
              {href ? (
                <GlassLink tone="neutral" href={href}>
                  {name}
                </GlassLink>
              ) : (
                name
              )}
            </span>
            {isWords(description) && <span className={`block ${quiet}`}>{description}</span>}
          </span>
        </span>
        {isWords(trailing) && <span className={`max-w-full wrap-break-word ${quiet}`}>{trailing}</span>}
      </figcaption>
    </figure>
  )
  const root = { ...rest, ref: ref as Ref<HTMLDivElement>, className: `not-prose isolate min-w-0 text-start ${fills(className)} ${className}` }
  if (variant === 'glass') return <GlassCard {...root}>{inside}</GlassCard>
  if (variant === 'plate')
    return (
      <div {...root} className={`${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[20px]'} ${PLATE} ${INK} ${root.className}`}>
        {inside}
      </div>
    )
  return <GlassPanel {...root}>{inside}</GlassPanel>
}

export default GlassTestimonial
