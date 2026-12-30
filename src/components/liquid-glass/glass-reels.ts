// The drum behind GlassDateReel and GlassWheelPicker: where a reel's rows stand, how it follows a finger, glides on,
// lands and settles. It knows no React and nothing of dates or options: a reel has entries by index and is
// told what they are called. The component makes the elements and hands on what the visitor does.
// COPY VERBATIM. MIT, see LICENSE.
//
// raf-ok: no glass moves here, so the reels turn on a loop of their own and bring no engine to life.

import { rubberBand, stepSpring, type Spring } from './engine'

/**
 * The reels' geometry and motion, in rows (one row = `row` px). Measured on Arc UI's Date reel:
 * do not tune casually.
 *   angle   — a row turns the drum this far (radians: 20°)
 *   radius  — the drum's radius, in rows
 *   depth   — how far the eye is, in radii (the perspective that narrows a row as it turns away)
 *   fade    — a row's opacity is cos(angle)^fade
 *   drag    — px the finger moves for one row (about a row of the drum's arc at the band)
 *   friction — a flick glides on with velocity × e^(−friction·t), and lands on the entry it reaches
 *   spring  — a reel let go or stepped by a key settles on this spring
 *   set     — a value set from outside (the controller, a reset) turns the reels on this softer one
 *   stretch — past its first or last entry a reel follows the finger through rubberBand(d, limit, resistance)
 *   wheel   — px of a wheel's deltaY for one row, followed on a stiffer spring (`wheelSpring`)
 *   stagger — seconds between two reels setting off together (the way in, a value set from outside)
 *   intro   — rows each reel turns on its way in (one more for each reel after the first)
 *   reveal  — the reels' fade on their way in: its length, its curve, and how long after its start the reel turns
 */
export const DATE_REEL = {
  row: 36,
  angle: (20 * Math.PI) / 180,
  radius: 3.36,
  depth: 4,
  fade: 1.5,
  drag: 42,
  friction: 3,
  spring: { omega: 17.5, zeta: 1.04 },
  set: { omega: 12.75, zeta: 1.04 },
  stretch: { limit: 3, resistance: 0.5 },
  wheel: 60,
  wheelSpring: { omega: 52.5, zeta: 1.18 },
  stagger: 0.07,
  intro: 6,
  reveal: { duration: 0.36, ease: 'cubic-bezier(.22,1,.36,1)', turn: 0.12 },
}

// Rows drawn on each side of the band: past 4, a row has turned away (its angle passes 90°).
const SIDE = 5
/** The elements a drum is made of: each goes round to the next entry as its own turns away. */
export const NODES = SIDE * 2 + 1

export const mod = (a: number, n: number) => ((a % n) + n) % n
/** What a reel shows: its entries (min + i × step, i < count), whether it goes round, and their names. */
export type ReelSpec<T extends string = string> = {
  type: T
  min: number
  count: number
  step: number
  cyclic: boolean
  label: (value: number) => string
  /** Entries that can't be chosen, by index: they are fainter, and the reel comes to rest beside them. */
  off?: (i: number) => boolean
}

export type Reel<T extends string = string> = {
  spec: ReelSpec<T>
  /** Position in entries (fractional while it turns; a cyclic reel's may leave 0…count, its names go round). */
  pos: number
  /** The entry the reel was last sent to (an index), and the value that is held for it. */
  target: number
  value: number | null
  motion: 'rest' | 'drag' | 'glide' | 'spring' | 'wheel'
  spring: Spring
  /** The spring it settles on (DATE_REEL.spring, or DATE_REEL.set for a value set from outside). */
  pace: { omega: number; zeta: number }
  /** Glide: the rate the remaining distance falls at (per second). */
  rate: number
  /** Seconds before its motion starts (a stagger). */
  wait: number
  /** The motion is the user's: commit the entry it lands on. */
  commit: boolean
  wheelTarget: number
  wheelIdle: number
  drag: { y0: number; pos0: number; samples: { t: number; y: number }[]; moved: number; pointer: number } | null
  el: HTMLElement | null
  drum: HTMLElement[]
  lens: HTMLElement[]
  shown: string[]
}

/** The entry a value is, and the value an entry has. */
export const reelIndex = (spec: ReelSpec, value: number) => Math.round((value - spec.min) / spec.step)
export const reelValue = (spec: ReelSpec, i: number) => spec.min + (spec.cyclic ? mod(i, spec.count) : Math.max(0, Math.min(spec.count - 1, i))) * spec.step

/** All the reels of one picker, and the one loop that turns them. */
export class Reels<T extends string = string> {
  reels = new Map<T, Reel<T>>()
  raf = 0
  last = 0
  reduced = false
  commit: (type: T, value: number) => void = () => {}
  /** When a key last went down in a reel: a value that changes just after it is the key's. */
  keyAt = -Infinity

  wake() {
    if (this.raf || typeof window === 'undefined') return
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.frame)
  }

  stop() {
    cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  frame = (now: number) => {
    this.raf = 0
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000))
    this.last = now
    let moving = false
    for (const reel of this.reels.values()) {
      if (this.step(reel, dt)) moving = true
      this.draw(reel)
    }
    if (moving) this.raf = requestAnimationFrame(this.frame)
  }

  /** Sends a reel to an entry on the spring, from where it is and as fast as it goes. */
  settle(reel: Reel<T>, target: number, { commit = false, wait = 0, pace = DATE_REEL.spring } = {}) {
    reel.target = target
    reel.pace = pace
    reel.commit = commit
    reel.wait = wait
    reel.motion = 'spring'
    reel.spring.x = reel.pos
    if (this.reduced) reel.wait = 0
    this.wake()
  }

  /** The entry a reel would land on from where it is, going `delta` entries on (clamped when it ends). */
  land(reel: Reel<T>, at: number) {
    const { cyclic, count, off } = reel.spec
    const i = cyclic ? Math.round(at) : Math.max(0, Math.min(count - 1, Math.round(at)))
    if (!off?.(mod(i, count))) return i
    // (The nearest that can be chosen, the one it leans to first.)
    const way = at < i ? -1 : 1
    for (let far = 1; far < count; far++) for (const to of [i + way * far, i - way * far]) if ((cyclic || (to >= 0 && to < count)) && !off(mod(to, count))) return to
    return reel.target
  }

  step(reel: Reel<T>, dt: number): boolean {
    if (reel.motion === 'rest' || reel.motion === 'drag') return false
    if (reel.wait > 0) {
      reel.wait -= dt
      return true
    }
    if (this.reduced && reel.motion !== 'wheel') {
      reel.pos = reel.target
      return this.rest(reel)
    }
    if (reel.motion === 'glide') {
      const left = (reel.target - reel.pos) * Math.exp(-reel.rate * dt)
      reel.pos = reel.target - left
      reel.spring.v = reel.rate * left
      // (Its entry stands in the band: told now, or a Save pressed while the last of the glide runs out would miss it.)
      if (Math.abs(left) < 0.5) this.tell(reel)
      if (Math.abs(left) < 0.002) {
        reel.pos = reel.target
        return this.rest(reel)
      }
      return true
    }
    if (reel.motion === 'wheel') {
      reel.wheelIdle += dt
      const idle = reel.wheelIdle > 0.15
      if (idle) reel.wheelTarget = this.land(reel, reel.wheelTarget)
      const moving = !this.reduced && stepSpring(reel.spring, reel.wheelTarget, DATE_REEL.wheelSpring, dt)
      reel.pos = this.reduced ? this.land(reel, reel.wheelTarget) : reel.spring.x
      if (!moving && idle) {
        reel.target = reel.wheelTarget
        return this.rest(reel)
      }
      return true
    }
    const moving = stepSpring(reel.spring, reel.target, reel.pace, dt)
    reel.pos = reel.spring.x
    // (As a glide's: told once its entry stands in the band.)
    if (Math.abs(reel.target - reel.pos) < 0.5) this.tell(reel)
    return moving || !this.rest(reel)
  }

  /** The reel has landed: keep its position small, and hand on the entry if the user turned it there. */
  rest(reel: Reel<T>) {
    const { spec } = reel
    reel.motion = 'rest'
    reel.spring.v = 0
    if (spec.cyclic) {
      const wrapped = mod(reel.target, spec.count)
      reel.pos += wrapped - reel.target
      reel.target = wrapped
    }
    reel.spring.x = reel.pos
    this.tell(reel)
    return false
  }

  /** Hands on the entry a reel goes to, if the user turned it there. */
  tell(reel: Reel<T>) {
    if (!reel.commit) return
    reel.commit = false
    const value = reelValue(reel.spec, reel.target)
    if (value === reel.value) return
    reel.value = value
    this.commit(reel.spec.type, value)
  }

  /** Lays the reel's rows on the drum: up and down a circle, narrowed by perspective, faded as they turn away. */
  draw(reel: Reel<T>) {
    const { row, angle, radius, depth, fade } = DATE_REEL
    const R = radius * row
    const D = depth * R
    const base = Math.round(reel.pos)
    for (let k = -SIDE; k <= SIDE; k++) {
      const i = base + k
      const slot = mod(i, NODES)
      const off = i - reel.pos
      const theta = off * angle
      const inside = reel.spec.cyclic || (i >= 0 && i < reel.spec.count)
      const text = inside ? reel.spec.label(reelValue(reel.spec, i)) : ''
      const visible = Math.abs(theta) < Math.PI / 2 - 1e-3
      const cos = Math.cos(theta)
      const p = D / (D + R * (1 - cos))
      const transform = visible ? `translate3d(0px, ${(R * Math.sin(theta)).toFixed(2)}px, 0px) scale(${p.toFixed(4)}, ${(p * cos).toFixed(4)})` : 'scale(0)'
      const dim = inside && reel.spec.off?.(mod(i, reel.spec.count)) ? 0.4 : 1
      const opacity = visible ? (Math.pow(cos, fade) * dim).toFixed(3) : '0'
      for (const [nodes, lens] of [
        [reel.drum, false],
        [reel.lens, true],
      ] as const) {
        const node = nodes[slot]
        if (!node) continue
        if (reel.shown[slot + (lens ? NODES : 0)] !== text) {
          node.textContent = text
          reel.shown[slot + (lens ? NODES : 0)] = text
        }
        node.style.transform = transform
        node.style.opacity = lens ? (visible ? String(dim) : '0') : opacity
      }
    }
  }

  // ── The hand ──

  /** A finger takes hold of a reel: caught while it turns, it stops where it is. */
  grab(reel: Reel<T>, y: number, pointer: number) {
    reel.motion = 'drag'
    reel.wait = 0
    reel.drag = { y0: y, pos0: reel.pos, samples: [{ t: performance.now(), y }], moved: 0, pointer }
  }

  /** The finger moves: one row per row of arc at the band, so that the drum's face goes with it. */
  pull(reel: Reel<T>, y: number) {
    const { drag } = reel
    if (!drag) return
    drag.moved = Math.max(drag.moved, Math.abs(y - drag.y0))
    drag.samples.push({ t: performance.now(), y })
    if (drag.samples.length > 8) drag.samples.shift()
    const raw = drag.pos0 - (y - drag.y0) / DATE_REEL.drag
    const { limit, resistance } = DATE_REEL.stretch
    const last = reel.spec.count - 1
    reel.pos = reel.spec.cyclic ? raw : raw < 0 ? -rubberBand(-raw, limit, resistance) : raw > last ? last + rubberBand(raw - last, limit, resistance) : raw
    this.draw(reel)
  }

  /** The finger lets go. `tapped`: how far off the band's middle it was, in px, where it was a tap. */
  letGo(reel: Reel<T>, tapped?: number) {
    const { drag, spec } = reel
    if (!drag) return
    reel.drag = null
    // A tap off the band turns the entry that was tapped in.
    if (drag.moved < 4 && tapped !== undefined) {
      const y = Math.max(-1, Math.min(1, tapped / (DATE_REEL.radius * DATE_REEL.row)))
      this.settle(reel, this.land(reel, reel.pos + Math.asin(y) / DATE_REEL.angle), { commit: true })
      return
    }
    // The finger's speed over its last moves (60 ms), in entries a second: none if it had stopped.
    const now = performance.now()
    const recent = drag.samples.filter((s) => now - s.t < 60)
    const first = recent[0]
    const end = recent[recent.length - 1]
    const span = first && end ? (end.t - first.t) / 1000 : 0
    const v = span > 0.004 ? -((end.y - first.y) / DATE_REEL.drag) / span : 0
    reel.spring.v = v
    const past = !spec.cyclic && (reel.pos < 0 || reel.pos > spec.count - 1)
    if (!past && Math.abs(v) > 0.5) {
      // A flick glides on and slows by friction; it lands on the entry it reaches, and the glide is
      // reshaped a little so that it ends there exactly.
      const target = this.land(reel, reel.pos + v / DATE_REEL.friction)
      const rate = v / (target - reel.pos)
      if (rate > 1 && rate < 8) {
        reel.target = target
        reel.rate = rate
        reel.motion = 'glide'
        reel.commit = true
        reel.wait = 0
        this.wake()
        return
      }
      this.settle(reel, target, { commit: true })
      reel.spring.v = v
      return
    }
    this.settle(reel, this.land(reel, reel.pos), { commit: true })
  }

  /** The wheel turns a reel by `px`; it lands on the nearest entry once the wheel stops. */
  roll(reel: Reel<T>, px: number) {
    if (reel.motion !== 'wheel') {
      reel.wheelTarget = reel.motion === 'rest' ? reel.target : reel.pos
      reel.spring.x = reel.pos
    }
    reel.motion = 'wheel'
    reel.commit = true
    reel.wait = 0
    reel.wheelIdle = 0
    reel.wheelTarget += px / DATE_REEL.wheel
    if (!reel.spec.cyclic) reel.wheelTarget = Math.max(0, Math.min(reel.spec.count - 1, reel.wheelTarget))
    this.wake()
  }

  /** The way in: each reel turns in from DATE_REEL.intro rows back (one that ends comes from its other end), one after another. */
  enter() {
    let order = 0
    for (const reel of this.reels.values()) {
      const { spec } = reel
      const to = reel.target
      let from = to - DATE_REEL.intro - order
      if (!spec.cyclic && from < 0) from = to + DATE_REEL.intro + order < spec.count ? to + DATE_REEL.intro + order : to === 0 ? Math.min(spec.count - 1, 1) : 0
      reel.pos = from
      reel.motion = 'glide'
      reel.rate = DATE_REEL.friction
      reel.wait = order * DATE_REEL.stagger + DATE_REEL.reveal.turn
      reel.commit = false
      this.draw(reel)
      order++
    }
    this.wake()
  }
}

/** A reel that stands at an entry. */
export const makeReel = <T extends string>(spec: ReelSpec<T>, at: number, value: number | null): Reel<T> => ({
  spec,
  pos: at,
  target: at,
  value,
  motion: 'rest',
  spring: { x: at, v: 0 },
  pace: DATE_REEL.spring,
  rate: DATE_REEL.friction,
  wait: 0,
  commit: false,
  wheelTarget: at,
  wheelIdle: 0,
  drag: null,
  el: null,
  drum: [],
  lens: [],
  shown: [],
})

/** How far a wheel's event turns, in px, whatever its unit. */
export const wheelPx = (e: WheelEvent, height: number) => (e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * height : e.deltaY)

/** The fade of a reel on its way in, after the reels before it (their number, or a CSS variable that holds it). */
export const reelFade = (order: number | `var(${string})`) =>
  `opacity ${DATE_REEL.reveal.duration}s ${DATE_REEL.reveal.ease} ${typeof order === 'number' ? `${order * DATE_REEL.stagger}s` : `calc(${order} * ${DATE_REEL.stagger}s)`}`
