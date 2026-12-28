'use client'

// GlassSpotlightCard — a card with a soft light under the pointer (on a light page a soft shade).
//
//   <GlassSpotlightCard className="w-64 p-5">…</GlassSpotlightCard>
//   <GlassSpotlightGroup className="grid grid-cols-3 gap-3">                 // one light for all of them
//     <GlassSpotlightCard className="p-5">…</GlassSpotlightCard>
//     <GlassSpotlightCard className="p-5">…</GlassSpotlightCard>
//   </GlassSpotlightGroup>
//
// It is a GlassPanel, or with `variant="glass"` a GlassCard for a card over a picture, and `className` is that
// card's. In a GlassSpotlightGroup the light is one for the group: near the edge of a card it shows on the next
// one too, and on the lines of those around it.
//
// It is no light of the glass, which is the engine's and stays as it is: it is the fill a row has under the
// pointer, in the colour of the words, gathered round the pointer instead of spread over the whole. It says nothing
// and does nothing. A finger has it as long as it touches. Under reduced motion nothing goes along: the card
// under the pointer has the fill, evenly. COPY VERBATIM. MIT, see LICENSE.

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ComponentProps, type CSSProperties, type RefObject } from 'react'

import { GlassCard } from './glass-card'
import { GlassPanel } from './glass-panel'
import { SURFACE_CARD } from './glass-surface'

export type GlassSpotlightCardProps = {
  /** `plain`: a GlassPanel. `glass`: a GlassCard, for a card over a picture. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** How far the light reaches from the pointer, in px. Default the group's, else 240. */
  reach?: number
} & ComponentProps<'div'>

export type GlassSpotlightGroupProps = {
  /** How far the light reaches from the pointer, in px. Default 240. */
  reach?: number
} & ComponentProps<'div'>

const REACH = 240

/** The cards of a group, how far the light reaches on each, and the two panes that show it. */
type Cards = Map<HTMLElement, { reach: number; spots: HTMLElement[] }>
const Lights = createContext<{ cards: Cards; reach?: number } | null>(null)

const reachOf = (reach: number | undefined, otherwise = REACH) => (Number.isFinite(reach) && reach! > 0 ? reach! : otherwise)

/** Lights the cards near the pointer, as long as it is over `area`. */
function useLight(area: RefObject<HTMLElement | null>, cards: Cards, on = true, variant?: string) {
  useEffect(() => {
    const el = area.current
    if (!el || !on) return
    let at: { x: number; y: number; over: Node } | null = null
    /** Read all, then write all: a page of cards is laid out once and not once for each. */
    const light = () => {
      const near = at && [...cards].map(([card, { reach, spots }]) => ({ card, reach, spots, box: card.getBoundingClientRect(), wide: card.offsetWidth }))
      if (!near) return
      for (const { card, reach, spots, box, wide } of near) {
        const x = at!.x - box.left
        const y = at!.y - box.top
        const off = Math.hypot(Math.max(0, -x, x - box.width), Math.max(0, -y, y - box.height))
        if (off < reach) {
          // (A card that is scaled, in a pane that opens, has its own px.)
          // On the panes and not on the card: what is in the card would inherit it, and be styled anew at every move.
          for (const spot of spots) {
            spot.style.setProperty('--glass-spot-x', `${(x * (wide / (box.width || 1))).toFixed(1)}px`)
            spot.style.setProperty('--glass-spot-y', `${(y * (wide / (box.width || 1))).toFixed(1)}px`)
          }
        }
        card.toggleAttribute('data-lit', off < reach)
        card.toggleAttribute('data-under', card.contains(at!.over))
      }
    }
    const out = () => {
      at = null
      for (const card of cards.keys()) {
        card.removeAttribute('data-lit')
        card.removeAttribute('data-under')
      }
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && !event.buttons) return
      at = { x: event.clientX, y: event.clientY, over: event.target as Node }
      light()
    }
    const lifted = (event: PointerEvent) => event.pointerType !== 'mouse' && out()
    const life = new AbortController()
    const { signal } = life
    el.addEventListener('pointermove', move, { signal, passive: true })
    el.addEventListener('pointerdown', move, { signal, passive: true })
    el.addEventListener('pointerleave', out, { signal })
    el.addEventListener('pointercancel', out, { signal })
    addEventListener('pointerup', lifted, { signal })
    addEventListener('blur', out, { signal })
    // (What scrolls under a mouse at rest tells of no move.)
    addEventListener('scroll', light, { signal, capture: true, passive: true })
    return () => {
      life.abort()
      out()
    }
  }, [area, cards, on, variant])
}

/** The same function from render to render, or a `ref` of yours would be called on each of them. */
function useHold(own: RefObject<HTMLDivElement | null>, ref: ComponentProps<'div'>['ref']) {
  return useCallback(
    (el: HTMLDivElement | null) => {
      own.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [own, ref],
  )
}

// kit-ok, gradient-ok (a mask): the hover fill of a row (`bg-current/10`) through a round mask at the pointer, and the line at the edge likewise. The masks are a CSS variable each, so moving it paints this one pane and lays nothing out.
const SPOT =
  'pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] forced-colors:hidden ' +
  'motion-safe:[[data-lit]>&]:opacity-100 motion-safe:[mask-image:radial-gradient(circle_var(--glass-spot-reach)_at_var(--glass-spot-x,50%)_var(--glass-spot-y,50%),#000,#0000)] motion-reduce:[[data-under]>&]:opacity-100'

export function GlassSpotlightCard({ variant = 'plain', reach, ref, children, ...rest }: GlassSpotlightCardProps) {
  const group = useContext(Lights)
  const own = useRef<HTMLDivElement>(null)
  const alone = useMemo<Cards>(() => new Map(), [])
  const cards = group?.cards ?? alone
  const far = reachOf(reach, reachOf(group?.reach))
  useEffect(() => {
    const el = own.current
    if (!el) return
    cards.set(el, { reach: far, spots: [...el.querySelectorAll<HTMLElement>(':scope > [data-spot]')] })
    return () => void cards.delete(el)
  }, [cards, far, variant])
  // (Another variant is another element.)
  useLight(own, alone, !group, variant)
  const shared = { ...rest, ref: useHold(own, ref), 'data-spotlight-card': '' }
  const style = { '--glass-spot-reach': `${far}px` } as CSSProperties
  const inside = (
    <>
      <span aria-hidden data-spot="" className={`${SPOT} -z-1 bg-current/10`} style={style} />
      <span aria-hidden data-spot="" className={`${SPOT} z-1 inset-ring inset-ring-current/35`} style={style} />
      {children}
    </>
  )
  return variant === 'glass' ? (
    <GlassCard {...SURFACE_CARD} {...shared}>
      {inside}
    </GlassCard>
  ) : (
    <GlassPanel {...shared}>{inside}</GlassPanel>
  )
}

/** One light for all the GlassSpotlightCards in it, wherever in it they are. How they stand is yours, with `className`. */
export function GlassSpotlightGroup({ reach, ref, children, ...rest }: GlassSpotlightGroupProps) {
  const own = useRef<HTMLDivElement>(null)
  const cards = useMemo<Cards>(() => new Map(), [])
  useLight(own, cards)
  const lights = useMemo(() => ({ cards, reach }), [cards, reach])
  return (
    <div {...rest} ref={useHold(own, ref)}>
      <Lights value={lights}>{children}</Lights>
    </div>
  )
}

export default GlassSpotlightCard
