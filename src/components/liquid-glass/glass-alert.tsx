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
// place. `open` and `onOpenChange` keep it yours, and it unfolds again in the same way. Given other words
// it is the same one: it glides to its new height, and with another tone the words come in.
// It is read, not touched, so it is plain: the kit's plate (its thin line and white cover, no canvas)
// under a quiet wash of its tone. `variant="glass"` is a GlassCard in a glass of that tone, for one
// that stands over a picture. Its buttons are GlassSoftButtons on either.
// A screen reader hears it as a status; one that is orange or red and comes while the page is open,
// at once, as an alert. News that goes by itself is a GlassToast, and what must be answered first
// is a GlassDialog. No packages: React alone. Under reduced motion it fades and does not fold.
// Without WebGL2 the glass is a plain frosted panel.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode, type RefObject } from 'react'

import { GlassCard } from './glass-card'
import { useGlide } from './glass-grow'
import { followGlass } from './glass-layer'
import { Glyph, Going, INK, PLATE, QUIET_ON_GLASS, TONE, softButton, useAsOpen, useValue, useWritten, type GlassTone, type GlyphName } from './glass-parts'
import { GlassSoftButton, type GlassSoftButtonProps } from './glass-soft-button'

export type GlassAlertProps = {
  /** What kind of news it is: `neutral`, `blue` (good to know), `green` (it worked), `orange` (take care), `red` (it failed). Default `neutral`. */
  tone?: GlassTone
  /** `plain`: a plate with a quiet wash of the tone. `glass`: a card of glass in the tone, for over a picture. Default `plain`. */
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

/** GlassSoftButton's: `asChild` for a link, `variant` (`quiet`, or `solid` for the one that is meant), `size` (32 px). */
export type GlassAlertActionProps = GlassSoftButtonProps

const MARK: Record<GlassTone, GlyphName> = { neutral: 'info', blue: 'info', green: 'success', orange: 'warning', red: 'error' }
/** The tones as coloured glass: enough to tell them apart over a picture, and clear enough to see it. */
const GLASS: Record<GlassTone, string | undefined> = { neutral: undefined, blue: '#0070e040', green: '#34c75940', orange: '#ff8d2840', red: '#ff383c40' }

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
/** The same for what is folded and opened again and again and stays in the page (a group of Sidebar, a row of Data Table): Tree View's times, 250 ms to open and 200 to fold. Under reduced motion it fades, and then gives back its room at once: nobody takes it out of the page. */
export const FOLD_QUICK =
  'grid grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] [transition:grid-template-rows_.25s_cubic-bezier(0.2,0.8,0.2,1),margin_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] data-folded:opacity-0 data-folded:[transition:grid-template-rows_.2s_cubic-bezier(0.2,0.8,0.2,1),margin_.2s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-folded:mt-0! motion-safe:data-folded:mb-[calc(-1*var(--glass-fold-gap,0px))]! motion-safe:data-folded:grid-rows-[minmax(0,0fr)] motion-reduce:[transition:opacity_.15s_ease-out]! motion-reduce:data-folded:[transition:opacity_.15s_ease-out,grid-template-rows_0s_.15s,margin_0s_.15s]! motion-reduce:data-folded:mt-0! motion-reduce:data-folded:mb-[calc(-1*var(--glass-fold-gap,0px))]! motion-reduce:data-folded:grid-rows-[minmax(0,0fr)]'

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
    // (New in the page and folded, its margin has no gap in it yet: it is there at once, or it would set off from too far down.)
    const fresh = open && !el.style.getPropertyValue('--glass-fold-gap')
    const { transition } = el.style
    if (fresh) el.style.transition = 'none'
    // (Folded, a border is still there.)
    el.style.setProperty('--glass-fold-gap', `${gap + el.offsetHeight - el.clientHeight}px`)
    if (fresh) {
      void el.offsetHeight
      el.style.transition = transition
    }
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

/**
 * One that says something else now (the trouble, then the answer) is another height: it goes there from
 * the one it was seen at, also while it still opens, and with another `tone` its words come in. `words` is
 * what it holds, as tall as it wants to be.
 */
function useTurn(words: RefObject<HTMLElement | null>, inner: RefObject<HTMLElement | null>, tone: GlassTone, there: boolean, folded: boolean) {
  const { glide, stop } = useGlide(() => inner.current?.parentElement, there)
  const last = useRef<{ height: number; width: number; tone: GlassTone }>(null)
  useLayoutEffect(() => {
    const el = words.current
    const root = inner.current?.parentElement
    if (!el || !root) return void (last.current = null)
    const was = last.current
    const now = { height: el.offsetHeight, width: el.offsetWidth, tone }
    last.current = now
    if (folded || !was) return stop()
    if (was.tone !== tone) el.animate({ opacity: [0, 1] }, { duration: 200, easing: 'ease-out' })
    // (Another width is the page's doing: nothing glides.)
    if (was.height === now.height || was.width !== now.width) return
    const { paddingTop, paddingBottom } = getComputedStyle(root)
    glide(now.height + parseFloat(paddingTop) + parseFloat(paddingBottom) + root.offsetHeight - root.clientHeight)
  })
  // (A new width, a font that has come.)
  useEffect(() => {
    const el = words.current
    if (!el) return
    const size = new ResizeObserver(() => {
      if (last.current) Object.assign(last.current, { height: el.offsetHeight, width: el.offsetWidth })
    })
    size.observe(el)
    return () => size.disconnect()
  }, [words, there])
}

/** The button that closes it, by its classes, where UI SDK's part is itself the button: GlassSoftButton's bare circle of 28 px. */
export const CLOSE = softButton('sm', 'bare', true)

export function GlassAlert({
  tone: toneNow = 'neutral',
  variant = 'plain',
  icon: iconNow,
  title: titleNow,
  children: childrenNow,
  actions: actionsNow,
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
  const words = useRef<HTMLDivElement>(null)
  // (With `open={error !== null}` what it says is gone as it begins to close.)
  const { tone, icon, title, children, actions } = useAsOpen(open, { tone: toneNow, icon: iconNow, title: titleNow, children: childrenNow, actions: actionsNow })
  useTurn(words, inner, tone, there, folded)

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
    className: `${FOLD} text-sm leading-5 ${corners} ${glass ? '' : `isolate overflow-clip ${PLATE} ${INK}`} ${className}`,
  }
  // The buttons stand under the words, or at the end of a line that is alone.
  const alone = !children || !title
  const content = (
    // (What it says is cut while it folds: by the alert, or, where that is glass, by this. Glass is drawn a little past its edge.)
    <div ref={inner} className={`relative min-h-0 ${glass ? 'overflow-clip rounded-[inherit]' : ''}`}>
      {/* The tone: on the plate, and under the words of a glass one before that draws (and for good without WebGL2). On the plate it is as tall as it may ever be: that is cut a little under what this has folded to, and the wash would end before it. */}
      {tone !== 'neutral' && <span aria-hidden data-glass-fallback={glass ? '' : undefined} className={`absolute -z-1 ${glass ? 'inset-0' : 'inset-x-0 top-0 h-screen min-h-full'} ${TONE[tone].wash}`} />}
      <div ref={words} className={`flex gap-3 py-3.5 ps-4 ${dismissible ? 'pe-12' : 'pe-4'}`}>
        {mark !== null && <span className={`flex h-5 shrink-0 items-center [&_svg]:size-5 ${glass ? '' : TONE[tone].text}`}>{mark}</span>}
        <div className={`flex min-w-0 flex-1 gap-x-4 ${alone ? 'flex-wrap items-center gap-y-2.5' : 'flex-col items-start gap-y-3'}`}>
          <div className={`min-w-0 wrap-anywhere ${alone ? 'grow basis-40' : 'w-full'}`}>
            {title && <div className="font-semibold text-pretty">{title}</div>}
            {/* (On the wash 70% of its own words, since a grey of the page is faint on a colour. On glass over a picture all of them: 70% would not be 4.5:1.) */}
            {children && <div className={`text-pretty ${title ? `mt-0.5 ${glass ? '' : QUIET_ON_GLASS}` : ''}`}>{children}</div>}
          </div>
          {/* (As tall as a line of the text for the row it is in, so a line with a button is no taller than one without.) */}
          {actions && <div className={`flex flex-wrap gap-x-2 gap-y-3 ${alone ? '-my-1.5' : ''}`}>{actions}</div>}
        </div>
      </div>
      {dismissible && (
        <GlassSoftButton size="sm" variant="bare" iconOnly aria-label={closeLabel} onClick={() => setOpen(false)} className="absolute! end-2.5 top-2.5">
          <Glyph name="close" />
        </GlassSoftButton>
      )}
    </div>
  )
  return (
    <Going open={open}>
      {glass ? (
        <GlassCard tintColor={GLASS[tone]} tintAmount="tinted" {...root}>
          {content}
        </GlassCard>
      ) : (
        <div {...root}>{content}</div>
      )}
    </Going>
  )
}

/** A button in an alert: GlassSoftButton, which lies on the wash and on the glass alike. */
export function GlassAlertAction(props: GlassAlertActionProps) {
  return <GlassSoftButton {...props} />
}

export default GlassAlert
