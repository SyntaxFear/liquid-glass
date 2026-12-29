'use client'

// What is wider than its place scrolls sideways and fades out at the side where there is more: a block of
// code, a row of events. (GlassTable has a fade of its own, which goes with its frost and its column.)
//
//   const box = useRef<HTMLDivElement>(null)
//   const scrolls = useSideFade(box)
//   <div ref={box} tabIndex={scrolls ? 0 : undefined} className="overflow-x-auto"><div>…</div></div>
//
// COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useState, type RefObject } from 'react'

/** How wide the fade is (px). It opens with the first px of the scroll. */
const FADE = 32

/** Fades the sides of a box that scrolls, and says whether it does, that way or down: then the keyboard must reach it. `over`: how much of its right side something stands on (px): there nothing shows until the end. `wide`: a wider fade, for what stands so far apart that the usual one would fall into a gap and not be seen. */
export function useSideFade(box: RefObject<HTMLElement | null>, on = true, over = 0, wide = FADE) {
  const [scrolls, setScrolls] = useState(false)
  useLayoutEffect(() => {
    const el = box.current
    if (!on || !el) return
    let far = 0
    let way = 1
    let mask = ''
    const draw = () => {
      const from = Math.min(far, Math.max(0, el.scrollLeft * way))
      // (All of it once 32 px are hidden: a wide one is seen as soon as the usual one is.)
      const [start, end] = [from, far - from].map((hidden) => Math.min(wide, (hidden * wide) / FADE))
      const [left, right] = way > 0 ? [start, end] : [end, start]
      // (gradient-ok: a mask.)
      const under = over ? `rgb(0 0 0/${1 - right / wide}) calc(100% - ${over}px)` : 'transparent'
      const next = left + right < 1 ? '' : `linear-gradient(to right, transparent, #000 ${left}px, #000 calc(100% - ${over + right}px), ${under})`
      if (next !== mask) el.style.maskImage = mask = next
    }
    const measure = () => {
      way = getComputedStyle(el).direction === 'rtl' ? -1 : 1
      // (A px of it is only a width that was rounded.)
      far = el.scrollWidth - el.clientWidth
      if (far < 2) far = 0
      setScrolls(far > 0 || el.scrollHeight > el.clientHeight + 1)
      draw()
    }
    const size = new ResizeObserver(measure)
    size.observe(el)
    // (What it holds is one child, or a row of them that come, go and fold: a board's columns.)
    const parts = new Set<Element>()
    const look = () => {
      for (const part of parts) if (part.parentNode !== el) size.unobserve(part), parts.delete(part)
      for (const part of el.children) if (!parts.has(part)) size.observe(part), parts.add(part)
    }
    look()
    const held = new MutationObserver(() => {
      look()
      // (One that goes from the end changes the size of no other.)
      measure()
    })
    held.observe(el, { childList: true })
    el.addEventListener('scroll', draw, { passive: true })
    el.addEventListener('glass-measure', measure)
    return () => {
      size.disconnect()
      held.disconnect()
      el.removeEventListener('scroll', draw)
      el.removeEventListener('glass-measure', measure)
      el.style.maskImage = ''
      setScrolls(false)
    }
  }, [box, on, over, wide])
  return scrolls
}
