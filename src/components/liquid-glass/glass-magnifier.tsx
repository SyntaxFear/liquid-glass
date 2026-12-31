'use client'

// GlassMagnifier — a round lens of clear glass over a picture, that shows what is under it larger.
//
//   <GlassMagnifier className="aspect-[3/2]">
//     <img src="/map.jpg" alt="The old town, seen from above" />
//   </GlassMagnifier>
//
// Point at it and the lens is there. A finger that rests on it, or goes to the side, brings the lens above
// itself; one that goes up or down at once scrolls the page. A tap puts the lens down and a tap takes it
// away. In it is a picture, or anything else that is only looked at: bring a ratio (`aspect-*`), or leave
// its height to what is in it. A picture is drawn in the lens from the file itself, so one that is larger
// than its place on the page is sharp there; `detail` is the address of a larger one, fetched when it is wanted.
// `rest` is where the lens lies while nobody uses it. `live` is for what moves by itself under it: a video.
//
// The lens is a view of the engine's, as Compare Slider's is: flat in the middle and bent at the rim.
// Under reduced motion it comes and goes by its opacity. Without WebGL2, and over a picture from another
// address that may not be read (CORS), it is a round window on a copy of what is under it.
// COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react'

import { drawDom } from './dom-snapshot'
import { SPRINGS, clamp, getGlassEngine, lerp, rgbCss, stepSpring, surfaceColorOf, type GlassView, type Rgb, type Spring } from './engine'
import { GlassStyles } from './glass-layer'
import { zoomOf } from './controls/shared'
import { fills, still } from './glass-parts'

export type GlassMagnifierProps = {
  /** A picture, or anything that is only looked at. */
  children: ReactNode
  /** How many times larger, from 1 to 8. Default 2. */
  zoom?: number
  /** The lens: 96, 144 or 200 px across, and never more than most of the picture. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** Where the lens lies while nobody uses it, in hundredths from the left and from the top. Without it there is none until it is wanted. */
  rest?: { x: number; y: number }
  /** The address of a larger picture of the same shape, for the lens alone. It is fetched when the lens first comes. */
  detail?: string
  /** What moves under the lens moves in it too: for a video. It is then drawn on every frame. Default false. */
  live?: boolean
  /** What a screen reader calls the button that brings the lens. Write it in the page's language. Default `Magnify`. */
  label?: string
  /** No lens. Default false. */
  disabled?: boolean
  /** On the whole of it: its shape (`aspect-video`, `h-80`) and its corners (`rounded-3xl` by default). */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** Half of the lens (px), how much of the shorter side it may take, and half of its canvas in halves of the lens: the shadow grows with it. */
const HALF = { sm: 48, md: 72, lg: 100 }
const MOST = 0.42
const ROOM = 2.25
/** How small it is as it comes. */
const SMALL = 0.7
/** Flat glass with a round rim: how wide the rim is (a share of the lens's half) and how far it bends; Compare Slider's colours and line of light. */
const GLASS = { rim: 0.3, bend: 0.5, split: 0.14, shine: 1, blurEdge: 0.6 }
/** A finger that has been still for so long (ms) wants the lens, and so does one that has gone so far (px) to the side. */
const HOLD = 200
const SIDEWAYS = 6
/** How far the lens stands off a finger (px, rim to finger). */
const OFF = 28
/** The arrow keys go by this share of what the lens shows, and by four times that with Shift. */
const STEP = 0.25

type Point = { x: number; y: number }
type Rules = { zoom: number; half: number; live: boolean; rest?: Point; detail?: string }
/** The larger picture of `detail`, and whether it has come. */
type Fine = { src: string; image: HTMLImageElement; ready: boolean }
/** Who has the lens: a pointer over it, a finger on it, or nobody, and it was put there. */
type Use = 'over' | 'finger' | 'put' | null

const percent = (n: number) => clamp(Number.isFinite(n) ? n / 100 : 0.5)

function createLens(root: HTMLElement, content: HTMLElement, handle: HTMLElement, canvas: HTMLCanvasElement, plain: HTMLElement, rules: () => Rules) {
  const engine = getGlassEngine()
  const ctx = canvas.getContext('2d')
  /** What it shows, from the left and from the top (0–1). */
  const at = { x: { x: 0.5, v: 0 } as Spring, y: { x: 0.5, v: 0 } as Spring }
  const goal = { x: 0.5, y: 0.5 }
  /** How far the lens stands from that (px): off a finger. */
  const off = { x: { x: 0, v: 0 } as Spring, y: { x: 0, v: 0 } as Spring }
  const away = { x: 0, y: 0 }
  /** How far it is there (0–1). */
  const here: Spring = { x: 0, v: 0 }
  let on = false
  let finger = false
  /** It has come up with the hand, and stays on it. */
  let caught = false
  let pace: { omega: number; zeta: number } = SPRINGS.drag
  let size = { w: 0, h: 0 }
  let ground: Rgb = [0, 0, 0]
  let release: (() => void) | null = null
  let started = false
  let seen = false
  let gone = false
  /** A picture that may not be read: the lens is a window on a copy. */
  let blocked = false
  let copy: HTMLElement | null = null
  let fine = null as Fine | null

  const half = () => Math.max(1, Math.min(rules().half, Math.min(size.w, size.h) * MOST))
  const radius = () => half() * (still() ? 1 : lerp(SMALL, 1, clamp(here.x, 0, 1.2)))
  // (It is clear glass as it comes down, and magnifies as it lands.)
  const zoom = () => lerp(1, clamp(rules().zoom || 1, 1, 8), clamp(here.x, 0, 1.1))
  /** Where the lens is and what is in its middle (px). */
  const place = () => {
    const x = clamp(at.x.x) * size.w
    const y = clamp(at.y.x) * size.h
    const free = { x: x + off.x.x, y: y + off.y.x }
    // (Beside its finger the lens is all in the picture, and shows nothing past its edge.)
    const part = clamp(Math.hypot(off.x.x, off.y.x) / 24)
    const see = half() / zoom()
    return { ...free, seeX: lerp(x, clamp(x, Math.min(see, size.w / 2), Math.max(size.w - see, size.w / 2)), part), seeY: lerp(y, clamp(y, Math.min(see, size.h / 2), Math.max(size.h - see, size.h / 2)), part) }
  }

  const write = (transition = '') => {
    const { x, y, seeX, seeY } = place()
    const shown = clamp(here.x * 1.4)
    handle.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`
    handle.style.opacity = shown.toFixed(3)
    handle.style.transition = transition
    if (copy) {
      const [r, z] = [half(), zoom()]
      Object.assign(plain.style, { width: `${2 * r}px`, height: `${2 * r}px`, left: `${-r}px`, top: `${-r}px`, scale: (radius() / r).toFixed(4) })
      Object.assign(copy.style, { width: `${size.w}px`, height: `${size.h}px`, transform: `translate(${(r - seeX * z).toFixed(2)}px, ${(r - seeY * z).toFixed(2)}px) scale(${z.toFixed(4)})` })
    }
    if (view) {
      view.visible = seen && shown > 0 && !blocked
      view.repaint = true
    }
  }
  const step = (dt: number) => {
    const by = Math.min(dt, 1 / 30)
    let moving = stepSpring(here, on ? 1 : 0, SPRINGS.press, by)
    // (Gone is gone: it does not swing back out of nothing.)
    if (!on && here.x <= 0.002) {
      Object.assign(here, { x: 0, v: 0 })
      moving = false
    }
    for (const axis of ['x', 'y'] as const) {
      if (caught) Object.assign(at[axis], { x: goal[axis], v: 0 })
      else moving = stepSpring(at[axis], goal[axis], pace, by) || moving
      moving = stepSpring(off[axis], away[axis], SPRINGS.drag, by) || moving
    }
    if (!caught && (on || here.x > 0) && Math.hypot((at.x.x - goal.x) * size.w, (at.y.x - goal.y) * size.h) < 1) caught = true
    write()
    if (!moving) release = null
    return moving
  }
  const land = (transition = '') => {
    release?.()
    release = null
    Object.assign(here, { x: on ? 1 : 0, v: 0 })
    for (const axis of ['x', 'y'] as const) {
      Object.assign(at[axis], { x: goal[axis], v: 0 })
      Object.assign(off[axis], { x: away[axis], v: 0 })
    }
    write(transition)
    engine?.wake()
  }
  const go = () => {
    if (!size.w) return
    if (engine && !still()) release ??= engine.drive(step)
    else if (engine || !on) land(started ? 'opacity .15s ease' : '')
    else land()
  }

  /** The lens stands above a finger, and beside it where there is no room above: on the side it is on, until there is none there. */
  let side = 0
  const standOff = () => {
    if (!finger || !size.w) return void Object.assign(away, { x: 0, y: 0 })
    const r = half()
    const far = r + OFF
    const [x, y] = [goal.x * size.w, goal.y * size.h]
    const top = Math.max(r, y - far)
    const dy = Math.min(far, Math.abs(y - top))
    const dx = Math.sqrt(far * far - dy * dy)
    side ||= x > size.w / 2 ? -1 : 1
    if (x + side * dx < r || x + side * dx > size.w - r) side = x > size.w / 2 ? -1 : 1
    const left = clamp(x + side * dx, Math.min(r, size.w / 2), Math.max(size.w - r, size.w / 2))
    Object.assign(away, { x: left - x, y: clamp(top, Math.min(r, size.h / 2), Math.max(size.h - r, size.h / 2)) - y })
  }

  // ── The glass ──
  const view: GlassView | null = engine && ctx && {
    canvas,
    ctx,
    dirty: true,
    visible: false,
    step: () => rules().live && !!view?.visible,
    lens: (refresh) => {
      if (refresh) {
        const [r, g, b] = engine.resolveColor(surfaceColorOf(root))
        ground = [r, g, b]
      }
      if (!size.w || here.x <= 0 || blocked) return null
      const r = radius()
      const z = zoom()
      const reach = half() * ROOM
      const box = root.getBoundingClientRect()
      // (How much larger the page around it makes it.)
      const by = zoomOf(root)
      const [boxX, boxY] = [box.left + root.clientLeft * by, box.top + root.clientTop * by]
      const { x, y, seeX, seeY } = place()
      return {
        left: -reach,
        top: -reach,
        width: 2 * reach,
        height: 2 * reach,
        unit: (2 * r) / 120,
        cx: reach,
        cy: reach,
        hx: r,
        hy: r,
        radius: 999,
        bodyX: 0,
        bevel: 50,
        shadow: 0.22,
        shadowSoftness: 30,
        shadowOffset: 14,
        strength: 1,
        color: [1, 1, 1],
        surface: ground,
        edgeClear: 0,
        cursorLight: true,
        refraction: {
          // What lies under it, larger: painted at that size, and not a small picture pulled up.
          paint: (back) => {
            back.fillStyle = rgbCss(ground)
            back.fillRect(0, 0, 2 * reach, 2 * reach)
            const origin = { left: boxX + (seeX - reach / z) * by, top: boxY + (seeY - reach / z) * by }
            back.save()
            back.scale(z / by, z / by)
            const options = { origin, region: { ...origin, right: origin.left + ((2 * reach) / z) * by, bottom: origin.top + ((2 * reach) / z) * by }, onStale: poke }
            // (On a card: words with nothing of their own behind them lie on its glass.)
            const card = root.closest('[data-glass-host]')
            if (card) drawDom(back, card, { ...options, skip: (el) => el === root })
            drawDom(back, content, options)
            if (fine?.ready) {
              const { naturalWidth: w, naturalHeight: h } = fine.image
              const k = Math.max(size.w / w, size.h / h) * by
              back.drawImage(fine.image, boxX - origin.left + (size.w * by - w * k) / 2, boxY - origin.top + (size.h * by - h * k) / 2, w * k, h * k)
            }
            back.restore()
          },
          refract: 0,
          magnify: 0,
          dispersion: 0,
          blurCenter: 0,
          blurEdge: GLASS.blurEdge,
          frost: 0,
          bezel: { depth: r * GLASS.rim, bend: r * GLASS.rim * GLASS.bend, split: GLASS.split, shine: GLASS.shine },
        },
        screenX: boxX + x * by,
        screenY: boxY + y * by,
      }
    },
    drawn: () => void (handle.dataset.glassReady = ''),
    lost: () => void delete handle.dataset.glassReady,
  }
  const poke = () => {
    if (view) view.dirty = true
    engine?.wake()
  }

  // ── The window: without WebGL2, and over what may not be read ──
  const mirror = () => {
    if (view && !blocked) return
    delete handle.dataset.glassReady
    copy = content.cloneNode(true) as HTMLElement
    copy.inert = true
    copy.className = `${content.className} absolute! top-0 left-0 max-w-none origin-top-left`
    for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id')
    // (React writes `muted` on the element alone: a copy of a film would be heard.)
    for (const film of copy.querySelectorAll<HTMLMediaElement>('video,audio')) film.muted = true
    const picture = copy.querySelector('img')
    if (fine?.ready && picture) {
      picture.removeAttribute('srcset')
      picture.src = fine.image.src
    }
    plain.replaceChildren(copy)
    write()
  }
  const asked = new Map<string, boolean>()
  /** Pictures from another address: may they be read? They are asked for once more, as the glass itself does. */
  const check = () => {
    if (!view) return
    const other = [...content.querySelectorAll('img')].map((image) => image.currentSrc || image.src).filter((src) => /^https?:/.test(src) && new URL(src).origin !== location.origin)
    const settle = () => {
      const now = other.some((src) => asked.get(src) === false)
      if (now === blocked) return
      blocked = now
      if (blocked) mirror()
      else plain.replaceChildren()
      if (!blocked) copy = null
      poke()
      go()
    }
    for (const src of other) {
      if (asked.has(src)) continue
      asked.set(src, true)
      const probe = new Image()
      probe.crossOrigin = 'anonymous'
      probe.onerror = () => {
        asked.set(src, false)
        if (!gone) settle()
      }
      probe.src = src
    }
    settle()
  }
  const fetchFine = () => {
    const { detail } = rules()
    if (fine?.src === detail || (!fine && !detail)) return
    fine = null
    if (!detail) return changedNow()
    // (The window has another picture under it by now: not the larger one of the last.)
    mirror()
    const image = new Image()
    const mine: Fine = { src: detail, image, ready: false }
    fine = mine
    if (view && !blocked) image.crossOrigin = 'anonymous'
    image.onload = () => {
      if (gone || fine !== mine || !image.naturalWidth) return
      mine.ready = true
      changedNow()
    }
    image.src = detail
  }

  // ── What it follows ──
  const measure = () => {
    size = { w: root.clientWidth, h: root.clientHeight }
    if (!size.w || !size.h) return
    standOff()
    if (!started) {
      started = true
      land()
    } else if (release) write()
    else land()
    poke()
  }
  function changedNow() {
    check()
    mirror()
    poke()
  }
  const resized = new ResizeObserver(measure)
  resized.observe(root)
  const changed = new MutationObserver(changedNow)
  changed.observe(content, { subtree: true, childList: true, characterData: true, attributes: true })
  content.addEventListener('load', changedNow, true)
  const inSight = new IntersectionObserver((entries) => {
    seen = entries[entries.length - 1].isIntersecting
    if (seen && on) fetchFine()
    write()
    engine?.wake()
  })
  inSight.observe(root)
  if (view) engine?.add(view)
  check()
  mirror()
  measure()

  return {
    /** The lens is over this place (0–1 each way), for a hand (`by`), or because it was put there. */
    show: (to: Point, by: Use) => {
      const first = !on && here.x < 0.05
      const same = finger === (by === 'finger')
      on = true
      finger = by === 'finger'
      if (!finger || !same) side = 0
      Object.assign(goal, { x: clamp(to.x), y: clamp(to.y) })
      standOff()
      pace = SPRINGS.drag
      if (first) {
        caught = true
        for (const axis of ['x', 'y'] as const) Object.assign(off[axis], { x: away[axis], v: 0 })
      } else if (by === 'put') caught = false
      if (seen) fetchFine()
      go()
    },
    /** Nobody uses it any more: it goes to where it rests, or away. */
    leave: () => {
      const { rest } = rules()
      finger = false
      side = 0
      on = !!rest
      if (rest) {
        const first = here.x < 0.05
        Object.assign(goal, { x: percent(rest.x), y: percent(rest.y) })
        standOff()
        caught = first
        pace = SPRINGS.slide
        if (seen) fetchFine()
      }
      go()
    },
    /** Between two uses it comes up with the hand, and is not thrown to it. */
    meet: () => void (caught = here.x < 0.05),
    at: () => ({ ...goal }),
    /** What the lens shows, half of it (0–1 of each side): how far a key goes. */
    reach: () => ({ x: half() / clamp(rules().zoom || 1, 1, 8) / Math.max(1, size.w), y: half() / clamp(rules().zoom || 1, 1, 8) / Math.max(1, size.h) }),
    changed: () => {
      if (on && seen) fetchFine()
      measure()
    },
    destroy: () => {
      gone = true
      release?.()
      release = null
      resized.disconnect()
      changed.disconnect()
      inSight.disconnect()
      content.removeEventListener('load', changedNow, true)
      if (view) engine?.remove(view)
      delete handle.dataset.glassReady
      plain.replaceChildren()
    },
  }
}

/** A picture fills the frame; anything else has the whole of it as its box. */
const FILL = 'pointer-events-none min-w-0 [&>img]:block [&>img]:size-full [&>img]:object-cover [&>picture>img]:block [&>picture>img]:size-full [&>picture>img]:object-cover [&>video]:block [&>video]:size-full [&>video]:object-cover'

type Finger = { id: number; x: number; y: number; held: boolean; timer: number }

export function GlassMagnifier({ children, zoom = 2, size = 'md', rest, detail, live = false, label = 'Magnify', disabled = false, className = '', onPointerMove, onPointerLeave, onPointerDown, onPointerUp, onPointerCancel, ...others }: GlassMagnifierProps) {
  const root = useRef<HTMLDivElement>(null)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const theirs = others.ref
  const hold = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof theirs === 'function') return theirs(el)
      if (theirs) theirs.current = el
    },
    [theirs],
  )
  const content = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const handle = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const plain = useRef<HTMLSpanElement>(null)
  const lens = useRef<ReturnType<typeof createLens>>(null)
  const rules = useRef<Rules>(null as unknown as Rules)
  rules.current = { zoom, half: HALF[size] ?? HALF.md, live, rest, detail }
  const [use, setUse] = useState<Use>(null)
  const now = useRef<Use>(null)
  const finger = useRef<Finger | null>(null)
  /** Escape has taken it from a pointer that is still over it; a press that was a finger's is no tap. */
  const [sent, spent] = [useRef(false), useRef(false)]

  useLayoutEffect(() => {
    if (!root.current || !content.current || !handle.current || !canvas.current || !plain.current) return
    const made = createLens(root.current, content.current, handle.current, canvas.current, plain.current, () => rules.current)
    lens.current = made
    made.leave()
    return () => {
      made.destroy()
      lens.current = null
      now.current = null
    }
  }, [])
  const isOff = () => !!button.current?.matches(':disabled')
  const show = (to: Point, by: Exclude<Use, null>) => {
    if (now.current !== by) {
      lens.current?.meet()
      setUse((now.current = by))
    }
    lens.current?.show(to, by)
  }
  const leave = () => {
    clearTimeout(finger.current?.timer)
    finger.current = null
    if (!now.current) return
    setUse((now.current = null))
    lens.current?.leave()
  }
  const latest = useRef(leave)
  latest.current = leave
  // (What it takes may change while nobody uses it, and while somebody does.)
  useEffect(() => {
    if (!now.current) lens.current?.leave()
  }, [rest?.x, rest?.y, !rest])
  useEffect(() => lens.current?.changed(), [zoom, size, live, detail])
  useEffect(() => {
    if (disabled) latest.current()
  }, [disabled])
  useEffect(() => () => clearTimeout(finger.current?.timer), [])

  // While it is held the page stands still; before that the finger may mean the page. (React's own listener could not stop it.)
  useEffect(() => {
    const frame = root.current
    const stop = (event: TouchEvent) => {
      if (finger.current?.held && event.cancelable) event.preventDefault()
    }
    frame?.addEventListener('touchmove', stop, { passive: false })
    return () => frame?.removeEventListener('touchmove', stop)
  }, [])
  // One that was put there goes with a press somewhere else, and any of them with Escape.
  useEffect(() => {
    if (!use) return
    const press = (event: Event) => {
      if (now.current === 'put' && !root.current?.contains(event.target as Node)) latest.current()
    }
    const key = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      // (A pointer that is only passing does not keep a dialog open.)
      if (now.current !== 'over') {
        event.preventDefault()
        event.stopPropagation()
      }
      sent.current = now.current === 'over'
      spent.current = now.current === 'finger'
      latest.current()
    }
    document.addEventListener('pointerdown', press, true)
    document.addEventListener('keydown', key, true)
    return () => {
      document.removeEventListener('pointerdown', press, true)
      document.removeEventListener('keydown', key, true)
    }
  }, [use])

  const point = (event: { clientX: number; clientY: number }) => {
    const el = root.current as HTMLElement
    const box = el.getBoundingClientRect()
    // (How much larger the page around it makes it.)
    const by = zoomOf(el as HTMLElement)
    return { x: (event.clientX - box.left - el.clientLeft * by) / Math.max(1, el.clientWidth * by), y: (event.clientY - box.top - el.clientTop * by) / Math.max(1, el.clientHeight * by) }
  }
  const down = (event: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event)
    if (finger.current) return
    spent.current = false
    if (event.pointerType === 'mouse' || isOff() || event.button !== 0) return
    const mine: Finger = { id: event.pointerId, x: event.clientX, y: event.clientY, held: false, timer: 0 }
    finger.current = mine
    const at = point(event)
    mine.timer = window.setTimeout(() => {
      if (isOff()) return leave()
      mine.held = true
      show(at, 'finger')
    }, HOLD)
  }
  const move = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (isOff()) return leave()
    const f = finger.current
    if (f) {
      if (event.pointerId !== f.id) return
      if (!f.held) {
        const [dx, dy] = [Math.abs(event.clientX - f.x), Math.abs(event.clientY - f.y)]
        // (Up or down at once: it means the page.)
        if (dy > SIDEWAYS && dy >= dx) return leave()
        if (dx < SIDEWAYS) return
        clearTimeout(f.timer)
        f.held = true
      }
      return show(point(event), 'finger')
    }
    if (event.pointerType === 'touch' || event.buttons || sent.current) return
    show(point(event), 'over')
  }
  const up = (event: PointerEvent<HTMLDivElement>) => {
    ;(event.type === 'pointerup' ? onPointerUp : onPointerCancel)?.(event)
    const f = finger.current
    if (!f || event.pointerId !== f.id) return
    spent.current ||= f.held
    if (f.held) return leave()
    clearTimeout(f.timer)
    finger.current = null
  }
  const out = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event)
    sent.current = false
    if (now.current === 'over') leave()
  }
  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    // (Safari gives a button no focus of itself, and without it the lens would not hear of its end.)
    event.currentTarget.focus({ preventScroll: true })
    if (spent.current && event.detail) return void (spent.current = false)
    if (now.current === 'put') return leave()
    // (A mouse has it already.)
    if (now.current === 'over' && event.detail) return
    sent.current = false
    const inside = event.detail > 0 && (event.clientX || event.clientY)
    show(inside ? point(event) : now.current || rest ? (lens.current?.at() ?? { x: 0.5, y: 0.5 }) : { x: 0.5, y: 0.5 }, 'put')
  }
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (now.current !== 'put' || event.ctrlKey || event.metaKey || event.altKey) return
    const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key]
    const from = lens.current
    if (!way || !from) return
    event.preventDefault()
    event.stopPropagation()
    const [at, reach, by] = [from.at(), from.reach(), 2 * STEP * (event.shiftKey ? 4 : 1)]
    show({ x: at.x + way[0] * reach.x * by, y: at.y + way[1] * reach.y * by }, 'put')
  }

  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-3xl'
  return (
    <div
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      {...others}
      ref={hold}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerLeave={out}
      className={`not-prose group/magnifier [:where(&)]:relative isolate grid ${fills(className)} grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden outline-offset-2 outline-[#3291FF] select-none has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-solid ${corners} ${className}`}
    >
      <GlassStyles />
      <div ref={content} className={FILL}>
        {children}
      </div>
      {/* The lens, about its middle. */}
      <span ref={handle} aria-hidden className="pointer-events-none absolute top-0 left-0 z-10 size-0" style={{ opacity: 0 }}>
        <canvas ref={canvas} className="absolute max-w-none" style={{ width: 0, height: 0, maxWidth: 'none' }} />
        <span ref={plain} data-glass-fallback="" className="absolute overflow-hidden rounded-full border border-white/70 bg-(--glass-surface,transparent) shadow-[0_4px_16px_rgb(0_0_0/0.25)]" />
      </span>
      {/* kit-ok: the whole picture is the button, and has no look of its own */}
      <button
        ref={button}
        type="button"
        aria-label={label}
        aria-pressed={use === 'put'}
        disabled={disabled}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onBlur={() => now.current === 'put' && leave()}
        onContextMenu={(event) => finger.current && event.preventDefault()}
        className={`absolute inset-0 z-20 size-full touch-pan-y outline-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] disabled:cursor-default ${use === 'over' ? 'cursor-none' : 'cursor-zoom-in'}`}
      />
    </div>
  )
}

export default GlassMagnifier
