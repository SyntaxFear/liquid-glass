'use client'

import { createElement, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react'

import type { GlassViewHandle, GlassViewSpec, GlassViewStats } from './runtime'

/**
 * The canvas of a control, in a box as large as the control. It is larger than that: the shadow and a
 * swell need the room, and a page counts a box that stands out of another into its own width. On a
 * phone it could then be dragged sideways for a switch at the end of its row. Contained, what stands
 * out is painted there and counts for nothing. (GlassCanvas of glass-layer.tsx is the same for the
 * engine's glass, which not every control brings along.)
 * `--glass-dark` is there where the page's own `dark:` holds: how the renderer learns of dark by the system (themeOf).
 * Its width is said here: a page's own `canvas { max-width: 100% }` would squeeze it.
 */
export function ControlCanvas(props: ComponentProps<'canvas'>) {
  return createElement('glass-canvas', { 'aria-hidden': 'true', className: 'dark:[--glass-dark:1]', style: { position: 'absolute', inset: 0, contain: 'layout size', pointerEvents: 'none' } }, createElement('canvas', { ...props, style: { maxWidth: 'none', ...props.style } }))
}

const never = () => () => {}

/**
 * Registers a canvas with the shared glass renderer. The spec is read fresh every
 * frame, so callers keep animation state in refs and simply return a new spec.
 *
 * `failed`: the glass cannot be drawn (no WebGL2, its context was lost and has not come back, or
 * the system's own colours are forced on the page). The control then hides its canvas and shows a plain CSS look in its place.
 */
export function useGlassCanvas(spec: GlassViewSpec) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const specRef = useRef(spec)
  specRef.current = spec
  const handle = useRef<GlassViewHandle | null>(null)
  const [failed, setFailed] = useState(false)
  // (A page from a server is read before the renderer is there: until it has drawn, the plain CSS look stands in its place.)
  const written = useSyncExternalStore(never, () => false, () => true)
  const [waits, setWaits] = useState(written)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      setWaits(false)
      return
    }
    // (A canvas would keep its own colours where the system has its few: a high contrast theme.)
    if (matchMedia('(forced-colors: active)').matches) return setFailed(true)
    let disposed = false
    // The renderer loads lazily: it is the control's own chunk, fetched when one is on the page.
    import('./runtime')
      .then(({ getGlassRuntime }) => getGlassRuntime())
      // (Gone by now: no view is made. StrictMode comes twice with the same canvas, and the first of the two may
      // get here last: to make its view would wipe what the second has drawn.)
      .then((runtime) => (disposed ? null : runtime.createView(canvas, () => specRef.current, (gone) => !disposed && setFailed(gone))))
      .then((view) => {
        if (disposed) view?.dispose()
        else {
          handle.current = view
          requestAnimationFrame(() => requestAnimationFrame(() => disposed || setWaits(false)))
        }
      })
      .catch((error) => {
        console.warn('Liquid glass renderer unavailable', error)
        if (!disposed) setFailed(true)
      })
    return () => {
      disposed = true
      handle.current?.dispose()
      handle.current = null
    }
  }, [])

  // Any React render (new props, theme, size) repaints once.
  useEffect(() => {
    handle.current?.invalidate()
  })

  const invalidate = useCallback(() => handle.current?.invalidate(), [])
  /** Running totals of GPU passes for this canvas (zero until the renderer is up). */
  const stats = useCallback((): GlassViewStats => handle.current?.stats() ?? { renders: 0, ms: 0 }, [])
  return { canvasRef, invalidate, stats, failed: failed || waits }
}
