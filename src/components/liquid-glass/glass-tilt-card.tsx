'use client'

// GlassTiltCard — a card that leans under the pointer, as if it lay on its middle.
//
//   <GlassTiltCard className="w-64 p-5">…</GlassTiltCard>
//   <GlassTiltCard tilt={14} className="w-64 p-5">…</GlassTiltCard>             // leans further
//   <GlassTiltCard className="w-64 p-5">
//     <GlassTiltLayer depth={40}>…</GlassTiltLayer>                             // floats 40 px above the card
//   </GlassTiltCard>
//   <GlassTiltCard variant="bare"><img … /></GlassTiltCard>                      // the picture is the card, without glass
//
// It is a GlassCard, and `className` is that card's. The mouse only has to be over it; a finger or a pen has to
// touch it, and the page scrolls under it as ever. The side under the pointer goes down and none comes up: it is
// at no time larger than its place. What is on it is pressed, marked and written in as on any card.
//
// The lean says nothing and does nothing, so nobody misses anything without it: with the keys, or under reduced
// motion, where the card lies still. Without WebGL2 it is GlassCard's plain look, and leans all the same.
// COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useRef, type ComponentProps, type CSSProperties } from 'react'

import { SPRINGS, stepSpring, type Spring } from './engine'
import { GlassCard } from './glass-card'
import { followGlass } from './glass-layer'
import { still } from './glass-parts'
import { drive } from './glass-sortable'

export type GlassTiltCardProps = {
  /** How far it leans at its edge, in degrees, up to 20. `0` holds it still. Default 10. */
  tilt?: number
  /** `glass`: a GlassCard. `bare`: what you bring is the card, a picture or a block of colour with corners of its own. Default `glass`. */
  variant?: 'glass' | 'bare'
} & ComponentProps<'div'>

export type GlassTiltLayerProps = {
  /** How far above the card it floats, in px. Below 0 it lies under it. Default 24. */
  depth?: number
} & ComponentProps<'div'>

/** How far off the eye is (× the longer side), as Flip Card has it. */
const EYE = 4
const TILT = 10
const MOST = 20

export function GlassTiltCard({ tilt = TILT, variant = 'glass', className = '', ref, children, ...rest }: GlassTiltCardProps) {
  const card = useRef<HTMLDivElement | null>(null)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLDivElement | null) => {
      card.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  const most = useRef(0)
  most.current = Number.isFinite(tilt) ? Math.min(MOST, Math.max(0, tilt)) : TILT

  /** Leans anew where it stands, once `tilt` is another. */
  const again = useRef<(() => unknown) | null>(null)
  useEffect(() => void again.current?.(), [tilt])
  useEffect(() => {
    const el = card.current
    if (!el) return
    /** Where the pointer is on it, from −1 to 1 each way: what it leans to, and how far it has come. */
    const to = { x: 0, y: 0 }
    const x: Spring = { x: 0, v: 0 }
    const y: Spring = { x: 0, v: 0 }
    let release: (() => void) | null = null
    let listens: AbortController | null = null

    const paint = () => {
      const angle = (part: number) => (part * most.current * Math.PI) / 180
      const across = angle(x.x)
      const down = angle(y.x)
      const { offsetWidth: w, offsetHeight: h } = el
      // (Pushed back by as much as its near corner would come forward.)
      const back = (Math.abs(Math.sin(across)) * w + Math.abs(Math.sin(down)) * h) / 2
      // (Leaning both ways a wide card stands askew, its corners above its own height: smaller by that much.)
      const fits = Math.min(1, h / (h * Math.cos(down) + w * Math.abs(Math.sin(across) * Math.sin(down))))
      el.style.transform = across || down ? `perspective(${Math.max(w, h) * EYE}px) translateZ(${(-back).toFixed(2)}px) scale(${fits.toFixed(4)}) rotateX(${(-down).toFixed(4)}rad) rotateY(${across.toFixed(4)}rad)` : ''
      // What floats above it goes to the side it looks to.
      el.style.setProperty('--glass-tilt-x', Math.sin(across).toFixed(4))
      el.style.setProperty('--glass-tilt-y', Math.sin(down).toFixed(4))
    }
    const go = () => {
      release ??= drive((dt) => {
        const step = Math.min(dt, 1 / 30)
        const moves = [stepSpring(x, to.x, SPRINGS.slide, step), stepSpring(y, to.y, SPRINGS.slide, step)].includes(true)
        paint()
        if (!moves) {
          release = null
          // (A lean about its middle asks nothing of the glass. It looks again once the card lies flat.)
          if (!to.x && !to.y) followGlass(el)
        }
        return moves
      })
    }
    const rest = () => {
      listens?.abort()
      listens = null
      to.x = to.y = 0
      go()
    }
    /** Over its place, and not over the card as it leans: that has drawn back from its own edge, and would let go and take hold in turns. */
    const follow = (event: PointerEvent, under = event.target as Node | null) => {
      if (still()) return rest()
      const leaning = el.style.transform
      el.style.transform = ''
      const box = el.getBoundingClientRect()
      el.style.transform = leaning
      const across = ((event.clientX - box.left) / box.width) * 2 - 1
      const down = ((event.clientY - box.top) / box.height) * 2 - 1
      // (Nor is a list that has opened from a control on it: that would sway under the hand.)
      const over = (under as Element | null)?.closest?.('[popover], dialog')
      if (over && over !== el && el.contains(over)) return rest()
      // (What lies over it, a dialog, is not it. Beside its edge one is on what holds it.)
      if (!(Math.abs(across) <= 1 && Math.abs(down) <= 1) || !under || !(el.contains(under) || under.contains(el))) return rest()
      to.x = across
      to.y = down
      go()
    }
    const begin = (event: PointerEvent) => {
      if (listens || still() || (event.pointerType !== 'mouse' && !event.buttons)) return
      const { pointerId } = event
      listens = new AbortController()
      const { signal } = listens
      const mine = (run: (event: PointerEvent) => void) => (other: PointerEvent) => other.pointerId === pointerId && run(other)
      addEventListener('pointermove', mine(follow), { signal, passive: true })
      addEventListener('pointercancel', mine(rest), { signal })
      // A mouse stays where it is when it is let go; a finger is gone.
      if (event.pointerType !== 'mouse') addEventListener('pointerup', mine(rest), { signal })
      // (A page that scrolls it away from under a mouse at rest tells of no move, only of this.)
      el.addEventListener('pointerleave', mine((other) => follow(other, other.relatedTarget as Node | null)), { signal })
      addEventListener('blur', rest, { signal })
      document.documentElement.addEventListener('pointerleave', mine(rest), { signal })
      follow(event)
    }
    again.current = () => el.style.transform && go()
    const life = new AbortController()
    const { signal } = life
    el.addEventListener('pointerenter', begin, { signal })
    el.addEventListener('pointerdown', begin, { signal })
    // (It may be under the pointer already, or come under it as the page scrolls.)
    el.addEventListener('pointermove', begin, { signal })
    return () => {
      again.current = null
      life.abort()
      listens?.abort()
      release?.()
      el.style.transform = ''
    }
  }, [variant])

  const corners = variant === 'bare' && !/(^|\s)!?rounded-/.test(className) ? 'rounded-[28px]' : ''
  const shared = { ...rest, ref: hold, 'data-tilt-card': '', className: `${variant === 'bare' ? '[:where(&)]:relative' : ''} ${corners} ${className}` }
  return variant === 'glass' ? <GlassCard {...shared}>{children}</GlassCard> : <div {...shared}>{children}</div>
}

/** What floats above a GlassTiltCard: as the card leans it goes along by as much as it would, so far above it. */
export function GlassTiltLayer({ depth = 24, style, ...rest }: GlassTiltLayerProps) {
  const high = Number.isFinite(depth) ? depth : 0
  return <div {...rest} style={{ transform: `translate(calc(var(--glass-tilt-x, 0) * ${high}px), calc(var(--glass-tilt-y, 0) * ${high}px))`, ...style } as CSSProperties} />
}

export default GlassTiltCard
