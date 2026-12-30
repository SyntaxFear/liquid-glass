'use client'

// GlassConfetti — a handful of bright paper thrown into the air, for something that went well.
//
//   <GlassConfetti active={sent}>                                // out of what is in it, once `active` turns true
//     <GlassButton onClick={send}>Send</GlassButton>
//   </GlassConfetti>
//   <GlassConfetti active={won} />                               // with nothing in it: from both lower corners of the window
//
//   onClick={(event) => void throwConfetti(event.currentTarget)} // the same from your own code
//
// The pieces fly up, are caught by the air, turn and flutter down, and are gone: nothing goes round for ever.
// They lie over everything, dialogs too, and no press lands on them. Use it for what is rare: a first sale, a goal
// that was reached. It says nothing to a screen reader, so say in words what went well.
//
// `throwConfetti` gives back a promise that says when it is over. GlassButton waits for one, hence the `void`.
//
// Not glass, no engine and nothing to install with it: one plain canvas for the whole page, there only while something
// is in the air. Under reduced motion a few pieces are simply there around it, and fade. COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useEffect, useRef, type HTMLAttributes, type ReactNode, type Ref } from 'react'

import { givesWay, inlineFit, isShown, still } from './glass-parts'

export type GlassConfettiOptions = {
  /** How many pieces, up to 300. Default 80. */
  count?: number
  /** How wide they are thrown, in degrees: 0 is one stream upwards, 180 goes to both sides. Default 70. */
  spread?: number
  /** Their colours, in any CSS colour but a variable. Default: the kit's blue, green, orange and red, and a purple and a pink. */
  colors?: readonly string[]
}

export type GlassConfettiProps = GlassConfettiOptions & {
  /** Throws once each time it turns true. (True from the start, it throws as it comes.) */
  active: boolean
  /** Runs when the last piece is gone. */
  onEnd?: () => void
  /** What they fly out of. Without it, they come from both lower corners of the window. */
  children?: ReactNode
  ref?: Ref<HTMLSpanElement>
  /** On the box around `children`: its place, its width. */
  className?: string
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'className'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** Progress Circle's four, and Chart's purple and pink. (Written out: it would bring both of them along.) */
const PAPER = ['#3291ff', '#34c759', '#ff8d28', '#ff383c', '#6d2ff1', '#fe1f9d']
/** The pieces: how long and wide in px, and how much of them is round (1: a disc). */
const SHAPES = [
  { w: 11, h: 7, round: 0.25 },
  { w: 8, h: 8, round: 1 },
  { w: 14, h: 4, round: 1 },
]
/** How they are thrown and how they fall (px, s): the slowest and the fastest, what pulls them down, and how the air holds them. */
const THROW = { slow: 380, fast: 1080, gravity: 1100, air: 2.2, sway: 26 }
/** From the corners they go as high as the window asks. */
const CORNER = { slow: 1.3, fast: 3.2, lean: 24 }
/** How long a piece is in the air, and how long it takes to go (s). */
const LIFE = { least: 2, most: 3.4, fade: 0.5 }
/** Without motion: where they would be by then, how long they are there, and how long they come and go (s). */
const STILL = { at: 0.45, stay: 1.2, fade: 0.15, share: 0.4 }
/** More than this many in the air at once are too many: the oldest go. */
const MOST = 900

type Piece = { x: number; y: number; vx: number; vy: number; w: number; h: number; round: number; colour: string; turn: number; spin: number; tilt: number; tumble: number; sway: number; age: number; life: number }
type Throw = { pieces: Piece[]; calm: boolean; done: () => void }

// ── The canvas ──────────────────────────────────────────────────────────────

let canvas: HTMLCanvasElement | null = null
let frame = 0
let before = 0
let throws: Throw[] = []

function move(piece: Piece, dt: number) {
  const held = Math.exp(-THROW.air * dt)
  piece.vx *= held
  piece.vy = piece.vy * held + THROW.gravity * dt * held
  piece.age += dt
  piece.sway += dt * 5
  // (They flutter once the throw is spent.)
  piece.x += (piece.vx + Math.sin(piece.sway) * THROW.sway * Math.min(1, piece.age)) * dt
  piece.y += piece.vy * dt
  piece.turn += piece.spin * dt
  piece.tilt += piece.tumble * dt
}

/** How much of it is seen: it is there at once, and goes at the end of its life. */
const seen = ({ age, life }: Piece, fade: number, comes = 0) => Math.max(0, Math.min(1, (life - age) / fade, comes ? age / comes : 1))

function draw(c: CanvasRenderingContext2D, piece: Piece, there: number) {
  // Paper that turns over: it gets narrow, and its back is a shade darker than its front.
  const face = Math.cos(piece.tilt)
  const [w, h] = [piece.w, Math.max(1, piece.h * Math.abs(face))]
  const cos = Math.cos(piece.turn)
  const sin = Math.sin(piece.turn)
  c.save()
  c.transform(cos, sin, -sin, cos, piece.x, piece.y)
  c.beginPath()
  c.roundRect(-w / 2, -h / 2, w, h, (Math.min(w, h) / 2) * piece.round)
  c.globalAlpha = there
  c.fillStyle = piece.colour
  c.fill()
  c.globalAlpha = there * (face > 0 ? 0.22 * face : -0.2 * face)
  c.fillStyle = face > 0 ? '#ffffff' : '#000000'
  c.fill()
  c.restore()
}

function fit() {
  if (!canvas) return
  const scale = Math.min(2, window.devicePixelRatio || 1)
  const [w, h] = [Math.round(window.innerWidth * scale), Math.round(window.innerHeight * scale)]
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h
  return scale
}

function close() {
  cancelAnimationFrame(frame)
  frame = before = 0
  canvas?.remove()
  canvas = null
  throws.splice(0).forEach(({ done }) => done())
}

// raf-ok: no glass moves here. A loop of its own, for the few seconds that something is in the air; the browser stops it in a hidden tab.
function step(time: number) {
  const c = canvas?.isConnected ? canvas.getContext('2d') : null
  // (A page that throws everything out of its body takes the canvas along.)
  if (!c) return close()
  const dt = before ? Math.min(0.05, (time - before) / 1000) : 0
  before = time
  const scale = fit()!
  c.setTransform(scale, 0, 0, scale, 0, 0)
  c.clearRect(0, 0, window.innerWidth, window.innerHeight)
  const over: Throw[] = []
  for (const one of throws) {
    for (const piece of one.pieces) {
      if (one.calm) piece.age += dt
      else move(piece, dt)
      draw(c, piece, one.calm ? seen(piece, STILL.fade, STILL.fade) : seen(piece, LIFE.fade))
    }
    one.pieces = one.pieces.filter((piece) => piece.age < piece.life && piece.y < window.innerHeight + 20)
    if (!one.pieces.length) over.push(one)
  }
  if (over.length === throws.length) return close()
  throws = throws.filter((one) => !over.includes(one))
  over.forEach(({ done }) => done())
  frame = requestAnimationFrame(step)
}

/** Over everything, by the browser's top layer; one that is asked for again comes to the top of it. */
function raise() {
  if (!canvas) {
    canvas = document.createElement('canvas')
    canvas.setAttribute('aria-hidden', 'true')
    canvas.dataset.glassConfetti = ''
    canvas.dataset.glassSkip = ''
    canvas.className = 'pointer-events-none fixed inset-0 z-[9999] m-0 size-full max-h-none max-w-none border-0 bg-transparent p-0 print:hidden'
    canvas.popover = 'manual'
    document.body.append(canvas)
  }
  if (!canvas.showPopover) return
  if (canvas.matches(':popover-open')) canvas.hidePopover()
  canvas.showPopover()
}

const between = (from: number, to: number) => from + Math.random() * (to - from)

/**
 * Throws a handful out of an element, or a point of the window (`{ x, y }`); without either, from both of its lower
 * corners. The promise settles when the last piece is gone. On the server it does nothing.
 */
export function throwConfetti(from?: Element | { x: number; y: number } | null, { count = 80, spread = 70, colors = PAPER }: GlassConfettiOptions = {}): Promise<void> {
  const many = Math.min(300, Math.max(0, Math.floor(count) || 0))
  if (typeof window === 'undefined' || !many) return Promise.resolve()
  const calm = still()
  const paper = colors.length ? colors : PAPER
  const wide = Math.min(180, Math.max(0, spread || 0))
  const box = from instanceof Element ? (isShown(from) ? from.getBoundingClientRect() : null) : from ? { left: from.x, top: from.y, width: 0, height: 0 } : null
  const pieces = Array.from({ length: calm ? Math.ceil(many * STILL.share) : many }, (_, i): Piece => {
    const shape = SHAPES[i % SHAPES.length]
    const size = between(0.8, 1.2)
    const right = i % 2 === 1
    // (Out of the whole width of what they come from, up from its middle.)
    const x = box ? Math.min(window.innerWidth, Math.max(0, box.left + box.width * between(0.2, 0.8))) : right ? window.innerWidth : 0
    const y = box ? Math.min(window.innerHeight, box.top + box.height / 2) : window.innerHeight
    const lean = box ? between(-wide / 2, wide / 2) : (right ? -1 : 1) * (CORNER.lean + between(-wide / 4, wide / 4))
    const speed = box ? between(THROW.slow, THROW.fast) : window.innerHeight * between(CORNER.slow, CORNER.fast)
    const way = (lean * Math.PI) / 180
    const piece: Piece = {
      x,
      y,
      vx: Math.sin(way) * speed,
      vy: -Math.cos(way) * speed,
      w: shape.w * size,
      h: shape.h * size,
      round: shape.round,
      colour: paper[Math.floor(i / SHAPES.length) % paper.length],
      turn: between(0, Math.PI * 2),
      spin: between(-5, 5),
      tilt: between(0, Math.PI * 2),
      tumble: between(4, 11),
      sway: between(0, Math.PI * 2),
      age: 0,
      life: between(LIFE.least, LIFE.most),
    }
    if (calm) {
      for (let t = 0; t < STILL.at; t += 0.05) move(piece, 0.05)
      Object.assign(piece, { age: 0, life: STILL.stay, x: Math.min(window.innerWidth - 12, Math.max(12, piece.x)), y: Math.min(window.innerHeight - 12, Math.max(12, piece.y)), tilt: 0 })
    }
    return piece
  })
  return new Promise((done) => {
    throws.push({ pieces, calm, done })
    let over = throws.reduce((sum, one) => sum + one.pieces.length, 0) - MOST
    for (const one of throws) if (over > 0) over -= one.pieces.splice(0, over).length
    raise()
    if (!frame) frame = requestAnimationFrame(step)
  })
}

export function GlassConfetti({ active, count, spread, colors, onEnd, children, className = '', ref, ...rest }: GlassConfettiProps) {
  const root = useRef<HTMLSpanElement>(null)
  const thrown = useRef(false)
  const latest = useRef({ count, spread, colors, onEnd })
  latest.current = { count, spread, colors, onEnd }
  const gone = useRef(false)
  useEffect(() => {
    gone.current = false
    return () => {
      gone.current = true
    }
  }, [])
  useEffect(() => {
    if (!active) thrown.current = false
    else if (!thrown.current) {
      thrown.current = true
      // (What is in it, for the box itself may be wider: a block in a column.)
      void throwConfetti(root.current?.firstElementChild ?? root.current, latest.current).then(() => gone.current || latest.current.onEnd?.())
    }
  }, [active])
  const joined = useCallback(
    (el: HTMLSpanElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  if (children === undefined || children === null || children === false) return null
  return (
    <span ref={joined} className={`${inlineFit(className)} ${givesWay(className)} ${className}`} {...rest}>
      {children}
    </span>
  )
}

export default GlassConfetti
