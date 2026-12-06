'use client'

// GlassPanel — the glass that content of the page rests on: a table, a list, a board, code. It is the
// Accordion's tile, standing still: frosted enough to read rows of text through, with one thin line
// and hardly a shadow, because it lies on the page and does not float over it (that is GlassCard).
//
//   <GlassPanel className="p-4">…</GlassPanel>
//   <GlassPanel className="overflow-clip rounded-3xl">…</GlassPanel>
//
// There is one pane however many rows are on it. What is pressed on it is a soft fill
// (GlassSoftButton), never a second glass. Inside another glass (a dialog, a card, a panel) it has no
// pane of its own and is a quiet fill of the text's colour, and one taller than a few screens keeps
// the CSS frost it has before the glass draws, which is also its look without WebGL2: a canvas that
// large costs more than it shows. It is never a scroll box itself, or its glass would scroll away with
// what it holds: a GlassScrollArea, or a box of yours, scrolls in it. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { createContext, useCallback, useContext, useLayoutEffect, useEffect, useRef, useState, type ComponentProps } from 'react'

import { GlassLayer, type GlassLayerProps, type GlassOptics } from './glass-layer'
import { FOCUS, SURFACE_INK } from './glass-parts'
import { OPENED } from './glass-surface'

export type GlassPanelProps = {
  /** Repaint what is behind it on every frame, for something that moves there. Default false. */
  live?: boolean
  /** Room in its picture of the page (px), for a panel that moves or folds while the page stands still (GlassLayer's). */
  slack?: GlassLayerProps['slack']
} & ComponentProps<'div'>

/** Accordion's glass: that of what opens, with a 0.3 px line, black at 8% on light glass and white at 79% on dark. */
export const PANEL_GLASS: { tint: number; blur: number; optics: GlassOptics } = {
  tint: OPENED.tint,
  blur: OPENED.blur,
  optics: {
    bendMode: 'radial',
    borderColor: '#000000',
    borderAlpha: 0.08,
    borderWidth: 0.3,
    frostMix: OPENED.frostMix,
    frostEdge: OPENED.frostEdge,
    saturation: OPENED.saturation,
    refraction: 1,
    bendDepth: OPENED.bendDepth,
    bendCurve: OPENED.bendCurve,
    dispersion: 0,
    magnify: 0,
    light: 0,
    cursorLight: false,
    shadow: 0,
    dark: { tintColor: '#000000', tint: OPENED.darkTint, borderColor: '#ffffff', borderAlpha: 0.79 },
  },
}
/** Taller or wider than MOST (px), or larger than AREA (px²: twice as sharp and with the room around it, it stays under the 16.7 million pixels a canvas may have on an iPhone), it keeps its CSS frost. */
const MOST = 2400
const AREA = 3_000_000
/** It has its glass back only once it is this much smaller, so that a row that comes and goes at the limit changes nothing. */
const BACK = 0.9

// (Its line is a ring and not a border: `overflow-clip` cuts inside a border, and would take the line the glass draws there.)
const FROST = 'inset-ring inset-ring-black/8 bg-white/60 backdrop-blur-[10.25px] backdrop-saturate-150 dark:inset-ring-white/8 dark:bg-black/60'
// (An element under what it holds, not a ground of its own: a glass control on it would take 5% of black for black and turn dark.)
const NESTED = "isolate before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] before:bg-current/5 before:content-['']"

const InPanel = createContext(false)
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function GlassPanel({ live = false, slack, className = '', children, ref, ...rest }: GlassPanelProps) {
  const inPanel = useContext(InPanel)
  const own = useRef<HTMLDivElement>(null)
  // (No glass before it is known where it lies and how large it is: `wait` is its CSS frost.)
  const [pane, setPane] = useState<'wait' | 'glass' | 'large' | 'nested'>(inPanel ? 'nested' : 'wait')
  const nested = pane === 'nested'
  useLayout(() => {
    const el = own.current
    if (!el) return
    // (The page says it, not the context alone: a card or a dialog around it is a host, and what a panel shows in a portal does not lie on it.)
    if (el.parentElement?.closest('[data-glass-host],[data-glass-panel],[data-glass-popup]')) return setPane('nested')
    const measure = () =>
      setPane((was) => {
        const k = was === 'large' ? BACK : 1
        const { offsetWidth: w, offsetHeight: h } = el
        return Math.max(w, h) > MOST * k || w * h > AREA * k ? 'large' : 'glass'
      })
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLDivElement | null) => {
      own.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[20px]'
  const place = /(^|\s)!?(absolute|fixed|sticky)(\s|$)/.test(className) ? '' : 'relative'
  return (
    <div
      {...rest}
      ref={hold}
      data-glass-host={nested ? undefined : ''}
      data-glass-panel=""
      className={`${place} ${corners} ${nested ? NESTED : `group/glass isolate ${FROST} ${SURFACE_INK}`} ${FOCUS} ${className}`}
    >
      {/* The glass layer must be the host's first child. */}
      {pane === 'glass' && <GlassLayer tint={PANEL_GLASS.tint} blur={PANEL_GLASS.blur} optics={PANEL_GLASS.optics} swell={false} live={live} slack={slack} />}
      {!nested && <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]" style={{ zIndex: -2 }} />}
      <InPanel value={true}>{children}</InPanel>
    </div>
  )
}

export default GlassPanel
