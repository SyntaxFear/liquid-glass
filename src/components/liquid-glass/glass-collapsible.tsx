'use client'

// GlassCollapsible — one part of a page that is shown or put away: what a price is made of, the
// settings few people change, the rest of a long text.
//
//   | €420 in all              ⌄ |     a press on the row turns its chevron, and what is under it
//   |   3 nights          €360   |     opens to its own height; the next one puts it away again
//   |   Cleaning           €60   |
//
//   <GlassCollapsible>
//     <GlassCollapsibleTrigger>€420 in all</GlassCollapsibleTrigger>
//     <GlassCollapsibleContent>…</GlassCollapsibleContent>
//   </GlassCollapsible>
//
//   <GlassReadMore lines={4}>A long text.</GlassReadMore>
//
// GlassCollapsibleTrigger is a row as wide as its place; `asChild` puts it on a button of yours.
// GlassCollapsibleContent is what it shows. Put away it is still in the page, so the browser's find
// opens it where it holds the word. GlassReadMore cuts a text after so many lines, lets the last of
// them fade, and has a button for the rest; a text that has no more than that has no button.
// It is read, not touched, so it is plain, in the colour of the text around it: right on the page, on
// a panel and on glass. Several that belong together, in glass, are a GlassAccordion.
// UI SDK's Collapsible owns the behaviour (what is open, the keys, ARIA, find in page). Needs
// @ui-sdk/core and @ui-sdk/react. Under reduced motion it is there at once and only fades. It has no
// glass, so without WebGL2 it is the same. COPY VERBATIM.
// MIT — https://github.com/bilalgursen/liquid-glass

import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Children, useId, useLayoutEffect, useRef, useState, type ComponentProps, type HTMLAttributes, type ReactElement, type ReactNode } from 'react'

import { GlassStyles, followGlass } from './glass-layer'
import { FOCUS_INSIDE, Glyph, ownWidth, SLIDE, TURNS, still, useValue } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'

export { createCollapsibleController } from '@ui-sdk/react/collapsible'

export type GlassCollapsibleProps = { className?: string } & Omit<ComponentProps<typeof Collapsible>, 'className' | 'render'>

export type GlassCollapsibleTriggerProps = {
  children?: ReactNode
  /** Put it on the single child element (your own button) instead of the row with its chevron. Default false. */
  asChild?: boolean
  className?: string
} & Omit<ComponentProps<typeof CollapsibleTrigger>, 'children' | 'className' | 'render'>

export type GlassCollapsibleContentProps = {
  children?: ReactNode
  /** On the box inside: its room (any `p-*` replaces the default), its text. */
  className?: string
} & Omit<ComponentProps<typeof CollapsiblePanel>, 'children' | 'className' | 'render'>

export type GlassReadMoreProps = {
  children?: ReactNode
  /** How many lines show before the rest is asked for. Default 3. */
  lines?: number
  /** Whether all of it shows, when that is yours to keep. */
  open?: boolean
  /** Whether all of it shows at first. Default false. */
  defaultOpen?: boolean
  /** Runs when the rest is asked for, or put away. */
  onOpenChange?: (open: boolean) => void
  /** What the button says. Default `Read more`. */
  moreLabel?: string
  /** What it says once all of it shows. Default `Show less`. */
  lessLabel?: string
  /** On the whole of it: the size of its text (`lines` are counted in it), its width. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/**
 * How it opens and folds: Alert's and Tree View's curve, between their two times. What it holds has
 * faded before it is shut. (UI SDK writes the height, and lets go of it once it is open: it is cut
 * only on the way, so that nothing in it loses its shadow or its focus ring. `min-h-0`: in a flex column
 * it would otherwise stay as tall as its content, and go all at once at the end.)
 */
const MOTION =
  'h-(--collapsible-panel-height) min-h-0 overflow-clip [transition:height_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:[transition:height_.2s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-[starting-style]:h-0 motion-safe:data-[ending-style]:h-0 motion-reduce:[transition:opacity_.15s_ease-out]! data-open:[&[style*="height:_auto"]]:overflow-visible'

export function GlassCollapsible(props: GlassCollapsibleProps) {
  return <Collapsible {...props} />
}

/** The row that shows and hides it: its children, and a chevron at the end. */
export function GlassCollapsibleTrigger({ children, asChild = false, className = '', ...rest }: GlassCollapsibleTriggerProps) {
  if (asChild) return <CollapsibleTrigger render={Children.only(children) as ReactElement} className={className} {...rest} />
  return (
    <CollapsibleTrigger
      data-glass-item=""
      className={`flex min-h-11 ${ownWidth(className) ? '' : 'w-full'} cursor-pointer items-center gap-2.5 rounded-[14px] px-3.5 py-2 text-start text-sm leading-5 font-medium select-none transition-[background-color] duration-150 hover:bg-current/10 data-disabled:cursor-not-allowed data-disabled:bg-transparent data-disabled:opacity-40 sm:min-h-10 [&_svg]:size-4 [&_svg]:shrink-0 ${FOCUS_INSIDE} ${className}`}
      {...rest}
    >
      {children}
      {/* (Accordion's: it turns over in 200 ms.) */}
      <Glyph name="chevron-down" className={`ms-auto opacity-60 ${TURNS} [[data-open]>&]:rotate-180`} />
    </CollapsibleTrigger>
  )
}

/** What is shown and put away. Its words line up with the row's. */
export function GlassCollapsibleContent({ children, className = '', hiddenUntilFound = true, onTransitionRun, ...rest }: GlassCollapsibleContentProps) {
  return (
    <CollapsiblePanel
      hiddenUntilFound={hiddenUntilFound}
      className={MOTION}
      onTransitionRun={(event) => {
        onTransitionRun?.(event)
        // Glass that this moves, on the page and in it, is drawn where it is.
        if (event.target === event.currentTarget) followGlass(document.body)
      }}
      {...rest}
    >
      <div className={`${/(^|\s)!?p[xytrbse]?-/.test(className) ? '' : 'px-3.5 pt-1 pb-3'} ${className}`}>{children}</div>
    </CollapsiblePanel>
  )
}

/** The last line and a half fade out, by a mask, so it needs no colour of the page behind it. (gradient-ok: a mask.) */
const FADE = 'linear-gradient(#000 calc(100% - 1.5lh), rgb(0 0 0 / var(--glass-read-end, 0)))'
/** How much of the last line shows, 0 to 1. Registered, so that it can move; a browser that cannot do that has it at once. */
const CSS = `@property --glass-read-end{syntax:'<number>';inherits:false;initial-value:0}`

/** A text that is cut after `lines` lines, and a button for the rest of it. */
export function GlassReadMore({ children, lines = 3, open: given, defaultOpen = false, onOpenChange, moreLabel = 'Read more', lessLabel = 'Show less', className = '', ...rest }: GlassReadMoreProps) {
  const [open, setOpen] = useValue(given, defaultOpen, onOpenChange)
  const root = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  const id = useId()
  const count = Math.max(1, Math.floor(lines) || 1)

  // Whether there is a rest worth a button: one line more than `lines` is simply shown. (Until it is measured there is one: a text that is given to this is a long one.)
  const [long, setLong] = useState(true)
  useLayoutEffect(() => {
    const text = inside.current!
    const measure = () => {
      const { lineHeight, fontSize } = getComputedStyle(text)
      const line = parseFloat(lineHeight) || parseFloat(fontSize) * 1.2
      // (Out of sight it has no size: it stays as it was.)
      if (text.offsetWidth) setLong(text.offsetHeight > line * (count + 1) + 1)
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(text)
    return () => watch.disconnect()
  }, [count])

  // It is as tall as it is now, then as tall as it will be, and goes from one to the other: at rest its height is CSS alone.
  const [whole, setWhole] = useState(open)
  const from = useRef(0)
  const seen = useRef(false)
  const move = useRef<Animation>(null)
  useLayoutEffect(() => {
    if (whole === open) return
    from.current = box.current!.offsetHeight
    const { top, bottom } = box.current!.getBoundingClientRect()
    seen.current = bottom > 0 && top < innerHeight
    setWhole(open)
  }, [whole, open])
  useLayoutEffect(() => {
    const el = box.current!
    const was = from.current
    from.current = 0
    if (!was) return
    const end = move.current?.playState === 'running' ? getComputedStyle(el).getPropertyValue('--glass-read-end') : whole ? '0' : '1'
    move.current?.cancel()
    const now = el.offsetHeight
    followGlass(document.body)
    if (!whole && seen.current) {
      // Put away from its end, with its beginning far above: it is short at once, and brought back into sight. (Put away by your code while it is out of sight, it leaves the page where it is.)
      const top = () => root.current!.getBoundingClientRect().top
      const before = top()
      root.current!.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      if (top() !== before) return
    }
    if (was === now || still()) return
    const cut = { overflow: 'clip', maskImage: FADE, WebkitMaskImage: FADE }
    move.current = el.animate(
      [
        { ...cut, height: `${was}px`, maxHeight: 'none', '--glass-read-end': end },
        { ...cut, height: `${now}px`, maxHeight: 'none', '--glass-read-end': whole ? 1 : 0 },
      ],
      { ...SLIDE, duration: whole ? SLIDE.duration : 200 },
    )
  }, [whole])

  const cut = long && !whole
  return (
    <div ref={root} className={className} {...rest}>
      <style href="glass-read-more" precedence="default">
        {CSS}
      </style>
      <GlassStyles />
      <div
        ref={box}
        id={id}
        // (The browser scrolls what is cut to a word it has found, or a link that Tab has come to: then it is all shown.)
        onScroll={(event) => {
          if (!cut) return
          event.currentTarget.scrollTop = 0
          setOpen(true)
        }}
        className={cut ? 'overflow-hidden' : ''}
        style={cut ? { maxHeight: `${count}lh`, maskImage: FADE, WebkitMaskImage: FADE } : undefined}
      >
        <div ref={inside} className="flow-root">
          {children}
        </div>
      </div>
      {long && (
        <GlassSoftButton aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="mt-2">
          {open ? lessLabel : moreLabel}
          <Glyph name="chevron-down" className={`-me-1 opacity-60 ${TURNS} ${open ? 'rotate-180' : ''}`} />
        </GlassSoftButton>
      )}
    </div>
  )
}

export default GlassCollapsible
