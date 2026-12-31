'use client'

// GlassPopconfirm — "Delete this row?", asked right where the button was pressed. The button unfolds into
// a small question with two answers, and folds back once one is given.
//
//   <GlassPopconfirm title="Leave this trip?" confirmLabel="Leave" cancelLabel="Stay" tone="red" onConfirm={leave}>
//     Leave trip
//   </GlassPopconfirm>
//
//   <GlassPopconfirm asChild title="Delete this row?" confirmLabel="Delete" tone="red" align="end" onConfirm={() => remove(id)}>
//     <button aria-label="Delete">…</button>                    // your own button: the question opens beside it
//   </GlassPopconfirm>
//
// `title` is the question, in a few words, and `confirmLabel` answers it with a verb: Delete, Send, Leave.
// `tone="red"` is for what destroys. The other answer loses nothing, and the focus starts on it.
// Return a promise from `onConfirm` and the question stays, with a spinner in the answer, until it has
// settled; if it fails the question is still there and says so (`errorLabel`).
// Without `asChild` the button is one of glass and is the question's glass too (GlassPopover's opening).
// With it nothing is made until it is asked, so every row of a long table can have one.
// It is for a small question about the thing beside it. What must be answered before anything else on
// the page is a GlassDialog with `alert`, and what can be undone needs no question: do it, and offer Undo
// in a GlassToast.
// UI SDK owns the behaviour (the top layer, the place, the focus, Escape, the outside press, ARIA); the
// kit's engine owns the material. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion it fades.
// Without WebGL2 it is a plain frosted panel.
// COPY VERBATIM. MIT, see LICENSE.

import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from 'react'

import type { GlassTempo } from './engine'
import { BUTTON_FALLBACK, BUTTON_SIZES } from './glass-button'
import { GlassCard } from './glass-card'
import { FOCUS, Glyph, OPENED_ROOM, POP, SURFACE_INK, TONE, heedlessClick, useAsOpen, useValue, useOpenAlong, onlyChild } from './glass-parts'
import { GlassPopupAnchor, GlassPopupSurface, OVER_EDGE, OVER_ROOM, SURFACE_CARD, spellLabel, useGlassPopup } from './glass-popup'
import { GlassScrollBar, NO_BARS, useCut, useWordsStop } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import type { GlassSurface } from './glass-surface'

export type GlassPopconfirmProps = {
  /** What the button says, or with `asChild` your own button. */
  children?: ReactNode
  /** The question, in a few words. */
  title: ReactNode
  /** What the question cannot say: what is lost, who is told. */
  description?: ReactNode
  /** The answer that does it: a verb. Default `Confirm`. */
  confirmLabel?: ReactNode
  /** The answer that leaves everything as it is. Default `Cancel`. */
  cancelLabel?: ReactNode
  /** The colour of the answer that does it: `red`, in red words as a dialog's `destructive` answer, where something is destroyed. Default `blue`. */
  tone?: 'blue' | 'red'
  /** Does it. Return a promise and the question stays, busy, until it settles. */
  onConfirm?: () => unknown
  /** What a screen reader hears while the promise runs. Default `Loading`. */
  pendingLabel?: string
  /** What the question says in place of its description when the promise has failed. Default `That did not work. Try again.` */
  errorLabel?: ReactNode
  /** Put it on the single child element, your own button, instead of a glass button of its own; the question then opens beside it. Default false. */
  asChild?: boolean
  /** The glass button: 32, 40 or 48 px tall. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** Which way the question opens: down (`bottom`) or up (`top`). It turns round when there is no room. Default `bottom`. */
  side?: 'top' | 'bottom'
  /** How it lines up with the button. Default `center`. */
  align?: 'start' | 'center' | 'end'
  /** Whether it is asked: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether it is asked at first. Default false. */
  defaultOpen?: boolean
  /** Runs when it is asked, and when it has its answer. */
  onOpenChange?: (open: boolean) => void
  /** The button cannot be pressed. Default false. */
  disabled?: boolean
  /** Which glass the button is made of (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `quick`: it opens in 250 ms and shuts in 200. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  /** On the glass button. */
  className?: string
} & Omit<ComponentProps<'button'>, 'children' | 'title' | 'className' | 'value' | 'defaultValue' | 'onChange'>

/** Its words, by the tone of the glass; and nothing of the cell or the line it is written in. */
const WORDS = `text-start font-normal whitespace-normal ${SURFACE_INK}`
/** The question: the answers are 40 px capsules 10 px from the edge, and its corners are theirs, grown by that. (30 and not a popover's 26, so that the two curves run together, as Dialog's do.) */
const QUESTION = 'group/glass flex w-72 flex-col max-w-[calc(100vw-1rem)] rounded-[30px] p-2.5'
/** A press on the button this soon after it is asked (ms) is the second half of a double click: it does not take the question back. (On an answer that has come up under the pointer it is `heedlessClick`'s.) */
const TOO_SOON = 400

export function GlassPopconfirm({
  children,
  title: titleNow,
  description: descriptionNow,
  confirmLabel: confirmNow = 'Confirm',
  cancelLabel = 'Cancel',
  tone: toneNow = 'blue',
  onConfirm,
  pendingLabel = 'Loading',
  errorLabel = 'That did not work. Try again.',
  asChild = false,
  size = 'md',
  side = 'bottom',
  align = 'center',
  open: given,
  defaultOpen = false,
  onOpenChange,
  disabled,
  surface,
  tempo,
  className = '',
  ...rest
}: GlassPopconfirmProps) {
  // (It comes from the side it opens to: down out of the button, or up.)
  const popup = useGlassPopup({ opening: 'morph', from: side === 'top' ? 'bottom' : 'top', tempo, surface })
  const [asks, setOpen] = useValue(given, defaultOpen, onOpenChange)
  const open = useOpenAlong(asks, () => setOpen(false))
  // (On its way out it asks what it asked. How it went is not held: its spinner has to stop.)
  const { title, description, confirmLabel, tone } = useAsOpen(open, { title: titleNow, description: descriptionNow, confirmLabel: confirmNow, tone: toneNow })
  const [state, setState] = useState<'asked' | 'busy' | 'done' | 'failed'>('asked')
  const asked = useRef(0)
  // (What React has not drawn yet counts too: two presses in one frame are one.)
  const running = useRef(false)
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => void (alive.current = false)
  }, [])
  useLayoutEffect(() => {
    if (!open) return
    asked.current = performance.now()
    if (!running.current) setState('asked')
  }, [open])
  // (Turned off while it asks, it asks no more. Busy, it is the answer that has turned it off.)
  useEffect(() => {
    if (disabled && open && !running.current) setOpen(false)
  }, [disabled, open, setOpen])

  // (A script's press is always meant.)
  const tooSoon = (event?: Event) => event?.isTrusted !== false && performance.now() - asked.current < TOO_SOON
  // (Nor does it take the focus back to the button, under the pane or beside it.)
  const press = {
    onMouseDown: (event: MouseEvent<HTMLButtonElement>) => {
      rest.onMouseDown?.(event)
      if (open && tooSoon(event.nativeEvent)) event.preventDefault()
    },
  }
  const answer = (agreed: boolean) => {
    if (running.current) return
    if (!agreed) return setOpen(false)
    const settle = (worked: boolean) => {
      running.current = false
      if (!alive.current) return
      setState(worked ? 'done' : 'failed')
      if (worked) setOpen(false)
    }
    try {
      const work = onConfirm?.()
      if (!work || typeof (work as Promise<unknown>).then !== 'function') return setOpen(false)
      running.current = true
      setState('busy')
      Promise.resolve(work).then(
        () => settle(true),
        () => settle(false),
      )
    } catch {
      settle(false)
    }
  }

  const words = useCut()
  const wordsStop = useWordsStop(words.box, words.cut)
  const busy = state === 'busy'
  const inside = (
    // (The light of a press passes over the words of a popover and brightens them. A blue answer would turn cyan, so here only the blur of the way in is left.)
    <div data-glass-list="" className="flex min-h-0 flex-col gap-3 [filter:var(--glass-soft,)]!">
      {/* (More words than the window has room for scroll, and the answers stay. As wide as the surface, so that the bar lies beside them.) */}
      <div ref={words.ref} tabIndex={wordsStop} className={`-mx-2.5 flex min-h-0 flex-col gap-1 focus-visible:-outline-offset-2 overflow-y-auto overscroll-contain px-4.5 pt-1.5 wrap-break-word *:shrink-0 ${NO_BARS}`}>
        <PopoverTitle className="text-base leading-[22px] font-semibold tracking-tight text-pretty">{title}</PopoverTitle>
        {state === 'failed' ? (
          <p role="alert" className={`text-sm leading-5 text-pretty ${TONE.red.text}`}>
            {errorLabel}
          </p>
        ) : (
          description && <PopoverDescription className="text-sm leading-5 text-pretty opacity-70">{description}</PopoverDescription>
        )}
      </div>
      <GlassScrollBar />
      {/* Side by side in one width, or, where one needs more than half, the one that does it above the other. */}
      <div className="flex shrink-0 flex-wrap-reverse gap-2.5 *:grow *:basis-[calc(50%-5px)]">
        {/* (Busy, they keep the focus they have.) */}
        <GlassSoftButton size="lg" aria-disabled={busy || undefined} onClick={() => answer(false)}>
          {cancelLabel}
        </GlassSoftButton>
        {/* (The one that is at work is not dimmed: its spinner is what there is to see.) */}
        <GlassSoftButton size="lg" variant={tone === 'red' ? 'destructive' : 'solid'} aria-disabled={busy || undefined} aria-busy={busy || undefined} onClick={() => answer(true)} className="aria-busy:cursor-progress! aria-busy:opacity-100!">
          <span className="grid place-items-center *:col-start-1 *:row-start-1">
            <span className={`transition-opacity duration-150 ${busy || state === 'done' ? 'opacity-0' : ''}`}>{confirmLabel}</span>
            {busy && <GlassSpinner size="sm" label="" />}
            {/* (Still, on purpose: a surface that closes waits for whatever moves in it.) */}
            {state === 'done' && <Glyph name="check" />}
          </span>
        </GlassSoftButton>
      </div>
      <span role="status" className="sr-only">
        {busy ? pendingLabel : ''}
      </span>
    </div>
  )
  const content = {
    'data-glass-skip': '',
    side,
    align,
    // (What it stands in, a row that can be pressed itself, does not hear its answers.)
    onClick: (event: MouseEvent) => event.stopPropagation(),
  }
  return (
    <Popover open={open} onOpenChange={(next, { reason, event }) => (next || reason !== 'trigger-press' || !tooSoon(event)) && setOpen(next)} dismissible={!busy}>
      {asChild ? (
        <>
          <PopoverTrigger disabled={disabled} render={onlyChild(children)} className={className || undefined} {...rest} {...press} />
          <PopoverContent {...content} onClickCapture={heedlessClick} sideOffset={8} render={<GlassCard {...SURFACE_CARD} className={`${QUESTION} ${WORDS} ${OPENED_ROOM} overflow-visible! ${POP}`} />}>
            {inside}
          </PopoverContent>
        </>
      ) : (
        <>
          <PopoverTrigger
            data-glass-host=""
            disabled={disabled}
            className={`[:where(&)]:inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none ${FOCUS} disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:shrink-0 ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-full'} ${BUTTON_SIZES[size]} ${BUTTON_FALLBACK} ${className}`}
            {...rest}
            {...press}
          >
            <GlassPopupAnchor popup={popup} />
            {/* One element: the label goes as the glass leaves, and its text comes back letter by letter. */}
            <span className="inline-flex items-center gap-[inherit]">{spellLabel(children)}</span>
          </PopoverTrigger>
          <PopoverContent {...content} data-glass-popup="" sideOffset={0} className={`${QUESTION} ${WORDS} ${OVER_EDGE} ${OVER_ROOM.edge}`}>
            <GlassPopupSurface popup={popup} />
            {inside}
          </PopoverContent>
        </>
      )}
    </Popover>
  )
}

export default GlassPopconfirm
