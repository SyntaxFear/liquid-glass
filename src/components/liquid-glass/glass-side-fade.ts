'use client'

// What is wider than its place scrolls sideways and fades out at the side where there is more: a block of
// code, a row of events. (GlassTable has a fade of its own, which goes with its frost and its column.)
//
//   const box = useRef<HTMLDivElement>(null)
//   const scrolls = useSideFade(box)
//   <div ref={box} tabIndex={scrolls ? 0 : undefined} className="overflow-x-auto"><div>…</div></div>
//
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useLayoutEffect, useState, type RefObject } from 'react'

/** How wide the fade is (px). It opens with the first px of the scroll. */
const FADE = 32

/** Fades the sides of a box that scrolls, and says whether it does, that way or down: then the keyboard must reach it. What it holds is its one child. `over`: how much of its right side something stands on (px): there nothing shows until the end. */
export function useSideFade(box: RefObject<HTMLElement | null>, on = true, over = 0) {
  const [scrolls, setScrolls] = useState(false)
  useLayoutEffect(() => {
    const el = box.current
    if (!on || !el) return
    let far = 0
    let way = 1
    let mask = ''
    const draw = () => {
      const from = Math.min(far, Math.max(0, el.scrollLeft * way))
      const [start, end] = [Math.min(FADE, from), Math.min(FADE, far - from)]
      const [left, right] = way > 0 ? [start, end] : [end, start]
      // (gradient-ok: a mask.)
      const under = over ? `rgb(0 0 0/${1 - right / FADE}) calc(100% - ${over}px)` : 'transparent'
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
    for (const part of [el, el.firstElementChild]) if (part) size.observe(part)
    el.addEventListener('scroll', draw, { passive: true })
    return () => {
      size.disconnect()
      el.removeEventListener('scroll', draw)
      el.style.maskImage = ''
      setScrolls(false)
    }
  }, [box, on, over])
  return scrolls
}
