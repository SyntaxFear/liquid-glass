'use client'

// GlassScrollArea — a box that scrolls, and looks the same in every browser: a slim thumb that comes
// while it moves, and edges that fade only where there is more.
//
//   <GlassScrollArea aria-label="Guests" className="h-72">…</GlassScrollArea>
//   <GlassScrollArea orientation="horizontal" arrows snap="start" contentClassName="gap-3" aria-label="Rooms">…</GlassScrollArea>
//
// The scrolling is the browser's own: the wheel, the finger, the keys, the momentum. A wheel over a
// strip goes on moving the page, as it does over anything else. `className` gives the box its size and
// its corners, `contentClassName` what is scrolled its room; what scrolls sideways is a row.
// `edges` says how more is told: `fade`, `blur` (it also goes out of focus, as under glass), a hairline
// (`line`), or `none`. `arrows` puts a round glass button at each end of a strip, for a mouse that has
// no sideways wheel; a finger swipes, and has none. `snap` brings what is scrolled to rest on one of its
// children.
// Where nothing in it can be reached with Tab, the box itself can, for the arrow keys: name it with
// `aria-label`. The thumb grows under the pointer, to be taken hold of.
// UI SDK's Scroll Area owns the behaviour (the thumb, the track, what is seen when, the tab stop) and
// takes its props: `stickToEnd` for a chat, `controller` to scroll it from elsewhere. Needs
// @ui-sdk/core and @ui-sdk/react. Under reduced motion an arrow goes there at once. Without WebGL2 the
// buttons are plain frosted ones. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { ScrollArea, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport } from '@ui-sdk/react/scroll-area'
import { useLayoutEffect, useRef, type ComponentProps, type CSSProperties, type ReactNode } from 'react'

import { BUTTON_SQUARE, GlassButton } from './glass-button'
import { Glyph, LINE } from './glass-parts'

export { createScrollAreaController } from '@ui-sdk/react/scroll-area'

export type GlassScrollAreaProps = {
  children?: ReactNode
  /** Which way it scrolls. Default `vertical`. */
  orientation?: 'vertical' | 'horizontal' | 'both'
  /** How a side with more to show looks: `fade`, `blur` (faded and out of focus; on a phone it only fades), `line` (a hairline), `none`. Default `fade`. */
  edges?: 'fade' | 'blur' | 'line' | 'none'
  /** It comes to rest on one of the children, at its start or its middle. Default: wherever it stops. */
  snap?: 'start' | 'center'
  /** A button at each end that has more, for a horizontal strip, in place of the thumb. Not where there is no pointer. Default false. */
  arrows?: boolean
  /** The accessible name of the button at the start. Default `Previous`. */
  previousLabel?: string
  /** The accessible name of the button at the end. Default `Next`. */
  nextLabel?: string
  /** On the box: its size (`h-72`, `max-h-80`), its corners. */
  className?: string
  /** On what is scrolled: its room (`p-4`), the gap of a strip (`gap-3`). */
  contentClassName?: string
} & Omit<ComponentProps<typeof ScrollArea>, 'children' | 'className' | 'render'>

/** How wide a fade is at a side that has more to show (px): Table's. It opens with the first px of the scroll. Under a button it is wider. */
const FADE = 32
const FADE_ARROWS = 56
/** What reaches past the box and has not moved for this long (ms) is not on its way in. */
const STILL = 400

type Axis = 'x' | 'y'
/** UI SDK writes how much there is before and after (px) on the root. (A mask, so it needs no colour of the page behind it. gradient-ok.) */
const more = (axis: Axis, side: 'start' | 'end', size: number) => `min(${size}px,var(--scroll-area-overflow-${axis}-${side},0px))`
const fadeOf = (axis: Axis, size: number) =>
  `linear-gradient(${axis === 'y' ? 'to bottom' : 'var(--glass-scroll-way)'},transparent,#000 ${more(axis, 'start', size)},#000 calc(100% - ${more(axis, 'end', size)}),transparent)`

/** The out-of-focus edge: three frosts one over the other, each reaching less far in (px, and from where to where it comes in). */
const BLUR = [
  { blur: 1, from: 0, to: 40 },
  { blur: 2, from: 30, to: 70 },
  { blur: 4, from: 60, to: 100 },
]

type Side = { axis: Axis; end: boolean }
/** Where a side is, which way out it looks, and when it has nothing more to show. (An element of the root's own: another scroll area around this one says nothing about it.) */
const SIDES = {
  'y-start': { place: 'inset-x-0 top-0', band: 'h-8', line: 'h-px', out: 'to top', gone: '[[data-at-y-start]>&]:opacity-0' },
  'y-end': { place: 'inset-x-0 bottom-0', band: 'h-8', line: 'h-px', out: 'to bottom', gone: '[[data-at-y-end]>&]:opacity-0' },
  'x-start': { place: 'inset-y-0 start-0', band: 'w-8', line: 'w-px', out: 'var(--glass-scroll-back)', gone: '[[data-at-x-start]>&]:opacity-0' },
  'x-end': { place: 'inset-y-0 end-0', band: 'w-8', line: 'w-px', out: 'var(--glass-scroll-way)', gone: '[[data-at-x-end]>&]:opacity-0' },
} as const

function Edge({ axis, end, blur }: Side & { blur: boolean }) {
  const { place, band, line, out, gone } = SIDES[`${axis}-${end ? 'end' : 'start'}`]
  const base = `pointer-events-none absolute z-1 transition-opacity duration-150 ${place} ${gone}`
  if (!blur) return <span aria-hidden className={`${base} ${line} ${LINE}`} />
  // (Each fades by itself: under a parent that is half clear a frost has nothing behind it.)
  return BLUR.map(({ blur: px, from, to }) => {
    const mask = `linear-gradient(${out},transparent ${from}%,#000 ${to}%)`
    return <span key={px} aria-hidden data-glass-skip="" className={`max-sm:hidden ${base} ${band}`} style={{ backdropFilter: `blur(${px}px)`, WebkitBackdropFilter: `blur(${px}px)`, maskImage: mask, WebkitMaskImage: mask }} />
  })
}

function Bar({ axis, inset }: { axis: Axis; inset: string }) {
  const upright = axis === 'y'
  return (
    <ScrollAreaScrollbar
      orientation={upright ? 'vertical' : 'horizontal'}
      className={`group/bar z-2 opacity-0 transition-opacity duration-150 data-visible:opacity-100 [[data-arriving]>&]:pointer-events-none [[data-arriving]>&]:opacity-0 ${upright ? `w-3.5 ${inset}` : `h-3.5 ${inset}`}`}
    >
      {/* (The bar is 14 px to take hold of; what is seen of it is drawn at its outer side.) */}
      <ScrollAreaThumb
        // kit-ok: the thumb is a mark that is looked for and not a fill: under 50% it has no 3:1 on the glass
        className={`relative before:absolute before:rounded-full before:bg-current/50 before:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.4)] before:transition-[width,height,background-color] before:content-[''] group-hover/bar:before:bg-current/65 group-data-dragging/bar:before:bg-current/65 dark:before:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.2)] before:duration-[250ms] before:ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:before:transition-none ${
          upright
            ? 'w-full before:inset-y-0 before:end-[3px] before:w-[5px] group-hover/bar:before:w-2 group-data-dragging/bar:before:w-2'
            : 'h-full before:inset-x-0 before:bottom-[3px] before:h-[5px] group-hover/bar:before:h-2 group-data-dragging/bar:before:h-2'
        }`}
      />
    </ScrollAreaScrollbar>
  )
}

export function GlassScrollArea({
  children,
  orientation = 'vertical',
  edges = 'fade',
  snap,
  arrows = false,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  className = '',
  contentClassName = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  onScroll,
  ...rest
}: GlassScrollAreaProps) {
  const viewport = useRef<HTMLDivElement>(null)
  const axes: Axis[] = orientation === 'both' ? ['x', 'y'] : [orientation === 'vertical' ? 'y' : 'x']
  const buttons = arrows && orientation === 'horizontal'
  const fade = buttons ? FADE_ARROWS : FADE
  const fades = edges === 'fade' || edges === 'blur'

  // What the browser brings into sight (the focus, a word it found, where it snaps to) comes clear of the fade, and of your own room.
  useLayoutEffect(() => {
    const el = viewport.current
    const content = el?.firstElementChild
    if (!el || !content) return
    const { paddingTop, paddingRight, paddingBottom, paddingLeft } = getComputedStyle(content)
    const least = (px: string) => `${Math.max(fades ? fade : 0, parseFloat(px))}px`
    el.style.scrollPaddingBlock = orientation === 'horizontal' ? '' : `${least(paddingTop)} ${least(paddingBottom)}`
    el.style.scrollPaddingInline = orientation === 'vertical' ? '' : `${least(paddingLeft)} ${least(paddingRight)}`
  }, [orientation, fades, fade, contentClassName])

  // What rises into its place (the rows of a popup) reaches past the box for a moment: the browser counts that as more to scroll,
  // and no size changes when it is over, which is what UI SDK listens for. Until it has arrived there is no bar, and then UI SDK
  // is told to measure again. (What is still past the box once it stands still is really more.)
  // (raf-ok: it only reads, for as long as something is on its way in, and moves no glass.)
  useLayoutEffect(() => {
    const el = viewport.current
    const root = el?.parentElement
    const content = el?.firstElementChild as HTMLElement | null
    if (!el || !root || !content) return
    const upright = orientation !== 'horizontal'
    const excess = () => (upright ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth)
    const fits = () => (upright ? content.offsetHeight <= el.clientHeight : content.offsetWidth <= el.clientWidth)
    let frame = 0
    let last = 0
    let since = 0
    const look = (now: number) => {
      const past = excess()
      if (past !== last) [last, since] = [past, now]
      if (fits() && past >= 1 && now - since < STILL) return void (frame = requestAnimationFrame(look))
      frame = 0
      root.removeAttribute('data-arriving')
      el.dispatchEvent(new Event('scroll'))
    }
    const observer = new ResizeObserver(() => {
      if (frame || !fits() || excess() < 1) return
      root.setAttribute('data-arriving', '')
      last = excess()
      since = performance.now()
      frame = requestAnimationFrame(look)
    })
    observer.observe(el)
    observer.observe(content)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      root.removeAttribute('data-arriving')
    }
  }, [orientation])

  // ── The buttons ──
  // Where the last press goes: the next one, before it is there, goes on from it.
  const goal = useRef<{ left: number; until: number } | null>(null)
  const go = (way: 1 | -1) => {
    const el = viewport.current!
    const now = performance.now()
    const from = goal.current && now < goal.current.until ? goal.current.left : el.scrollLeft
    // Most of what is seen: the last of it stays in sight.
    const far = Math.max(el.clientWidth - 2 * fade, el.clientWidth / 2)
    const most = el.scrollWidth - el.clientWidth
    const rtl = getComputedStyle(el).direction === 'rtl'
    const left = Math.min(rtl ? 0 : most, Math.max(rtl ? -most : 0, from + far * (rtl ? -way : way)))
    goal.current = { left, until: now + 500 }
    el.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  const mask = fades ? axes.map((axis) => fadeOf(axis, fade)).join() : undefined
  const named = label || labelledBy ? { role: 'region', 'aria-label': label, 'aria-labelledby': labelledBy } : {}
  const inset = /(^|\s)!?rounded-/.test(className) ? { y: 'py-2.5', x: 'px-2.5' } : { y: 'py-1', x: 'px-1' }
  return (
    <ScrollArea
      className={`isolate flex min-w-0 flex-col [--glass-scroll-back:to_left] [--glass-scroll-way:to_right] has-[>:focus-visible]:outline-2 has-[>:focus-visible]:outline-offset-2 has-[>:focus-visible]:outline-[#3291FF] rtl:[--glass-scroll-back:to_right] rtl:[--glass-scroll-way:to_left] ${className}`}
      {...rest}
    >
      <ScrollAreaViewport
        ref={viewport}
        {...named}
        // (A scroll event does not rise: on the root it would never be heard.)
        onScroll={onScroll}
        // (Only the way it is meant to go: the glass of a button reaches a little past it, and would make the other way scroll too.)
        className={`min-h-0 grow ${orientation === 'vertical' ? 'overflow-x-hidden!' : orientation === 'horizontal' ? 'overflow-y-hidden!' : ''} overscroll-x-contain rounded-[inherit] outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${snap ? `${orientation === 'both' ? 'snap-both' : orientation === 'vertical' ? 'snap-y' : 'snap-x'} snap-mandatory` : ''}`}
        style={
          {
            maskImage: mask,
            WebkitMaskImage: mask,
            maskComposite: axes.length > 1 ? 'intersect' : undefined,
            WebkitMaskComposite: axes.length > 1 ? 'source-in' : undefined,
            // (Only the root has them: UI SDK keeps them from all that is inside, and this asks for them.)
            ...(fades && Object.fromEntries(axes.flatMap((axis) => ['start', 'end'].map((side) => [`--scroll-area-overflow-${axis}-${side}`, 'inherit'])))),
          } as CSSProperties
        }
      >
        <ScrollAreaContent className={`${orientation === 'vertical' ? '' : 'w-max min-w-full'} ${orientation === 'horizontal' ? 'flex *:shrink-0' : ''} ${snap === 'start' ? '*:snap-start' : snap === 'center' ? '*:snap-center' : ''} ${contentClassName}`}>{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      {(edges === 'blur' || edges === 'line') && axes.flatMap((axis) => [false, true].map((end) => <Edge key={`${axis}${end}`} axis={axis} end={end} blur={edges === 'blur'} />))}
      {!buttons && axes.map((axis) => <Bar key={axis} axis={axis} inset={inset[axis]} />)}
      {buttons &&
        ([-1, 1] as const).map((way) => (
          <span
            key={way}
            className={`pointer-events-none absolute inset-y-0 z-2 flex items-center transition-[opacity,visibility] duration-150 [@media(hover:none)]:hidden ${way < 0 ? 'start-2 [[data-at-x-start]>&]:invisible [[data-at-x-start]>&]:opacity-0' : 'end-2 [[data-at-x-end]>&]:invisible [[data-at-x-end]>&]:opacity-0'}`}
          >
            {/* (The strip is reached with the keyboard by itself: a button that goes away under the focus would only be in the way. A press leaves the focus where it was.) */}
            <GlassButton size="md" tabIndex={-1} aria-label={way < 0 ? previousLabel : nextLabel} className={`pointer-events-auto ${BUTTON_SQUARE.md}`} onMouseDown={(event) => event.preventDefault()} onClick={() => go(way)}>
              <Glyph name={way < 0 ? 'chevron-left' : 'chevron-right'} strokeWidth={2.4} />
            </GlassButton>
          </span>
        ))}
    </ScrollArea>
  )
}

export default GlassScrollArea
