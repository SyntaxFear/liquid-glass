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
// large costs more than it shows. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { createContext, useContext, useLayoutEffect, useEffect, useRef, useState, type ComponentProps } from 'react'

import { GlassLayer, type GlassOptics } from './glass-layer'
import { FOCUS, SURFACE_INK } from './glass-parts'
import { OPENED } from './glass-surface'

export type GlassPanelProps = {
  /** Repaint what is behind it on every frame, for something that moves there. Default false. */
  live?: boolean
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
/** Taller or wider than this (px), it keeps its CSS frost. */
const MOST = 2400

const FROST = 'border border-black/8 bg-white/60 backdrop-blur-[10.25px] backdrop-saturate-150 dark:border-white/8 dark:bg-black/60'
const NESTED = 'bg-current/5'

const InPanel = createContext(false)
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function GlassPanel({ live = false, className = '', children, ref, ...rest }: GlassPanelProps) {
  const inPanel = useContext(InPanel)
  const own = useRef<HTMLDivElement>(null)
  const [nested, setNested] = useState(inPanel)
  const [large, setLarge] = useState(false)
  useLayout(() => {
    const el = own.current
    if (!el) return
    // (A dialog or a card around it says so in the page, not by context: any host is one.)
    setNested(inPanel || !!el.parentElement?.closest('[data-glass-host]'))
    const watch = new ResizeObserver(() => setLarge(el.offsetHeight > MOST || el.offsetWidth > MOST))
    watch.observe(el)
    return () => watch.disconnect()
  }, [inPanel])
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[20px]'
  return (
    <div
      {...rest}
      ref={(el) => {
        own.current = el
        if (typeof ref === 'function') return ref(el)
        if (ref) ref.current = el
      }}
      data-glass-host={nested ? undefined : ''}
      data-glass-panel=""
      className={`relative ${corners} ${nested ? NESTED : `${FROST} ${SURFACE_INK}`} ${FOCUS} ${className}`}
    >
      {/* The glass layer must be the host's first child. */}
      {!nested && !large && <GlassLayer tint={PANEL_GLASS.tint} blur={PANEL_GLASS.blur} optics={PANEL_GLASS.optics} swell={false} live={live} />}
      {!nested && <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]" style={{ zIndex: -2 }} />}
      <InPanel value={true}>{children}</InPanel>
    </div>
  )
}

export default GlassPanel
