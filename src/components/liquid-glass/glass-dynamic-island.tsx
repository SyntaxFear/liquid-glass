'use client'

// GlassDynamicIsland — what is going on right now (a timer, a call, a delivery), in one small pill of
// glass at the top of a window. The pill is as wide as what it has to say and goes there in one motion.
// Something second buds off its end as a droplet, and melts back in when it is over. Press either, and
// it opens into its whole story, right where it is.
//
//   <GlassDynamicIsland
//     className="fixed inset-x-0 top-4"
//     activities={[
//       { id: 'timer', label: 'Pasta timer', leading: <ClockIcon />, trailing: '4:32', content: <Timer /> },
//       { id: 'song', label: 'Now playing', leading: <MusicIcon />, content: <Player /> },
//     ]}
//   />
//
// The first activity is the pill and the second the droplet: put the one that matters most first. Any
// after them wait and are not shown. An activity comes when it is in the list and goes when it is not;
// with none there is no island. `expanded` is the one that is open. Open one yourself for news that
// cannot wait: the focus then stays where it was. A new one is read out once, by its `label`.
// The island is centred in its place and never moves what is beside it.
// Each opens as a GlassPopover does: UI SDK's Popover owns the behaviour (focus, Escape, the press
// outside, ARIA), and the kit's engine the glass and the motion. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted pill.
// COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode, type Ref, type RefObject } from 'react'

import { BUD, SPRINGS, getGlassEngine, lerp, smooth, stepSpring, type GlassTempo, type Spring } from './engine'
import { SETTLE, fills, still, useAsOpen, useValue } from './glass-parts'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from './glass-popover'
import type { GlassSurface } from './glass-surface'

export type GlassActivity = {
  /** Its own, for as long as it goes on. */
  id: string
  /** What it is, in a few words: read out as it comes, and the name of its button. */
  label: string
  /** An icon, or something as small, at the start of the pill. */
  leading?: ReactNode
  /** The one thing worth knowing at a glance, at the end of the pill: a time, a name. */
  trailing?: ReactNode
  /** What the droplet shows. Default: `leading`. */
  minimal?: ReactNode
  /** The whole story: what it opens into. */
  content: ReactNode
}

export type GlassDynamicIslandSize = 'sm' | 'md' | 'lg'

export type GlassDynamicIslandProps = {
  /** What is going on, the most important first. */
  activities: readonly GlassActivity[]
  /** The `id` of the one that is open; `null` for none. */
  expanded?: string | null
  /** The one that is open at first. Default none. */
  defaultExpanded?: string | null
  onExpandedChange?: (id: string | null) => void
  /** How tall it is: 32, 40 or 48 px. Default `md`. */
  size?: GlassDynamicIslandSize
  /** Its name, for a screen reader. Default `Live activities`. */
  'aria-label'?: string
  /** What the glass is made of. Default: the GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** How fast it opens and shuts. */
  tempo?: GlassTempo
  className?: string
  /** For the pane an activity opens into: its width, its padding. It is 20rem wide unless you say. */
  contentClassName?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

const SIZES = {
  sm: { pill: 'h-8 px-3 text-[13px] [&_svg]:size-4', face: 'gap-2', round: 'w-8' },
  md: { pill: 'h-10 px-3.5 text-sm [&_svg]:size-4.5', face: 'gap-2.5', round: 'w-10' },
  lg: { pill: 'h-12 px-4 text-[15px] [&_svg]:size-5', face: 'gap-3', round: 'w-12' },
} as const
/** Between the pill and the droplet (px), and both of them together. */
const GAP = 8
const ROOM = { sm: 'calc(2rem + 8px)', md: 'calc(2.5rem + 8px)', lg: 'calc(3rem + 8px)' }

/** The pill's width and the droplet's way out of its end, written on the engine's frame. */
function useMotion(pill: RefObject<HTMLElement | null>, inside: RefObject<HTMLElement | null>, side: RefObject<HTMLElement | null>, there: boolean, two: boolean, onRest: () => void) {
  const rest = useRef(onRest)
  rest.current = onRest
  const wants = useRef({ there, two })
  const act = useRef<() => void>(null)
  useLayoutEffect(() => {
    wants.current = { there, two }
    act.current?.()
  }, [there, two])
  useLayoutEffect(() => {
    const body = pill.current
    const text = inside.current
    if (!body || !text) return
    const wide: Spring = { x: 0, v: 0 }
    const out: Spring = { x: wants.current.two ? 1 : 0, v: 0 }
    let goal = 0
    let release: (() => void) | null = null
    const write = () => {
      body.style.width = `${wide.x.toFixed(2)}px`
      body.dispatchEvent(new Event('glass-measure'))
      const box = side.current
      const drop = box?.firstElementChild as HTMLElement | null | undefined
      if (!box || !drop) return
      const tall = body.offsetHeight
      const x = Math.min(out.x, 1 + BUD.overshoot)
      const home = out.x === 1 && out.v === 0
      box.style.width = home ? `${tall + GAP}px` : `${(x * (tall + GAP)).toFixed(2)}px`
      drop.style.transform = home ? '' : `scale(${lerp(BUD.seed, 1, smooth(0, BUD.grown, x)).toFixed(4)})`
      drop.style.opacity = home ? '' : smooth(0.3, 0.7, x).toFixed(3)
      drop.querySelector('[data-glass-host]')?.dispatchEvent(new Event('glass-measure'))
    }
    const land = () => {
      release?.()
      release = null
      wide.x = goal
      out.x = wants.current.two ? 1 : 0
      wide.v = out.v = 0
      write()
      rest.current()
    }
    const go = () => {
      if (!text.offsetWidth) return
      const { paddingLeft, paddingRight } = getComputedStyle(body)
      const first = goal === 0
      goal = wants.current.there ? text.offsetWidth + parseFloat(paddingLeft) + parseFloat(paddingRight) + body.offsetWidth - body.clientWidth : body.offsetHeight
      // (One that comes into an empty place grows out of a round one.)
      if (first) wide.x = body.hasAttribute('data-arrives') ? body.offsetHeight : goal
      const engine = getGlassEngine()
      if (!engine || still()) return land()
      const bud = wants.current.two ? 1 : 0
      if (wide.x === goal && out.x === bud) return void (first && write())
      write()
      release ??= engine.drive((dt) => {
        const t = Math.min(dt, 1 / 30)
        const to = wants.current.two ? 1 : 0
        const a = stepSpring(wide, goal, SETTLE, t)
        const b = stepSpring(out, to, to ? SPRINGS.budOut : SPRINGS.budIn, t)
        write()
        if (!a && !b) land()
        return a || b
      })
    }
    act.current = go
    go()
    const size = new ResizeObserver(go)
    size.observe(text)
    return () => {
      size.disconnect()
      release?.()
      release = act.current = null
    }
  }, [pill, inside, side])
}

type SlotProps = { activity: GlassActivity; open: boolean; onOpenChange: (open: boolean) => void; round?: boolean; arrives?: boolean; pill?: RefObject<HTMLButtonElement | null>; inside?: RefObject<HTMLSpanElement | null> } & Pick<GlassDynamicIslandProps, 'surface' | 'tempo' | 'contentClassName'> & { size: GlassDynamicIslandSize }

/** One of the two: the button, and what it opens into. */
function Slot({ activity, open, onOpenChange, round = false, arrives, pill, inside, size, surface, tempo, contentClassName = '' }: SlotProps) {
  const s = SIZES[size]
  const [byHand, setByHand] = useState(false)
  // (What was there from the start does not come in; what takes its place does.)
  const [first] = useState(activity.id)
  const [changed, setChanged] = useState(false)
  if (!changed && activity.id !== first) setChanged(true)
  const { label, content } = useAsOpen(open, activity)
  return (
    <GlassPopover
      from="top"
      surface={surface}
      tempo={tempo}
      open={open}
      onOpenChange={(next) => {
        setByHand(next)
        onOpenChange(next)
      }}
    >
      <GlassPopoverTrigger ref={pill} data-arrives={arrives ? '' : undefined} className={`max-w-full rounded-full tabular-nums *:min-w-0 ${s.pill} ${round ? `${s.round} px-0!` : ''}`}>
        <span className="flex min-w-0 justify-center overflow-x-clip">
          {/* (Its width is what the pill goes to: one element, whatever it holds.) */}
          <span ref={inside} className="flex w-max max-w-[min(20rem,100cqw-7rem)] shrink-0">
            <span key={activity.id} data-glass-in={changed ? '' : undefined} className={`flex min-w-0 items-center ${s.face}`}>
            <span className="sr-only fixed!">{activity.label}</span>
            {round ? (
              <span aria-hidden className="grid place-items-center">
                {activity.minimal ?? activity.leading}
              </span>
            ) : (
              <>
                {activity.leading != null && (
                  <span aria-hidden className="grid shrink-0 place-items-center">
                    {activity.leading}
                  </span>
                )}
                {activity.trailing != null && <span className="min-w-0 truncate">{activity.trailing}</span>}
              </>
            )}
            </span>
          </span>
        </span>
      </GlassPopoverTrigger>
      <GlassPopoverContent over="edge" aria-label={label} initialFocus={byHand ? 'auto' : 'none'} className={contentClassName || 'w-80'}>
        {content}
      </GlassPopoverContent>
    </GlassPopover>
  )
}

type Shown = readonly [GlassActivity | undefined, GlassActivity | undefined]

/** The pill and its droplet, for as long as there is something to show. */
function Island({ shown, there, arrives, expanded, onExpand, onGone, size, ...glass }: { shown: Shown; there: boolean; arrives: boolean; expanded: string | null; onExpand: (id: string | null) => void; onGone: () => void } & Pick<GlassDynamicIslandProps, 'surface' | 'tempo' | 'contentClassName'> & { size: GlassDynamicIslandSize }) {
  const pill = useRef<HTMLButtonElement>(null)
  const inside = useRef<HTMLSpanElement>(null)
  const side = useRef<HTMLDivElement>(null)
  // What goes still says what it said on its way.
  const [first, second] = shown
  const one = useAsOpen(!!first, first)
  const two = useAsOpen(!!second, second)
  const [stays, setStays] = useState(!!second)
  if (second && !stays) setStays(true)
  useMotion(pill, inside, side, there, !!second, () => {
    if (!second) setStays(false)
    if (!there) onGone()
  })
  // The focus of a droplet that melts back in goes to the pill it melts into.
  useLayoutEffect(() => {
    if (!second && side.current?.contains(document.activeElement)) pill.current?.focus({ preventScroll: true })
  }, [second])
  const slot = (activity: GlassActivity, here: GlassActivity | undefined) => ({
    ...glass,
    size,
    activity,
    open: !!here && expanded === here.id,
    onOpenChange: (open: boolean) => here && onExpand(open ? here.id : null),
  })
  return (
    <div inert={!there} data-arrives={arrives ? '' : undefined} className={`flex max-w-full justify-center transition-opacity duration-150 data-arrives:starting:opacity-0 ${there ? 'pointer-events-auto' : 'opacity-0'}`}>
      {/* (While one is open the other steps aside: it would shine through the pane that lies over both.) */}
      <div inert={!!second && expanded === second.id} className="min-w-0 transition-opacity duration-150 inert:opacity-0">
        {one && <Slot {...slot(one, first)} pill={pill} inside={inside} arrives={arrives} />}
      </div>
      {stays && two && (
        // (`justify-end`: on its way it reaches back into the pill.)
        <div ref={side} inert={!second || (!!first && expanded === first.id)} className={`flex shrink-0 justify-end transition-opacity duration-150 ${first && expanded === first.id ? 'opacity-0' : ''}`} style={{ width: ROOM[size] }}>
          <div className="shrink-0">
            <Slot {...slot(two, second)} round />
          </div>
        </div>
      )}
    </div>
  )
}

export function GlassDynamicIsland({ activities, expanded: asked, defaultExpanded = null, onExpandedChange, size = 'md', 'aria-label': label = 'Live activities', surface, tempo, className = '', contentClassName, ref, ...rest }: GlassDynamicIslandProps) {
  const own = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useValue(asked, defaultExpanded, onExpandedChange)
  const find = (id: string | null | undefined) => (id == null ? undefined : activities.find((one) => one.id === id))

  // Who is the pill and who the droplet: the first two. The one that is open keeps its place until it is shut.
  const [places, setPlaces] = useState<readonly (string | undefined)[]>([])
  const ids = [...new Set(activities.map((one) => one.id))]
  const open = expanded !== null && ids.includes(expanded) ? expanded : undefined
  let [a, b]: (string | undefined)[] = ids
  if (open !== undefined && places[1] === open && ids.length > 1) [a, b] = [ids.find((id) => id !== open), open]
  else if (open !== undefined && places[0] === open) [a, b] = [open, ids.find((id) => id !== open)]
  else if (open !== undefined && open !== a) b = open
  if (places[0] !== a || places[1] !== b) setPlaces([a, b])
  const shown: Shown = [find(a), find(b)]
  const there = !!shown[0]
  const [stays, setStays] = useState(there)
  if (there && !stays) setStays(true)

  // One that ends while it is open is shut for good, and you are told.
  const was = useRef<string>(undefined)
  useEffect(() => {
    if (was.current !== undefined && open === undefined && expanded === was.current) setExpanded(null)
    was.current = open
  }, [open, expanded, setExpanded])

  // What comes is read out, once. (Not what is there from the start.)
  const [news, setNews] = useState('')
  const known = useRef<Set<string>>(null)
  useEffect(() => {
    const fresh = known.current && activities.find((one) => !known.current?.has(one.id))
    known.current = new Set(activities.map((one) => one.id))
    if (fresh) setNews(fresh.label)
  }, [activities])

  // The last one took the focus with it: it stays at this place of the page.
  const [begun, setBegun] = useState(false)
  useEffect(() => setBegun(true), [])
  useLayoutEffect(() => {
    if (!there && own.current?.contains(document.activeElement)) own.current.focus({ preventScroll: true })
  }, [there])

  return (
    <div
      ref={(el) => {
        own.current = el
        if (typeof ref === 'function') return ref(el)
        if (ref) ref.current = el
      }}
      role="group"
      aria-label={label}
      // (The pane that opens over it does not picture it.)
      data-glass-skip=""
      tabIndex={-1}
      className={`@container pointer-events-none flex justify-center outline-none ${fills(className)} ${className}`}
      {...rest}
    >
      <span role="status" className="sr-only fixed!">
        {news}
      </span>
      {stays && <Island shown={shown} there={there} arrives={begun} expanded={open ?? null} onExpand={setExpanded} onGone={() => setStays(false)} size={size} surface={surface} tempo={tempo} contentClassName={contentClassName} />}
    </div>
  )
}

export default GlassDynamicIsland
