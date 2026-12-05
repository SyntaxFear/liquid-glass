'use client'

// GlassMarker — a line in a conversation or a list that is not one of its items: a new day, where the
// unread ones begin, somebody who has joined.
//
//   ─────────── Yesterday ───────────
//   ───────── 3 new messages ─────────      in a colour (`tone`)
//          Aylin joined the trip             `variant="plain"`: what merely happened
//              ( Today )                     `sticky`: a pill that stays at the top while its day goes by
//
//   <GlassMarker>Yesterday</GlassMarker>
//   <GlassMarker tone="red">3 new messages</GlassMarker>
//   <GlassMarker variant="plain" action={<GlassMarkerAction onClick={undo}>Undo</GlassMarkerAction>}>Ana left the trip</GlassMarker>
//   <section><GlassMarker sticky>Today</GlassMarker> … </section>
//
// A pill stays at the top of what scrolls for as long as the element it stands in is there: put each day
// in a `<section>` of its own, and its pill leaves with it. In a GlassMessageScroller a flat list does:
// there one pill pushes the other out.
// It is read, so it is plain: the lines are GlassSeparator's, and the pill is frosted by CSS, since there
// may be one for every day of a year; on dark glass it is dark, whatever the page is. A screen reader meets a separator and then the words, as text: what
// is written inside a separator is never read out. GlassSeparator needs UI SDK's packages.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

import { FOCUS, INK, QUIET, TONE, type GlassTone } from './glass-parts'
import { GlassSeparator } from './glass-separator'

/**
 * A pill over words that go by, frosted by CSS: dark or light by the page, and by the glass around it where
 * there is any. (GlassMessage's actions lie on it too, under a finger.)
 */
export const FROST_PILL =
  'rounded-full border border-black/8 bg-white/75 shadow-[0_1px_2px_rgb(0_0_0/0.05)] backdrop-blur-md backdrop-saturate-150 dark:border-white/8 dark:bg-[#2c2d31]/75 [[data-glass-tone=light]_&]:border-black/8 [[data-glass-tone=light]_&]:bg-white/75 [[data-glass-tone=dark]_&]:border-white/8 [[data-glass-tone=dark]_&]:bg-[#2c2d31]/75'

export type GlassMarkerProps = {
  /** What it says: a day, a count, what happened. */
  children?: ReactNode
  /** `line`: the words between two hairlines. `plain`: the words alone. Default `line`. */
  variant?: 'line' | 'plain'
  /** A pill that stays at the top of what scrolls while the element it stands in goes by. Default false. */
  sticky?: boolean
  /** The colour of the words, and of the lines. Default `neutral`. */
  tone?: GlassTone
  /** A mark before the words. */
  icon?: ReactNode
  /** What can be done about it: a GlassMarkerAction after the words. */
  action?: ReactNode
  /** On the whole of it: its margins; for a pill, how far from the top it stays (`top-*`, 8 px by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassMarkerActionProps = { children?: ReactNode; className?: string } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

export function GlassMarker({ children, variant = 'line', sticky = false, tone = 'neutral', icon, action, className = '', ...rest }: GlassMarkerProps) {
  const has = (what: string) => new RegExp(`(^|\\s)!?-?(${what})-`).test(className)
  const room = has('m|my|mt|mb') ? '' : 'my-4'
  const ink = tone === 'neutral' ? QUIET : TONE[tone].text
  const words = (
    <>
      {icon && <span className="me-1.5 inline-flex align-[-0.15em] [&_svg]:size-3.5">{icon}</span>}
      {children}
      {action && <span className="ms-2">{action}</span>}
    </>
  )
  if (sticky)
    return (
      // (As wide as the list, and out of the way of what goes by beside the pill. Glass does not picture it: what is
      // sticky is drawn there without the edges of the box it scrolls in, so a field under a chat would show it.)
      <div data-glass-marker="sticky" data-glass-skip="" className={`pointer-events-none sticky z-1 flex justify-center ${has('top') ? '' : 'top-2'} ${room} ${className}`} {...rest}>
        <span className={`pointer-events-auto min-w-0 truncate px-3 text-[13px] leading-[26px] font-medium ${FROST_PILL} ${tone === 'neutral' ? INK : ink}`}>{words}</span>
      </div>
    )
  if (variant === 'plain')
    return (
      <div data-glass-marker="" className={`text-center text-[13px] leading-5 text-balance wrap-anywhere ${ink} ${room} ${className}`} {...rest}>
        {words}
      </div>
    )
  return (
    <GlassSeparator data-glass-marker="" className={`${room} ${ink} ${className}`} {...rest}>
      <span className={tone === 'neutral' ? '' : `font-medium ${ink}`}>{words}</span>
    </GlassSeparator>
  )
}

/** A word that is pressed, in a line of small text: Undo, Show. (20 px to see, 44 to press. GlassMessage's and GlassAttachment's Try again, too.) */
export function GlassMarkerAction({ children, className = '', ...rest }: GlassMarkerActionProps) {
  return (
    // kit-ok: a word in a line of small text and as tall as it: a soft button of 28 px would push the lines apart
    <button
      type="button"
      data-glass-pick=""
      className={`relative shrink-0 cursor-pointer rounded-[6px] font-semibold before:absolute before:-inset-x-2 before:-inset-y-3 enabled:hover:underline disabled:cursor-not-allowed disabled:opacity-40 ${TONE.blue.text} ${FOCUS} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default GlassMarker
