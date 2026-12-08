'use client'

// The glass's edge following what is inside it (GlassTextarea's lines, GlassCommand's rows, GlassTour's words).
// Apart from glass-parts.tsx, because it needs the engine and those parts do not.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useLayoutEffect, type RefObject } from 'react'

import { getGlassEngine, stepSpring, type Spring } from './engine'
import { SETTLE, still } from './glass-parts'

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
