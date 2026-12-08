'use client'

// GlassHoverCard — a look at what is behind a link before following it. Rest the pointer on the link
// and a small card of glass grows out of it; it stays while the pointer is on it, or on its way there.
//
//   <GlassHoverCard>
//     Led by <GlassHoverCardTrigger href="/people/ana">Ana Beridze</GlassHoverCardTrigger>
//     <GlassHoverCardContent>…</GlassHoverCardContent>
//   </GlassHoverCard>
//
// Links that stand near each other share one card. Each says whose it is with `payload`, and the card
// goes from one to the next instead of closing and opening again:
//
//   <GlassHoverCard>
//     {people.map((p) => <GlassHoverCardTrigger key={p.id} href={p.url} payload={p}>{p.name}</GlassHoverCardTrigger>)}
//     <GlassHoverCardContent>{(p: Person) => <Profile {...p} />}</GlassHoverCardContent>
//   </GlassHoverCard>
//
// The trigger is a link (`asChild` puts it on your own element: a router's `<Link>`, a GlassButton).
// The keyboard opens the card too, once the focus has rested on the link, and Tab goes on into it. On a
// touch screen there is no resting: the link just works. So nothing may be in the card alone; it is
// a look ahead at a page that has it all. What has to be pressed to open is a GlassPopover.
// It stands in the page's `body`, so a link in the middle of a paragraph may have one. What comes later
// (a picture, a profile that is fetched when the card opens) makes the glass grow around it.
// UI SDK owns the behaviour (the delay, the way to the card, the place, Escape); the kit's engine owns
// the material and the way from link to link. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion
// it only fades. Without WebGL2 it is a plain frosted panel.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { HoverCard, HoverCardContent, HoverCardTrigger, createHoverCardController, type HoverCardController, type HoverCardProps } from '@ui-sdk/react/hover-card'
import { Children, createContext, useContext, useEffect, useId, useLayoutEffect, useRef, type ComponentProps, type ReactElement, type ReactNode } from 'react'

import { getGlassEngine, stepSpring, type Spring } from './engine'
import { GlassCard } from './glass-card'
import { useGrow } from './glass-grow'
import { AsOpen, FOCUS, noWider, ownWidth, POP, SETTLE, useGoesAlong, usePageBody, Holding, useHold, useHoldsFocus } from './glass-parts'
import { SURFACE_CARD } from './glass-surface'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export { createHoverCardController }

export type GlassHoverCardProps = {
  /** How long the pointer rests on the link, or the keyboard's focus stays on it, before the card opens (ms). Default 400. */
  delay?: number
  /** How long the card waits before it closes once the pointer has left it and the link (ms). Default 300. */
  closeDelay?: number
  /** The card does not open; the links still work. Default false. */
  disabled?: boolean
} & Omit<HoverCardProps, 'delay' | 'closeDelay' | 'disabled'>

export type GlassHoverCardTriggerProps = {
  children?: ReactNode
  /** Put it on the single child element (a router's `<Link>`, a GlassButton) instead of a link of its own. Default false. */
  asChild?: boolean
  className?: string
} & Omit<ComponentProps<typeof HoverCardTrigger>, 'children' | 'className' | 'render'>

export type GlassHoverCardContentProps<Payload = unknown> = {
  /** What it shows. Where several links share the card: a function of the `payload` of the one it is open from. */
  children?: ReactNode | ((payload: Payload) => ReactNode)
  /** The side of the link it opens on; it flips when there is no room. Default `bottom`. */
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** How it lines up with the link along that side. Default `center`. */
  align?: 'start' | 'center' | 'end'
  /** The gap to the link, in px. Default 8. */
  sideOffset?: number
  /** On the card: its width (`w-*`; 18rem by default) and its corners (`rounded-*`; 26 px). */
  className?: string
} & Omit<ComponentProps<typeof HoverCardContent>, 'children' | 'side' | 'align' | 'sideOffset' | 'className' | 'render'>

/** Room (px) in its picture of the page: most neighbours are nearer than this, and on the way to one no new picture is taken. */
const SLACK = { x: 160, y: 64, fixedWidth: true }
const LINK = 'data-glass-hover-link'

const Card = createContext<HoverCardController | undefined>(undefined)

export function GlassHoverCard({ children, delay = 400, disabled = false, container, ...given }: GlassHoverCardProps) {
  // (A card written inside a paragraph would be a block in a line of text, which HTML does not have.)
  const body = usePageBody()
  const options = useGoesAlong(given, createHoverCardController)
  const card = options.controller
  const [change, hold] = useHoldsFocus(options.onOpenChange)
  // (Turned off while it is open, it goes.)
  useEffect(() => {
    if (disabled) card.close()
  }, [disabled, card])
  return (
    <HoverCard delay={delay} disabled={disabled} container={container ?? body} {...options} onOpenChange={change}>
      <Holding value={hold}>
        <Card.Provider value={card}>{children}</Card.Provider>
      </Holding>
    </HoverCard>
  )
}

/** The link the card is about. Several of them share the card they stand in: tell them apart with `payload`. */
export function GlassHoverCardTrigger({ children, asChild = false, className = '', ...rest }: GlassHoverCardTriggerProps) {
  const id = useId()
  const around = useContext(Card)
  const card = rest.controller ?? around
  // (A link that is taken away under the pointer never says that the pointer has left it. One that only mounts twice is still there a moment later.)
  useLayoutEffect(
    () => () => {
      const link = document.querySelector(`[${LINK}="${id}"][data-open]`)
      if (link) queueMicrotask(() => link.isConnected || card?.close())
    },
    [id, card],
  )
  const mark = { [LINK]: id }
  if (asChild) return <HoverCardTrigger {...mark} render={Children.only(children) as ReactElement} className={className || undefined} {...rest} />
  return (
    <HoverCardTrigger {...mark} className={`rounded-[2px] font-medium underline decoration-current/30 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-current ${FOCUS} ${className}`} {...rest}>
      {children}
    </HoverCardTrigger>
  )
}

/** The card, under its link unless `side` says otherwise (it flips when there is no room). It is as tall as what it holds. */
export function GlassHoverCardContent<Payload = unknown>({ children, className = '', sideOffset = 8, ...rest }: GlassHoverCardContentProps<Payload>) {
  const width = ownWidth(className) ? '' : 'w-72'
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[26px]'
  return (
    <HoverCardContent
      // The glass around it does not picture it.
      data-glass-skip=""
      sideOffset={sideOffset}
      render={<GlassCard {...SURFACE_CARD} slack={SLACK} className={`group/glass max-h-(--available-height) ${noWider(className, 'max-w-[calc(100vw-1rem)]')} text-start text-[15px] leading-5 wrap-break-word overflow-visible! outline-none ${width} ${corners} ${POP} ${className}`} />}
      {...rest}
    >
      {({ open, payload }: { open: boolean; payload: unknown }) => (
        <Inside>
          <AsOpen open={open || !!rest.keepMounted}>{typeof children === 'function' ? children(payload as Payload) : children}</AsOpen>
        </Inside>
      )}
    </HoverCardContent>
  )
}

/** What is in the card, cut to the glass while that is on its way to a new size. */
function Inside({ children }: { children: ReactNode }) {
  const card = useRef<HTMLElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  useGrow(card, inside)

  // UI SDK puts the card at its new link at once. From there it is held back where it was seen, and let go.
  useLayoutEffect(() => {
    const el = card.current
    if (!el) return
    const [x, y]: Spring[] = [{ x: 0, v: 0 }, { x: 0, v: 0 }]
    let release: (() => void) | null = null
    const write = () => {
      el.style.translate = x.x || y.x ? `${x.x.toFixed(2)}px ${y.x.toFixed(2)}px` : ''
      el.dispatchEvent(new Event('glass-measure'))
    }
    const place = (link: Element | null = null) => {
      const { left, top } = getComputedStyle(el)
      // (The link says that it is open after the card has moved. It is the one under the pointer, or in focus.)
      return { left: parseFloat(left), top: parseFloat(top), link: document.querySelector(`[${LINK}]:hover`) ?? document.querySelector(`[${LINK}]:focus`) ?? link }
    }
    let was = place()
    const watch = new MutationObserver(() => {
      const from = was
      const now = place(from.link)
      if (now.left === from.left && now.top === from.top) return
      was = now
      // (Moved by a scroll, or by its own height, it is with its link: only another link is a way to go.)
      if (now.link === from.link || !from.link) return
      inside.current?.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
      const engine = getGlassEngine()
      if (!engine || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      x.x += from.left - now.left
      y.x += from.top - now.top
      write()
      release ??= engine.drive((dt) => {
        const moving = [x, y].map((spring) => stepSpring(spring, 0, SETTLE, Math.min(dt, 1 / 30))).some(Boolean)
        if (!moving) release = null
        write()
        return moving
      })
    })
    watch.observe(el, { attributes: true, attributeFilter: ['style'] })
    return () => {
      watch.disconnect()
      release?.()
      el.style.translate = ''
    }
  }, [])

  return (
    <>
      <div
        ref={(el) => {
          card.current = el?.parentElement ?? null
        }}
        className={`h-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] ${NO_BARS}`}
      >
        <div ref={inside} onFocusCapture={useHold()?.onFocusCapture} className="p-4">
          {children}
        </div>
      </div>
      <GlassScrollBar />
    </>
  )
}

export default GlassHoverCard
