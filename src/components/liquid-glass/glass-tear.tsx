'use client'

// A sheet with a stub that can be torn off: two parts, a line of stitches between them, and a round notch at
// each end of it. No page of its own: Coupon and Ticket share it. Where there is room the two stand beside each other,
// else one under the other. The notches are cut out of the plate and of glass alike, so whatever lies
// under it is seen in them. React alone, but for `glass`, which is a GlassCard. COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { GlassCard } from './glass-card'
import { INK, placed, PLATE } from './glass-parts'
import { SURFACE_CARD } from './glass-surface'

export type GlassTearProps = {
  /** The larger part. */
  children: ReactNode
  /** The part that is torn off. Without one (`false`, nothing) it is a sheet with no stitches and no notches. */
  stub: ReactNode
  /** Where that one stands: before the other, or after it. Default `end`. */
  side?: 'start' | 'end'
  /** How wide it is where the two stand beside each other, as CSS writes it. */
  stubWidth: string
  /** `plain`: a plate, for many. `glass`: a card of glass, for one over a picture. */
  variant: 'plain' | 'glass'
  /** On the whole: its width, its corners. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** How far a notch reaches in, how far out (the light on a rim of glass lies a little past the box), and the room round the sheet that is not cut, for its shadow (px). */
const NOTCH = 8
const OUT = 2
const ROOM = 60

/** Half a circle that bites into an edge: how far along it and how far in, a point at a time. */
const BITE = Array.from({ length: 9 }, (_, i) => [-Math.cos((i * Math.PI) / 8), Math.sin((i * Math.PI) / 8)].map((n) => Math.round(n * NOTCH * 100) / 100))
/** The sheet with all that is round it, less two bites that lie across from each other. (A polygon and no mask: Chrome draws a mask no further than the box, and the shadow would have a gap.) */
const cut = (point: (along: number, inwards: number, far: boolean) => string) => {
  const bite = (far: boolean) => [[-NOTCH, -OUT], ...BITE, [NOTCH, -OUT], [-NOTCH, -OUT]].map(([along, inwards]) => point(along, inwards, far))
  const corner = `${-ROOM}px ${-ROOM}px`
  const far = `calc(100% + ${ROOM}px)`
  return `polygon(evenodd,${[corner, `${far} ${-ROOM}px`, `${far} ${far}`, `${-ROOM}px ${far}`, corner, ...bite(false), corner, ...bite(true), corner].join()})`
}
const edge = (inwards: number, far: boolean) => (far ? `calc(100% - ${inwards}px)` : `${inwards}px`)
const STYLE = {
  '--tear-beside': cut((along, inwards, far) => `calc(var(--tear-x) + ${along}px) ${edge(inwards, far)}`),
  '--tear-down': cut((along, inwards, far) => `${edge(inwards, far)} calc(var(--tear,-99px) + ${along}px)`),
  clipPath: 'var(--tear-cut)',
}

export function GlassTear({ children, stub, side = 'end', stubWidth, variant, className = '', ...rest }: GlassTearProps) {
  const sheet = useRef<HTMLDivElement>(null)
  const seam = useRef<HTMLSpanElement>(null)
  const torn = stub != null && typeof stub !== 'boolean' && stub !== ''
  // One under the other, only the browser knows where the stitches lie. (Beside each other the width of the stub says it, before any script.)
  useLayoutEffect(() => {
    const el = sheet.current?.firstElementChild as HTMLElement | null
    const line = seam.current
    if (!el || !line) return
    const place = () => el.style.setProperty('--tear', `${line.offsetTop}px`)
    place()
    const watch = new ResizeObserver(place)
    watch.observe(el)
    for (const part of [line.previousElementSibling, line.nextElementSibling]) if (part) watch.observe(part)
    return () => watch.disconnect()
  }, [variant, side, torn])

  const look = `relative isolate flex h-full min-w-0 flex-col rounded-[inherit] [--tear-cut:var(--tear-down)] @min-[25rem]/tear:flex-row @min-[25rem]/tear:[--tear-cut:var(--tear-beside)] ${side === 'end' ? '[--tear-x:var(--tear-far)] rtl:[--tear-x:var(--tear-stub)]' : '[--tear-x:var(--tear-stub)] rtl:[--tear-x:var(--tear-far)]'}`
  const style = { ...(torn ? STYLE : {}), '--tear-stub': stubWidth, '--tear-far': `calc(100% - ${stubWidth})` } as CSSProperties

  // (The edge of a notch: a ring round it, of which only what lies on the sheet is seen.)
  const ring = `absolute size-[16px] rounded-full ring-1 ${variant === 'glass' ? 'ring-white/50 dark:ring-white/25 [[data-glass-tone=light]_&]:ring-white/50 [[data-glass-tone=dark]_&]:ring-white/25' : 'ring-black/8 dark:ring-white/8'} ${side === 'end' ? '@min-[25rem]/tear:end-[calc(var(--tear-stub)-8px)]' : '@min-[25rem]/tear:start-[calc(var(--tear-stub)-8px)]'} top-[calc(var(--tear,-99px)-8px)]`
  const body = <div className="flex min-w-0 flex-1 flex-col">{children}</div>
  // (The larger part keeps its place in the tree, or a stub that comes later would build anew what is in it.)
  const inside = (
    <>
      {torn && <span aria-hidden className="pointer-events-none absolute inset-0 overflow-clip rounded-[inherit]">
        <span className={`${ring} -start-[8px] @min-[25rem]/tear:-top-[8px] ${side === 'end' ? '@min-[25rem]/tear:start-auto' : ''}`} />
        <span className={`${ring} -end-[8px] @min-[25rem]/tear:top-auto @min-[25rem]/tear:-bottom-[8px] ${side === 'end' ? '' : '@min-[25rem]/tear:end-auto'}`} />
      </span>}
      {torn && side === 'start' && <Stub>{stub}</Stub>}
      {side === 'end' && body}
      {torn && <span ref={seam} aria-hidden className="mx-4 h-0 shrink-0 border-t border-dashed border-current/25 @min-[25rem]/tear:mx-0 @min-[25rem]/tear:my-4 @min-[25rem]/tear:h-auto @min-[25rem]/tear:w-0 @min-[25rem]/tear:border-s @min-[25rem]/tear:border-t-0" />}
      {torn && side === 'end' && <Stub>{stub}</Stub>}
      {side === 'start' && body}
    </>
  )
  return (
    <div ref={sheet} {...rest} className={`not-prose @container/tear min-w-0 ${placed(className)} ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[20px]'} ${className}`}>
      {variant === 'glass' ? (
        // (Before the glass draws, and without WebGL2, the browser frosts the notches too: with the colours as they are that does not show.)
        <GlassCard {...SURFACE_CARD} className={`${look} backdrop-saturate-100!`} style={style}>
          {inside}
        </GlassCard>
      ) : (
        <div className={`${look} ${PLATE} ${INK}`} style={style}>
          {inside}
        </div>
      )}
    </div>
  )
}

const Stub = ({ children }: { children: ReactNode }) => <div className="flex min-w-0 shrink-0 flex-col @min-[25rem]/tear:w-(--tear-stub)">{children}</div>

export default GlassTear
