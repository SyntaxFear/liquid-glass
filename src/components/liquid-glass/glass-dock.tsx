'use client'

// GlassDock — the apps, rooms or tools one goes back to all day, as icons in one row of glass at the
// foot of a window. The icon under the pointer grows, its neighbours with it, and the glass makes
// room at its two ends: nothing around the dock moves, and an icon never slips from under the pointer.
//
//   <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
//     <GlassDockItem label="Mail" icon={<MailIcon />} badge={3} running onSelect={() => open('mail')} />
//     <GlassDockItem label="Notes" icon={<NoteIcon />} onSelect={() => start('notes')} />   // a promise: the icon hops until it settles
//     <GlassDockSeparator />
//     <GlassDockItem label="Help" icon={<HelpIcon />} asChild><a href="/help" /></GlassDockItem>
//   </GlassDock>
//
// Each item is its icon, and its `label` comes in a tooltip and is read out. `running` puts a dot under
// it, `badge` a count or a short word on its corner. `color` makes the tile that colour under a white
// icon, and `children` is a face of your own (an app's picture), as large as the tile. A finger and
// reduced motion change no sizes. Where there is little room beside the row the icons grow less, and
// where the row itself has none it scrolls sideways.
//
// UI SDK's Toolbar owns the behaviour (one tab stop for the row, the arrow keys, Home and End) and its
// Tooltip the names; the kit's engine owns the glass and the motion.
// Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted row, whose icons keep their size.
// COPY VERBATIM. MIT, see LICENSE.

import { Toolbar, ToolbarButton, ToolbarSeparator } from '@ui-sdk/react/toolbar'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { Children, cloneElement, createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type HTMLAttributes, type ReactElement, type ReactNode, type Ref, type RefObject } from 'react'

import { SPRINGS, clamp, getGlassEngine, stepSpring, type GlassTempo } from './engine'
import { BUTTON_FALLBACK } from './glass-button'
import { GlassCounter } from './glass-counter'
import { GlassLayer } from './glass-layer'
import { zoomOf } from './controls/shared'
import { LINE, PICKED_RED, hugs, noWider, onlyChild, onlyMost, softButton, still } from './glass-parts'
import { NO_BARS } from './glass-scroll-bar'
import { useSideFade } from './glass-side-fade'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'
import { GlassTooltipShared, createTooltipController } from './glass-tooltip'

export type GlassDockSize = 'sm' | 'md' | 'lg'

export type GlassDockProps = {
  /** Its GlassDockItems and GlassDockSeparators, in order. */
  children?: ReactNode
  /** What the row is, for a screen reader ("Apps"). */
  'aria-label'?: string
  /** How large an icon's tile is at rest: 32, 40 or 48 px. Default `lg`, the size for a finger. */
  size?: GlassDockSize
  /** The icons grow under a mouse and as the arrow keys go along them. Default true. */
  magnify?: boolean
  /** What the glass is made of. Default: the GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** How fast its glass moves. */
  tempo?: GlassTempo
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassDockItemProps = {
  /** Its name: in the tooltip, and read out. */
  label: string
  /** The icon, half as large as the tile. */
  icon?: ReactNode
  /** Any CSS colour for the tile. The icon on it is white. */
  color?: string
  /** A face of your own in place of the icon (an app's picture), as large as the tile. With `asChild`: your link, empty. */
  children?: ReactNode
  /** A count, or a short word, on its corner. Nothing for 0; `99+` over 99. */
  badge?: number | string | null
  /** The badge in words. Default: `n new`, or the word itself. */
  badgeLabel?: string | ((count: number) => string)
  /** The app is open: a dot under the icon. Default false. */
  running?: boolean
  /** The dot in words. Default `open`. */
  runningLabel?: string
  /** What a press does. Return a promise, and the icon hops until it settles. */
  onSelect?: () => unknown
  disabled?: boolean
  /** Renders on the one child, a link of yours, which gets the icon. Default false. */
  asChild?: boolean
  className?: string
} & Omit<ComponentProps<'button'>, 'children' | 'className' | 'onSelect' | 'color' | 'disabled' | 'aria-label'>

/** One look, three sizes. The dock's corner is the tile's and the room between them: the two run round one centre. */
const SIZES = {
  // kit-ok: corners that grow with the tile, a quarter of it and more: an app's icon, which no control of the kit is.
  sm: { soft: 'md', tile: 'rounded-[10px]! [&_svg]:size-4!', row: 'gap-1.5 p-1.5', body: 'rounded-[16px]', badge: '-end-1.5 -top-1.5 h-4 min-w-4 px-1 text-[10px] leading-4', before: 'before:-inset-x-[3px]!' },
  md: { soft: 'lg', tile: 'rounded-[12px]! [&_svg]:size-5!', row: 'gap-2 p-2', body: 'rounded-[20px]', badge: '-end-2 -top-2 h-5 min-w-5 px-1.5 text-xs leading-5', before: 'before:-inset-x-1' },
  lg: { soft: 'xl', tile: 'rounded-[14px]! [&_svg]:size-6!', row: 'gap-2 p-2', body: 'rounded-[22px]', badge: '-end-1.5 -top-1.5 h-5 min-w-5 px-1.5 text-xs leading-5', before: 'before:-inset-x-1' },
} as const

/** The icon under the pointer is half as large again, and two and a half places to each side grow with it, less and less. */
const MAGNIFY = { by: 0.5, reach: 2.5 }

/** A hop: up as a thrown thing goes, and down as it falls, for as long as the work runs. */
const HOP: Keyframe[] = [
  // kit-ok: a fall is no curve of the kit's.
  { translate: '0 0', easing: 'cubic-bezier(0.33,1,0.68,1)' },
  { translate: '0 -30%', easing: 'cubic-bezier(0.32,0,0.67,0)' },
  { translate: '0 0' },
]
const BREATHE: Keyframe[] = [{ opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }]

const DockContext = createContext<{ size: GlassDockSize; tips?: ReturnType<typeof createTooltipController> }>({ size: 'lg' })

/** How far a row may reach out of its place to each side before a box around it cuts it, or the window does. */
function roomBeside(el: HTMLElement) {
  const box = el.getBoundingClientRect()
  let [left, right] = [0, document.documentElement.clientWidth]
  for (let at = el; getComputedStyle(at).position !== 'fixed' && at.parentElement && at.parentElement !== document.body; ) {
    at = at.parentElement
    const { overflowX, contain } = getComputedStyle(at)
    if (overflowX === 'visible' && !/paint|strict|content/.test(contain)) continue
    const start = at.getBoundingClientRect().left + at.clientLeft
    left = Math.max(left, start)
    right = Math.min(right, start + at.clientWidth)
  }
  // (Less 2 px: the spring goes a little past its goal.)
  return [box.left - left - 2, right - box.right - 2].map((free) => Math.max(0, free))
}

/**
 * The growing. The row is a stretch of rubber held at the pointer: every place on it moves away from
 * there by as much as what lies between has grown, and the place under the pointer stays. The icons
 * only get a `transform`; the glass is made longer by a margin at each end that takes back what its
 * padding gives, so its box in the page keeps the size it has at rest.
 */
function useMagnify(root: RefObject<HTMLDivElement | null>, host: RefObject<HTMLDivElement | null>, row: RefObject<HTMLDivElement | null>, on: boolean) {
  useEffect(() => {
    const [frame, body, line] = [root.current, host.current, row.current]
    const engine = getGlassEngine()
    if (!on || !engine || !frame || !body || !line) return
    /** How much of it there is (0 to 1), and where it is held (px from the row's left). */
    const much = { x: 0, v: 0 }
    const at = { x: 0, v: 0 }
    let goal = 0
    let place = 0
    let byHand = false
    let over = 0
    let release: (() => void) | undefined
    let parts: { el: HTMLElement; tile: HTMLElement | null; middle: number }[] = []
    let reach = 0
    let free = [0, 0]
    let by: number = MAGNIFY.by

    const measure = () => {
      parts = Array.from(line.children, (child) => {
        const el = child as HTMLElement
        return { el, tile: el.querySelector<HTMLElement>('[data-glass-dock-tile]'), middle: el.offsetLeft + el.offsetWidth / 2 }
      })
      const tile = parts.find((part) => part.tile)?.el.offsetWidth ?? 0
      reach = MAGNIFY.reach * (tile + parseFloat(getComputedStyle(line).columnGap || '0'))
      free = roomBeside(frame)
    }
    /** All that has grown between the pointer and a place `u` px from it, for tiles that grow to twice their size. */
    const between = (u: number) => {
      const c = clamp(u, -reach, reach)
      return reach ? (c + (reach / Math.PI) * Math.sin((Math.PI * c) / reach)) / 2 : 0
    }
    /** How far that place is pushed away. */
    const pushed = (u: number) => much.x * by * between(u)
    const write = () => {
      const none = much.x === 0
      // (No more than the free room takes at that end.)
      by = Math.min(MAGNIFY.by, free[0] / Math.max(1, between(at.x)), free[1] / Math.max(1, between(line.offsetWidth - at.x)))
      for (const { el, tile, middle } of parts) {
        const u = middle - at.x
        const grown = Math.abs(u) < reach ? (much.x * by * (1 + Math.cos((Math.PI * u) / reach))) / 2 : 0
        el.style.transform = none ? '' : `translateX(${pushed(u).toFixed(2)}px)`
        if (tile) tile.style.transform = none ? '' : `scale(${(1 + grown).toFixed(4)})`
      }
      const left = none ? '' : `${-pushed(-at.x).toFixed(2)}px`
      const right = none ? '' : `${pushed(line.offsetWidth - at.x).toFixed(2)}px`
      body.toggleAttribute('data-glass-dock-grown', !none)
      body.style.paddingLeft = left
      body.style.paddingRight = right
      body.style.marginLeft = left && `-${left}`
      body.style.marginRight = right && `-${right}`
      body.dispatchEvent(new Event('glass-measure'))
    }
    const step = (dt: number) => {
      const t = Math.min(dt, 1 / 30)
      // (Where it is held only counts once some of it is there: it begins under the pointer, not on its way to it.)
      if (much.x === 0) ((at.x = place), (at.v = 0))
      const grows = stepSpring(much, goal, SPRINGS.slide, t)
      const goes = stepSpring(at, place, byHand ? SPRINGS.drag : SPRINGS.slide, t)
      if (much.x < 0.001 && goal === 0 && much.v <= 0) ((much.x = 0), (much.v = 0))
      write()
      if ((grows && much.x !== 0) || (goes && much.x !== 0)) return true
      release = undefined
      return false
    }
    const go = (next: number, where = place) => {
      if (next === goal && where === place) return
      if (!next && !goal) return
      if (much.x === 0) measure()
      goal = next
      place = where
      release ??= engine.drive(step)
    }
    /** Where the focus is, when the keyboard brought it. */
    const held = () => {
      const tile = line.querySelector<HTMLElement>('[data-glass-dock-tile]:focus-visible')
      const part = tile?.closest<HTMLElement>('[data-glass-dock-part]')
      return part ? part.offsetLeft + part.offsetWidth / 2 : null
    }
    const rest = () => {
      byHand = false
      const middle = held()
      go(middle === null || still() ? 0 : 1, middle ?? place)
    }
    /** Where the pointer is, along the row. */
    const under = () => clamp((over - frame.getBoundingClientRect().left) / zoomOf(frame), 0, frame.offsetWidth)
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || still()) return
      byHand = true
      over = event.clientX
      go(1, under())
    }
    const onLeave = () => rest()
    const onFocus = () => !byHand && rest()
    const onBlur = (event: FocusEvent) => !byHand && !line.contains(event.relatedTarget as Node | null) && go(0)
    // (Icons that come and go, or another font size, while it is out.)
    const news = () => {
      if (much.x === 0) return
      measure()
      // (The row may have moved under a pointer that stands still.)
      if (goal && byHand) go(1, under())
      write()
    }
    const size = new ResizeObserver(news)
    size.observe(line)
    const parted = new MutationObserver(news)
    parted.observe(line, { childList: true })
    // (And a page that turns: each icon then stands somewhere else.)
    parted.observe(document.documentElement, { attributeFilter: ['dir'] })
    body.addEventListener('pointermove', onMove)
    body.addEventListener('pointerleave', onLeave)
    body.addEventListener('focusin', onFocus)
    body.addEventListener('focusout', onBlur)
    // (The keys may be here before this is.)
    rest()
    return () => {
      release?.()
      size.disconnect()
      parted.disconnect()
      body.removeEventListener('pointermove', onMove)
      body.removeEventListener('pointerleave', onLeave)
      body.removeEventListener('focusin', onFocus)
      body.removeEventListener('focusout', onBlur)
      much.x = 0
      write()
    }
  }, [root, host, row, on])
}

/** Whether all of the row is seen: only then may an icon grow out of it. Until that is known, and without a script, the row is a box that scrolls. */
function useRoom(row: RefObject<HTMLDivElement | null>) {
  const [room, setRoom] = useState(false)
  useLayoutEffect(() => {
    const line = row.current
    if (!line) return
    const measure = () => {
      // (Added up, and not `scrollWidth`: that counts what the icons have grown by.)
      const { columnGap, paddingLeft, paddingRight } = getComputedStyle(line)
      const icons = Array.from(line.children as HTMLCollectionOf<HTMLElement>)
      const wide = icons.reduce((sum, el) => sum + el.offsetWidth, 0) + (parseFloat(columnGap) || 0) * Math.max(0, icons.length - 1)
      setRoom(wide + parseFloat(paddingLeft) + parseFloat(paddingRight) <= line.clientWidth + 1)
    }
    const size = new ResizeObserver(measure)
    const watch = () => {
      size.disconnect()
      for (const el of [line, ...line.children]) size.observe(el)
    }
    const parted = new MutationObserver(() => (watch(), measure()))
    parted.observe(line, { childList: true })
    watch()
    measure()
    return () => {
      size.disconnect()
      parted.disconnect()
    }
  }, [row])
  return room
}

export function GlassDock({ children, size = 'lg', magnify = true, surface, tempo, className = '', ref, 'aria-label': label, 'aria-labelledby': labelledBy, ...rest }: GlassDockProps) {
  const own = useRef<HTMLDivElement>(null)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLDivElement | null) => {
      own.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  const host = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const [tips] = useState(createTooltipController)
  const made = useGlassSurface(surface, DEFAULT_SURFACE)
  const room = useRoom(row)
  useSideFade(row, !room)
  useMagnify(own, host, row, magnify && room)
  return (
    <div
      ref={hold}
      // (With nothing in it there is no dock.)
      hidden={!Children.toArray(children).length}
      className={`min-w-0 ${hugs(className)} ${noWider(className)} ${onlyMost(className) ? 'grid grid-cols-[minmax(0,1fr)]' : ''} ${className}`}
      {...rest}
    >
      <Toolbar ref={host} aria-label={label} aria-labelledby={labelledBy} data-glass-host="" data-glass-tempo={tempo} className={`flex select-none ${SIZES[size].body} ${BUTTON_FALLBACK}`}>
        {/* The glass layer must be the host's first child. It holds still: an icon answers for itself. */}
        <GlassLayer surface={made} swell={false} slack={{ x: 48 }} />
        <div
          ref={row}
          {...(room ? undefined : { 'data-drawer-no-drag': '', 'data-carousel-no-drag': '' })}
          className={`relative flex min-w-0 flex-1 items-center justify-[safe_center] ${SIZES[size].row} ${room ? '' : `scroll-px-8 overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-[inherit] ${NO_BARS}`}`}
        >
          <DockContext.Provider value={{ size, tips }}>{children}</DockContext.Provider>
        </div>
      </Toolbar>
      <GlassTooltipShared controller={tips} />
    </div>
  )
}

/** The icon hops while the work runs, and comes down before it rests. */
function useHop(face: RefObject<HTMLElement | null>, busy: boolean) {
  useEffect(() => {
    const el = face.current
    if (!busy || !el) return
    const hop = el.animate(still() ? BREATHE : HOP, { duration: 600, iterations: Infinity })
    return () => {
      const { currentIteration } = hop.effect?.getComputedTiming() ?? {}
      hop.effect?.updateTiming({ iterations: (currentIteration ?? 0) + 1 })
    }
  }, [face, busy])
}

/** One icon of the dock. */
export function GlassDockItem({ label, icon, color, children, badge, badgeLabel, running = false, runningLabel = 'open', onSelect, onClick, disabled = false, asChild = false, className = '', style, ...rest }: GlassDockItemProps) {
  const { size, tips } = useContext(DockContext)
  const s = SIZES[size]
  const [busy, setBusy] = useState(false)
  const at = useRef(false)
  const face = useRef<HTMLSpanElement>(null)
  useHop(face, busy)

  const count = typeof badge === 'number' && badge > 0 ? Math.floor(badge) : 0
  const word = typeof badge === 'string' ? badge : ''
  const said = typeof badgeLabel === 'string' ? badgeLabel : count ? (badgeLabel ? badgeLabel(count) : `${count} new`) : word
  const marked = count > 0 || word !== ''
  const link = asChild ? onlyChild<{ children?: ReactNode }>(children) : null

  const press = (event: Parameters<NonNullable<typeof onClick>>[0]) => {
    if (at.current || disabled) return event.preventDefault()
    onClick?.(event)
    if (event.defaultPrevented) return
    const work = onSelect?.()
    if (!work || typeof (work as Promise<unknown>).then !== 'function') return
    at.current = true
    setBusy(true)
    // (A failure is yours to show: it goes on to where nobody has caught it.)
    void Promise.resolve(work).finally(() => {
      at.current = false
      setBusy(false)
    })
  }

  const look = (
    <>
      <span ref={face} aria-hidden className={`grid size-full place-items-center rounded-[inherit] ${asChild || !children ? '' : 'overflow-clip [&>*]:size-full [&>img]:object-cover [&>svg]:size-full!'}`}>
        {asChild ? icon : (children ?? icon)}
      </span>
      {marked && (
        // (`contain`: what the counter says unseen stays in here, or far along a row that scrolls it would make the page wider.)
        <span aria-hidden className={`absolute grid contain-layout max-w-[calc(100%+0.5rem)] place-items-center rounded-full ${s.badge} font-semibold tabular-nums ${PICKED_RED}`}>
          {word ? <span className="max-w-full truncate">{word}</span> : <GlassCounter value={Math.min(count, 99)} text={count > 99 ? '99+' : undefined} follow />}
        </span>
      )}
    </>
  )
  const button = (
    <ToolbarButton
      disabled={disabled}
      type={link ? undefined : 'button'}
      render={link ? cloneElement(link, undefined, look) : undefined}
      data-glass-pick=""
      data-glass-dock-tile=""
      aria-busy={busy || undefined}
      {...rest}
      aria-label={[label, running && runningLabel, marked && said].filter(Boolean).join(', ')}
      onClick={press}
      style={{ backgroundColor: color, ...style }}
      // (The ring lies inside, clear of the dot.)
      // (Grown, it stands out over the glass: a frost under its soft fill keeps the rim from showing through.)
      // (`before` is the half of the room to each neighbour: the pointer goes along the row without falling between two.)
      className={`${softButton(s.soft, 'quiet', true)} ${s.tile} origin-bottom focus-visible:-outline-offset-2! before:absolute before:inset-y-0 ${s.before} in-data-[glass-dock-grown]:backdrop-blur-md ${color ? 'text-white focus-visible:outline-white! hover:brightness-95 dark:hover:brightness-110' : ''} ${className}`}
    >
      {link ? undefined : look}
    </ToolbarButton>
  )
  return (
    <div data-glass-dock-part="" className="relative flex shrink-0">
      <TooltipTrigger
        {...(button.props as ComponentProps<'button'>)}
        controller={tips}
        payload={label}
        // (It has its name already: a screen reader is not told it twice.)
        render={({ 'aria-describedby': _, ...props }: ComponentProps<'button'>) => cloneElement(button as ReactElement<ComponentProps<'button'>>, props)}
      />
      {running && <span aria-hidden className="absolute start-1/2 top-full mt-px size-1 -translate-x-1/2 rounded-full bg-current opacity-60 rtl:translate-x-1/2 forced-colors:bg-[CanvasText]" />}
    </div>
  )
}

/** A hairline between two groups of icons. */
export function GlassDockSeparator({ className = '' }: { className?: string }) {
  return (
    <div className="shrink-0 self-stretch py-1">
      <ToolbarSeparator className={`h-full w-px rounded-full ${LINE} ${className}`} />
    </div>
  )
}

export default GlassDock
