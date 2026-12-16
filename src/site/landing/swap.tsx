import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

import { getGlassEngine } from '@/components/liquid-glass/engine'
import { followGlass } from '@/components/liquid-glass/glass-layer'
import { cn } from '@/lib/utils'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/** The old goes, the new comes, and the height goes over on a spring that never passes its place. */
const OUT = 160
const IN = { duration: 320, delay: 70 }
const PACE = 13

type Layer = { id: number; at: string; node: ReactNode }

/**
 * A place whose content is another at once: a tab's panel, the piece that is shown. The old one fades
 * out where it stood while the new one fades in, and the place goes over to its new height softly, so
 * that nothing under it jumps. `at` says which content it is. Changed again on the way, it goes on
 * from what is seen. Reduced motion: it fades, and the height is there at once.
 */
export function Swap({ at, children, className, layerClassName }: { at: string; children: ReactNode; className?: string; layerClassName?: string }) {
  const [layers, setLayers] = useState<Layer[]>([{ id: 0, at, node: null }])
  const last = useRef(children)
  const now = layers.at(-1)!
  if (now.at !== at) setLayers([{ ...now, node: last.current }, { id: now.id + 1, at, node: null }])
  useLayoutEffect(() => void (last.current = children))

  const box = useRef<HTMLDivElement>(null)
  const seen = useRef(0)
  const speed = useRef(0)
  const first = useRef(true)
  useEffect(() => {
    const el = box.current!
    const size = new ResizeObserver(() => void (seen.current = el.offsetHeight))
    size.observe(el)
    return () => size.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const el = box.current!
    const [old, next] = [el.children.length > 1 ? (el.children[0] as HTMLElement) : null, el.lastElementChild as HTMLElement]
    const quiet = still()
    let live = true
    let raf = 0
    if (!quiet && seen.current) {
      el.style.height = `${seen.current}px`
      el.style.overflow = 'clip'
      // (Room for what glass draws past its edge: only what is under the place is kept clear.)
      el.style.overflowClipMargin = '24px'
    }
    next.style.opacity = '0'
    const shown = old ? Number(getComputedStyle(old).opacity) : 0
    const rest = () => {
      el.style.height = el.style.overflow = el.style.overflowClipMargin = ''
      speed.current = 0
    }
    const go = () => {
      if (!live) return
      old?.getAnimations().forEach((a) => a.cancel())
      const gone = old?.animate({ opacity: [shown, 0] }, { duration: OUT, easing: 'ease-out', fill: 'forwards' })
      next.style.opacity = ''
      next.animate({ opacity: [0, 1] }, { ...IN, easing: 'ease-out', fill: 'backwards' })
      if (gone) gone.onfinish = () => live && setLayers((all) => all.slice(-1))
      if (quiet || !seen.current) return rest()
      followGlass(document.body)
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
        if (there && since > 0.5) return rest(), false
        el.style.height = `${there ? goal : x.toFixed(2)}px`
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
    }
  }, [now.id])

  return (
    <div ref={box} className={cn('relative', className)}>
      {layers.map((layer) => {
        const leaves = layer !== now
        return (
          <div key={layer.id} inert={leaves} aria-hidden={leaves || undefined} data-left={leaves ? '' : undefined} className={cn(leaves && 'pointer-events-none absolute inset-x-0 top-0', layerClassName)}>
            {leaves ? layer.node : children}
          </div>
        )
      })}
    </div>
  )
}
