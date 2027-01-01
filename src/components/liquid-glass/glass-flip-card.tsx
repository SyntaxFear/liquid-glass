'use client'

// GlassFlipCard — a card with two sides: press it and it turns over.
//
//   <GlassFlipCard
//     aria-label="Porto"
//     className="h-56 w-72 p-5"
//     front={<h3>Porto</h3>}
//     back={<p>Three nights, two trains, one long lunch.</p>}
//   />
//   <GlassFlipCard variant="bare" front={<img … />} back={<img … />} />   // each side is a whole card, without glass
//
// It is one GlassCard, and `className` is that card's: its size, its room at the edges, its corners. Both sides
// lie in the same box, as large as the larger one, so nothing around it moves. A press anywhere on the card turns it, but
// not one on a link, a button or a field in it. The button in its corner does the same for the keys and a screen
// reader; leave 44 px free for it there (`pe-8` on a title). The side that is away can be neither reached nor read.
//
// There is one pane of glass and not one for each side: it turns to its edge, and what lies on it is changed
// while it cannot be seen. It turns away from you and never towards you, so it is at no time larger than its
// place. Pressed again on its way it turns back from where it is. Under reduced motion the sides fade.
// Without WebGL2 it is GlassCard's plain look, and turns all the same. COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useLayoutEffect, useRef, type ComponentProps, type FormEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react'

import { SPRINGS, stepSpring, type Spring } from './engine'
import { GlassCard } from './glass-card'
import { followGlass } from './glass-layer'
import { Glyph, still, useValue } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { drive } from './glass-sortable'

export type GlassFlipCardProps = {
  /** What is on the side one sees first. */
  front: ReactNode
  /** What is on the other side. */
  back: ReactNode
  /** Whether the back is up (yours to keep, with `onFlippedChange`). */
  flipped?: boolean
  /** Whether the back is up at first. Default false. */
  defaultFlipped?: boolean
  /** Runs with the side that comes up: true for the back. */
  onFlippedChange?: (flipped: boolean) => void
  /** A press anywhere on the card turns it. Without it only the button does. Default true. */
  pressable?: boolean
  /** The button in the corner. Without it there is still one for the keys and a screen reader, out of sight. Default true. */
  controls?: boolean
  /** `glass`: both sides lie on one GlassCard. `bare`: each is a card as it is, a picture or a block of colour with corners of its own. Default `glass`. */
  variant?: 'glass' | 'bare'
  /** The name of the button. Default `Turn over`. */
  toggleLabel?: string
  /** On the card: its size, its room at the edges, its corners. */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className'>

/** How far off the eye is (× the card's width): the edge that turns away is then a fifth smaller at most. */
const EYE = 4
/** How long a parent that keeps `flipped` may take to answer (ms), as `useAnswers` has it. */
const ANSWER = 300
/** The ring of the button that is out of sight, round the card. */
const RING = 'has-[>.peer:focus-visible]:outline-2 has-[>.peer:focus-visible]:outline-solid has-[>.peer:focus-visible]:outline-offset-2 has-[>.peer:focus-visible]:outline-[#3291FF]'
/** What has a press of its own. */
const PRESSED = 'a,button,input,select,textarea,label,summary,audio,video,iframe,[contenteditable],[tabindex],[role=button],[role=link],[role=slider],[data-slot=input-group],[data-slot=command],[data-drawer-no-drag]'

const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function GlassFlipCard({
  front,
  back,
  flipped: given,
  defaultFlipped = false,
  onFlippedChange,
  pressable = true,
  controls = true,
  variant = 'glass',
  toggleLabel = 'Turn over',
  className = '',
  onClick,
  onPointerDown,
  ...rest
}: GlassFlipCardProps) {
  const [flipped, setFlipped] = useValue(given, defaultFlipped, onFlippedChange)
  const sides = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  /** How far it has turned: 0 the front, 1 the back. */
  const turn = useRef<Spring>({ x: flipped ? 1 : 0, v: 0 })
  const release = useRef<(() => void) | null>(null)
  const goal = useRef(flipped)
  /** What a form could not be sent without, on the side that was away: it has the focus once it can be seen. */
  const asked = useRef<Event | null>(null)
  const ask = () => {
    const field = asked.current?.target as HTMLInputElement | undefined
    if (asked.current?.defaultPrevented) field?.focus()
    else field?.reportValidity?.()
    asked.current = null
  }

  useLayout(() => {
    const box = sides.current
    const card = box?.parentElement
    if (!box || !card) return
    const paint = () => {
      const { x } = turn.current
      const up = x > 0.5
      const [first, second] = box.children as unknown as HTMLElement[]
      first.style.visibility = up ? 'hidden' : 'visible'
      second.style.visibility = up ? 'visible' : 'hidden'
      // From its edge on it is seen from the other end: the back is never the wrong way round.
      const angle = (up ? x - 1 : x) * Math.PI * (getComputedStyle(card).direction === 'rtl' ? -1 : 1)
      const wide = card.offsetWidth
      // (Pushed back by as much as its near edge would come forward.)
      card.style.transform = angle ? `perspective(${wide * EYE}px) translateZ(${((-Math.abs(Math.sin(angle)) * wide) / 2).toFixed(2)}px) rotateY(${angle.toFixed(4)}rad)` : ''
    }
    if (goal.current === flipped) return void paint()
    goal.current = flipped
    const target = () => (goal.current ? 1 : 0)
    // What had the focus is out of reach now.
    const active = document.activeElement
    if (active && box.children[flipped ? 0 : 1].contains(active)) button.current?.focus({ preventScroll: true })
    if (still()) {
      release.current?.()
      release.current = null
      turn.current = { x: target(), v: 0 }
      paint()
      box.children[target()].animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
      ask()
      return
    }
    release.current ??= drive((dt) => {
      const moves = stepSpring(turn.current, target(), SPRINGS.slide, Math.min(dt, 1 / 30))
      paint()
      // (A turn about its middle asks nothing of the glass: it reads the picture of the page it has. It looks again once it lies still.)
      if (!moves) {
        release.current = null
        followGlass(card)
        ask()
      }
      return moves
    })
  }, [flipped])
  useEffect(
    () => () => {
      release.current?.()
      release.current = null
    },
    [],
  )

  /** What was last asked for, while a parent that keeps `flipped` has not answered yet: two quick presses are there and back. */
  const said = useRef({ next: flipped, at: -ANSWER })
  useLayout(() => {
    if (said.current.next === flipped) said.current.at = -ANSWER
  }, [flipped])
  const turnOver = () => {
    const now = performance.now()
    const next = !(now - said.current.at < ANSWER ? said.current.next : flipped)
    said.current = { next, at: now }
    asked.current = null
    setFlipped(next)
  }

  /** Whether the press began on something with a press of its own (a slider that is let go over the card). A click that no pointer made (`detail` 0) began nowhere. */
  const theirs = useRef(false)
  const isTheirs = (target: EventTarget, card: Element) => {
    const own = (target as Element).closest?.(PRESSED)
    return !card.contains(target as Node) || (!!own && own !== card && card.contains(own))
  }
  const pressed = (event: MouseEvent<HTMLDivElement>) => {
    onClick?.(event)
    const card = event.currentTarget
    if (!pressable || event.defaultPrevented || (event.detail > 0 && theirs.current) || isTheirs(event.target, card) || button.current?.matches(':disabled')) return
    // (Marking words is no press.)
    const marked = getSelection()
    if (marked && !marked.isCollapsed && card.contains(marked.anchorNode)) return
    turnOver()
  }
  const began = (event: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event)
    theirs.current = isTheirs(event.target, event.currentTarget)
  }

  // (A browser says nothing of a field it cannot show, and the form would seem dead.)
  const missed = (event: FormEvent) => {
    const { children } = sides.current!
    if (!children[flipped ? 0 : 1].contains(event.target as Node) || children[flipped ? 1 : 0].querySelector(':invalid') || [...((event.target as HTMLInputElement).form?.elements ?? [event.target as Element])].find((field) => field.matches(':invalid:not(fieldset)')) !== event.target) return
    asked.current ??= event.nativeEvent
    setFlipped(!flipped)
  }

  const inside = (
    <div ref={sides} onInvalidCapture={missed} className="grid h-full grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]">
      {[front, back].map((side, i) => {
        const up = flipped === (i === 1)
        return (
          <div key={i} data-flip-side={i ? 'back' : 'front'} inert={!up} className="col-start-1 row-start-1 min-h-0 min-w-0 wrap-break-word" style={{ visibility: up ? 'visible' : 'hidden' }}>
            {side}
          </div>
        )
      })}
    </div>
  )
  // One button for both sides, so the focus stays where it is. It comes first: a screen reader reads on into the side that came up.
  const toggle = { ref: button, 'aria-pressed': flipped, 'aria-label': toggleLabel, onClick: turnOver }
  const control = controls ? (
    <GlassSoftButton {...toggle} iconOnly className={`absolute! end-3 top-3 z-1 ${variant === 'bare' ? 'bg-white/75! backdrop-blur-md dark:bg-[#2c2d31]/75!' : ''}`}>
      <Glyph name="rotate" />
    </GlassSoftButton>
  ) : (
    // kit-ok: a button that is never seen; its ring is drawn round the card
    pressable && <button type="button" {...toggle} className="peer sr-only fixed!" />
  )
  const shared = {
    role: 'group',
    ...rest,
    onClick: pressed,
    onPointerDown: began,
    'data-flip-card': '',
    className: `not-prose ${RING} ${variant === 'bare' ? '[:where(&)]:relative' : ''} ${variant === 'bare' && !/(^|\s)!?rounded-/.test(className) ? 'rounded-[28px]' : ''} ${pressable ? 'cursor-pointer touch-manipulation' : ''} ${className}`,
  }
  return variant === 'glass' ? (
    <GlassCard {...shared}>
      {control}
      {inside}
    </GlassCard>
  ) : (
    <div {...shared}>
      {control}
      {inside}
    </div>
  )
}

export default GlassFlipCard
