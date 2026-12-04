'use client'

// GlassAlert — a message that stays on the page, where it matters: over the form it is about, at the
// head of a list, beside the plan that ends on Friday.
//
//   <GlassAlert tone="orange" title="Your passport ends in April">
//     Georgia lets you in until the day it ends.
//   </GlassAlert>
//
//   <GlassAlert
//     tone="red"
//     title="The payment did not go through"
//     actions={<GlassAlertAction onClick={retry}>Try again</GlassAlertAction>}
//     dismissible
//   >
//     The bank turned the card down.
//   </GlassAlert>
//
// `tone` says what kind of news it is, and brings its mark; the title says it in words. With
// `dismissible` it has a button that closes it: it folds away and what is under it moves up into its
// place. `open` and `onOpenChange` keep it yours, and it unfolds again in the same way.
// It is read, not touched, so it is plain: a quiet wash of its tone. `variant="glass"` is a
// GlassCard in a glass of that tone, for one that stands over a picture. Its buttons are soft
// fills on either.
// A screen reader hears it as a status; one that is orange or red and comes while the page is open,
// at once, as an alert. News that goes by itself is a GlassToast, and what must be answered first
// is a GlassDialog. No packages: React alone. Under reduced motion it fades and does not fold.
// Without WebGL2 the glass is a plain frosted panel.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Children, cloneElement, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ButtonHTMLAttributes, type HTMLAttributes, type ReactElement, type ReactNode, type RefObject } from 'react'

import { GlassCard } from './glass-card'
import { followGlass } from './glass-layer'
import { FOCUS, Glyph, INK, PRESS, QUIET, QUIET_ON_GLASS, SOFT, TONE, useValue, type GlassTone, type GlyphName } from './glass-parts'

export type GlassAlertProps = {
  /** What kind of news it is: `neutral`, `blue` (good to know), `green` (it worked), `orange` (take care), `red` (it failed). Default `neutral`. */
  tone?: GlassTone
  /** `plain`: a quiet wash of the tone. `glass`: a card of glass in the tone, for over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** What stands before the words, in place of the tone's own mark. `null`: nothing. */
  icon?: ReactNode
  /** The news in a few words. Give it a heading (`<h3>`) where it is one. */
  title?: ReactNode
  /** What the title cannot say. */
  children?: ReactNode
  /** What can be done about it: one or two GlassAlertAction. */
  actions?: ReactNode
  /** Gives it a button that closes it. Default false. */
  dismissible?: boolean
  /** What a screen reader says for that button. Write it in the page's language. Default `Close`. */
  closeLabel?: string
  /** Whether it is there: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether it is there at first, when it keeps that itself. Default true. */
  defaultOpen?: boolean
  /** Runs with `false` when its button is pressed. */
  onOpenChange?: (open: boolean) => void
  /** On the whole of it: its width, its margins, its corners (`rounded-*`; 20 px by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'className'>

export type GlassAlertActionProps = {
  children?: ReactNode
  /** Put it on the single child element (a link) instead of a `<button>`. Default false. */
  asChild?: boolean
  className?: string
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

const MARK: Record<GlassTone, GlyphName> = { neutral: 'info', blue: 'info', green: 'success', orange: 'warning', red: 'error' }
/** The tones as coloured glass: enough to tell them apart over a picture, and clear enough to see it. */
const GLASS: Record<GlassTone, string | undefined> = { neutral: undefined, blue: '#0088ff40', green: '#34c75940', orange: '#ff8d2840', red: '#ff383c40' }

// ── Folding away ────────────────────────────────────────────────────────────

/** How long it takes to fold (ms): the transition of `FOLD`, below. (It opens in 320.) */
const FOLD_TIME = 250
/**
 * A part of the page that folds away, and back: a grid of one row, whose one child is `min-h-0`; one
 * of the two cuts what they hold. Its margins go with it, and so does the gap it has in the column it
 * stands in (`--glass-fold-gap`): when it is taken out, nothing under it moves any more. Its words are
 * gone before it has folded. Under reduced motion it only fades. (GlassBanner's too.)
 */
// (One literal: Tailwind reads class names from the source as they are written.)
export const FOLD =
  'grid grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] [transition:grid-template-rows_.32s_cubic-bezier(0.2,0.8,0.2,1),margin_.32s_cubic-bezier(0.2,0.8,0.2,1),opacity_.2s_ease-out] data-folded:opacity-0 data-folded:[transition:grid-template-rows_.25s_cubic-bezier(0.2,0.8,0.2,1),margin_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-folded:mt-0! motion-safe:data-folded:mb-[calc(-1*var(--glass-fold-gap,0px))]! motion-safe:data-folded:grid-rows-[minmax(0,0fr)] motion-reduce:[transition:opacity_.15s_ease-out]!'

/**
 * Whether a part with `FOLD` is in the page (`there`) and whether it is folded. `inner` is its one
 * child. Closed, it stays until it has folded; opened, it comes in folded and opens from there, and
 * one that is still on its way turns round where it is. Nothing plays for what was there from the start.
 */
export function useFold(inner: RefObject<HTMLElement | null>, open: boolean) {
  const [there, setThere] = useState(open)
  const [folded, setFolded] = useState(!open)
  if (open && !there) setThere(true)
  useLayoutEffect(() => {
    const el = inner.current?.parentElement
    if (folded !== open || !el?.parentElement) return
    const { display, flexDirection, rowGap } = getComputedStyle(el.parentElement)
    const stacked = display.endsWith('grid') || (display.endsWith('flex') && flexDirection.startsWith('column'))
    const gap = stacked && el.parentElement.childElementCount > 1 ? parseFloat(rowGap) || 0 : 0
    // (Folded, a border is still there.)
    el.style.setProperty('--glass-fold-gap', `${gap + el.offsetHeight - el.clientHeight}px`)
    setFolded(!open)
    // Glass that this moves, itself included, is drawn where it is.
    followGlass(document.body)
  }, [inner, open, there, folded])
  useEffect(() => {
    if (open || !there) return
    const timer = setTimeout(() => setThere(false), FOLD_TIME)
    return () => clearTimeout(timer)
  }, [open, there])
  return { there, folded }
}

const never = () => () => {}
/** True while React takes over what the server wrote, and false in a page that the browser made. */
export const useWritten = () => useSyncExternalStore(never, () => false, () => true)

/** The button that closes it: 28 px to see, 44 to press. */
export const CLOSE = `relative grid size-7 shrink-0 cursor-pointer place-items-center rounded-full opacity-65 transition-[background-color,opacity] duration-150 before:absolute before:-inset-2 hover:bg-current/10 hover:opacity-100 focus-visible:opacity-100 ${FOCUS}`

export function GlassAlert({
  tone = 'neutral',
  variant = 'plain',
  icon,
  title,
  children,
  actions,
  dismissible = false,
  closeLabel = 'Close',
  open: given,
  defaultOpen = true,
  onOpenChange,
  className = '',
  ...rest
}: GlassAlertProps) {
  const [open, setOpen] = useValue(given, defaultOpen, onOpenChange)
  const inner = useRef<HTMLDivElement>(null)
  const { there, folded } = useFold(inner, open)

  // In the page as the server wrote it, it is a part of what is read. What comes later interrupts, if it is urgent.
  const written = useWritten()
  const [first, setFirst] = useState(written && open)
  if (first && !open) setFirst(false)
  const urgent = (tone === 'orange' || tone === 'red') && !first

  if (!there) return null

  const glass = variant === 'glass'
  const mark = icon === undefined ? <Glyph name={MARK[tone]} className="size-5!" /> : icon
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[20px]'
  const root = {
    ...rest,
    role: rest.role ?? (urgent ? 'alert' : 'status'),
    'data-folded': folded ? '' : undefined,
    inert: folded,
    className: `${FOLD} text-sm leading-5 ${corners} ${glass ? '' : `overflow-clip ${TONE[tone].wash} ${INK}`} ${className}`,
  }
  // The buttons stand under the words, or at the end of a line that is alone.
  const alone = !children || !title
  const content = (
    // (What it says is cut while it folds: by the alert, or, where that is glass, by this. Glass is drawn a little past its edge.)
    <div ref={inner} className={`relative min-h-0 ${glass ? 'overflow-clip rounded-[inherit]' : ''}`}>
      {/* The tone before the glass draws, and for good without WebGL2. */}
      {glass && <span aria-hidden data-glass-fallback="" className={`absolute inset-0 -z-1 ${TONE[tone].wash}`} />}
      <div className={`flex gap-3 py-3.5 ps-4 ${dismissible ? 'pe-12' : 'pe-4'}`}>
        {mark !== null && <span className={`flex h-5 shrink-0 items-center [&_svg]:size-5 ${glass ? '' : TONE[tone].text}`}>{mark}</span>}
        <div className={`flex min-w-0 flex-1 gap-x-4 ${alone ? 'flex-wrap items-center gap-y-2.5' : 'flex-col items-start gap-y-3'}`}>
          <div className={`min-w-0 wrap-anywhere ${alone ? 'grow basis-40' : ''}`}>
            {title && <div className="font-semibold text-pretty">{title}</div>}
            {children && <div className={`text-pretty ${title ? `mt-0.5 ${glass ? QUIET_ON_GLASS : QUIET}` : ''}`}>{children}</div>}
          </div>
          {/* (As tall as a line of the text for the row it is in, so a line with a button is no taller than one without.) */}
          {actions && <div className={`flex flex-wrap gap-2 ${alone ? '-my-1.5' : ''}`}>{actions}</div>}
        </div>
      </div>
      {dismissible && (
        <button type="button" aria-label={closeLabel} onClick={() => setOpen(false)} className={`absolute! end-2.5 top-2.5 ${CLOSE}`}>
          <Glyph name="close" strokeWidth={2.4} className="size-3.5!" />
        </button>
      )}
    </div>
  )
  return glass ? (
    <GlassCard tintColor={GLASS[tone]} {...root}>
      {content}
    </GlassCard>
  ) : (
    <div {...root}>{content}</div>
  )
}

/** A button in an alert: a soft pill in the colour of the words around it. A press lights the glass where it lands. */
export function GlassAlertAction({ children, asChild = false, className = '', ...rest }: GlassAlertActionProps) {
  const own = asChild ? `${(Children.only(children) as ReactElement<{ className?: string }>).props.className ?? ''} ${className}` : className
  // (32 px to see, 44 to press. A colour of yours takes the place of the soft fill.)
  const look = `relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap select-none before:absolute before:inset-x-0 before:-inset-y-1.5 disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0 ${/(^|\s)!?bg-/.test(own) ? '' : SOFT} ${PRESS} ${FOCUS}`
  if (asChild) {
    const child = Children.only(children) as ReactElement<{ className?: string }>
    return cloneElement(child, { ...rest, 'data-glass-pick': '', className: `${look} ${child.props.className ?? ''} ${className}` } as Record<string, unknown>)
  }
  return (
    <button data-glass-pick="" type="button" className={`${look} ${className}`} {...rest}>
      {children}
    </button>
  )
}

export default GlassAlert
