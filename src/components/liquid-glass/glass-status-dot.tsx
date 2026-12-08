'use client'

// GlassStatusDot — how something is, in a dot and a word: Operational, Building, Down.
//
//   <GlassStatusDot tone="green" label="Operational" />
//   <GlassStatusDot tone="blue" pulse label="Building" />                    // it goes on right now
//   <GlassStatusDot tone="red" shapes label="Down" />                        // a form for each tone
//   <GlassStatusDot tone="green" label="Online" showLabel={false} />         // the word is for a screen reader
//   <GlassStatusDot tone="orange" count={3} label="Warnings" />              // how many, in place of the dot
//
// Colour alone tells one in twelve men nothing, so there is always a word: on the page, or with
// `showLabel={false}` for a screen reader. Where dots stand close together, or without their words, `shapes`
// gives each tone a form of its own: green a disc, blue a ring, orange a triangle, red a square, and
// neutral a bar. Beside words that say it already, leave `label` out, and the dot is only for the eye.
// The words take the colour of the text around them, so it may lie on the page, in a table or on glass.
//
// It is read, not touched: plain, no engine and no packages, and there may be hundreds. A state that changes
// while someone looks on is told by you: put it in an element with `role="status"`. Under reduced motion
// the ring of `pulse` stands still. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'

import { GlassCounter } from './glass-counter'
import { TONE, type GlassTone, noWider } from './glass-parts'

export type GlassStatusDotSize = 'sm' | 'md' | 'lg'

export type GlassStatusDotProps = {
  /** What it means: `neutral` (off, paused), `blue` (under way), `green` (well), `orange` (take care), `red` (down). Default `neutral`. */
  tone?: GlassTone
  /** The state in a word or two. Left out, the dot is only for the eye: for beside words that say it. */
  label?: ReactNode
  /** The label beside the dot; `false` keeps it for a screen reader. Default true. */
  showLabel?: boolean
  /** It is live, or goes on right now: every two seconds a ring grows out of the dot and fades. Default false. */
  pulse?: boolean
  /** A form for each tone besides its colour. Default false: always a disc. */
  shapes?: boolean
  /** How many are in this state, on drums, in place of the dot. */
  count?: number
  /** Past this many it says so with a plus: 99+. Default 99. */
  max?: number
  /** A dot of 6, 8 or 10 px, and its words. Default `md`. */
  size?: GlassStatusDotSize
  /** On the whole of it: its place, a text size or colour for the words. */
  className?: string
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'className'>

const SIZES: Record<GlassStatusDotSize, { dot: string; count: string; text: string }> = {
  sm: { dot: 'size-1.5', count: 'h-4 min-w-4 px-1 text-[11px]', text: 'gap-1.5 text-[13px] leading-5' },
  md: { dot: 'size-2', count: 'h-5 min-w-5 px-1.5 text-xs', text: 'gap-2 text-sm' },
  lg: { dot: 'size-2.5', count: 'h-6 min-w-6 px-2 text-[13px]', text: 'gap-2.5 text-[15px] leading-6' },
}
/** Apple's system colours on a dark page; on a light one a shade deeper, so that a thing this small has 3:1 there, as the dot of an Avatar has. On glass it goes by the glass. */
const COLOUR: Record<GlassTone, string> = {
  neutral: 'bg-[#86868b] dark:bg-[#8e8e93] [[data-glass-tone=light]_&]:bg-[#86868b] [[data-glass-tone=dark]_&]:bg-[#8e8e93]',
  blue: 'bg-[#0082f5] dark:bg-[#0091ff] [[data-glass-tone=light]_&]:bg-[#0082f5] [[data-glass-tone=dark]_&]:bg-[#0091ff]',
  green: 'bg-[#1f9d45] dark:bg-[#30d158] [[data-glass-tone=light]_&]:bg-[#1f9d45] [[data-glass-tone=dark]_&]:bg-[#30d158]',
  orange: 'bg-[#d96a00] dark:bg-[#ff9230] [[data-glass-tone=light]_&]:bg-[#d96a00] [[data-glass-tone=dark]_&]:bg-[#ff9230]',
  red: 'bg-[#ff383c] dark:bg-[#ff4245] [[data-glass-tone=light]_&]:bg-[#ff383c] [[data-glass-tone=dark]_&]:bg-[#ff4245]',
}
/** `shapes`, each as heavy to the eye as the disc is. (gradient-ok: a mask, the hole of the ring.) */
const SHAPE: Record<GlassTone, { className: string; style?: CSSProperties }> = {
  neutral: { className: 'scale-110', style: { clipPath: 'inset(33% 0 round 9px)' } },
  blue: { className: 'rounded-full scale-110', style: { mask: 'radial-gradient(closest-side,#0000 calc(48% - .5px),#000 48%)' } },
  green: { className: 'rounded-full' },
  orange: { className: 'scale-[1.3]', style: { clipPath: 'polygon(50% 4%,100% 92%,0 92%)' } },
  red: { className: 'rounded-[15%] scale-[0.92]' },
}
const DISC: (typeof SHAPE)[GlassTone] = { className: 'rounded-full' }

export function GlassStatusDot({ tone = 'neutral', label, showLabel = true, pulse = false, shapes = false, count, max = 99, size = 'md', className = '', ...rest }: GlassStatusDotProps) {
  const s = SIZES[size]
  const shape = shapes ? SHAPE[tone] : DISC
  const counts = count !== undefined && !Number.isNaN(count)
  const said = label !== undefined && label !== null && label !== '' && typeof label !== 'boolean'
  return (
    <span aria-hidden={said || counts ? undefined : true} className={`inline-flex ${noWider(className)} items-start align-middle font-medium ${s.text} ${className}`} {...rest}>
      {/* As tall as a line of its words, so it stands in the middle of the first one. */}
      <span className="flex h-lh shrink-0 items-center">
        {counts ? (
          <span className={`inline-flex items-center justify-center rounded-full font-semibold tabular-nums transition-colors duration-150 ${s.count} ${TONE[tone].wash} ${TONE[tone].text}`}>
            <GlassCounter value={count} text={count > max ? `${max}+` : String(count)} follow className="leading-none" />
          </span>
        ) : (
          <span aria-hidden className={`relative ${s.dot}`}>
            {/* The ring is what the part is, two seconds on Tailwind's own curve */}
            {pulse && (
              <span className="absolute inset-0 opacity-60 motion-safe:animate-ping motion-safe:[animation-duration:2s] motion-reduce:scale-[1.8] motion-reduce:opacity-40">
                <span className={`block size-full ${shape.className} ${COLOUR[tone]} forced-colors:bg-[CanvasText]!`} style={shape.style} />
              </span>
            )}
            <span className={`relative block size-full transition-colors duration-150 ${shape.className} ${COLOUR[tone]} forced-colors:bg-[CanvasText]!`} style={shape.style} />
          </span>
        )}
      </span>
      {said && <span className={showLabel ? 'min-w-0 wrap-break-word' : 'sr-only'}>{label}</span>}
    </span>
  )
}

export default GlassStatusDot
