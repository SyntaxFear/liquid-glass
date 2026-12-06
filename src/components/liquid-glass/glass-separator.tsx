'use client'

// GlassSeparator — a hairline between two things, across or upright, with a word or an icon in its
// middle if you give it one.
//
//   <GlassSeparator />
//   <GlassSeparator>or</GlassSeparator>
//   <div className="flex gap-3">3 nights <GlassSeparator orientation="vertical" /> 2 guests</div>
//   <GlassSeparator variant="glass" />   // over a picture: a rod of clear glass
//
// The line is the text's own colour, faint, so it is right on the page, on a panel and on glass. It
// takes the length of what holds it: across, the width; upright, in a row (`flex`), its height.
// `inset` stops it short of both ends; `ms-12` or any margin of yours starts it where the text does.
// `variant="glass"` is one pane of the engine's glass, 3 px thick, which bends what is behind it:
// for one line over a picture, not for the lines of a list.
// UI SDK's Separator says what it is to a screen reader. Space alone parts most things: a line is
// for where it does not. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 the rod is a plain
// frosted one. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Separator } from '@ui-sdk/react/separator'
import type { HTMLAttributes, ReactNode } from 'react'

import { GlassLayer, type GlassOptics } from './glass-layer'
import { LINE, QUIET } from './glass-parts'

export type GlassSeparatorProps = {
  /** A word or an icon in the middle of the line. */
  children?: ReactNode
  /** `horizontal` between things that stand under one another, `vertical` between things in a row. Default `horizontal`. */
  orientation?: 'horizontal' | 'vertical'
  /** `plain`: a hairline. `glass`: a 3 px rod of clear glass, for over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** Stops short of both ends: 16 px across, 8 px upright. Default false. */
  inset?: boolean
  /** Only for the eye: a screen reader is not told of it. Default false. */
  decorative?: boolean
  /** On the line, or on the line and its word: its margins, or a colour of your own (`text-*`). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** All bevel, and lit along both edges: thin as it is, that is what it is seen by. */
const CLEAR: GlassOptics = { bendMode: 'bezel', bendDepth: 1, rimShine: 1 }
/** The rod before the glass draws, and for good without WebGL2. */
const ROD = 'relative rounded-full border border-black/10 bg-white/50 backdrop-blur-md dark:border-white/15 dark:bg-white/20'

export function GlassSeparator({ children, orientation = 'horizontal', variant = 'plain', inset = false, decorative = false, className = '', ...rest }: GlassSeparatorProps) {
  const upright = orientation === 'vertical'
  const glass = variant === 'glass'
  const line = `${glass ? `${ROD} ${upright ? 'w-[3px]' : 'h-[3px]'}` : `${LINE} ${upright ? 'w-px' : 'h-px'}`}`
  // The length of what holds it, less `inset`. (Upright and with nothing to measure itself by, a line of text.)
  const place = `self-stretch ${upright ? 'min-h-4' : ''} ${inset ? (upright ? 'my-2' : 'mx-4') : ''}`
  // (Beside a long word the two halves keep a little length.)
  const half = `${line} flex-1 ${upright ? 'min-h-2' : 'min-w-4'}`
  const rod = glass && <GlassLayer surface="liquid" tint={0.1} swell={false} optics={CLEAR} />
  const host = glass ? { 'data-glass-host': '' } : undefined

  // (`{note && …}` may leave a `false`: that is no word.)
  if (children == null || typeof children === 'boolean' || children === '') {
    return (
      <Separator orientation={orientation} decorative={decorative} className={`shrink-0 ${line} ${place} ${className}`} {...host} {...rest}>
        {rod}
      </Separator>
    )
  }
  // (The word stands beside the separator, not in it: what is in one is not read out.)
  return (
    <div className={`flex items-center gap-3 text-[13px] leading-5 ${upright ? 'flex-col' : ''} ${place} ${className}`} {...rest}>
      <Separator orientation={orientation} decorative={decorative} className={half} {...host}>
        {rod}
      </Separator>
      <span className={`min-w-0 text-center text-balance wrap-anywhere [&_svg]:size-4 ${glass ? 'font-medium' : QUIET}`}>{children}</span>
      <span aria-hidden className={half} {...host}>
        {rod}
      </span>
    </div>
  )
}

export default GlassSeparator
