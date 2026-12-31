'use client'

// GlassScrollProgress — a thin line along the top of the window that says how much of a long text has gone
// by, with a bead of clear glass at its head.
//
//   ━━━━━━━━━━━━━━━━━━━●
//
//   <GlassScrollProgress />                       // of the whole page
//   <GlassScrollProgress from="article" />        // of the text alone: full as its last line comes into view
//   <div className="relative">                    // of a box that scrolls
//     <div className="h-96 overflow-y-auto">…</div>
//     <GlassScrollProgress className="absolute" />
//   </div>
//
// It is Top Loading Bar's line, and goes with the page and not with the time: there is no spring and no
// delay between the two. At the top of the page there is none, nor on a page that does not scroll.
// It is for the eye alone. A screen reader says by itself where in a page one is, and would call out
// every per cent of this. Where one can also go to a part of the text, use GlassTableOfContents.
// No packages: React alone. Under reduced motion it has no bead. Without WebGL2 the bead is a plain one.
// COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useRef, type ComponentProps, type RefObject } from 'react'

import { GlassStyles } from './glass-layer'
import { goesWith } from './glass-parts'
import { LineAndBead } from './glass-top-loading-bar'

export type GlassScrollProgressProps = {
  /** Which text: a CSS selector, or a ref. It is empty as the text's top reaches the top, and full as its end comes into view. Default: the whole page, or the box that it lies over. */
  from?: string | RefObject<HTMLElement | null>
  /** Its colour, any CSS colour. Default: the kit's blue. */
  color?: string
  /** On the whole of it: its place (`top-14` under a bar, `absolute` for the top of a box that is `relative`), its layer (`z-*`). */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'color'>

/** The bead goes along the line, and the page goes by under it: this much of the page around it is in its picture (px). */
const SLACK = { x: 2048, y: 128, fixedWidth: true }

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const page = () => document.scrollingElement as HTMLElement
const scrolls = (box: Element) => box.scrollHeight - box.clientHeight > 1 && (box === page() || /auto|scroll/.test(getComputedStyle(box).overflowY))

/** Whether `box` goes by under the line: the page does under one that is `fixed`, another where the line lies in it or over it. */
function goesBy(line: Element, box: Element) {
  if (!scrolls(box) || goesWith(line, box)) return false
  if (box === page() || box.contains(line)) return true
  const a = box.getBoundingClientRect()
  const b = line.getBoundingClientRect()
  return b.left >= a.left - 1 && b.right <= a.right + 1 && b.top >= a.top - 1 && b.bottom <= a.bottom + 1
}

/** What the line is about: the box around the text, or the innermost one that it lies in or over. */
function boxOf(line: Element, text: Element | null) {
  if (text) {
    for (let at: Element | null = text; at; at = at.parentElement) if (scrolls(at)) return at
    return null
  }
  // (One beside it, in the frame that both stand in.)
  const frame = (line as HTMLElement).offsetParent
  if (frame && frame !== document.body) for (const box of frame.querySelectorAll('*')) if (goesBy(line, box)) return box
  for (let at = line.parentElement; at; at = at.parentElement) if (goesBy(line, at)) return at
  // (An app whose page stands still: what lies under the line, and scrolls.)
  const { left, width, bottom } = line.getBoundingClientRect()
  for (const el of document.elementsFromPoint(left + width / 2, bottom + 1)) for (let at: Element | null = el; at; at = at.parentElement) if (goesBy(line, at)) return at
  return null
}

/** How much of it has gone by, 0 to 1; null where there is nothing to say. */
function shareOf(box: Element, text: Element | null) {
  if (!text || text === box) return clamp(box.scrollTop / (box.scrollHeight - box.clientHeight))
  if (!text.getClientRects().length) return null
  const { top, bottom, height } = text.getBoundingClientRect()
  const view = box === page() ? { top: 0, bottom: innerHeight } : box.getBoundingClientRect()
  const way = height - (view.bottom - view.top)
  // (A text that is in view as a whole has no way to go: it is read once its end is there.)
  return way > 1 ? clamp((view.top - top) / way) : bottom <= view.bottom + 1 ? 1 : 0
}

export function GlassScrollProgress({ from, color, className = '', ref, ...rest }: GlassScrollProgressProps) {
  const root = useRef<HTMLDivElement | null>(null)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  useEffect(() => {
    const line = root.current
    if (!line) return
    let box: Element | null = null
    let text: Element | null = null
    const read = () => {
      const share = box && box.isConnected && scrolls(box) ? shareOf(box, text) : null
      line.toggleAttribute('data-shown', !!share)
      if (share === null) return
      line.style.setProperty('--glass-scroll-progress', share.toFixed(5))
      line.querySelector('[data-glass-host]')?.dispatchEvent(new Event('glass-measure'))
    }
    // The page, the box and the text may all come later, and be longer then.
    const sizes = new ResizeObserver(() => find())
    const more = new MutationObserver(() => {
      box = null
      find()
    })
    const find = () => {
      const was = [box, text]
      text = typeof from === 'string' ? document.querySelector(from) : (from?.current ?? null)
      box = from && !text ? null : boxOf(line, text)
      if (box !== was[0] || text !== was[1]) {
        sizes.disconnect()
        more.disconnect()
        if (box && box !== page()) more.observe(box, { childList: true })
        for (const el of new Set([document.body, box, text, ...(box && box !== page() ? box.children : [])])) if (el) sizes.observe(el)
      }
      read()
    }
    const hear = (event: Event) => {
      const at = event.target instanceof Element ? event.target : page()
      if ((box && !box.isConnected) || (text ? !text.isConnected : from)) find()
      else if (at === box || at.contains(box)) read()
      else if (!text && !box && !from && goesBy(line, at)) find()
    }
    find()
    sizes.observe(document.body)
    window.addEventListener('scroll', hear, { capture: true, passive: true })
    window.addEventListener('resize', find)
    return () => {
      sizes.disconnect()
      more.disconnect()
      window.removeEventListener('scroll', hear, { capture: true })
      window.removeEventListener('resize', find)
    }
  }, [from])
  const has = (what: RegExp) => what.test(className)
  const place = has(/(^|\s)!?(absolute|relative|sticky)(\s|$)/) ? '' : 'fixed'
  return (
    <div
      ref={hold}
      aria-hidden
      data-glass-skip=""
      className={`pointer-events-none inset-x-0 h-[3px] shrink-0 overflow-x-clip opacity-0 transition-opacity duration-150 data-shown:opacity-100 print:hidden ${place} ${has(/(^|\s)!?-?top-/) ? '' : 'top-[env(safe-area-inset-top,0px)]'} ${has(/(^|\s)!?z-/) ? '' : 'z-50'} ${className}`}
      {...rest}
    >
      <GlassStyles />
      <div className="relative h-full translate-x-[calc((var(--glass-scroll-progress,0)-1)*100%)] rtl:translate-x-[calc((1-var(--glass-scroll-progress,0))*100%)]">
        <LineAndBead color={color} slack={SLACK} />
      </div>
    </div>
  )
}

export default GlassScrollProgress
