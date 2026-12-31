'use client'

// Things put in order by hand, without a look: what a press, a held finger or a key lifts, how it goes
// after the hand, how the others make room for it, what scrolls at an edge, and how it lands. Used by
// GlassSortableList (glass-sortable-list.tsx, which draws the rows and the glass) and by GlassKanban;
// a component with a look of its own can stand on it too.
//
//   const [sortable] = useState(() => createSortable(() => does.current))
//   useLayoutEffect(() => sortable.join('todo', list.current!, () => ({ layout: 'vertical' })), [])
//   <ul ref={list} onPointerDown={(e) => sortable.press('todo', e)} onClick={(e) => sortable.click('todo', e)}>
//     <li data-sortable-row="milk"><div>Milk <button data-sortable-handle /></div></li>
//   </ul>
//
// What it asks of the page: the list is a flex box or a grid; its rows are its children, marked with
// their value; the first element in a row is its face, as large as the row, and the face is what rises.
// While one is lifted, its row stays behind as the room it would land in (`data-sortable-room`), and the
// face (`data-lifted`) goes into the browser's top layer, so that no box it is in can cut it. The rows are
// really laid out in their new order (CSS `order`), whatever their sizes, and slide there from where they
// were; React is told once, when the row is let go. Around a change of the rows call `note` just before
// React makes it and `settle` just after: rows slide then too, whoever changed them. And call `check` once a
// list is turned off: a row that is held then goes back.
//
// It writes on the elements on the glass engine's frame (`engine.drive`), so that glass under the face
// (`pane`) is drawn where the face is on that same frame. It renders nothing.
// COPY VERBATIM. MIT, see LICENSE.

import { SPRINGS, clamp, getGlassEngine, rubberBand, stepSpring, type Spring } from './engine'
import { followGlass } from './glass-layer'
import { heightOf, isShown, still } from './glass-parts'

/** A place in a list, counted without the one that is moving: from 0. */
export type SortablePlace = { list: string; index: number }
export type SortableLayout = 'vertical' | 'horizontal' | 'grid'

/** What the one who draws the rows is told, and what it gives. Read anew each time. */
export type SortableDoes = {
  /** One is lifted. What is to go under it (`pane`) is there when this returns. */
  onLift?: (value: string, at: SortablePlace) => void
  /** It would land somewhere else now. */
  onOver?: (value: string, to: SortablePlace, from: SortablePlace) => void
  /** It was let go: put it there. (`to` is `from` where it did not move.) Rows that are not changed within a tenth of a second go back. */
  onDrop: (value: string, to: SortablePlace, from: SortablePlace) => void
  /** It was put back, or taken away while it was held. */
  onCancel?: (value: string, at: SortablePlace) => void
  /** It has landed, and nothing is lifted any more. */
  onRest?: () => void
  /** An element that goes along under the lifted one, as large and as round: the glass. */
  pane?: () => HTMLElement | null
  /** How far it leans with its speed, in degrees. Default 0. */
  tilt?: number
}

/** How a list is made. Read anew each time. */
export type SortableHow = {
  layout: SortableLayout
  /** Only what is marked `data-sortable-handle` lifts a row. Without it the whole row does, but for the controls in it. */
  handle?: boolean
  /** Nothing in it can be lifted, and nothing can be put in it. */
  disabled?: boolean
  /** What ends where its rows end: with other rows it goes to its new height as they go to their places, and what stands under it goes along. */
  edge?: () => HTMLElement | null
}

type Point = { x: number; y: number }
type Slide = { x: Spring; y: Spring }
/** Where a row is laid out, from the start of what the list holds. */
type Spot = Point & { w: number; h: number }
/** (`k`: how large it is seen, where what it stands in is scaled. Spots and slides are in its own px, all else in the window's.) */
type List = { name: string; el: HTMLElement; how: () => SortableHow; k: number; rows: HTMLElement[]; spots: Map<HTMLElement, Spot>; was?: Map<HTMLElement, Spot>; tall?: number }
type Press = Pick<PointerEvent, 'target' | 'button' | 'isPrimary' | 'pointerId' | 'pointerType' | 'clientX' | 'clientY' | 'defaultPrevented'>

type Hand = {
  value: string
  row: HTMLElement
  face: HTMLElement
  home: List
  from: number
  /** Where it would land. */
  list: List
  index: number
  /** What keeps that place in a list that is not its own. */
  stand: HTMLElement | null
  size: { w: number; h: number }
  /** In the top layer nothing around it scales it: it is as large as it was seen (its list's `k`). */
  k: number
  /** Who holds it; nobody once it is let go. */
  by: 'pointer' | 'keys' | null
  /** It was lifted by the keys: the focus goes where it goes. */
  led: boolean
  /** The pointer, how far inside the face it took it, and whether it has moved since. */
  pointer: Point
  grab: Point
  went: boolean
  /** Where the pointer took it. */
  taken: Point
  /** Where the face is in the window, as last written, and its speed there (px/s). */
  at: Point
  speed: Point
  /** Let go or led by the keys: how far it still is from its place. */
  off: Slide
  /** How high it is (0–1), and how far it leans (degrees). */
  lift: Spring
  tilt: Spring
  /** Let go in a new place: the timer until the rows have to be in their new order. */
  waits: number
  /** What scrolls around it, whether that goes by steps (a box that snaps), and how deep in its first and its last edge the pointer has been all along (px): from there on they pull. */
  scrollers: { box: HTMLElement; steps: boolean; deep: Record<'x' | 'y', [number, number]> }[]
}

export type Sortable = {
  /** A list takes part, under a name that is its own. Returns the way out. */
  join: (name: string, el: HTMLElement, how: () => SortableHow) => () => void
  /** The element of a list that takes part. */
  element: (name: string) => HTMLElement | undefined
  /** The list's `onPointerDown`. */
  press: (name: string, event: Press) => void
  /** The list's `onClick`: Space, Enter or a screen reader's press on a handle lifts the row and lets it go. */
  click: (name: string, event: Pick<MouseEvent, 'target' | 'detail' | 'defaultPrevented'>) => void
  /** Just before the rows change on the page, and just after. */
  note: () => void
  settle: () => void
  /** A list may have been turned off: what is held of it, or over it, goes back. */
  check: () => void
}

/** How the face rises: 2% larger. */
const RISE = 0.02
/** A mouse has gone this far (px) before a whole row comes along: a click stays a click. A finger rests this long (ms), and may tremble this much (px): one that goes further scrolls. */
const START = { mouse: 4, finger: 10, hold: 200 }
/** This near an edge (px, a quarter of a small box at most) what is there scrolls, at most this fast (px/s). */
const SCROLL = { edge: 56, speed: 1100 }
/** What snaps goes one step after another there: the first after this long (ms), the next after a longer while. */
const STEP = { first: 250, next: 900 }
/** The keys keep a row at least this far inside what scrolls (px). */
const INSIDE = 6
/** How far past the ends of its list a row can be pulled where there is no other list (px). */
const BAND = 24
/** Let go, it comes down once it is this near its place (px): over the others, not among them. */
const DOWN = 24
/** The speed at which it leans as far as it may (px/s). */
const LEAN = 900
/** The glass takes a new picture of what is under it at most this often (ms) while that moves: under its frost no more is seen. */
const PICTURE = 32

const HANDLE = '[data-sortable-handle]'
const CONTROL = 'button,input,select,textarea,summary,[contenteditable],[role=button],[role=slider],[role=switch],[role=checkbox]'

/** What the browser gives an element in its top layer, taken back: a look of yours still wins. Render it once (React 19 keeps one of a kind). */
export const SORTABLE_CSS = '@layer components{:where([data-sortable-row]>[popover]){overflow:visible;padding:0;border-width:0;color:inherit;background-color:transparent}}'

const rowsOf = (list: List) => ([...list.el.children] as HTMLElement[]).filter((row) => row.dataset.sortableRow !== undefined)
const spring = (): Spring => ({ x: 0, v: 0 })
const slide = (): Slide => ({ x: spring(), y: spring() })
/** How large it is seen, against its own px. (`offsetWidth` is a whole number: less than a px apart they are the same.) */
const scaleOf = (el: HTMLElement) => {
  const { width } = el.getBoundingClientRect()
  return Math.abs(width - el.offsetWidth) < 1 ? 1 : width / el.offsetWidth
}
/** To rest: within a tenth of a px and nearly still, it is there. (The spring's own tail runs on for a second.) */
const toRest = (s: Spring, how: { omega: number; zeta: number }, dt: number) => {
  stepSpring(s, 0, how, dt)
  if (Math.abs(s.x) > 0.1 || Math.abs(s.v) > 4) return true
  s.x = s.v = 0
  return false
}

/** On the engine's frame. raf-ok: without WebGL2 there is no engine and no glass, and the rows still have to get where they are going. */
const drive = (step: (dt: number) => boolean) => {
  const engine = getGlassEngine()
  if (engine) return engine.drive(step)
  let last = 0
  let id = requestAnimationFrame(function frame(now) {
    const goes = step(last ? (now - last) / 1000 : 1 / 60)
    last = now
    id = goes ? requestAnimationFrame(frame) : 0
  })
  return () => cancelAnimationFrame(id)
}

/** Into the top layer, at the window's corner: from there it is moved by `translate`. (Where a browser has no popover, it is fixed over the page.) */
const raise = (el: HTMLElement, { w, h }: { w: number; h: number }, k = 1) => {
  el.setAttribute('popover', 'manual')
  el.setAttribute('data-glass-skip', '')
  Object.assign(el.style, { position: 'fixed', inset: '0 auto auto 0', margin: '0', width: `${w / k}px`, height: `${h / k}px`, zIndex: '50' })
  if (el.showPopover && !el.matches(':popover-open')) el.showPopover()
}
const lower = (el: HTMLElement) => {
  if (el.hidePopover && el.matches(':popover-open')) el.hidePopover()
  el.removeAttribute('popover')
  el.removeAttribute('data-glass-skip')
  for (const name of ['position', 'inset', 'margin', 'width', 'height', 'z-index', 'translate', 'scale', 'rotate']) el.style.removeProperty(name)
}

/** What an element stands in that lies over the page: a menu or a dialog that was opened, or a face that is lifted. */
export const layerOf = (el: Element) => el.closest('[popover],dialog')

/** What scrolls around a list: itself, the boxes it is in, the page. */
const scrollersOf = (el: HTMLElement) => {
  const boxes: HTMLElement[] = []
  for (let box: HTMLElement | null = el; box && box !== document.body; box = box.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(box)
    if (/auto|scroll/.test(overflowX + overflowY)) boxes.push(box)
  }
  return [...boxes, document.scrollingElement as HTMLElement]
}
/** How hard an edge pulls at a point between two: −1 to 1. */
const pull = (at: number, from: number, to: number) => {
  const edge = Math.min(SCROLL.edge, (to - from) / 4)
  const share = at < from + edge ? (at - from) / edge - 1 : at > to - edge ? 1 - (to - at) / edge : 0
  return clamp(share, -1, 1) * Math.abs(clamp(share, -1, 1))
}

export function createSortable(does: () => SortableDoes): Sortable {
  const lists = new Map<string, List>()
  /** The rows on their way to their place. */
  const slides = new Map<HTMLElement, Slide>()
  /** The edges on their way: the height each is to have, and how far it still is from that. */
  const edges = new Map<HTMLElement, { to: number; off: Spring }>()
  /** The boxes that are told so (`lead`), until the row has landed. */
  const calmed = new Set<HTMLElement>()
  /** The lists that keep their width (`lead`), and the least one they had of their own. */
  const wide = new Map<HTMLElement, string>()
  let hand: Hand | null = null
  let release: (() => void) | null = null
  let holding: AbortController | null = null
  /** What is left of a scroll of less than a px. */
  const carry = { x: 0, y: 0 }
  /** When a box that snaps takes its next step; 0 while nothing pulls at it. */
  let turn = 0
  /** What is under the glass has moved since its last picture. */
  let changed = false
  let pictured = 0

  const run = () => void (release ??= drive(step))

  // ── Where the rows are ──

  const put = (row: HTMLElement, { x, y }: Slide) => (row.style.translate = x.x || y.x ? `${x.x.toFixed(2)}px ${y.x.toFixed(2)}px` : '')

  /** The element that keeps the place it would land in. */
  const room = (h: Hand) => h.stand ?? h.row

  /** Reads where the rows of a list are laid out, whatever slide they are on. */
  const measure = (list: List) => {
    const { el } = list
    const box = el.getBoundingClientRect()
    const k = (list.k = scaleOf(el))
    list.rows = rowsOf(list).filter((row) => row !== hand?.row)
    list.spots = new Map()
    for (const row of hand?.list === list ? [...list.rows, room(hand)] : list.rows) {
      const r = row.getBoundingClientRect()
      const on = slides.get(row)
      list.spots.set(row, { x: (r.left - box.left) / k + el.scrollLeft - (on?.x.x ?? 0), y: (r.top - box.top) / k + el.scrollTop - (on?.y.x ?? 0), w: r.width / k, h: r.height / k })
    }
    return list.spots
  }

  /** Rows that are laid out elsewhere than they were: they are put back where they were seen, and go from there. */
  const glide = (list: List, was?: Map<HTMLElement, Spot>) => {
    const { el } = list
    const now = measure(list)
    if (!was || still()) return
    const box = el.getBoundingClientRect()
    const seen = ({ y, h }: Spot) => {
      const top = (y - el.scrollTop) * list.k + box.top
      return top + h * list.k > -innerHeight / 2 && top < innerHeight * 1.5
    }
    for (const [row, spot] of now) {
      const old = was.get(row)
      if (!old || Math.abs(old.x - spot.x) + Math.abs(old.y - spot.y) < 0.5 || !(seen(old) || seen(spot))) continue
      const on = slides.get(row) ?? slide()
      on.x.x += old.x - spot.x
      on.y.x += old.y - spot.y
      slides.set(row, on)
      put(row, on)
    }
  }

  /** How tall the edge of a list is seen. */
  const tall = (list: List) => heightOf(list.how().edge?.())
  const settled = (el: HTMLElement) => {
    edges.delete(el)
    el.style.removeProperty('height')
    el.style.removeProperty('overflow-y')
  }
  /** It stays where it was seen, and goes from there: on the rows' spring, and with their speed. */
  const stretch = (list: List, seen?: number) => {
    const el = list.how().edge?.()
    if (!el || seen === undefined) return
    const off = edges.get(el)?.off ?? spring()
    settled(el)
    const to = el.offsetHeight
    if (still() || Math.abs(seen - to) < 1) return
    off.x = seen - to
    edges.set(el, { to, off })
    reach(el, to + off.x)
    run()
    // (After the frame above: glass that this moves is drawn where it is.)
    followGlass(document.body)
  }
  /** (What is under the edge is cut on the way, where that is a pane.) */
  const reach = (el: HTMLElement, height: number) => {
    el.style.height = `${Math.max(0, height).toFixed(2)}px`
    if (el.hasAttribute('data-glass-panel')) el.style.overflowY = 'clip'
    el.dispatchEvent(new Event('glass-measure'))
  }

  /** Where the room is in the window. */
  const slot = (h: Hand): Point => {
    const r = room(h).getBoundingClientRect()
    const on = slides.get(room(h))
    return { x: r.left - (on?.x.x ?? 0) * h.list.k, y: r.top - (on?.y.x ?? 0) * h.list.k }
  }
  /** Led by its place and not by a pointer: it goes on from where it is seen. */
  const rebase = () => {
    if (!hand || hand.by === 'pointer') return
    const to = slot(hand)
    hand.off.x.x = still() ? 0 : hand.at.x - to.x
    hand.off.y.x = still() ? 0 : hand.at.y - to.y
  }

  /** Lays a list out with the room where it belongs: what is after it has a higher `order`. (Not a number for each: only those it passes are written.) */
  const arrange = (list: List) => {
    const at = hand?.list === list ? hand.index : Infinity
    const others = rowsOf(list).filter((row) => row !== hand?.row)
    others.forEach((row, i) => {
      const order = i < at ? '' : '2'
      if (row.style.order !== order) row.style.order = order
    })
    if (at < Infinity) room(hand!).style.order = '1'
  }

  /** The row that was lifted keeps its room, in its own list; it gives it up while another list has it. */
  const keep = (h: Hand, here: boolean) => {
    const horizontal = h.home.how().layout === 'horizontal'
    h.row.toggleAttribute('data-sortable-room', here)
    Object.assign(h.row.style, here ? { position: '', top: '', height: `${h.size.h / h.home.k}px`, width: horizontal ? `${h.size.w / h.home.k}px` : '' } : { position: 'absolute', top: '0', height: '0', width: '0' })
  }
  const free = (row: HTMLElement) => {
    row.removeAttribute('data-sortable-room')
    for (const name of ['position', 'top', 'height', 'width', 'order']) row.style.removeProperty(name)
  }

  /** What scrolls around a list is scrolled from here now. (Told not to hold on to a row of its own choice, as Firefox does while rows pass each other.) */
  const lead = (h: Hand, list: List) => {
    // (A list as wide as its rows keeps its width while the widest of them is in the hand.)
    if (list.how().layout !== 'horizontal' && !wide.has(list.el)) {
      wide.set(list.el, list.el.style.minWidth)
      list.el.style.minWidth = getComputedStyle(list.el).width
    }
    const was = h.scrollers
    h.scrollers = scrollersOf(list.el).map((box) => was.find((one) => one.box === box) ?? { box, steps: getComputedStyle(box).scrollSnapType !== 'none', deep: { x: [Infinity, Infinity], y: [Infinity, Infinity] } })
    for (const { box } of h.scrollers) {
      calmed.add(box)
      box.style.overflowAnchor = 'none'
    }
  }

  /** It would land here now: the room goes there, and the rows it passes make way. */
  const go = (list: List, index: number, tell = true) => {
    const h = hand!
    if (list === h.list && index === h.index) return
    const from = h.list
    const touched = list === from ? [list] : [from, list]
    const was = touched.map((one) => measure(one))
    const seen = touched.map(tall)
    if (list !== from) {
      h.stand?.remove()
      h.stand = null
      keep(h, list === h.home)
      if (list !== h.home) {
        const stand = (h.stand = h.row.cloneNode(false) as HTMLElement)
        for (const name of ['data-sortable-row', 'id', 'style']) stand.removeAttribute(name)
        stand.setAttribute('data-sortable-room', '')
        stand.setAttribute('aria-hidden', 'true')
        stand.style.height = `${h.size.h / list.k}px`
        if (list.how().layout === 'horizontal') stand.style.width = `${h.size.w / list.k}px`
        list.el.append(stand)
      }
      lead(h, list)
    }
    h.list = list
    h.index = index
    touched.forEach(arrange)
    touched.forEach((one, i) => glide(one, was[i]))
    touched.forEach((one, i) => stretch(one, seen[i]))
    changed = true
    if (tell) does().onOver?.(h.value, { list: list.name, index }, homeOf(h))
  }

  /** The place in a list that is nearest to where the face is held (its corner, in the window). */
  const nearest = (list: List, { x, y }: Point) => {
    const h = hand!
    const { el, rows, spots, k } = list
    const { layout } = list.how()
    const box = el.getBoundingClientRect()
    const at = { x: (x - box.left) / k + el.scrollLeft, y: (y - box.top) / k + el.scrollTop, w: h.size.w / k, h: h.size.h / k }
    const own = h.list === list ? spots.get(room(h)) : undefined
    const gap = own ? h.index : rows.length
    const spot = (i: number) => spots.get(rows[i]) as Spot
    let best = gap
    let least = Infinity
    if (layout === 'grid') {
      // Cells are where they are, whoever stands in them: the nearest one, by the middles. (Its own is a little nearer than it is, or cells of two sizes would change places for ever.)
      const far = (to: Spot) => Math.hypot(to.x + to.w / 2 - at.x - at.w / 2, to.y + to.h / 2 - at.y - at.h / 2)
      if (own) least = far(own) - 4
      for (let i = 0; i < rows.length; i++) {
        const d = far(spot(i))
        if (d < least) [least, best] = [d, own && i >= gap ? i + 1 : i]
      }
      const last = rows.length ? spot(rows.length - 1) : null
      if (!own && last && best === rows.length - 1 && (at.y > last.y + last.h / 2 || (getComputedStyle(el).direction === 'rtl' ? at.x < last.x : at.x > last.x))) best++
      return best
    }
    // In a row or a column: where its near edge would be in each place. That depends on the sizes alone, not on where the room is now, so it never flickers between two.
    const across = layout === 'horizontal'
    const rtl = across && getComputedStyle(el).direction === 'rtl'
    const size = across ? at.w : at.h
    const start = (s: Spot) => (across ? (rtl ? -s.x - s.w : s.x) : s.y)
    const end = (s: Spot) => start(s) + (across ? s.w : s.h)
    const edge = across ? (rtl ? -at.x - at.w : at.x) : at.y
    for (let i = 0; i <= rows.length; i++) {
      const place = i < gap ? start(spot(i)) : i > gap ? end(spot(i - 1)) - size : own ? start(own) : rows.length ? end(spot(i - 1)) : 0
      const d = Math.abs(place - edge)
      if (d < least) [least, best] = [d, i]
    }
    return best
  }

  /** The list the pointer is in, or nearest to: one it is beside is further away than one it is past the end of. A list can say how far it reaches (`data-sortable-zone`, on it or around it). */
  const listAt = ({ x, y }: Point) => {
    const h = hand!
    let best = h.list
    let least = Infinity
    if (lists.size > 1)
      for (const list of [h.list, ...lists.values()]) {
        const { layout, disabled } = list.how()
        if (disabled) continue
        const r = (list.el.closest('[data-sortable-zone]') ?? list.el).getBoundingClientRect()
        const dx = Math.max(r.left - x, 0, x - r.right)
        const dy = Math.max(r.top - y, 0, y - r.bottom)
        const far = layout === 'horizontal' ? dx + 4 * dy : 4 * dx + dy
        if (far < least) [least, best] = [far, list]
      }
    return best
  }

  /** Where the hand has it. In a list on its own it stays in its lane, and past the ends the band holds it. */
  const held = (h: Hand): Point => {
    const x = h.pointer.x - h.grab.x
    const y = h.pointer.y - h.grab.y
    const { layout } = h.list.how()
    if (lists.size > 1 || layout === 'grid') return { x, y }
    const lane = slot(h)
    const r = h.list.el.getBoundingClientRect()
    const band = (at: number, from: number, to: number) => (at < from ? from - rubberBand(from - at, BAND) : at > to ? to + rubberBand(at - to, BAND) : at)
    return layout === 'vertical' ? { x: lane.x, y: band(y, r.top, r.bottom - h.size.h) } : { x: band(x, r.left, r.right - h.size.w), y: lane.y }
  }

  /** How far there is to go until the rest of the lists is in sight, that way (px). */
  const unseen = (axis: 'x' | 'y', way: number, from: number, to: number) => {
    const all = [...lists.values()].map((list) => list.el.getBoundingClientRect())
    return way < 0 ? from - Math.min(...all.map((r) => (axis === 'x' ? r.left : r.top))) : Math.max(...all.map((r) => (axis === 'x' ? r.right : r.bottom))) - to
  }

  /**
   * Scrolls what the pointer is at the edge of: the innermost box that still can, each way. An edge
   * pulls from where the hand took the row: one that lies there can be carried sideways, and nothing
   * runs away under it. And what is around the lists only brings the rest of them into sight.
   */
  const scroll = (h: Hand, dt: number) => {
    if (!h.went) return false
    const { layout } = h.list.how()
    const free = lists.size > 1 || layout === 'grid'
    const open = { x: free || layout === 'horizontal', y: free || layout === 'vertical' }
    let scrolled = false
    let pulled = false
    for (const { box, steps, deep } of h.scrollers) {
      const page = box === document.scrollingElement
      const r = box.getBoundingClientRect()
      for (const [axis, side, near, far, size, most] of [
        ['x', 'scrollLeft', r.left, r.right, innerWidth, box.scrollWidth - box.clientWidth],
        ['y', 'scrollTop', r.top, r.bottom, innerHeight, box.scrollHeight - box.clientHeight],
      ] as const) {
        const [from, to] = page ? [0, size] : [Math.max(0, near), Math.min(size, far)]
        // (Not in the window: nothing of it can be pointed at.)
        if (to <= from) continue
        const [at, taken, ends] = [h.pointer[axis], h.taken[axis], deep[axis]]
        const edge = Math.min(SCROLL.edge, (to - from) / 4)
        ends[0] = Math.min(ends[0], Math.max(0, from + edge - Math.max(at, taken)))
        ends[1] = Math.min(ends[1], Math.max(0, Math.min(at, taken) - to + edge))
        const way = open[axis] ? pull(at, from - ends[0], to + ends[1]) : 0
        if (!way || most < 1) continue
        // (A board of lists has room of its own past the last of them, which comes along.)
        if (box !== h.list.el && unseen(axis, way, from, to) <= (page ? 0 : -SCROLL.edge)) continue
        if (steps) {
          // (The browser finds the place it snaps to.)
          const now = performance.now()
          turn ||= now + STEP.first
          if (now >= turn) {
            box.scrollBy({ [axis === 'x' ? 'left' : 'top']: Math.sign(way) * 0.8 * (axis === 'x' ? box.clientWidth : box.clientHeight), behavior: still() ? 'instant' : 'smooth' })
            turn = now + STEP.next
          }
          open[axis] = false
          pulled = scrolled = true
          continue
        }
        carry[axis] += way * SCROLL.speed * dt
        const by = Math.trunc(carry[axis])
        const was = box[side]
        // (Whole px: a browser may drop the rest. And at once: the page may be told to scroll smoothly.)
        if (by) box.scrollTo({ [axis === 'x' ? 'left' : 'top']: was + by, behavior: 'instant' })
        carry[axis] -= by
        if (by && box[side] === was) continue
        open[axis] = false
        scrolled = true
      }
    }
    if (!pulled) turn = 0
    return scrolled
  }

  // ── The frame ──

  const write = (h: Hand) => {
    const pane = does().pane?.()
    /** (Both turn and grow about their middle, and the face has its own px.) */
    const look = (k: number) => {
      const scale = k * (still() ? 1 : 1 + RISE * h.lift.x)
      const [x, y] = [h.at.x + (h.size.w - h.size.w / k) / 2, h.at.y + (h.size.h - h.size.h / k) / 2]
      return { translate: `${x.toFixed(2)}px ${y.toFixed(2)}px`, scale: scale === 1 ? '' : scale.toFixed(4), rotate: h.tilt.x ? `${h.tilt.x.toFixed(2)}deg` : '' }
    }
    Object.assign(h.face.style, look(h.k))
    if (!pane) changed = false
    if (!pane) return
    Object.assign(pane.style, look(1), { opacity: clamp(h.lift.x).toFixed(3) })
    pane.querySelector('[data-glass-host]')?.dispatchEvent(new Event('glass-measure'))
    // The rows under the glass have moved, which it cannot know: told that the box it is in has scrolled, it takes a new picture of what is behind it.
    if (!changed || performance.now() - pictured < PICTURE) return
    changed = false
    pictured = performance.now()
    pane.dispatchEvent(new Event('scroll'))
  }

  function step(dt: number) {
    // (Two frames may carry one time, and a speed is a share of it.)
    const t = clamp(dt, 1e-3, 1 / 30)
    let moving = false
    if (hand?.by === 'pointer') {
      if (scroll(hand, t)) moving = changed = true
      const at = held(hand)
      for (const axis of ['x', 'y'] as const) hand.speed[axis] += ((at[axis] - hand.at[axis]) / t - hand.speed[axis]) * Math.min(1, t * 20)
      hand.at = at
      const list = listAt(hand.pointer)
      if (list !== hand.list) measure(list)
      go(list, nearest(list, at))
      if (Math.abs(hand.speed.x) + Math.abs(hand.speed.y) > 1) moving = true
    }
    for (const [row, on] of slides) {
      const x = toRest(on.x, SPRINGS.slide, t)
      const y = toRest(on.y, SPRINGS.slide, t)
      put(row, on)
      if (x || y) moving = true
      else {
        slides.delete(row)
        // (On its way it made its row wider: who fades the sides of that looks again.)
        row.parentElement?.dispatchEvent(new Event('glass-measure'))
      }
      changed = true
    }
    for (const [el, { to, off }] of edges) {
      if (toRest(off, SPRINGS.slide, t)) moving = true
      else {
        settled(el)
        el.dispatchEvent(new Event('glass-measure'))
        continue
      }
      reach(el, to + off.x)
    }
    if (hand) {
      const h = hand
      if (h.by !== 'pointer') {
        const x = toRest(h.off.x, SPRINGS.slide, t)
        const y = toRest(h.off.y, SPRINGS.slide, t)
        const to = slot(h)
        h.at = { x: to.x + h.off.x.x, y: to.y + h.off.y.x }
        if (x || y) moving = true
      }
      const down = !h.by && Math.hypot(h.off.x.x, h.off.y.x) < DOWN
      if (down) h.face.removeAttribute('data-lifted')
      if (stepSpring(h.lift, down ? 0 : 1, down ? SPRINGS.budIn : SPRINGS.press, t)) moving = true
      const lean = still() ? 0 : clamp(h.speed.x / LEAN, -1, 1) * (h.by ? (does().tilt ?? 0) : 0)
      if (stepSpring(h.tilt, lean, SPRINGS.press, t)) moving = true
      write(h)
      // (Waiting for a last picture, or for the rows to change: neither is a reason to stop.)
      if (changed || h.waits) moving = true
      if (!h.by && !moving) end()
    }
    if (!moving) release = null
    return moving
  }

  // ── Lifting and letting go ──

  const homeOf = (h: Hand): SortablePlace => ({ list: h.home.name, index: h.from })
  /** Whether a row may not be lifted now. (A fieldset around it turns its handle off, which only the element knows.) */
  const off = (list: List, row: HTMLElement) => list.how().disabled || row.hasAttribute('data-disabled') || !!row.querySelector(HANDLE)?.matches(':disabled')

  const begin = (list: List, row: HTMLElement, by: 'pointer' | 'keys', pointer: Point) => {
    // (One that is still landing is there now.)
    if (hand?.waits) late()
    if (hand) end()
    const face = row.firstElementChild as HTMLElement
    const r = face.getBoundingClientRect()
    const focused = document.activeElement
    lists.forEach(measure)
    const from = list.rows.indexOf(row)
    const at = { x: r.left, y: r.top }
    const size = { w: r.width, h: r.height }
    hand = { value: row.dataset.sortableRow as string, row, face, home: list, from, list, index: from, stand: null, size, k: list.k, by, led: by === 'keys', pointer, grab: { x: pointer.x - r.left, y: pointer.y - r.top }, went: false, taken: pointer, at, speed: { x: 0, y: 0 }, off: slide(), lift: spring(), tilt: spring(), waits: 0, scrollers: [] }
    lead(hand, list)
    keep(hand, true)
    arrange(list)
    measure(list)
    does().onLift?.(hand.value, { list: list.name, index: from })
    const pane = does().pane?.()
    if (pane) {
      pane.style.borderRadius = getComputedStyle(face).borderRadius.replace(/[\d.]+(?=px)/g, (px) => `${+px * list.k}`)
      raise(pane, size)
    }
    face.setAttribute('data-lifted', '')
    raise(face, size, list.k)
    if (face.contains(focused) && document.activeElement !== focused) (focused as HTMLElement).focus({ preventScroll: true })
    changed = true
    write(hand)
    run()
  }

  /** Everything as it was before, but for the order. */
  const end = () => {
    const h = hand
    if (!h) return
    clearTimeout(h.waits)
    hand = null
    // (Held to the end: it was taken away.)
    if (h.by) does().onCancel?.(h.value, homeOf(h))
    h.face.removeAttribute('data-lifted')
    lower(h.face)
    const pane = does().pane?.()
    if (pane) lower(pane)
    h.stand?.remove()
    free(h.row)
    lists.forEach(arrange)
    for (const box of calmed) box.style.removeProperty('overflow-anchor')
    calmed.clear()
    for (const [el, own] of wide) el.style.minWidth = own
    wide.clear()
    does().onRest?.()
  }

  const stop = () => {
    holding?.abort()
    holding = null
  }

  /** What had the focus in the face as it was let go. */
  let had: HTMLElement | null = null
  /** Lets it go where it is, or puts it back. */
  const drop = (back = false) => {
    const h = hand
    if (!h?.by) return
    stop()
    back ||= off(h.home, h.row) || !!h.list.how().disabled
    // (Put in elsewhere by React its face is out of the top layer for a moment, and there the focus is lost.)
    had = h.face.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null
    if (back) go(h.home, h.from, false)
    const from = homeOf(h)
    const to = { list: h.list.name, index: h.index }
    // Thrown, it keeps its speed.
    if (h.by === 'pointer') for (const axis of ['x', 'y'] as const) h.off[axis].v = clamp(h.speed[axis], -2500, 2500)
    h.by = null
    rebase()
    if (still()) h.off = slide()
    // (Let go at an edge, its place may be half out of sight.)
    reveal(h, still() ? 'instant' : 'smooth')
    run()
    if (back) return does().onCancel?.(h.value, from)
    if (to.list !== from.list || to.index !== from.index) h.waits = window.setTimeout(late, 100)
    does().onDrop(h.value, to, from)
  }
  const check = () => {
    if (hand?.by && (off(hand.home, hand.row) || hand.list.how().disabled)) drop(true)
  }
  /** Nobody has changed the rows: they go back. */
  const late = () => {
    note()
    settle()
  }

  // ── The rows change ──

  /** The rows there were in any of the lists before they changed: one that has only gone to another list is not new. */
  let known = new Set<string | undefined>()

  const note = () => {
    known = new Set([...lists.values()].flatMap((list) => rowsOf(list).map((row) => row.dataset.sortableRow)))
    lists.forEach((list) => {
      // (Out of sight they have no places to slide from.)
      list.was = isShown(list.el) ? measure(list) : undefined
      list.tall = tall(list)
    })
  }

  const settle = () => {
    const h = hand
    if (h) {
      const find = (list: List) => rowsOf(list).find((row) => row.dataset.sortableRow === h.value)
      // Let go, it is where it was put, or where it came from if that was refused. Held, it is where it was, or it was taken away.
      const list = (h.by ? [h.home] : [h.list, h.home]).find(find)
      const row = list && find(list)
      if (h.waits) {
        clearTimeout(h.waits)
        h.waits = 0
      }
      if (!row || !list) {
        stop()
        end()
      } else {
        if (!h.by) {
          h.stand?.remove()
          h.stand = null
        }
        if (row !== h.row) {
          // In another list it is another element: that one goes on from here.
          h.row = row
          h.face = row.firstElementChild as HTMLElement
          const r = h.face.getBoundingClientRect()
          h.size = { w: r.width, h: r.height }
          h.k = scaleOf(h.face)
          h.face.setAttribute('data-lifted', '')
          if (h.led && document.activeElement === document.body) h.face.querySelector<HTMLElement>(HANDLE)?.focus({ preventScroll: true })
        }
        const stays = h.list === h.home && h.index === h.from
        h.from = rowsOf(list).indexOf(row)
        if (h.by) {
          // (Before the same row as it was, whatever came or went around it.)
          const others = rowsOf(h.list).filter((one) => one !== row)
          const next = others.indexOf(h.list.rows.slice(h.index).find((one) => others.includes(one)) as HTMLElement)
          h.index = stays ? h.from : next < 0 ? others.length : next
        } else {
          h.home = h.list = list
          h.index = h.from
        }
        keep(h, h.list === h.home)
        // (React may have taken the row out of the page and put it in elsewhere: that closes it in the top layer.)
        const pane = does().pane?.()
        if (pane) raise(pane, h.size)
        raise(h.face, h.size, h.k)
        if (!h.by && had && h.face.contains(had) && document.activeElement === document.body) had.focus({ preventScroll: true, focusVisible: false } as FocusOptions)
      }
    }
    lists.forEach(arrange)
    lists.forEach((list) => {
      glide(list, list.was)
      // (A list that was there before has another row: it fades in. Not in a list that is itself new.)
      if (list.was) for (const row of rowsOf(list)) if (row !== hand?.row && !known.has(row.dataset.sortableRow)) row.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
      stretch(list, list.tall)
      list.was = list.tall = undefined
    })
    rebase()
    changed = true
    if (hand) write(hand)
    if (hand || slides.size) run()
    check()
  }

  // ── The pointer ──

  const press = (name: string, event: Press) => {
    const list = lists.get(name)
    const target = event.target as Element
    const row = target.closest<HTMLElement>('[data-sortable-row]')
    if (!list || !row || row.parentElement !== list.el || event.defaultPrevented || event.button !== 0 || !event.isPrimary) return
    // (Lifted by the keys, a press lets it go.)
    if (hand?.by) return drop()
    const { handle } = list.how()
    const inside = (el: Element | null) => (el && row.contains(el) ? el : null)
    // (A menu or a dialog a row has opened is in it on the page, and not under the hand.)
    const layer = inside(layerOf(target))
    if (layer && layer !== row.firstElementChild) return
    const grip = inside(target.closest(HANDLE))
    const control = inside(target.closest(CONTROL))
    if (off(list, row) || (handle && !grip) || (control && control !== grip)) return
    stop()
    const touch = event.pointerType !== 'mouse'
    const from = { x: event.clientX, y: event.clientY }
    let at = from
    let told = false
    /** The click at the end is not one on the row. It comes when the button is let go, whatever has put the row down before (Escape, new rows), and after a finger a while later. (A mouse that only pressed a handle has clicked what is there.) */
    const hush = () => {
      const over = new AbortController()
      const how = { signal: over.signal, capture: true }
      const swallow = (click: MouseEvent) => {
        if (!click.detail) return
        click.stopPropagation()
        click.preventDefault()
      }
      const up = (gone: PointerEvent) => {
        if (gone.pointerId !== event.pointerId) return
        window.addEventListener('click', swallow, how)
        setTimeout(() => over.abort(), touch ? 300 : 0)
      }
      window.addEventListener('pointerup', up, how)
      window.addEventListener('pointerdown', (next) => next.isPrimary && over.abort(), how)
    }
    const lift = () => {
      if (!row.isConnected) return stop()
      begin(list, row, 'pointer', from)
      getGlassEngine()?.dim(event.pointerId)
      if (touch) hush()
    }
    const mine = () => hand?.by === 'pointer'
    const wait = touch ? window.setTimeout(lift, START.hold) : 0
    holding = new AbortController()
    const { signal } = holding
    signal.addEventListener('abort', () => clearTimeout(wait))
    const on = <K extends keyof WindowEventMap>(type: K, run: (event: WindowEventMap[K]) => void) => window.addEventListener(type, run, { signal, capture: true })
    on('pointermove', (move) => {
      if (move.pointerId !== event.pointerId) return
      // (A mouse let go where the page could not see it.)
      if (!touch && !move.buttons) return mine() ? drop() : stop()
      at = { x: move.clientX, y: move.clientY }
      const far = Math.hypot(at.x - from.x, at.y - from.y)
      if (!mine()) {
        // A finger that moves before it has rested scrolls the page.
        if (touch && far > START.finger) stop()
        if (touch || far < START.mouse) return
        lift()
      }
      if (!hand) return
      move.stopPropagation()
      // (What waits below for this finger to rest, a context menu, or to go, is told that it is taken: it hears no more of it.)
      if (touch && !told && far > START.finger) {
        told = true
        document.dispatchEvent(new PointerEvent('pointercancel', { pointerId: event.pointerId, pointerType: event.pointerType }))
      }
      hand.pointer = at
      if (!hand.went && far > START.mouse) {
        hand.went = true
        if (!touch) hush()
      }
      run()
    })
    window.addEventListener('touchmove', (move) => mine() && (move.cancelable && move.preventDefault(), move.stopPropagation()), { signal, capture: true, passive: false })
    on('pointerup', (up) => {
      if (up.pointerId !== event.pointerId) return
      if (mine()) drop()
      else stop()
    })
    on('pointercancel', (gone) => gone.isTrusted && gone.pointerId === event.pointerId && (mine() ? drop(true) : stop()))
    on('scroll', () => mine() && run())
    on('contextmenu', (menu) => touch && mine() && menu.preventDefault())
    // (A finger that goes on resting may have opened something of the row's own, a context menu: that has the focus then, and the finger.)
    on('focusin', (focus) => touch && mine() && !hand?.went && layerOf(focus.target as Element) !== hand?.face && drop(true))
    window.addEventListener('selectstart', (select) => mine() && select.preventDefault(), { signal, capture: true })
    on('keydown', keys)
    // A handle has nothing else to do: under a mouse the row rises at once.
    if (!touch && grip) lift()
  }

  // ── The keys ──

  /** Brings its place into sight, in every box around it. (Not `scrollIntoView`: that goes by where the row is seen, and it is still on its way.) */
  const reveal = (h: Hand, behavior: ScrollBehavior = 'instant') => {
    for (const { box } of h.scrollers) {
      const page = box === document.scrollingElement
      const r = box.getBoundingClientRect()
      const { x, y } = slot(h)
      const k = page ? 1 : scaleOf(box)
      const over = (at: number, size: number, from: number, to: number) => (at < from + INSIDE ? at - from - INSIDE : Math.max(0, Math.min(at + size - to + INSIDE, at - from - INSIDE))) / k
      const by = { left: over(x, h.size.w, page ? 0 : r.left, page ? innerWidth : r.right), top: over(y, h.size.h, page ? 0 : r.top, page ? innerHeight : r.bottom) }
      if (Math.abs(by.left) >= 1 || Math.abs(by.top) >= 1) box.scrollBy({ ...by, behavior })
    }
  }

  /** The list that lies this way from the one it is in. */
  const beyond = (x: number, y: number) => {
    const middle = ({ el }: List) => {
      const r = (el.closest('[data-sortable-zone]') ?? el).getBoundingClientRect()
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    }
    const here = middle(hand!.list)
    let best: List | null = null
    let least = Infinity
    for (const list of lists.values()) {
      if (list === hand!.list || list.how().disabled) continue
      const there = middle(list)
      const along = (there.x - here.x) * x + (there.y - here.y) * y
      const aside = Math.abs((there.x - here.x) * y) + Math.abs((there.y - here.y) * x)
      // (Not one that lies more to the side than ahead. Two columns of different heights still lie beside each other.)
      if (along > 1 && along * 2 > aside && along + aside < least) [least, best] = [along + aside, list]
    }
    return best
  }

  const keys = (event: KeyboardEvent) => {
    const h = hand
    if (!h?.by) return
    const own = () => {
      event.preventDefault()
      event.stopPropagation()
    }
    if (event.key === 'Escape') {
      own()
      return drop(true)
    }
    if (h.by !== 'keys') return
    const last = h.list.rows.length
    const x = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    const y = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
    const end = event.key === 'Home' ? 0 : event.key === 'End' ? last : -1
    if (!x && !y && end < 0) return
    own()
    const { layout } = h.list.how()
    const by = layout === 'vertical' ? y : getComputedStyle(h.list.el).direction === 'rtl' ? -x : x
    let to = end >= 0 ? end : by ? h.index + by : -1
    if (layout === 'grid' && y) {
      // The nearest cell of the row above or below.
      const here = h.list.spots.get(room(h)) as Spot
      let least = Infinity
      h.list.rows.forEach((row, i) => {
        const there = h.list.spots.get(row) as Spot
        const ahead = (there.y + there.h / 2 - here.y - here.h / 2) * y
        const far = ahead * 4 + Math.abs(there.x + there.w / 2 - here.x - here.w / 2)
        if (ahead > Math.min(here.h, there.h) / 2 && far < least) [least, to] = [far, i >= h.index ? i + 1 : i]
      })
    }
    if (to >= 0 && to <= last) go(h.list, to)
    else {
      const list = beyond(x, y)
      if (!list) return
      measure(list)
      go(list, nearest(list, slot(h)))
    }
    reveal(h)
    rebase()
    run()
  }

  const click: Sortable['click'] = (name, event) => {
    const list = lists.get(name)
    const grip = (event.target as Element).closest<HTMLElement>(HANDLE)
    const row = grip?.closest<HTMLElement>('[data-sortable-row]')
    // (A press of a pointer has its own way. What has no count of presses is a key's, or a screen reader's.)
    if (!list || !row || row.parentElement !== list.el || event.detail || event.defaultPrevented) return
    if (hand?.by) return drop()
    if (off(list, row)) return
    const r = row.getBoundingClientRect()
    begin(list, row, 'keys', { x: r.left, y: r.top })
    holding = new AbortController()
    const { signal } = holding
    window.addEventListener('keydown', keys, { signal, capture: true })
    // Whoever goes elsewhere has let it go. (Another window is not elsewhere.)
    window.addEventListener('focusout', (out) => hand?.by && hand.face.contains(out.target as Node) && !hand.face.contains(out.relatedTarget as Node | null) && document.hasFocus() && drop(), { signal })
  }

  const join: Sortable['join'] = (name, el, how) => {
    const list: List = { name, el, how, k: 1, rows: [], spots: new Map() }
    lists.set(name, list)
    // (There from the start: Safari does not hear one that is added once the finger is down.)
    const touch = (event: TouchEvent) => hand?.by === 'pointer' && event.cancelable && event.preventDefault()
    const own = (event: DragEvent) => (event.target as Element).closest?.('[data-sortable-row]')?.parentElement === el && holding && event.preventDefault()
    const repeats = (event: KeyboardEvent) => event.repeat && event.key === 'Enter' && (event.target as Element).closest(HANDLE) && event.preventDefault()
    el.addEventListener('touchmove', touch, { passive: false })
    el.addEventListener('dragstart', own)
    el.addEventListener('keydown', repeats)
    return () => {
      el.removeEventListener('touchmove', touch)
      el.removeEventListener('dragstart', own)
      el.removeEventListener('keydown', repeats)
      if (lists.get(name) === list) lists.delete(name)
      if (hand && (hand.home === list || hand.list === list)) {
        stop()
        end()
      }
      for (const row of slides.keys())
        if (el.contains(row)) {
          row.style.translate = ''
          slides.delete(row)
        }
      for (const edge of edges.keys()) if (edge.contains(el) || !edge.isConnected) settled(edge)
      if (lists.size) return
      stop()
      release?.()
      release = null
    }
  }

  return { join, element: (name) => lists.get(name)?.el, press, click, note, settle, check }
}

/** The same hand for a component that lays its things out itself (GlassEventCalendar): its numbers, the frame it moves on, the top layer, and what scrolls at an edge. */
export { DOWN, PICTURE, RISE, SCROLL, START, drive, pull, raise, scrollersOf, still, toRest }
