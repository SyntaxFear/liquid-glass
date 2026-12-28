'use client'

// GlassResultPage — how it went: the page after something was paid, sent or booked. A mark, what it came
// to, the facts one wants to keep, and where to go from here.
//
//   <GlassResultPage
//     kind="done"
//     title="You are going to Svaneti"
//     details={<GlassDescriptionList><GlassDescriptionItem label="Booking" copy>SV-2041</GlassDescriptionItem></GlassDescriptionList>}
//     actions={<GlassResultPageAction asChild><a href="/trips">To my trips</a></GlassResultPageAction>}
//   >
//     The tickets are on their way to mina@example.com.
//   </GlassResultPage>
//
//   <GlassResultPage kind={paid ? 'done' : 'pending'} … />   // it may still be on its way as the page comes
//
// `kind` is how it went: `done`, `pending`, `warning` or `error`. It brings the mark and its colour, and as
// it becomes another the mark changes, the words come in, and a screen reader is told.
// `autoFocus` puts the focus on the title, for a result that takes the place of the form it came from.
// `lg` is a page: the mark lies on coloured glass and the buttons are GlassButtons. `md` stands in a dialog,
// a panel or a card, which are glass themselves: it has none of its own.
// Nothing yet, nothing found: that is GlassEmptyState. Needs UI SDK's packages, which GlassButton is built on.
// Under reduced motion the mark is simply there. COPY VERBATIM. MIT, see LICENSE.

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, type ComponentProps, type MouseEvent, type ReactNode } from 'react'

import { GlassButton } from './glass-button'
import { GlassCard } from './glass-card'
import { GlassStyles } from './glass-layer'
import { Glyph, INK, QUIET, TONE, fills, giveWay, type GlassTone, type GlyphName } from './glass-parts'
import { GlassSoftButton, type GlassSoftButtonProps } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'

export type GlassResultPageKind = 'done' | 'pending' | 'warning' | 'error'

export type GlassResultPageProps = {
  /** How it went: `done`, `pending` (not known yet), `warning` (done, but), `error`. It brings the mark and its colour. Default `done`. */
  kind?: GlassResultPageKind
  /** `lg` for a page, `md` in a dialog, a panel or a card. Default `lg`. */
  size?: 'md' | 'lg'
  /** An icon of yours on the disc, in place of the kind's mark. */
  icon?: ReactNode
  /** A picture of yours in place of the disc. */
  art?: ReactNode
  /** What it came to, in a few words: the page's heading. */
  title: ReactNode
  /** What the heading is on the page: `h1` to `h6`. Its size stays. Default 1, and 2 in `md`. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** One or two lines more: what happens next, or what to do. */
  children?: ReactNode
  /** The facts to keep: a GlassDescriptionList (`variant="bare"` in `md`). */
  details?: ReactNode
  /** Where to go from here: one GlassResultPageAction, and a `quiet` one beside it. */
  actions?: ReactNode
  /** Puts the focus on the title as it comes. Default false. */
  autoFocus?: boolean
  /** On the whole of it: its room (`py-*`), its height, its width. */
  className?: string
} & Omit<ComponentProps<'section'>, 'title' | 'children' | 'className'>

export type GlassResultPageActionProps = {
  /** `solid`: the main one, in blue. `quiet`: another way. Default `solid`. */
  variant?: 'solid' | 'quiet'
  /** Put it on the single child element (a link) instead of a `<button>`. Default false. */
  asChild?: boolean
  /** Runs when it is pressed. */
  onClick?: (event: MouseEvent<HTMLElement>) => unknown
} & Omit<GlassSoftButtonProps, 'size' | 'variant' | 'iconOnly' | 'asChild' | 'onClick'>

/** The disc's glass is Alert's, a little of the colour in it. */
const KIND: Record<GlassResultPageKind, { mark?: GlyphName; tone: GlassTone; glass?: string }> = {
  done: { mark: 'check', tone: 'green', glass: '#34c75940' },
  pending: { tone: 'neutral' },
  warning: { mark: 'warning', tone: 'orange', glass: '#ff8d2840' },
  error: { mark: 'close', tone: 'red', glass: '#ff383c40' },
}

/** Empty State's `md` and `lg`; the title of a page is a step larger, for here it is the news. */
const SIZE = {
  md: { room: 'px-4 py-6', disc: 'size-16 [&_svg]:size-7!', pen: 2, gap: 'mt-5', title: 'max-w-80 text-[20px] leading-7', text: 'mt-1 max-w-80 text-[15px] leading-5.5', details: 'mt-5', actions: 'mt-5' },
  lg: { room: 'px-6 py-16', disc: 'size-20 [&_svg]:size-9!', pen: 1.75, gap: 'mt-6', title: 'max-w-lg text-[28px] leading-9', text: 'mt-2 max-w-md text-base leading-6', details: 'mt-8', actions: 'mt-8' },
}

/** What is there only once it is known how it went comes in with the words. */
const COMES = 'transition-opacity duration-200 ease-out starting:opacity-0'

const Size = createContext<'md' | 'lg'>('lg')

function Mark({ kind, size, icon }: { kind: GlassResultPageKind; size: 'md' | 'lg'; icon: ReactNode }) {
  const { mark, tone, glass } = KIND[kind]
  const s = SIZE[size]
  const sign = icon ?? (mark && <Glyph name={mark} strokeWidth={s.pen} />)
  // (The one large wait of a page is the droplet on its ring, as large as the disc that comes after it.)
  if (!sign && size === 'lg') return <GlassSpinner variant="drop" size="lg" label="" />
  const drawn = (
    // (The check draws itself, as in every button that has done its work.)
    <span data-glass-draw={mark === 'check' && !icon ? '' : undefined} className={`grid place-items-center ${TONE[tone].text}`}>
      {sign ?? <GlassSpinner size="xl" label="" />}
    </span>
  )
  const disc = `grid shrink-0 place-items-center rounded-full ${s.disc}`
  if (size === 'md') return <span className={`${disc} ${TONE[tone].wash}`}>{drawn}</span>
  return (
    <GlassCard tintColor={glass} tintAmount="tinted" className={disc}>
      {drawn}
    </GlassCard>
  )
}

export function GlassResultPage({ kind = 'done', size = 'lg', icon, art, title, level = size === 'lg' ? 1 : 2, children, details, actions, autoFocus = false, className = '', ref, ...rest }: GlassResultPageProps) {
  const root = useRef<HTMLElement | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const news = useRef<HTMLDivElement>(null)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  // (Once, as it comes: a result that changes later does not take the focus from where it is by then.)
  const first = useRef(autoFocus)
  useEffect(() => {
    if (!first.current) return
    first.current = false
    heading.current?.focus({ preventScroll: true })
    // (The mark over the title is a part of it, and the form that was here may have been long.)
    root.current?.scrollIntoView({ block: 'nearest' })
  }, [])
  // It says something else now: the words come in, as an Alert's do.
  const was = useRef(kind)
  useLayoutEffect(() => {
    if (was.current === kind) return
    was.current = kind
    news.current?.animate({ opacity: [0, 1] }, { duration: 200, easing: 'ease-out' })
  }, [kind])

  // (A button of it that is pressed may go with the change, and the focus with it: it goes on from the title.)
  const held = useRef(false)
  useLayoutEffect(() => {
    const el = heading.current
    if (held.current && el && document.activeElement === document.body) {
      el.tabIndex = -1
      el.focus({ preventScroll: true })
    }
    held.current = !!root.current?.contains(document.activeElement)
  }, [kind])

  const s = SIZE[size]
  const Tag = `h${level}` as const
  const plain = size === 'md'
  return (
    <section
      ref={hold}
      data-kind={kind}
      className={`flex min-w-0 flex-col items-center justify-center text-center ${fills(className)} ${INK} ${giveWay(className, s.room)} ${className}`}
      {...rest}
      onFocus={(event) => {
        held.current = true
        rest.onFocus?.(event)
      }}
      onBlur={(event) => {
        // (What is taken off the page loses the focus to nothing.)
        if (event.relatedTarget || event.target.isConnected) held.current = false
        rest.onBlur?.(event)
      }}
    >
      <GlassStyles />
      {art ?? (
        <span key={kind} aria-hidden data-glass-in="">
          <Mark kind={kind} size={size} icon={icon} />
        </span>
      )}
      {/* (What is there from the start is read with the page; what it becomes is said.) */}
      <div ref={news} aria-live={kind === 'error' ? 'assertive' : 'polite'} aria-atomic className="flex w-full flex-col items-center">
        <Tag ref={heading} tabIndex={autoFocus ? -1 : undefined} className={`w-full font-semibold wrap-anywhere text-balance outline-none ${s.gap} ${s.title}`}>
          {title}
        </Tag>
        {children && <div className={`w-full wrap-anywhere text-balance ${QUIET} ${s.text}`}>{children}</div>}
      </div>
      {details && <div className={`w-full max-w-md text-start ${COMES} ${s.details}`}>{details}</div>}
      {actions && (
        <div className={`flex max-w-full flex-wrap items-center justify-center gap-3 ${COMES} ${s.actions} print:hidden`}>
          <Size.Provider value={plain ? 'md' : 'lg'}>{actions}</Size.Provider>
        </div>
      )}
    </section>
  )
}

/** Where to go from here: a GlassButton of 48 px on a page, a GlassSoftButton of 40 in a dialog or a card. */
export function GlassResultPageAction({ variant = 'solid', className = '', ...rest }: GlassResultPageActionProps) {
  const size = useContext(Size)
  const solid = variant === 'solid'
  // (White words of 14 px need the darker blue; those of 15 are on the kit's own.)
  if (size === 'md') return <GlassSoftButton size="lg" variant={variant} className={`${solid ? 'bg-[#1e6ef4]!' : ''} ${className}`} {...rest} />
  return <GlassButton size="lg" material={solid ? 'tinted' : 'clear'} className={`${solid ? TONE.blue.solid : ''} ${className}`} {...rest} />
}

export default GlassResultPage
