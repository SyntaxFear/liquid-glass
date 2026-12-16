import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

import { getGlassEngine } from '@/components/liquid-glass/engine'
import { followGlass } from '@/components/liquid-glass/glass-layer'
import { cn } from '@/lib/utils'

import { moodNow } from './liquid.tsx'
import { EDGE, pour, warmPour, type Pour } from './pour'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/** Where it is not poured: the old goes, the new comes, and the height goes over on a spring that never passes its place. */
const OUT = 160
const IN = { duration: 320, delay: 70 }
const PACE = 13

type Layer = { id: number; at: string; node: ReactNode }

/**
 * A place whose content is another at once: a tab's panel, the piece that is shown. The new one is
 * poured over the old by a ring of liquid glass that opens from the press (`pour.ts`), while the place
 * goes over to its new height softly, so that nothing under it jumps. `at` says which content it is.
 * Changed again on the way, the ring hurries out and the last one that was asked for is poured next.
 * Where it cannot be poured, the two fade through each other, and go on from what is seen. Reduced
 * motion: they fade, and the height is there at once.
 */
export function Swap({ at, children, className, layerClassName }: { at: string; children: ReactNode; className?: string; layerClassName?: string }) {
  const [layers, setLayers] = useState<Layer[]>([{ id: 0, at, node: null }])
  const last = useRef(children)
  const now = layers.at(-1)!
  const [busy, setBusy] = useState(false)
  const waits = now.at !== at
  if (waits && !busy) setLayers([{ ...now, node: last.current }, { id: now.id + 1, at, node: null }])
  useLayoutEffect(() => {
    if (!waits) last.current = children
  })
  const running = useRef<Pour>(null)
  useEffect(() => {
    if (waits) running.current?.hurry()
  }, [waits])

  const box = useRef<HTMLDivElement>(null)
  const seen = useRef(0)
  const speed = useRef(0)
  const first = useRef(true)
  useEffect(() => {
    const el = box.current!
    const size = new ResizeObserver(() => void (seen.current = el.offsetHeight))
    size.observe(el)
    // The shader is put together while nothing else goes on, once the place is near: not at the first press.
    let idle = 0
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        if (!still()) idle = window.setTimeout(warmPour, 600)
      },
      { rootMargin: '30%' },
    )
    near.observe(el)
    return () => {
      size.disconnect()
      near.disconnect()
      clearTimeout(idle)
    }
  }, [])

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const el = box.current!
    const [next, old] = [...el.querySelectorAll<HTMLElement>(':scope > [data-layer]')].reverse()
    const quiet = still()
    // (From here on: what has not been seen yet is not to be poured over.)
    if (!quiet) setBusy(true)
    let live = true
    let raf = 0
    if (!quiet && seen.current) {
      el.style.height = `${seen.current}px`
      el.style.overflow = 'clip'
      // (Room for what glass draws past its edge: only what is under the place is kept clear.)
      el.style.overflowClipMargin = `${EDGE}px`
    }
    next.style.opacity = '0'
    const shown = old ? Number(getComputedStyle(old).opacity) : 0
    const rest = () => {
      el.style.height = el.style.overflow = el.style.overflowClipMargin = ''
      speed.current = 0
    }
    const go = () => {
      if (!live) return
      const drop = () => live && setLayers((all) => all.slice(-1))
      running.current =
        quiet || !old || shown < 0.9
          ? null
          : pour(el, old, next, moodNow().hue, () => {
              running.current = null
              drop()
              setBusy(false)
            })
      if (!running.current) setBusy(false)
      const poured = !!running.current
      old?.getAnimations().forEach((a) => a.cancel())
      const gone = poured ? null : old?.animate({ opacity: [shown, 0] }, { duration: OUT, easing: 'ease-out', fill: 'forwards' })
      next.style.opacity = ''
      if (!poured) next.animate({ opacity: [0, 1] }, { ...IN, easing: 'ease-out', fill: 'backwards' })
      if (gone) gone.onfinish = drop
      if (quiet || !seen.current) return rest()
      // (The glass below is measured only where it is moved at all.)
      if (Math.abs(next.offsetHeight - seen.current) > 1) followGlass(document.body)
      let x = seen.current
      let since = 0
      const step = (dt: number) => {
        if (!live) return false
        const d = Math.min(dt, 1 / 30)
        since += d
        const goal = next.offsetHeight
        // Critically damped, exactly: it starts and lands softly, and is never past its place.
        const off = x - goal
        const push = (speed.current + PACE * off) * d
        const fade = Math.exp(-PACE * d)
        x = goal + (off + push) * fade
        speed.current = (speed.current - PACE * push) * fade
        const there = Math.abs(x - goal) < 0.4 && Math.abs(speed.current) < 4
        // (What has just come may still find its size: it is followed for a moment.)
        if (there && since > 0.5 && !running.current) return rest(), false
        const to = `${there ? goal : x.toFixed(2)}px`
        if (el.style.height !== to) el.style.height = to
        return true
      }
      const engine = getGlassEngine()
      if (engine) return void engine.drive(step)
      let before = performance.now()
      const frame = (t: number) => {
        if (step((t - before) / 1000)) raf = requestAnimationFrame(frame)
        before = t
      }
      raf = requestAnimationFrame(frame)
    }
    // The new one is put up unseen first: what that costs is over before anything moves.
    raf = requestAnimationFrame(() => (raf = requestAnimationFrame(go)))
    return () => {
      live = false
      cancelAnimationFrame(raf)
      running.current?.stop()
      running.current = null
    }
  }, [now.id])

  // (`data-glass-skip`: the glass in the new one is not to show the old one through it.)
  return (
    <div ref={box} className={cn('relative', className)}>
      {layers.map((layer) => {
        const leaves = layer !== now
        return (
          <div key={layer.id} data-layer="" inert={leaves} aria-hidden={leaves || undefined} data-glass-skip={leaves ? '' : undefined} data-left={leaves ? '' : undefined} className={cn(leaves && 'pointer-events-none absolute inset-x-0 top-0', layerClassName)}>
            {leaves ? layer.node : waits ? last.current : children}
          </div>
        )
      })}
    </div>
  )
}
