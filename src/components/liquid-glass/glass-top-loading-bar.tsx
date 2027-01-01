'use client'

// GlassTopLoadingBar — the thin line along the top of the window while a page is on its way, with a bead of
// clear glass at its head.
//
//   const bar = createLoadingBar()                       // once, outside of React
//
//   <GlassTopLoadingBar controller={bar} />              // once, near the root of your app
//
//   router.on('start', bar.start)                        // from anywhere: a router's events,
//   router.on('end', bar.done)
//   const trips = await bar.track(fetchTrips())          // or a promise
//
//   <GlassTopLoadingBar loading={isPending} />           // where your router says it with a boolean
//
// How long a page takes nobody knows, so it does not say: it sets off at once, slows down towards nine
// tenths of the way, and runs out and fades when it is there. Where you do know, `bar.set(0.4)` says so.
// Work that is over within 120 ms shows nothing at all. Several at a time are counted, and the bar runs
// out after the last.
// It is for what the whole page waits for. One part of it is a Skeleton, work with a length a Progress.
//
// The line is moved by the browser alone (one `translate`), so it goes on while your page is busy with
// itself; the bead is the kit's engine, and bends what lies under it. No packages: React alone. Under
// reduced motion nothing travels: the line is there from side to side, and breathes. Without WebGL2 the
// bead is a plain frosted one. COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type HTMLAttributes } from 'react'

import { GlassLayer, GlassStyles, followGlass, type GlassLayerProps, type GlassOptics } from './glass-layer'
import { SLIDE, TONE, still } from './glass-parts'

export type GlassLoadingBarController = {
  /** Something has begun. Every `start` has a `done` of its own. */
  start: () => void
  /** How far it has come, from 0 to 1, where that is known. It never goes back. */
  set: (progress: number) => void
  /** One of them is over: the bar runs out with the last. `done(true)` ends all of them, for a router that says `start` twice and `done` once. */
  done: (all?: boolean) => void
  /** Counts a promise from now until it settles, either way, and gives it back. */
  track: <T extends PromiseLike<unknown>>(promise: T) => T
  /** For GlassTopLoadingBar: runs `change` when something of `get` has changed. */
  subscribe: (change: () => void) => () => void
  /** What is going on: how many are under way, and how far they have come (null: nobody knows). */
  get: () => { busy: number; progress: number | null }
}

/** What starts and ends the bar, from anywhere: make one outside of React and hand it to GlassTopLoadingBar. */
export function createLoadingBar(): GlassLoadingBarController {
  const listeners = new Set<() => void>()
  let state: { busy: number; progress: number | null } = { busy: 0, progress: null }
  // How often all were ended at once: what was counted before that is no longer heard when it settles.
  let round = 0
  const say = (busy: number, progress: number | null) => {
    if (busy === state.busy && progress === state.progress) return
    state = { busy, progress }
    for (const change of [...listeners]) change()
  }
  const bar: GlassLoadingBarController = {
    start: () => say(state.busy + 1, state.busy ? state.progress : null),
    set: (progress) => {
      if (state.busy && progress >= (state.progress ?? 0)) say(state.busy, Math.min(1, progress))
    },
    done: (all) => {
      if (all === true) round++
      say(all === true ? 0 : Math.max(0, state.busy - 1), state.progress)
    },
    track: (promise) => {
      bar.start()
      const mine = round
      const end = () => {
        if (mine === round) bar.done()
      }
      promise.then(end, end)
      return promise
    },
    subscribe: (change) => {
      listeners.add(change)
      return () => void listeners.delete(change)
    },
    get: () => state,
  }
  return bar
}

export type GlassTopLoadingBarProps = {
  /** What starts and ends it: `createLoadingBar()`. */
  controller?: GlassLoadingBarController
  /** The same with a boolean: it runs for as long as this is true. Default false. */
  loading?: boolean
  /** Work that is over sooner than this (ms) shows nothing. Default 120. */
  delay?: number
  /** Its colour, any CSS colour. Default: the kit's blue. */
  color?: string
  /** What a screen reader calls it. Default `Loading`. */
  label?: string
  /** On the whole of it: its place (`top-14`, or `absolute` for the top of a box that is `relative`), its layer (`z-*`). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

// ── The numbers ─────────────────────────────────────────────────────────────

// The creep is this component's own motion.
/** On its own it goes towards `most`, by this share of what is left each second; after `time` ms it is as good as there. */
const CREEP = { most: 0.9, rate: 1.3, time: 8000 }
/** The same as a CSS timing function: its points lie closer where it is fast. */
const CREEP_CSS = `linear(${Array.from({ length: 25 }, (_, i) => {
  const t = (i / 24) ** 2
  return `${i === 24 ? 1 : (1 - Math.exp((-CREEP.rate * CREEP.time * t) / 1000)).toFixed(4)} ${(t * 100).toFixed(2)}%`
}).join(',')})`
/** The way out: the line runs to the end, then fades (ms). To a place that is known it goes as a plain part of the kit moves. */
const OUT = { run: SLIDE.duration, fade: 150 }

/** The bead: a dome from edge to edge, lit along its rim, with a little of the line's colour in it. As small as it is, that is what it is seen by. */
const BEAD: GlassOptics = { bendMode: 'bezel', bendDepth: 1, rimShine: 1, zoom: 1.25, tintColor: '#0088ff', dark: { tintColor: '#0091ff' } }
/** It reads the page from one picture of the strip it runs along, this far to either side (px). */
const SLACK = { x: 2048, fixedWidth: true }

const NONE = { busy: 0, progress: null }

/** What moves along: the line, and the bead of glass at its head. Its box is as tall as the line and as wide as the whole way. (GlassScrollProgress' too.) */
export function LineAndBead({ color, breathes = false, slack = SLACK }: { color?: string; breathes?: boolean; slack?: GlassLayerProps['slack'] }) {
  const bead = useMemo(() => (color ? { ...BEAD, tintColor: undefined, dark: undefined } : BEAD), [color])
  return (
    <>
      <span className={`absolute inset-0 rounded-e-full ${breathes ? 'motion-reduce:[animation:glass-breathe_1.6s_ease-in-out_infinite]' : ''} ${color ? '' : TONE.blue.solid}`} style={{ background: color }} />
      {/* (It hangs from the edge the line runs along: centred on the line, the page's edge would cut its top off.) */}
      <span data-glass-host="" className="absolute! -end-2 top-0 size-3.5 rounded-full motion-reduce:hidden" style={{ '--glass-tint': color } as CSSProperties}>
        <GlassLayer surface="liquid" tint={0.6} swell={false} slack={slack} optics={bead} />
        {/* Before the glass draws, and for good without WebGL2: a drop of the line. */}
        <span data-glass-fallback="" className={`absolute inset-0 -z-1 rounded-full border border-black/10 shadow-[0_1px_2px_rgb(0_0_0/0.05)] dark:border-white/20 ${color ? '' : TONE.blue.solid}`} style={{ background: color }} />
      </span>
    </>
  )
}

export function GlassTopLoadingBar({ controller, loading = false, delay = 120, color, label = 'Loading', className = '', ...rest }: GlassTopLoadingBarProps) {
  const [own] = useState(createLoadingBar)
  const bar = controller ?? own
  useEffect(() => {
    if (!loading) return
    // (A promise of its own, so that `done(true)` ends this one as well.)
    let over!: () => void
    void bar.track(new Promise<void>((settle) => (over = settle)))
    return over
  }, [bar, loading])
  const { busy, progress } = useSyncExternalStore(bar.subscribe, bar.get, () => NONE)
  const on = busy > 0
  // `run`: on its way. `end`: it runs out. `fade`: it is there, and goes.
  const [phase, setPhase] = useState<'none' | 'run' | 'end' | 'fade'>('none')
  const root = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLDivElement>(null)
  const motion = useRef<Animation | null>(null)

  /** Where the head of the line is, from 0 to 1. */
  const head = () => {
    const box = root.current?.getBoundingClientRect()
    const at = line.current?.getBoundingClientRect()
    if (!box?.width || !at || !motion.current) return 0
    return getComputedStyle(root.current!).direction === 'rtl' ? (box.right - at.left) / box.width : (at.right - box.left) / box.width
  }
  /** Goes there from where it is. */
  const go = (to: number, duration: number, easing: string) => {
    const el = line.current
    if (!el || !root.current) return null
    const from = head()
    const side = getComputedStyle(root.current).direction === 'rtl' ? 1 : -1
    const place = (share: number) => `${(side * (1 - share) * 100).toFixed(3)}% 0`
    motion.current?.cancel()
    motion.current = el.animate({ translate: [place(from), place(to)] }, { duration, easing, fill: 'both' })
    followGlass(root.current)
    return motion.current
  }

  useEffect(() => {
    if (phase === 'none' && on) {
      const timer = setTimeout(() => setPhase('run'), delay)
      return () => clearTimeout(timer)
    }
    if (phase === 'run' && !on) setPhase('end')
    // Something new while it runs out: it goes on from where it is. Past the place where it would wait, the new work has a line of its own.
    if (phase === 'end' && on && head() < CREEP.most) setPhase('run')
    if (phase === 'fade') {
      const timer = setTimeout(() => setPhase('none'), OUT.fade)
      return () => clearTimeout(timer)
    }
  }, [phase, on, delay])

  useLayoutEffect(() => {
    if (phase === 'none' || phase === 'fade') return
    const calm = still()
    if (phase === 'end') {
      const out = go(1, calm ? 0 : OUT.run, SLIDE.easing)
      // (Cancelled, it has been sent somewhere else.)
      out?.finished.then(() => setPhase((now) => (now === 'end' && motion.current === out ? 'fade' : now)), () => {})
    }
    // (It may have crept further than it is told now: it waits there.)
    else if (progress !== null) go(Math.max(progress, calm ? 0 : head()), calm ? 0 : SLIDE.duration, SLIDE.easing)
    else if (calm) go(1, 0, 'linear')
    else go(CREEP.most, CREEP.time, CREEP_CSS)
  }, [phase, progress])
  useEffect(() => {
    if (phase === 'none') motion.current = null
  }, [phase])

  if (phase === 'none') return null
  const has = (what: RegExp) => what.test(className)
  const place = has(/(^|\s)!?(absolute|relative|sticky)(\s|$)/) ? '' : 'fixed'
  const top = has(/(^|\s)!?-?top-/) ? '' : 'top-[env(safe-area-inset-top,0px)]'
  return (
    <div
      ref={root}
      data-glass-skip=""
      role="progressbar"
      aria-label={label}
      aria-valuemin={progress === null ? undefined : 0}
      aria-valuemax={progress === null ? undefined : 100}
      aria-valuenow={progress === null ? undefined : Math.round(progress * 100)}
      className={`pointer-events-none inset-x-0 h-[3px] shrink-0 overflow-x-clip transition-opacity duration-150 motion-reduce:starting:opacity-0 ${phase === 'fade' ? 'opacity-0' : ''} ${place} ${top} ${has(/(^|\s)!?z-/) ? '' : 'z-50'} ${className}`}
      {...rest}
    >
      <GlassStyles />
      <div ref={line} className="relative h-full">
        <LineAndBead color={color} breathes={progress === null && phase === 'run'} />
      </div>
    </div>
  )
}

export default GlassTopLoadingBar
