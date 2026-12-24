'use client'

// Behaviour (the progressbar role, its value and its name for a screen reader) comes from UI
// SDK's progress. Needs @ui-sdk/core and @ui-sdk/react.

import { Progress as ProgressControl, ProgressLabel, ProgressTrack } from '@ui-sdk/react/progress'
import { useRef } from 'react'

import { GlassCounter } from '../glass-counter'
import { usePageLocale } from '../glass-dates'
import { GlassStyles } from '../glass-layer'
import { FILLED, INK, QUIET, TRACED } from '../glass-parts'
import { drawTrack } from './glass/draw'
import { pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './glass/physics'
import { glassTokens } from './glass/tokens'
import { ControlCanvas, useGlassCanvas } from './glass/useGlassCanvas'
import { useElementSize, type Theme } from './shared'

export type ProgressProps = {
  /** How far the task has come, from 0 to `max`. Default 0. */
  value?: number
  max?: number
  /** Names the bar, over its start. Without one, name it with `ariaLabel`. */
  label?: string
  ariaLabel?: string
  theme?: Theme
  /** Colour of the filled part of the track: a hex, rgb() or named colour, not a CSS variable. Defaults to the kit's blue. */
  color?: string
  size?: 'sm' | 'md' | 'lg'
  /** The percentage over the bar's end, on drums that roll to it. */
  showValue?: boolean
  /** The language of the percentage. Default: the page's. */
  locale?: string
  /** Under way, but how far is unknown: a stretch of colour runs through the tube until there is a value. */
  indeterminate?: boolean
  /** Encase the track in a clear glass tube. */
  tube?: boolean
  /** How far the fill runs past its value before it settles (0 = not at all). */
  fillBounce?: number
}

// Slider design units: a 32-unit track inside the 68-unit resting glass.
const TRACK = 32
const TUBE_H = 68
const MARGIN = { x: 40, top: 50, bottom: 150 }
const trackHeights = { sm: 6, md: 10, lg: 16 }
/** The running stretch: its share of the track, and the seconds it takes to cross it. */
const RUN = { length: 0.4, seconds: 1.4 }
/** Where it is after `t` of its way, in shares of the track: from before the start to past the end. */
const stretchAt = (t: number) => {
  const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  const end = eased * (1 + RUN.length)
  return { start: end - RUN.length, end }
}

export function Progress({
  value = 0,
  max = 100,
  label = '',
  ariaLabel,
  theme,
  color,
  size = 'md',
  showValue = true,
  locale: ownLocale,
  indeterminate = false,
  tube = true,
  fillBounce = 0.15,
}: ProgressProps) {
  const locale = usePageLocale(ownLocale)
  // (A value that is no number, 0 / 0, is nothing yet: the spring would never come back from it.)
  const fraction = max > 0 ? saturate(value / max) || 0 : 0
  const T = trackHeights[size]
  const unit = T / TRACK
  const [ref, { width: W }] = useElementSize<HTMLDivElement>()
  const areaH = (tube ? TUBE_H : TRACK) * unit
  // `run`: how far the running stretch has come across, from 0 to 1.
  const sim = useRef({ fill: { x: fraction, v: 0 } as Spring, run: 0 })

  const canvasW = W + MARGIN.x * 2 * unit
  const canvasH = (MARGIN.top + MARGIN.bottom) * unit

  const { canvasRef, failed } = useGlassCanvas({
    width: canvasW,
    height: canvasH,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      if (reduced) {
        // Halfway across, and still.
        s.run = indeterminate ? 0.5 : 0
        s.fill = { x: indeterminate ? 0 : fraction, v: 0 }
        return false
      }
      if (indeterminate) {
        // (The value before it is over: the next one begins at the start.)
        s.fill = { x: 0, v: 0 }
        s.run = (s.run + dt / RUN.seconds) % 1
        return true
      }
      if (s.run) {
        // There is a value: the stretch runs on and out at the end, or, still at the start and short of the value, is its fill from there on.
        const { start, end } = stretchAt(s.run)
        if (start <= 0 && end <= fraction) {
          s.fill.x = Math.max(s.fill.x, end)
          s.run = 0
        } else {
          s.run += dt / RUN.seconds
          if (s.run >= 1) s.run = 0
        }
      }
      return stepSpring(s.fill, fraction, 9, 1 - fillBounce, dt) || s.run > 0
    },
    draw(bg, _fg, tokens) {
      const s = sim.current
      const x0 = MARGIN.x * unit
      const y = MARGIN.top * unit
      const common = { y, height: T, track: tokens.track, accent: color ?? tokens.accent }
      // What fills the track stays inside it, also where the spring runs past the end.
      drawTrack(bg, { ...common, x: x0, length: W, fillEnd: x0 + saturate(s.fill.x) * W })
      if (s.run) {
        const length = W * RUN.length
        const start = x0 + stretchAt(s.run).start * W
        bg.save()
        bg.beginPath()
        bg.roundRect(x0, y - T / 2, W, T, T / 2)
        bg.clip()
        drawTrack(bg, { ...common, x: start, length, fillEnd: start + length, track: 'rgba(0,0,0,0)' })
        bg.restore()
      }
      const length = W / unit
      const lens = pressedLens(0, { w: length + (TUBE_H - TRACK), h: TUBE_H }, { w: length, h: TUBE_H }, 0, sliderOptics)
      return { ...lens, x: MARGIN.x + length / 2, y: MARGIN.top, stretchX: 1, stretchY: 1, shiftX: 0, visible: tube }
    },
  })

  return (
    <ProgressControl value={indeterminate ? null : fraction * 100} locale={locale} aria-label={label ? undefined : ariaLabel} data-theme={theme} className="flex w-full max-w-md flex-col gap-2">
      {(label || (showValue && !indeterminate)) && (
        <div className="flex items-center justify-between gap-2 px-1 text-[13px] font-medium">
          {label ? <ProgressLabel className={`min-w-0 wrap-anywhere ${INK}`}>{label}</ProgressLabel> : <span />}
          {/* (The bar itself is what a screen reader reads.) */}
          {showValue && !indeterminate && (
            <span aria-hidden className={`inline-flex ${QUIET}`}>
              <GlassCounter value={fraction} locales={locale} format={{ style: 'percent', maximumFractionDigits: 0 }} follow />
            </span>
          )}
        </div>
      )}
      <ProgressTrack ref={ref} className="relative w-full" style={{ height: areaH }}>
        <ControlCanvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ left: -MARGIN.x * unit, top: areaH / 2 - MARGIN.top * unit, width: canvasW, height: canvasH, visibility: failed ? 'hidden' : undefined }}
        />
        <GlassStyles />
        {/* Without WebGL2: the same track and fill in plain CSS. */}
        {failed && (
          <span aria-hidden="true" className={`absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-[#c6c5c9] dark:bg-[#34353b] ${TRACED}`} style={{ height: T }}>
            <span
              className={`absolute inset-y-0 rounded-full ${FILLED} ${indeterminate ? 'motion-safe:[animation:glass-breathe_1.6s_ease-in-out_infinite]' : 'motion-safe:transition-[width] motion-safe:duration-[250ms] motion-safe:ease-[cubic-bezier(0.2,0.8,0.2,1)]'}`}
              style={{ left: indeterminate ? `${50 - RUN.length * 50}%` : 0, width: `${(indeterminate ? RUN.length : fraction) * 100}%`, background: color ?? glassTokens.light.accent }}
            />
          </span>
        )}
      </ProgressTrack>
    </ProgressControl>
  )
}

export default Progress
