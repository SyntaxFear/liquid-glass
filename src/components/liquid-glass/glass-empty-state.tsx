'use client'

// GlassEmptyState — nothing here yet, and what to do about it: a mark, a few words, and a button.
//
//   <GlassEmptyState
//     title="No trips yet"
//     actions={<GlassEmptyStateAction onClick={create}>Plan a trip</GlassEmptyStateAction>}
//   >
//     The ones you plan stand here, the next one first.
//   </GlassEmptyState>
//
//   <GlassEmptyState size="sm" kind="search" title="Nothing matches “batmui”" />   // in a table, a list
//   <GlassEmptyState kind="offline" art={<Lighthouse />} title="You are offline" />
//
// `kind` is why there is nothing: `empty`, `search`, `error`, `offline` or `done`. It brings the mark,
// and how a screen reader hears it: a search that finds nothing is told as a status, an error at once.
// The words are always yours. `md` stands in a part of a page and `lg` fills one: there the mark lies on
// a disc of frosted glass that floats, 3 px in six seconds, and the buttons are GlassButtons.
// `sm` stands in something: a card, a table, a list that has opened. It has no glass of its own and
// takes the colour of the text around it, so it may lie on glass.
// Needs UI SDK's packages, which GlassButton is built on. Under reduced motion the disc is still.
// Without WebGL2 it is a plain frosted one.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { createContext, useContext, type AriaRole, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react'

import { GlassButton } from './glass-button'
import { GlassCard } from './glass-card'
import { Glyph, INK, PICKED, QUIET, QUIET_ON_GLASS, TONE, type GlyphName } from './glass-parts'
import { GlassSoftButton, type GlassSoftButtonProps } from './glass-soft-button'

export type GlassEmptyStateKind = 'empty' | 'search' | 'error' | 'offline' | 'done'
export type GlassEmptyStateSize = 'sm' | 'md' | 'lg'

export type GlassEmptyStateProps = {
  /** Why there is nothing: `empty` (nothing yet), `search` (nothing found), `error`, `offline`, `done` (nothing left to do). It brings the mark and the role. Default `empty`. */
  kind?: GlassEmptyStateKind
  /** `sm` in a card, a table or an open list, `md` in a part of a page, `lg` for a whole one. Default `md`. */
  size?: GlassEmptyStateSize
  /** An icon of yours on the disc, in place of the kind's mark. */
  icon?: ReactNode
  /** A picture of yours in place of the disc. */
  art?: ReactNode
  /** What there is none of, in a few words. Give it a heading (`<h2>`) where it is one. */
  title?: ReactNode
  /** One or two lines more: why, or what will stand here. */
  children?: ReactNode
  /** What to do about it: one GlassEmptyStateAction, and a `quiet` one beside it. */
  actions?: ReactNode
  /** On the whole of it: its room (`py-*`), its height. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'className'>

export type GlassEmptyStateActionProps = {
  /** `solid`: the main one, in blue. `quiet`: another way. Default `solid`. */
  variant?: 'solid' | 'quiet'
  /** Put it on the single child element (a link) instead of a `<button>`. Default false. */
  asChild?: boolean
  /** Runs when it is pressed. */
  onClick?: (event: MouseEvent<HTMLElement>) => unknown
} & Omit<GlassSoftButtonProps, 'size' | 'variant' | 'iconOnly' | 'asChild' | 'onClick'>

/** The marks the kit's glyphs do not have: an empty tray, and a cloud with a line through it. */
const OWN = {
  empty: 'M3.5 13.5 6 6.6A2 2 0 0 1 7.9 5.3h8.2A2 2 0 0 1 18 6.6l2.5 6.9v3.7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2zh4.3a1 1 0 0 1 .9.5l.6 1.1a1 1 0 0 0 .9.5h3.6a1 1 0 0 0 .9-.5l.6-1.1a1 1 0 0 1 .9-.5h4.3',
  offline: 'M9.4 6.1a5.6 5.6 0 0 1 8.1 4.1 4.1 4.1 0 0 1 2.7 6.7M15.4 18.5h-8a4.4 4.4 0 0 1-.8-8.8M4.5 4.5l15 15',
}
const KIND: Record<GlassEmptyStateKind, { mark: GlyphName | keyof typeof OWN; role?: AriaRole }> = {
  empty: { mark: 'empty' },
  search: { mark: 'search', role: 'status' },
  error: { mark: 'warning', role: 'alert' },
  offline: { mark: 'offline', role: 'status' },
  done: { mark: 'check', role: 'status' },
}

const SIZE: Record<GlassEmptyStateSize, { sides: string; room: string; disc: string; pen: number; gap: string; title: string; text: string; actions: string }> = {
  sm: { sides: 'px-4', room: 'py-6', disc: 'size-10 [&_svg]:size-5!', pen: 2, gap: 'mt-3', title: 'max-w-64 text-sm leading-5', text: 'mt-0.5 max-w-64 text-[13px] leading-5', actions: 'mt-3 gap-x-2 gap-y-3' },
  md: { sides: 'px-6', room: 'py-10', disc: 'size-16 [&_svg]:size-7!', pen: 1.75, gap: 'mt-5', title: 'max-w-80 text-[17px] leading-6', text: 'mt-1 max-w-80 text-[15px] leading-5.5', actions: 'mt-5 gap-3' },
  lg: { sides: 'px-6', room: 'py-16', disc: 'size-20 [&_svg]:size-9!', pen: 1.5, gap: 'mt-6', title: 'max-w-md text-[22px] leading-7', text: 'mt-2 max-w-sm text-base leading-6', actions: 'mt-6 gap-3' },
}

// kit-ok: the float is this component's own motion, half a sine, which has no landing.
/** How it floats: three seconds up and three down, on half a sine. The glass goes with its host and is not drawn again for it. */
const FLOAT = '@keyframes glass-empty-state{from{translate:0 1.5px}to{translate:0 -1.5px}}'
// kit-ok: the same.
const FLOATS = 'motion-safe:animate-[glass-empty-state_3s_cubic-bezier(0.37,0,0.63,1)_infinite_alternate]'

const Size = createContext<GlassEmptyStateSize>('md')

export function GlassEmptyState({ kind = 'empty', size = 'md', icon, art, title, children, actions, className = '', ...rest }: GlassEmptyStateProps) {
  const { mark, role } = KIND[kind]
  const s = SIZE[size]
  const plain = size === 'sm'
  const sign =
    icon ??
    (mark === 'empty' || mark === 'offline' ? (
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={s.pen} strokeLinecap="round" strokeLinejoin="round">
        <path d={OWN[mark]} />
      </svg>
    ) : (
      <Glyph name={mark} strokeWidth={s.pen} />
    ))
  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(className)
  const disc = `grid shrink-0 place-items-center rounded-full ${s.disc}`
  return (
    <div role={role} className={`flex w-full flex-col items-center justify-center text-center ${plain ? '' : INK} ${has('p|px') ? '' : s.sides} ${has('p|py') ? '' : s.room} ${className}`} {...rest}>
      {art ??
        (plain ? (
          <span aria-hidden className={`bg-current/8 ${disc}`}>
            {sign}
          </span>
        ) : (
          <span aria-hidden className={FLOATS}>
            <style href="glass-empty-state" precedence="default">
              {FLOAT}
            </style>
            <GlassCard className={disc}>{sign}</GlassCard>
          </span>
        ))}
      {title && <div className={`w-full font-semibold wrap-anywhere text-balance ${s.gap} ${s.title}`}>{title}</div>}
      {children && <div className={`w-full wrap-anywhere text-balance ${plain ? QUIET_ON_GLASS : QUIET} ${title ? '' : s.gap} ${s.text}`}>{children}</div>}
      {actions && (
        <div className={`flex max-w-full flex-wrap items-center justify-center ${s.actions}`}>
          <Size.Provider value={size}>{actions}</Size.Provider>
        </div>
      )}
    </div>
  )
}

/** What to do about it: a GlassButton of the size of the whole, and a GlassSoftButton in `sm`. */
export function GlassEmptyStateAction({ variant = 'solid', className = '', ...rest }: GlassEmptyStateActionProps) {
  const size = useContext(Size)
  const solid = variant === 'solid'
  if (size === 'sm') return <GlassSoftButton variant={variant} className={className} {...rest} />
  // (White words of 14 px need the darker blue; those of 15 are on the kit's own.)
  return <GlassButton size={size} material={solid ? 'tinted' : 'clear'} className={`${solid ? (size === 'lg' ? TONE.blue.solid : PICKED) : ''} ${className}`} {...rest} />
}

export default GlassEmptyState
