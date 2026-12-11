'use client'

// GlassSkeleton — the shape of what is on its way, in its place until it comes.
//
//   <GlassSkeleton />                                     // a line of text, as tall as the text around it
//   <GlassSkeleton lines={3} />                           // a paragraph, its last line shorter
//   <GlassSkeleton shape="circle" className="size-8" />   // somebody's picture
//   <GlassSkeleton shape="block" className="h-40" />      // a picture, a chart, a map
//
//   <GlassSkeleton loading={!trip} lines={3}>{trip?.about}</GlassSkeleton>
//   <GlassSkeleton loading={!trip} fallback={<TripShape />} label="Loading the trip">
//     {trip && <Trip {...trip} />}
//   </GlassSkeleton>
//
// Alone it stands wherever you put it: in a cell, a paragraph, a Suspense `fallback`. With `loading`
// and children it is the place itself: what comes fades in over 200 ms as the skeleton fades out from
// under it, and with as many `lines` as the text has, nothing moves. `fallback` is a skeleton of your
// own, laid out as what is coming, made of other GlassSkeletons.
// It is plain, in the colour of the text around it, so it is right on the page, on a panel and on
// glass. One soft light crosses the page and all of them, however many there are and whenever they
// came: every bar carries a piece of the same light, moved by the compositor alone.
// A screen reader hears "Loading" (`label`) once, not once a bar. No packages: React alone. Under
// reduced motion there is no light, and what comes still fades in.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'

export type GlassSkeletonShape = 'text' | 'circle' | 'block'

export type GlassSkeletonProps = {
  /** `text`: lines as tall as those of the text around it. `circle`: 40 px, or your `size-*`. `block`: as wide as its place and 96 px tall, or your `h-*`. Default `text`. */
  shape?: GlassSkeletonShape
  /** How many lines of text. The last of several is 60% long. Default 1. */
  lines?: number
  /** Whether it is still on its way. Default true. */
  loading?: boolean
  /** What is coming: it takes the skeleton's place once `loading` is false, and is not rendered before. */
  children?: ReactNode
  /** A skeleton of your own in place of the shape: other GlassSkeletons, laid out as what is coming. */
  fallback?: ReactNode
  /** What a screen reader says while it loads. The same words are said once, however many skeletons have them. An empty string leaves them out, where the page says so already. Default `Loading`. */
  label?: string
  /** On the place, which stays when the children have come: its size, its margins, the corners of a block. */
  className?: string
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'className'>

/** How long what comes takes to fade in, and the skeleton to go (ms): `duration-200`, below. */
const FADE = 200

// The light: a band 40vw wide that goes from one side of the window to the other in 1.6 s. A bar
// shows the piece of it that is over the bar: `--glass-skeleton-x` is where the window begins, seen
// from the bar. (Until a script has measured that, each bar has the light to itself.)
// (gradient-ok: its soft edges, a sine squared, so no line shows where it begins.)
const SOFT_EDGES = Array.from({ length: 11 }, (_, i) => `rgb(255 255 255/calc(var(--glass-skeleton-light)*${(Math.sin((Math.PI * i) / 10) ** 2).toFixed(3)}))`)
const CSS = `@keyframes glass-skeleton{from{transform:translateX(calc(var(--glass-skeleton-x,0px) - 100%))}to{transform:translateX(calc(var(--glass-skeleton-x,0px) + 100vw))}}
[data-glass-skeleton-light]{background:linear-gradient(90deg,${SOFT_EDGES})}`
/** How bright it is depends on the ground: that of the page, or of the glass it is on. */
const LIGHT =
  'absolute inset-y-0 left-0 w-[40vw] min-w-60 motion-safe:animate-[glass-skeleton_1.6s_linear_infinite] motion-reduce:hidden rtl:[animation-direction:reverse] [--glass-skeleton-light:0.36] dark:[--glass-skeleton-light:0.1] in-data-[glass-tone=dark]:[--glass-skeleton-light:0.1] in-data-[glass-tone=light]:[--glass-skeleton-light:0.36]'

/**
 * One observer for all of them: it tells each bar where the window begins, and starts its light at
 * the beginning of the page's own time, so that a skeleton that comes later is in step. (It calls
 * once for each new one, before that is first drawn, and all the bars are read before any is written.)
 */
let watch: ResizeObserver | undefined
const inStep = () =>
  (watch ??= new ResizeObserver((entries) => {
    const lights = entries.flatMap((entry) => [...entry.target.querySelectorAll<HTMLElement>('[data-glass-skeleton-light]')])
    const starts = lights.map((light) => light.parentElement!.getBoundingClientRect().left)
    lights.forEach((light, i) => light.style.setProperty('--glass-skeleton-x', `${-starts[i]}px`))
    // (Asked for once: each light asked for its own looks through those of the whole page, and a hundred skeletons take a sixth of a second.)
    for (const run of document.getAnimations()) if ((run as CSSAnimation).animationName === 'glass-skeleton' && run.startTime !== 0) run.startTime = 0
  }))

/** The skeletons that have something to say, by what they say: the first of each says it for the others, and the next one when that has gone. */
const waiting = new Map<string, Set<(speaks: boolean) => void>>()
function useSpeaks(label: string) {
  const [speaks, setSpeaks] = useState(false)
  useEffect(() => {
    if (!label) return
    const all = waiting.get(label) ?? new Set()
    waiting.set(label, all.add(setSpeaks))
    const next = () => all.values().next().value?.(true)
    next()
    return () => {
      all.delete(setSpeaks)
      setSpeaks(false)
      next()
    }
  }, [label])
  return speaks
}

/** Whether it stands in another one's `fallback`: that one speaks. */
const Within = createContext(false)

function Bar({ className }: { className: string }) {
  return (
    <span className={`relative isolate block overflow-hidden bg-current/10 ${className}`}>
      {/* (Glass over it pictures the bar, not a light that has gone on.) */}
      <span data-glass-skeleton-light="" data-glass-skip="" className={LIGHT} />
    </span>
  )
}

export function GlassSkeleton({ shape = 'text', lines = 1, loading = true, children, fallback, label = 'Loading', className = '', ...rest }: GlassSkeletonProps) {
  const root = useRef<HTMLSpanElement>(null)
  const within = useContext(Within)
  const speaks = useSpeaks(loading && !within ? label : '')

  // It stays for as long as it takes to fade out.
  const [there, setThere] = useState(loading)
  if (loading && !there) setThere(true)
  useEffect(() => {
    if (loading) return
    const timer = setTimeout(() => setThere(false), FADE)
    return () => clearTimeout(timer)
  }, [loading])

  const count = Math.max(1, Math.floor(lines) || 1)
  const own = fallback === undefined
  useLayoutEffect(() => {
    const el = root.current
    if (!el || !there || !own) return
    // (Told anew when the bars are other ones.)
    inStep().observe(el)
    return () => inStep().unobserve(el)
  }, [there, own, shape, count])

  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(className)
  // (Its own size goes with it; yours stays.)
  const box = shape === 'circle' ? (loading && own && !has('size|w|h') ? 'size-10 shrink-0' : 'shrink-0') : `${has('size|w') ? '' : 'w-full'} ${shape === 'block' && loading && own && !has('size|h|aspect') ? 'h-24' : ''}`
  const corners = has('rounded') || shape === 'text' ? '' : shape === 'circle' ? 'rounded-full' : 'rounded-[20px]'
  const place = /(^|\s)!?(absolute|fixed|sticky)(\s|$)/.test(className) ? '' : 'relative'
  return (
    // (Spans: it may stand in a paragraph or a heading, in place of the words.)
    <span ref={root} data-glass-skeleton="" className={`block ${place} ${box} ${corners} ${className}`} {...rest}>
      {there && (
        <span aria-busy={loading} className={`block rounded-[inherit] transition-opacity duration-200 ${shape === 'text' ? '' : 'h-full'} ${loading ? '' : 'pointer-events-none absolute inset-0 opacity-0'}`}>
          <style href="glass-skeleton" precedence="default">
            {CSS}
          </style>
          <span aria-hidden className={`block rounded-[inherit] ${shape === 'text' ? '' : 'h-full'}`}>
            {!own ? (
              <Within.Provider value>{fallback}</Within.Provider>
            ) : shape === 'text' ? (
              Array.from({ length: count }, (_, i) => (
                <span key={i} className="flex h-[1lh] items-center">
                  <Bar className={`h-[0.7em] rounded-full ${count > 1 && i === count - 1 ? 'w-3/5' : 'w-full'}`} />
                </span>
              ))
            ) : (
              <Bar className="h-full rounded-[inherit]" />
            )}
          </span>
        </span>
      )}
      {speaks && (
        // (Beside what is busy, not in it: a screen reader may keep quiet about that.)
        <span role="status" className="sr-only">
          {label}
        </span>
      )}
      {!loading && children !== undefined && <span className={`block h-full transition-opacity duration-200 ${there ? 'starting:opacity-0' : ''}`}>{children}</span>}
    </span>
  )
}

export default GlassSkeleton
