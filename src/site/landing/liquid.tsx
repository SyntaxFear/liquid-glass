import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react'

import { cn } from '@/lib/utils'

import { useTheme } from '../theme'
import { colours, createLiquid, css, type Home, type Mood, type Shape } from './liquid'

// The liquid in the page: one canvas behind a stage, and in it the places (`LiquidHome`) the body
// belongs to. It stands in the one nearest to the middle of the screen and flows from one to the
// next as the page is scrolled. How it looks is one thing for the whole page (`useMood`).

export const FIRST: Mood = { shape: 'one', hue: 262, wild: 0.18 }
let mood = FIRST
const listeners = new Set<() => void>()
const heard = (listener: () => void) => (listeners.add(listener), () => void listeners.delete(listener))
export const setMood = (change: Partial<Mood>) => {
  mood = { ...mood, ...change }
  listeners.forEach((tell) => tell())
}
/** One thing of it: what reads only the hue is not rendered for the shape. */
export const useMood = <K extends keyof Mood>(what: K) => useSyncExternalStore(heard, () => mood[what], () => FIRST[what])
/** All of it, just now, for what is drawn and not rendered. */
export const moodNow = () => mood
const splashes = new Set<() => void>()
/** Every body on the screen splashes. */
export const splash = () => splashes.forEach((go) => go())

/** Where the body belongs: as large as this box allows. `shape`: its own, or the visitor's. It can be taken there. */
export function LiquidHome({ shape, className, ...rest }: { shape?: Shape } & ComponentProps<'div'>) {
  const hue = useMood('hue')
  const [, blue, , pink, light] = colours(hue).map(css)
  return (
    <div data-liquid={shape ?? 'mood'} aria-hidden className={cn('grid touch-pan-y place-items-center select-none', className)} {...rest}>
      {/* (Without WebGL2: a still ball of the same colours.) */}
      <span className="hidden aspect-square h-[78%] max-w-[78%] rounded-full in-data-flat:block" style={{ background: `radial-gradient(circle at 32% 24%, white, ${light} 18%, ${pink} 48%, ${blue})` }} />
    </div>
  )
}

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The canvas behind a stage: the first child of a `relative` box that holds the homes. Whatever is
 * glass over it is told to look again, as often as the machine has time for (`glass`).
 */
export function Liquid({ className, dark, glass = false, drive }: { className?: string; /** Its ground is dark whatever the page's theme. */ dark?: boolean; glass?: boolean; /** Read on every frame: how much larger, and how much livelier, it is right now. */ drive?: () => { size?: number; wild?: number } }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [theme] = useTheme()
  const night = dark ?? theme === 'dark'
  const now = useRef({ night, drive })
  now.current = { night, drive }
  const redraw = useRef<() => void>(() => {})
  const [flat, setFlat] = useState(false)

  useEffect(() => {
    const el = canvas.current!
    const stage = el.parentElement!.parentElement!
    // (Made as it comes near, not all with the page: a shader takes a phone a while to put together.)
    let end: (() => void) | undefined
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        end = start(el, stage)
      },
      { rootMargin: '60%' },
    )
    near.observe(el)
    return () => {
      near.disconnect()
      end?.()
    }
  }, [glass])
  useEffect(() => void redraw.current(), [night])

  const start = (el: HTMLCanvasElement, stage: HTMLElement) => {
    const liquid = createLiquid(el)
    const none = () => {
      cancelAnimationFrame(raf)
      setFlat(true)
      stage.dataset.flat = ''
    }
    let raf = 0
    if (!liquid) {
      none()
      return () => void delete stage.dataset.flat
    }
    const coarse = matchMedia('(pointer: coarse)').matches
    // (A phone has three pixels to a px, and a body this soft shows no more of them than one and a half.)
    if (coarse) liquid.sharp = 1.5
    const homes = [...stage.querySelectorAll<HTMLElement>('[data-liquid]')]
    let last: { el: HTMLElement; top: number } | undefined
    /** Where the body belongs just now, in the canvas's own px. */
    const home = (): Home => {
      const box = el.getBoundingClientRect()
      const all = homes.map((h) => ({ h, r: h.getBoundingClientRect() })).filter(({ r }) => r.width)
      const middle = innerHeight / 2
      const off = ({ r }: { r: DOMRect }) => Math.abs((r.top + r.bottom) / 2 - middle)
      const { h, r } = all.reduce((a, b) => (off(b) < off(a) ? b : a))
      const top = r.top - box.top
      if (last?.el === h && top !== last.top) liquid.carry(top - last.top)
      last = { el: h, top }
      const more = now.current.drive?.().size ?? 1
      return { x: r.left - box.left + r.width / 2, y: top + r.height / 2, r: (Math.min(r.width, r.height) / 2) * more, shape: h.dataset.liquid === 'mood' ? mood.shape : (h.dataset.liquid as Shape) }
    }
    const set = () => ({ ...mood, wild: Math.min(1, mood.wild + (now.current.drive?.().wild ?? 0)) })

    let [before, seen, count, slow, usual] = [0, false, 0, 0, 16]
    /** How long a frame took before it was given fewer pixels, and how many it had; 0: it does not help here, so it is left alone. */
    let [was, had, tries] = [0, 0, true]
    const drawn = { x: 0, y: 0 }
    let held: { id: number; x: number; y: number; at: number } | null = null
    const frame = (at: number) => {
      raf = requestAnimationFrame(frame)
      const took = at - before
      const to = home()
      // Sixty times a second is enough for it on a screen that shows twice that, unless it has to go along with a scroll or a hand.
      if (took < 12 && !held && to.y === drawn.y && to.x === drawn.x) return
      before = at
      drawn.x = to.x
      drawn.y = to.y
      // (A stage may still show a strip of itself when its body has long gone out of sight.)
      const top = el.getBoundingClientRect().top + to.y
      if (top + to.r * 2.2 < 0 || top - to.r * 2.2 > innerHeight) return
      if (!liquid.step(Math.min(took, 100) / 1000, to, set(), now.current.night)) {
        if (liquid.failed) none()
        return
      }
      el.style.opacity = '1'
      // A machine that cannot keep up gets fewer pixels, not fewer frames: the body is soft enough for it.
      if (took < 120) usual += (took - usual) * 0.08
      slow = usual > 21 ? slow + 1 : 0
      if (slow > 40 && tries) {
        slow = 0
        if (was && usual > was * 0.9) {
          // (Fewer did not help: a phone that saves its battery shows thirty a second whatever is drawn.)
          liquid.sharp = had
          tries = false
        } else if (liquid.sharp > 0.8) {
          ;[was, had] = [usual, was ? had : liquid.sharp]
          liquid.sharp = Math.max(0.8, Math.min(liquid.sharp, devicePixelRatio) * 0.75)
        } else tries = false
      }
      if (glass && ++count % (usual > 21 ? 8 : coarse ? 3 : 2) === 0 && under(to, el)) stage.dispatchEvent(new Event('scroll'))
    }
    /** Whether any glass lies over the body: only then has it something new to show. */
    const under = (to: Home, on: HTMLElement) => {
      const box = on.getBoundingClientRect()
      const far = to.r * 1.35
      const [x, y] = [box.left + to.x, box.top + to.y]
      return [...stage.querySelectorAll('[data-glass-host]')].some((host) => {
        const r = host.getBoundingClientRect()
        return r.right > x - far && r.left < x + far && r.bottom > y - far && r.top < y + far && r.bottom > 0 && r.top < innerHeight
      })
    }
    const rest = () => {
      if (!liquid.rest(home(), set(), now.current.night)) {
        if (liquid.failed) none()
        else raf = requestAnimationFrame(rest)
        return
      }
      el.style.opacity = '1'
      if (glass) stage.dispatchEvent(new Event('scroll'))
    }
    const quiet = matchMedia('(prefers-reduced-motion: reduce)')
    const run = () => {
      cancelAnimationFrame(raf)
      raf = 0
      if (!seen || document.hidden) return
      if (quiet.matches) return rest()
      before = performance.now()
      raf = requestAnimationFrame(frame)
    }
    redraw.current = () => seen && quiet.matches && (cancelAnimationFrame(raf), rest())
    const io = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting
      run()
    })
    io.observe(el)
    const size = new ResizeObserver(() => redraw.current())
    size.observe(el)
    const onScroll = (event: Event) => event.target === document && redraw.current()
    document.addEventListener('visibilitychange', run)
    document.addEventListener('scroll', onScroll, { passive: true })
    quiet.addEventListener('change', run)
    const tell = () => redraw.current()
    listeners.add(tell)
    const go = () => seen && !quiet.matches && liquid.splash()
    splashes.add(go)

    // The hand: near it, a drop comes to it; taken, it is pulled out of the body; a tap splashes.
    const place = (event: PointerEvent) => {
      const box = el.getBoundingClientRect()
      return { x: event.clientX - box.left, y: event.clientY - box.top }
    }
    const move = (event: PointerEvent) => {
      if (held ? event.pointerId !== held.id : event.pointerType !== 'mouse') return
      const at = place(event)
      liquid.point(at, !!held)
      const on = (event.target as Element).closest?.('[data-liquid]') as HTMLElement | null
      if (on && !held) on.style.cursor = liquid.hits(at.x, at.y) ? 'grab' : ''
    }
    const down = (event: PointerEvent) => {
      const on = (event.target as Element).closest('[data-liquid]') as HTMLElement | null
      const at = place(event)
      if (!on || event.button || held || !liquid.hits(at.x, at.y)) return
      held = { id: event.pointerId, ...at, at: event.timeStamp }
      on.setPointerCapture(event.pointerId)
      on.style.cursor = 'grabbing'
      liquid.point(at, true)
    }
    const up = (event: PointerEvent) => {
      if (event.pointerId !== held?.id) return
      const at = place(event)
      if (event.type === 'pointerup' && Math.hypot(at.x - held.x, at.y - held.y) < 6 && event.timeStamp - held.at < 400 && !quiet.matches) liquid.splash(at.x, at.y)
      held = null
      ;(event.target as HTMLElement).style.cursor = ''
      liquid.point(event.pointerType === 'mouse' ? at : null, false)
    }
    const gone = () => held || liquid.point(null, false)
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerdown', down)
    stage.addEventListener('pointerup', up)
    stage.addEventListener('pointercancel', up)
    stage.addEventListener('pointerleave', gone)
    return () => {
      delete stage.dataset.flat
      cancelAnimationFrame(raf)
      io.disconnect()
      size.disconnect()
      document.removeEventListener('visibilitychange', run)
      document.removeEventListener('scroll', onScroll)
      quiet.removeEventListener('change', run)
      listeners.delete(tell)
      splashes.delete(go)
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerdown', down)
      stage.removeEventListener('pointerup', up)
      stage.removeEventListener('pointercancel', up)
      stage.removeEventListener('pointerleave', gone)
    }
  }

  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      <canvas ref={canvas} data-liquid-canvas="" hidden={flat} className="block size-full opacity-0 transition-opacity duration-700" />
    </div>
  )
}
export { still }
