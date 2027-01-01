'use client'

// GlassBackToTop — a round button of glass that comes up once one is some way down a long page, and
// takes one back to its top.
//
//   <GlassBackToTop />                                        // anywhere on the page
//   <GlassBackToTop showProgress />                           // a ring round the arrow: how much has been read
//   <GlassBackToTop extended position="bottom-center" />      // the words too
//   <div className="relative"><div className="overflow-y-auto">…</div><GlassBackToTop className="absolute" /></div>
//
// It floats over the bottom corner, as GlassFloatingActionButton does; where both are on a page, lift this one
// with `className="bottom-24"`. It needs no telling what scrolls: that is the page, or the box it lies over.
// The way up is the browser's own smooth scroll, which a wheel or a finger stops. The focus goes to the top
// too, so that Tab begins there. With reduced motion it jumps and only fades. Without WebGL2 it is a plain
// frosted button. Needs @ui-sdk/core and @ui-sdk/react. COPY VERBATIM. MIT, see LICENSE.

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'

import { BUTTON_SQUARE, GlassButton, type GlassButtonProps } from './glass-button'
import { SLACK, floats, useDial } from './glass-floating-action-button'
import { Glyph, SPRING, goesWith, still } from './glass-parts'
import { GlassProgressCircle } from './glass-progress-circle'

export type GlassBackToTopProps = {
  /** What it does: its name, and what it shows when `extended`. Default `Back to top`. */
  label?: string
  /** Show the label beside the icon. Default false. */
  extended?: boolean
  /** How far down one is before it comes (px). Default 400. */
  after?: number
  /** A ring round the icon that fills on the way down. Default false. */
  showProgress?: boolean
  /** An icon in place of the arrow. */
  icon?: ReactNode
  /** 40 or 48 px. Default `lg`. */
  size?: 'md' | 'lg'
  /** Where it stands along the bottom edge. Default `bottom-end`. */
  position?: 'bottom-start' | 'bottom-center' | 'bottom-end'
  /** On its place: `bottom-24` lifts it over another button or a tab bar, `absolute` keeps it in a frame of your own. */
  className?: string
  style?: CSSProperties
  /** On the glass: with `material="tinted"`, its colour (`bg-*`). */
  buttonClassName?: string
  // (`surface`, `tint` and `pull` are Button's and go to the glass.)
} & Omit<GlassButtonProps, 'children' | 'className' | 'style' | 'icon' | 'iconPosition' | 'size' | 'asChild' | 'slack' | 'backdrop' | 'type'>

/** It is out of the page this long after it goes (ms): the time of its fade. */
const GONE = 150

const scrolls = (box: Element) => box.scrollHeight > box.clientHeight && (box === document.scrollingElement || /auto|scroll/.test(getComputedStyle(box).overflowY))
/** Whether `box` is what goes by under `el`. */
function under(el: Element, box: Element) {
  if (el.contains(box) || !scrolls(box) || goesWith(el, box)) return false
  if (box === document.scrollingElement) return true
  const a = box.getBoundingClientRect()
  const b = el.getBoundingClientRect()
  return b.left >= a.left && b.right <= a.right && b.top >= a.top && b.bottom - 20 <= a.bottom /* (half a button: a sheet from the top has its handle under the box) */
}
/** What it stands in where that lies over the page: a sheet, a dialog, a panel of yours that is `fixed` and has a box under it. The page behind is not what goes by under it. */
function paneOf(el: Element) {
  let pane = el.closest('[role=dialog],[role=alertdialog]')
  const dialog = !!pane
  for (let at = el.parentElement; at; at = at.parentElement) if (getComputedStyle(at).position === 'fixed') pane = at
  return pane && (dialog || [pane, ...pane.querySelectorAll('*')].some((box) => under(el, box))) ? pane : null
}
/** The outermost box that goes by under it: a table on the page that scrolls by itself is not the page. */
function boxOf(el: Element, from: Element | null) {
  const pane = paneOf(el)
  let box: Element | null = null
  for (let at = from; at; at = at.parentElement) if ((!pane || pane.contains(at)) && under(el, at)) box = at
  return box
}

/** How far down one is: past `after`, and which share of the whole way. */
function useWay(after: number, shares: boolean) {
  const root = useRef<HTMLDivElement>(null)
  const box = useRef<Element | null>(null)
  const [far, setFar] = useState(false)
  const [share, setShare] = useState(0)
  useEffect(() => {
    let heard = false
    const size = new ResizeObserver(() => read(box.current))
    const read = (from: Element | null) => {
      const el = root.current
      const found = el && boxOf(el, from)
      if (!found) {
        // (What it was over has become short: there is no way left.)
        if (box.current && !scrolls(box.current)) setFar(false)
        return
      }
      if (box.current !== found || !heard) {
        // (Taken out of the page, or hidden with its tab, it scrolls no more and says nothing: its size does.)
        size.disconnect()
        size.observe(found)
        heard = true
      }
      box.current = found
      const whole = found.scrollHeight - found.clientHeight
      // (Pulled past its ends, a page on a phone comes back by itself.)
      const at = Math.max(0, Math.min(found.scrollTop, whole))
      setFar(at > after)
      // (In whole per cent: a render for each, not for each pixel.)
      if (shares) setShare(Math.round((at / whole) * 100))
    }
    const hear = (event: Event) => read(event.target instanceof Element ? event.target : document.scrollingElement)
    // (A page one comes back to is scrolled already. In a frame, it is whatever is scrolled there.)
    const look = () => {
      read(document.scrollingElement)
      if (!box.current) for (const each of root.current?.offsetParent?.querySelectorAll('*') ?? []) if (each.scrollTop > 0) read(each)
      if (box.current) read(box.current)
    }
    look()
    addEventListener('scroll', hear, { capture: true, passive: true })
    addEventListener('resize', look)
    return () => {
      size.disconnect()
      removeEventListener('scroll', hear, { capture: true })
      removeEventListener('resize', look)
    }
  }, [after, shares])
  return { root, box, far, share }
}

/** The focus goes to the top of `box` without a scroll or a ring, so that Tab goes on from there. */
function focusOn(box: Element) {
  const el = box === document.scrollingElement ? document.body : (box as HTMLElement)
  const own = el.getAttribute('tabindex')
  const { outline } = el.style
  if (own === null) el.tabIndex = -1
  el.style.outline = 'none'
  el.focus({ preventScroll: true })
  const back = () => {
    if (own === null) el.removeAttribute('tabindex')
    el.style.outline = outline
  }
  if (document.activeElement === el) el.addEventListener('blur', back, { once: true })
  else back()
}

/** The way up. A list whose rows find their height on the way (GlassVirtualList) ends the browser's glide: where it has stood still for `RESTS` ms it is there at once. Whoever takes hold of it meanwhile stays where they are. */
const RESTS = 150
function rise(box: Element) {
  box.scrollTo({ top: 0, behavior: still() ? 'instant' : 'smooth' })
  const off = new AbortController()
  let timer = 0
  const wait = () => {
    clearTimeout(timer)
    timer = window.setTimeout(() => {
      off.abort()
      if (box.scrollTop > 0) box.scrollTo({ top: 0, behavior: 'instant' })
    }, RESTS)
  }
  const stop = (event: Event) => {
    clearTimeout(timer)
    // (A finger holds the page: the browser's own glide would go on under it.)
    if ((event as PointerEvent).pointerType === 'touch') box.scrollTo({ top: box.scrollTop, behavior: 'instant' })
    off.abort()
  }
  for (const type of ['wheel', 'pointerdown', 'touchstart', 'keydown']) addEventListener(type, stop, { signal: off.signal, capture: true, passive: true })
  addEventListener('scroll', wait, { signal: off.signal, capture: true, passive: true })
  wait()
}

const Shown = createContext<{ icon: ReactNode; label: string; extended: boolean; share: number | null }>({ icon: null, label: '', extended: false, share: null })
/** The icon, in its ring, and the word. (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
  const { icon, label, extended, share } = useContext(Shown)
  return (
    <span aria-hidden className={`flex items-center ${share === null ? 'gap-2' : 'gap-2.5'}`}>
      {share === null ? (
        <span className="inline-flex shrink-0">{icon}</span>
      ) : (
        <span className="relative grid shrink-0 place-items-center">
          {/* (The buttons give an svg in them a size of their own: the ring keeps its own.) */}
          <span className="inline-flex [&_svg]:size-full!">
            <GlassProgressCircle size="sm" value={share} aria-label="…" />
          </span>
          <span className="absolute inline-flex [&_svg]:size-4!">{icon}</span>
        </span>
      )}
      {extended && <span>{label}</span>}
    </span>
  )
}

export function GlassBackToTop({
  label = 'Back to top',
  extended = false,
  after = 400,
  showProgress = false,
  icon = <Glyph name="arrow-up" />,
  size = 'lg',
  position = 'bottom-end',
  className = '',
  buttonClassName = '',
  style,
  onClick,
  ...rest
}: GlassBackToTopProps) {
  const { root, box, far: down, share } = useWay(after, showProgress)
  const aside = useDial(position)
  const far = down && !aside
  const [there, setThere] = useState(far)
  if (far && !there) setThere(true)
  useEffect(() => {
    if (far || !there) return
    const timer = setTimeout(() => setThere(false), GONE)
    return () => clearTimeout(timer)
  }, [far, there])
  return (
    <div ref={root} style={style} data-glass-skip="" className={`isolate ${floats(className, position)} ${className}`}>
      {there && (
        <div
          inert={!far}
          data-gone={far ? undefined : ''}
          className="[transition:opacity_.2s_ease-out,scale_.6s_var(--spring)] motion-safe:starting:scale-[0.92] starting:opacity-0 data-gone:scale-[0.97] data-gone:opacity-0 data-gone:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100!"
          style={{ '--spring': SPRING } as object}
        >
          <Shown.Provider value={{ icon, label, extended, share: showProgress ? share : null }}>
            <GlassButton
              aria-label={label}
              {...rest}
              slack={SLACK}
              size={size}
              onClick={(event: MouseEvent<HTMLElement>, details) => {
                const done = onClick?.(event, details)
                if (event.defaultPrevented || !box.current) return done
                // (The focus first: a Sheet scrolls to what gets it, and would call off the way up.)
                focusOn(box.current)
                rise(box.current)
                return done
              }}
              className={`${!extended ? BUTTON_SQUARE[size] : !showProgress ? '' : size === 'lg' ? 'ps-2!' : 'ps-1!'} ${buttonClassName}`}
            >
              <Face />
            </GlassButton>
          </Shown.Provider>
        </div>
      )}
    </div>
  )
}

export default GlassBackToTop
