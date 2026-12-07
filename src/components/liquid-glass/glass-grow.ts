'use client'

// The glass's edge following what is inside it (GlassTextarea's lines, GlassCommand's rows, GlassTour's words).
// Apart from glass-parts.tsx, because it needs the engine and those parts do not.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'

import { getGlassEngine, stepSpring, type Spring } from './engine'
import { followGlass } from './glass-layer'
import { SETTLE, SLIDE, still } from './glass-parts'

/**
 * A glass host whose height follows its content: what is `inside` (all that is in the host's flow) has
 * its new size at once and the host goes there on the engine's frame, before the glass draws, so the
 * glass has the host's size of that same frame. The height stays written at rest: left to CSS, the
 * host would be at its new size for a moment before the glass sets off. At once for the first size, a
 * new width and reduced motion. Both elements are there from the start, or from when `on` turns true.
 */
export function useGrow(host: RefObject<HTMLElement | null>, inside: RefObject<HTMLElement | null>, on = true) {
  useLayoutEffect(() => {
    const el = host.current
    const text = inside.current
    if (!on || !el || !text) return
    const spring: Spring = { x: 0, v: 0 }
    let goal = 0
    let width = 0
    let release: (() => void) | null = null
    const land = () => {
      release?.()
      release = null
      spring.v = 0
      el.style.height = `${goal}px`
      el.dispatchEvent(new Event('glass-measure'))
    }
    const observer = new ResizeObserver(() => {
      // (Out of sight it has no size: it keeps the one it had. With nothing in it, it still has a width.)
      if (!text.offsetWidth) return
      const { paddingTop, paddingBottom } = getComputedStyle(el)
      const next = text.offsetHeight + parseFloat(paddingTop) + parseFloat(paddingBottom) + el.offsetHeight - el.clientHeight
      const from = goal
      if (next === from && text.offsetWidth === width) return
      const engine = getGlassEngine()
      const jump = text.offsetWidth !== width || !engine || still()
      goal = next
      width = text.offsetWidth
      if (jump) return land()
      if (!release) spring.x = from
      el.style.height = `${spring.x.toFixed(2)}px`
      release ??= engine.drive((dt) => {
        if (!release) return false
        const moving = stepSpring(spring, goal, SETTLE, Math.min(dt, 1 / 30))
        el.style.height = `${spring.x.toFixed(2)}px`
        el.dispatchEvent(new Event('glass-measure'))
        if (!moving) land()
        return moving
      })
    })
    observer.observe(text)
    return () => {
      observer.disconnect()
      release?.()
      release = null
      el.style.height = ''
    }
  }, [host, inside, on])
}

/**
 * A part of the page whose content is another at once (an alert that says something else, a block of code
 * that shows another file): it goes from the height it was last seen at to the one it is to have, in
 * Alert's 320 ms, and what is on it is cut on the way. Call what this gives in a layout effect, with that
 * height; `box` is the element, `there` whether it is in the page. Not for a new width: that is the page's doing.
 */
export function useGlide(box: () => HTMLElement | null | undefined, there = true) {
  const seen = useRef<{ height: number; width: number }>(null)
  const run = useRef<Animation>(null)
  const find = useRef(box)
  find.current = box
  useEffect(() => {
    const el = find.current()
    if (!there || !el) return
    // (After every layout and before it is drawn: also half way through a fold or a glide.)
    const size = new ResizeObserver(() => void (seen.current = { height: el.offsetHeight, width: el.offsetWidth }))
    size.observe(el, { box: 'border-box' })
    return () => {
      size.disconnect()
      seen.current = null
    }
  }, [there])
  const stop = () => run.current?.cancel()
  const glide = (goal?: number) => {
    const el = box()
    const from = seen.current
    stop()
    if (!el || !from || from.width !== el.offsetWidth || still()) return
    const to = goal ?? el.offsetHeight
    if (Math.abs(to - from.height) < 1) return
    run.current = el.animate({ height: [`${from.height}px`, `${to}px`] }, { duration: 320, easing: SLIDE.easing })
    followGlass(document.body)
    return run.current
  }
  return { glide, stop }
}
