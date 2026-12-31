'use client'

// GlassMap — a map to move and zoom by hand, with places on it, and glass on top: its buttons, and a card for the
// place that is pressed.
//
//   <GlassMap
//     aria-label="Our shops"
//     tiles="https://tiles.example.com/{z}/{x}/{y}{r}.png"
//     attribution="© the people who drew the map"
//     places={[{ label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' }]}
//     className="h-96"
//   />
//
// The ground is yours: `tiles` is the address of the pictures a map is laid out of (Web Mercator, as nearly every
// tile server has them), or a function that gives one for each. There is no server by default, so nothing leaves
// the page before you say where to; most ask for a key, and all of them to be named in `attribution`. Without
// `tiles` the ground is plain, and `shapes` can draw one: lines and areas by their points.
// Drag it, pinch it, press twice; from the keyboard the arrow keys move it, + and − zoom, 0 shows all of it again.
// It lets go like a thing with weight, and gives a little past its last zoom. The page keeps its own: until the map
// has been pressed, the wheel and a finger that goes up or down scroll the page (with Ctrl or Cmd the wheel zooms at once).
// In a dialog, or on a page with nothing to scroll, the map takes them from the start.
// Places too near each other are one disc with their number: press it, and the map goes to where they come apart.
// With reduced motion the map is at its new place at once. Without WebGL2 buttons and card are plain frosted panes.
// COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode, type Ref } from 'react'

import { PULL, SPRINGS, clamp, getGlassEngine, rubberBand, stepSpring, type Spring } from './engine'
import { GlassButtonGroup, GlassButtonGroupItem } from './glass-button-group'
import { GlassCard } from './glass-card'
import { usePageLocale } from './glass-dates'
import { zoomOf } from './controls/shared'
import { FOCUS_INSIDE, Glyph, QUIET, TRACED, fills, ownHeight, holds, still, useValue } from './glass-parts'
import { useRoving } from './glass-roving'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'

/** Where a map looks: its middle, and how near. At zoom 0 the world is 256 px wide, and with each step twice as wide: 5 is a country, 11 a city, 16 a street. */
export type GlassMapView = { lat: number; lng: number; zoom: number }

export type GlassMapPlace = {
  lat: number
  lng: number
  /** Its name: on the map, and at the top of its card. */
  label: string
  /** What `selected` calls it. Default: its number in the list, as text. */
  id?: string
  /** Under the name on its card: a line, or anything of yours. */
  detail?: ReactNode
  /** Its disc, in any CSS colour. Default blue. */
  color?: string
  /** On the disc, in white: an icon of 16 px, a letter, a number. */
  icon?: ReactNode
}

export type GlassMapShape = {
  /** Its corners in order, each `[lat, lng]`. */
  points: [lat: number, lng: number][]
  /** A `line` (a way, a border) or an `area`, which is closed and filled. Default `line`. */
  kind?: 'line' | 'area'
  /** Any CSS colour. Default blue. */
  color?: string
  /** How wide the line is, in px. Default 5, and 2 round an area. */
  width?: number
  /** What it is, for a screen reader. */
  label?: string
}

/** One picture of the ground: how near (`z`), which one from the left and from the top, and whether the map is dark. */
export type GlassMapTile = { z: number; x: number; y: number; dark: boolean }
type Tiles = string | ((tile: GlassMapTile) => string | null | undefined)

export type GlassMapHandle = {
  /** Goes to a view; what is left out stays as it is. */
  goTo: (view: Partial<GlassMapView>) => void
  /** Shows all places and shapes, or the places of these ids. */
  fit: (ids?: string[]) => void
}

export type GlassMapProps = {
  /** The pictures of the ground: an address with `{z}`, `{x}` and `{y}` in it (and `{r}`, which is `@2x` on a sharp screen), or a function that gives the address of one. Default: none. */
  tiles?: Tiles
  /** The same for a dark page. Default: `tiles`. */
  darkTiles?: Tiles
  /** How wide one of them is, in px. Default 256. */
  tileSize?: number
  /** The last zoom there are pictures for: nearer than that they are enlarged. Default 19. */
  maxTileZoom?: number
  /** Whose the ground is, in the corner. Tile servers ask for it. */
  attribution?: ReactNode
  places?: GlassMapPlace[]
  /** Lines and areas on the ground, the first at the bottom. */
  shapes?: GlassMapShape[]
  /** The place whose card is open, by its `id`, when that is yours to keep; `null` for none. */
  selected?: string | null
  defaultSelected?: string | null
  onSelectedChange?: (id: string | null) => void
  /** Where it looks, when that is yours to keep. In a new one the map goes there. */
  value?: GlassMapView
  /** Where it looks at first. Default: all places and shapes, or the whole world. */
  defaultValue?: GlassMapView
  /** On every step it moves by, by hand or by its buttons. */
  onValueChange?: (view: GlassMapView) => void
  /** Once it has come to rest. */
  onValueCommit?: (view: GlassMapView) => void
  minZoom?: number
  /** Default 19. */
  maxZoom?: number
  /** Places too near each other are one disc with their number. Default true. */
  cluster?: boolean
  /** The buttons that zoom. Default true. */
  controls?: boolean
  /** More GlassButtonGroupItems under them. */
  actions?: ReactNode
  /** It stays where it is: no hand moves it, and its places can still be pressed. Default false. */
  fixed?: boolean
  /** Its words. Write them in the page's language. */
  labels?: GlassMapLabels
  /** The language of numbers. Default: the page's. */
  locale?: string
  /** What it is, for a screen reader. Default `Map`. */
  'aria-label'?: string
  /** On the whole: its width (that of its place by default), its height (`h-80`) and its corners. */
  className?: string
  ref?: Ref<GlassMapHandle>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue'>

export type GlassMapLabels = {
  zoomIn?: string
  zoomOut?: string
  /** The cross on the card. */
  close?: string
  /** A disc of several places, and the title of their list. */
  cluster?: (count: string) => string
  /** Read out once it has been moved from the keyboard or by its buttons. */
  position?: (zoom: string, places: string) => string
  /** Where no picture of the ground came. */
  error?: string
  retry?: string
}
const WORDS: Required<GlassMapLabels> = {
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  close: 'Close',
  cluster: (count) => `${count} places`,
  position: (zoom, places) => `Zoom ${zoom}, places in sight: ${places}`,
  error: 'The map did not load',
  retry: 'Try again',
}

// ── The numbers ─────────────────────────────────────────────────────────────

/** The world at zoom 0 (px), and as far north and south as Web Mercator goes. */
const WORLD = 256
const POLE = 85.0511
/** Following the wheel, back from past an end, a throw that runs out, and a way to somewhere else. */
type Pace = { omega: number; zeta: number }
const PACE = { follow: { omega: 24, zeta: 1 } as Pace, back: { omega: SPRINGS.slide.omega, zeta: 1 } as Pace, thrown: { omega: 4.5, zeta: 1 } as Pace, fly: { omega: 7, zeta: 1 } as Pace }
/** As Lightbox has them: a press that goes this far (px) is a drag; a second one so soon (ms), so near (px), is a double one; the wheel's zoom for a px of it, as a power of e; the glass pictures a moving ground again this often (ms). */
const SLOP = { touch: 8, mouse: 4 }
const DOUBLE = { ms: 280, px: 28 }
const WHEEL = { zoom: 0.0022, pinch: 0.01 }
const TELL = 120
/** What gives past an end: a share of the map past a pole, steps past the last zoom. */
const GIVE = { move: 0.3, zoom: 0.5 }
/** Slower than this it is laid down and not thrown (px/s); a hand is heard over the last so many ms. */
const THROW = { least: 60, over: 90 }
/** A key's step: px, and with Shift. */
const KEY = { move: 96, far: 384 }
/** New pictures are asked for this often while it moves (ms), and old ones stay this long under those that came. */
const LAY = { every: 80, under: 200 }
/** Round all of it as it is shown whole (px), less at the sides of a narrow map; and no nearer than this zoom. */
const FIT = { room: 48, least: 28, share: 1 / 12, zoom: 15 }
/** Two discs nearer than this are one (px). */
const NEAR = 40
/** How long a parent has to answer before the map goes back to its `value` (ms), as fields give it. */
const ANSWER = 300
/** Colours that no `color` was given for. */
const BLUE = '#1e6ef4'

// ── Where things are on the world: 0 to 1, from the date line and from the north ──

type Point = { x: number; y: number }
type Size = { w: number; h: number }
const number = (value: unknown, or: number) => (typeof value === 'number' && Number.isFinite(value) ? value : or)
const toWorld = (lat: number, lng: number): Point => {
  const s = Math.sin((clamp(lat, -POLE, POLE) * Math.PI) / 180)
  return { x: lng / 360 + 0.5, y: 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI) }
}
const round = (value: number, by: number) => Math.round(value * by) / by
const toView = (x: number, y: number, z: number): GlassMapView => ({
  lat: round((Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI, 1e6),
  lng: round((x - Math.floor(x) - 0.5) * 360, 1e6),
  zoom: round(z, 1e3),
})
/** The rubber band the other way round: how far a pull went that shows as this much. */
const slack = (shown: number, limit: number) => (Math.sign(shown) * limit * (1 / (1 - Math.min(0.98, Math.abs(shown) / limit)) - 1)) / PULL.resistance
const same = (a: GlassMapView, b: GlassMapView) => Math.abs(a.lat - b.lat) < 2e-6 && Math.abs(a.lng - b.lng) < 2e-6 && Math.abs(a.zoom - b.zoom) < 2e-3

/** A place that has somewhere to be, and its number in the list. */
type Pin = Point & { id: string; place: GlassMapPlace }
type Line = { points: Point[]; left: number; right: number; area: boolean; width: number }
/** What stands on the map: one place, or several that are too near each other. */
type Mark = Point & { key: string; pins: Pin[] }

/** Those nearer than NEAR at this zoom are one, where the middle of them is. A grid finds the neighbours, so a thousand cost what they are. */
function gather(pins: Pin[], zoom: number, apart: string | null, on: boolean): Mark[] {
  const alone = (pin: Pin): Mark => ({ x: pin.x, y: pin.y, key: pin.id, pins: [pin] })
  if (!on) return pins.map(alone)
  const side = NEAR / (WORLD * 2 ** zoom)
  const cells = new Map<string, Pin[]>()
  const cell = (x: number, y: number) => `${Math.floor(x / side)}:${Math.floor(y / side)}`
  for (const pin of pins) {
    if (pin.id === apart) continue
    const key = cell(pin.x, pin.y)
    const list = cells.get(key)
    if (list) list.push(pin)
    else cells.set(key, [pin])
  }
  const taken = new Set<Pin>()
  const marks: Mark[] = []
  for (const pin of pins) {
    if (taken.has(pin)) continue
    if (pin.id === apart) {
      marks.push(alone(pin))
      continue
    }
    const near: Pin[] = []
    for (const dx of [-side, 0, side])
      for (const dy of [-side, 0, side]) {
        const key = cell(pin.x + dx, pin.y + dy)
        const list = cells.get(key)
        if (!list) continue
        const rest = list.filter((other) => (Math.hypot(other.x - pin.x, other.y - pin.y) <= side ? (near.push(other), taken.add(other), false) : true))
        if (rest.length) cells.set(key, rest)
        else cells.delete(key)
      }
    marks.push(near.length < 2 ? alone(pin) : { x: near.reduce((sum, { x }) => sum + x, 0) / near.length, y: near.reduce((sum, { y }) => sum + y, 0) / near.length, key: `+${near[0].id}`, pins: near })
  }
  return marks
}

// ── The map as it moves ─────────────────────────────────────────────────────

type Rules = { minZoom: number; maxZoom: number; fixed: boolean; tiles?: Tiles; darkTiles?: Tiles; tileSize: number; maxTileZoom: number }
type Does = {
  /** It looks elsewhere: `mine` where a hand, a key or a button did it. */
  change: (view: GlassMapView, mine: boolean) => void
  rest: (view: GlassMapView, mine: boolean) => void
  /** The places that are to be drawn may have changed. */
  marks: () => void
  /** Whether there is a nearer and a farther zoom. */
  ends: (ends: { near: boolean; far: boolean }) => void
  /** Nothing of the ground came. */
  failed: (failed: boolean) => void
  /** The ground was pressed, and not dragged. */
  press: () => void
}
type Tile = { img: HTMLImageElement; z: number; x: number; y: number; state: 'comes' | 'there' | 'failed' }
type Parts = { root: HTMLElement; ground: HTMLElement; layer: HTMLElement; canvas: HTMLCanvasElement; probe: HTMLElement }
type Motion =
  | { kind: 'slide'; to: Point; off: { x: Spring; y: Spring }; pace: Pace }
  | { kind: 'zoom'; to: number; z: Spring; world: Point; at: Point; off: Spring; pace: Pace }
  | { kind: 'fly'; p: Spring; way: { x: number; y: number; z: number }[] }

function createMap({ root, ground, layer, canvas, probe }: Parts, rules: () => Rules, does: () => Does) {
  const engine = getGlassEngine()
  const ctx = canvas.getContext('2d')
  let size: Size = { w: 0, h: 0 }
  let x = 0.5
  let y = 0.5
  let z = 0
  let motion: Motion | null = null
  let release: (() => void) | null = null
  let mine = false
  let told = 0
  let dark = false
  let ends = ''
  const scale = (zoom = z) => WORLD * 2 ** zoom
  const now = () => toView(x, y, z)

  // ── How far it goes ──
  /** The world is never narrower or lower than the map: nothing is there twice, and nothing past the poles. */
  const least = () => Math.max(number(rules().minZoom, 0), Math.log2(Math.max(size.w, size.h, 1) / WORLD))
  const most = () => Math.max(least(), number(rules().maxZoom, 19))
  const inZoom = (value: number) => clamp(value, least(), most())
  const inWorld = (value: number, zoom = z) => {
    const half = Math.min(0.5, size.h / 2 / scale(zoom))
    return clamp(value, half, 1 - half)
  }
  /** Where a point of the world is on the map, by the shortest way round. */
  const onMap = (point: Point): Point => {
    const dx = point.x - x
    return { x: size.w / 2 + (dx - Math.round(dx)) * scale(), y: size.h / 2 + (point.y - y) * scale() }
  }
  const under = (at: Point): Point => ({ x: x + (at.x - size.w / 2) / scale(), y: y + (at.y - size.h / 2) / scale() })
  /** The middle that has a point of the world at this place of the map. */
  const middleFor = (world: Point, at: Point, zoom: number): Point => ({ x: world.x - (at.x - size.w / 2) / scale(zoom), y: world.y - (at.y - size.h / 2) / scale(zoom) })

  // ── The ground ──
  const tiles = new Map<string, Tile>()
  let laid = 0
  let later = 0
  let failed = false
  const addressOf = (tile: GlassMapTile) => {
    const { tiles: light, darkTiles } = rules()
    const source = (tile.dark && darkTiles) || light
    if (typeof source === 'function') return source(tile)
    const { z, x, y } = tile
    return source?.replace(/\{([zxyr])\}/g, (_, key: string) => (key === 'z' ? `${z}` : key === 'x' ? `${x}` : key === 'y' ? `${y}` : devicePixelRatio > 1 ? '@2x' : ''))
  }
  const drop = (key: string, tile: Tile) => {
    tile.img.onload = tile.img.onerror = null
    // (One that is still on its way is not waited for.)
    if (tile.state === 'comes') tile.img.removeAttribute('src')
    tile.img.remove()
    tiles.delete(key)
  }
  const clear = () => {
    for (const [key, tile] of tiles) drop(key, tile)
  }
  /** The pictures that are seen now, of the zoom nearest to this one. */
  const seen = () => {
    const { tileSize, maxTileZoom } = rules()
    const level = clamp(Math.round(z - Math.log2(tileSize / WORLD)), 0, maxTileZoom)
    const n = 2 ** level
    const [dx, dy] = [size.w / 2 / scale(), size.h / 2 / scale()]
    const range = (from: number, to: number) => Array.from({ length: Math.max(0, Math.floor(to) - Math.floor(from) + 1) }, (_, i) => Math.floor(from) + i)
    const rows = range((y - dy) * n, (y + dy) * n - 1e-6).filter((row) => row >= 0 && row < n)
    const middle = { x: x * n - 0.5, y: y * n - 0.5 }
    return range((x - dx) * n, (x + dx) * n - 1e-6)
      .flatMap((column) => rows.map((row) => ({ z: level, x: column, y: row, far: Math.hypot(column - middle.x, row - middle.y) })))
      .sort((a, b) => a.far - b.far)
  }
  const keyOf = (tile: { z: number; x: number; y: number }) => `${tile.z}/${tile.x}/${tile.y}`
  const placeTile = ({ img, z: level, x: column, y: row }: Tile) => {
    const n = 2 ** level
    const { tileSize } = rules()
    const ratio = devicePixelRatio || 1
    // (To whole px of the screen, each edge by itself: two neighbours meet, whatever the zoom.)
    const edge = (at: number, middle: number, half: number) => Math.round((half + (at / n - middle) * scale()) * ratio) / ratio
    const [left, top] = [edge(column, x, size.w / 2), edge(row, y, size.h / 2)]
    img.style.transform = `translate(${left}px, ${top}px) scale(${(edge(column + 1, x, size.w / 2) - left) / tileSize}, ${(edge(row + 1, y, size.h / 2) - top) / tileSize})`
  }
  const check = () => {
    const need = seen().map((tile) => tiles.get(keyOf(tile)))
    const wrong = need.length > 0 && need.every((tile) => tile?.state === 'failed')
    if (wrong !== failed) does().failed((failed = wrong))
    if (need.some((tile) => !tile || tile.state === 'comes')) return
    // All of them are there: those of the zoom before go, once these have come in over them.
    clearTimeout(later)
    later = window.setTimeout(() => {
      const kept = new Set(seen().map(keyOf))
      const level = seen()[0]?.z
      for (const [key, tile] of tiles) if (!kept.has(key) && (tile.z !== level || tiles.size > kept.size * 3)) drop(key, tile)
      tell()
    }, LAY.under)
  }
  const lay = () => {
    laid = performance.now()
    if (!size.w) return
    const { tiles: light, darkTiles, tileSize } = rules()
    if (!light && !darkTiles) return clear()
    const need = seen()
    const level = need[0]?.z
    for (const [key, tile] of tiles) if (tile.z !== level && tile.state !== 'there') drop(key, tile)
    for (const { z: level, x: column, y: row } of need) {
      const key = keyOf({ z: level, x: column, y: row })
      if (tiles.has(key)) continue
      const n = 2 ** level
      const address = addressOf({ z: level, x: ((column % n) + n) % n, y: row, dark })
      const img = document.createElement('img')
      const tile: Tile = { img, z: level, x: column, y: row, state: address ? 'comes' : 'there' }
      tiles.set(key, tile)
      if (!address) continue
      img.alt = ''
      img.draggable = false
      img.decoding = 'async'
      img.className = 'pointer-events-none absolute top-0 left-0 max-w-none origin-top-left opacity-0 transition-opacity duration-150 select-none data-[there]:opacity-100'
      img.style.cssText = `width: ${tileSize}px; height: ${tileSize}px; z-index: ${level}`
      img.onload = () => {
        tile.state = 'there'
        img.dataset.there = ''
        check()
      }
      img.onerror = () => {
        tile.state = 'failed'
        check()
      }
      placeTile(tile)
      img.src = address
      layer.append(img)
    }
    check()
  }
  /** Those that did not come are asked for again. */
  const retry = () => {
    for (const [key, tile] of tiles) if (tile.state === 'failed') drop(key, tile)
    lay()
  }

  // ── What is drawn on it ──
  let lines: Line[] = []
  const draw = () => {
    if (!ctx || !size.w) return
    const ratio = devicePixelRatio || 1
    const [w, h] = [Math.round(size.w * ratio), Math.round(size.h * ratio)]
    if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h]
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, w, h)
    if (!lines.length) return
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.lineJoin = ctx.lineCap = 'round'
    const s = scale()
    lines.forEach((line, i) => {
      const colour = getComputedStyle(canvas.children[i] ?? canvas).color
      // (Once for each time round the world it is seen in.)
      const half = size.w / 2 / s
      for (let turn = Math.ceil(x - half - line.right); turn <= Math.floor(x + half - line.left); turn++) {
        const path = new Path2D()
        let last: Point | null = null
        line.points.forEach((point, at) => {
          const to = { x: size.w / 2 + (point.x + turn - x) * s, y: size.h / 2 + (point.y - y) * s }
          if (last && at < line.points.length - 1 && Math.abs(to.x - last.x) + Math.abs(to.y - last.y) < 1) return
          if (last) path.lineTo(to.x, to.y)
          else path.moveTo(to.x, to.y)
          last = to
        })
        if (line.area) {
          path.closePath()
          ctx.fillStyle = colour
          ctx.globalAlpha = 0.2
          ctx.fill(path)
          ctx.globalAlpha = 1
        } else {
          // A way has an edge of the ground's own light, so that it is seen on a road of its colour.
          ctx.strokeStyle = dark ? 'rgb(0 0 0 / 0.55)' : 'rgb(255 255 255 / 0.9)'
          ctx.lineWidth = line.width + 3
          ctx.stroke(path)
        }
        ctx.strokeStyle = colour
        ctx.lineWidth = line.width
        ctx.stroke(path)
      }
    })
  }

  // ── What stands on it ──
  const marks = new Map<HTMLElement, Point>()
  const placeMark = (el: HTMLElement, point: Point) => {
    const at = onMap(point)
    el.style.transform = `translate(${at.x.toFixed(2)}px, ${at.y.toFixed(2)}px)`
  }
  /** The glass on the map has something else under it. */
  const tell = () => {
    told = performance.now()
    root.querySelectorAll('[data-glass-host]').forEach((host) => host.dispatchEvent(new Event('glass-measure')))
  }

  const write = (quiet = false) => {
    if (!size.w) return
    for (const tile of tiles.values()) placeTile(tile)
    for (const [el, point] of marks) placeMark(el, point)
    draw()
    const key = `${z < most() - 1e-3}${z > least() + 1e-3}`
    if (key !== ends) does().ends({ near: z < most() - 1e-3, far: z > least() + 1e-3 })
    ends = key
    if (performance.now() - laid > LAY.every || quiet) {
      lay()
      does().marks()
    }
    if (performance.now() - told > TELL || quiet) tell()
    if (!quiet) does().change(now(), mine)
  }
  const rest = () => {
    motion = null
    release = null
    lay()
    does().marks()
    tell()
    does().rest(now(), mine)
  }

  // ── How it gets there ──
  const step = (dt: number) => {
    if (!motion) return false
    const by = Math.min(dt, 1 / 30)
    let moving = false
    if (motion.kind === 'slide') {
      const { to, off, pace } = motion
      for (const spring of [off.x, off.y]) if (stepSpring(spring, 0, pace, by) && (Math.abs(spring.x) > 0.25 || Math.abs(spring.v) > 4)) moving = true
      if (!moving) off.x.x = off.y.x = 0
      x = to.x + off.x.x / scale()
      y = inWorld(to.y + off.y.x / scale())
      // (It ran against a pole: it goes on along it.)
    } else if (motion.kind === 'zoom') {
      stepSpring(motion.z, motion.to, motion.pace, by)
      stepSpring(motion.off, 0, PACE.back, by)
      moving = Math.abs(motion.z.x - motion.to) > 0.001 || Math.abs(motion.z.v) > 0.01 || Math.abs(motion.off.x) > 0.25
      z = moving ? motion.z.x : motion.to
      const to = middleFor(motion.world, motion.at, z)
      x = to.x
      y = inWorld(to.y) + (moving ? motion.off.x / scale() : 0)
    } else {
      moving = stepSpring(motion.p, 1, PACE.fly, by)
      const at = clamp(moving ? motion.p.x : 1) * (motion.way.length - 1)
      const [a, b] = [motion.way[Math.floor(at)], motion.way[Math.ceil(at)]]
      const between = (key: 'x' | 'y' | 'z') => a[key] + (b[key] - a[key]) * (at - Math.floor(at))
      z = between('z')
      x = between('x')
      y = inWorld(between('y'))
    }
    write()
    if (moving) return true
    rest()
    return false
  }
  const land = () => {
    if (motion?.kind === 'slide') [x, y] = [motion.to.x, inWorld(motion.to.y)]
    else if (motion?.kind === 'zoom') {
      z = motion.to
      const to = middleFor(motion.world, motion.at, z)
      ;[x, y] = [to.x, inWorld(to.y)]
    } else if (motion) ({ x, y, z } = motion.way[motion.way.length - 1])
    y = inWorld(y)
    write()
    rest()
    return false
  }
  /** Without the engine its frames are the browser's. (raf-ok: there is no glass then that would be a frame behind.) */
  const drive = (run: (dt: number) => boolean) => {
    if (engine) return engine.drive(run)
    let last = performance.now()
    let id = requestAnimationFrame(function frame(time) {
      const dt = (time - last) / 1000
      last = time
      if (run(Math.max(0, dt))) id = requestAnimationFrame(frame)
    })
    return () => cancelAnimationFrame(id)
  }
  const go = (next: Motion, byHand: boolean) => {
    motion = next
    home = null
    mine = byHand
    if (still()) {
      release?.()
      release = drive(land)
    } else release ??= drive(step)
  }
  const stop = () => {
    release?.()
    release = null
    motion = null
  }

  const slideTo = (to: Point, pace: Pace, byHand: boolean, speed: Point = { x: 0, y: 0 }) =>
    go({ kind: 'slide', to, off: { x: { x: (x - to.x) * scale(), v: speed.x }, y: { x: (y - to.y) * scale(), v: speed.y } }, pace }, byHand)
  /** To a zoom, with what is at this place of the map kept there. */
  const zoomTo = (to: number, at: Point, pace: Pace, byHand = true) => {
    const held = inWorld(y)
    const speed = motion?.kind === 'zoom' ? motion.z.v : 0
    const world = under(at)
    go({ kind: 'zoom', to: inZoom(to), z: { x: z, v: speed }, world: { x: world.x, y: world.y - (y - held) }, at, off: { x: (y - held) * scale(), v: 0 }, pace }, byHand)
  }
  const aim = () => (motion?.kind === 'zoom' ? motion.to : motion?.kind === 'fly' ? motion.way[motion.way.length - 1].z : z)
  const middle = () => ({ x: size.w / 2, y: size.h / 2 })

  /** Somewhere else: out far enough to see both ends, along at an even speed, and in again. */
  const flyTo = (to: GlassMapView, byHand: boolean, at = false) => {
    const zoom = inZoom(to.zoom)
    const world = toWorld(to.lat, to.lng)
    const end = { x: world.x - Math.round(world.x - x), y: inWorld(world.y, zoom), z: zoom }
    if (at || !size.w) {
      home = null
      stop()
      ;({ x, y, z } = end)
      return write(true)
    }
    if (Math.abs(end.z - z) < 1e-4 && Math.hypot(end.x - x, end.y - y) * scale() < 0.5) return
    const from = { x, y: inWorld(y), z }
    const px = Math.hypot(end.x - from.x, end.y - from.y) * scale(Math.min(from.z, end.z))
    const out = Math.min(Math.max(0, Math.log2(px / Math.max(1, Math.min(size.w, size.h) * 1.5))), Math.min(from.z, end.z) - least())
    const steps = 48
    const zooms = Array.from({ length: steps + 1 }, (_, i) => from.z + ((end.z - from.z) * i) / steps - Math.max(0, out) * 4 * (i / steps) * (1 - i / steps))
    const gone = [0]
    for (let i = 1; i <= steps; i++) gone[i] = gone[i - 1] + 2 ** -((zooms[i] + zooms[i - 1]) / 2 - from.z)
    go({ kind: 'fly', p: { x: 0, v: 0 }, way: zooms.map((zoom, i) => ({ x: from.x + ((end.x - from.x) * gone[i]) / gone[steps], y: from.y + ((end.y - from.y) * gone[i]) / gone[steps], z: i === steps ? end.z : zoom })) }, byHand)
  }

  /** The view that has all of these in it. */
  const viewOf = (points: Point[]): GlassMapView => {
    if (!points.length) return toView(0.5, 0.5, least())
    // Round the world the short way: the widest gap between two of them is behind the map.
    const xs = points.map((point) => point.x - Math.floor(point.x)).sort((a, b) => a - b)
    let [left, wide] = [xs[0], xs[xs.length - 1] - xs[0]]
    for (let i = 1; i < xs.length; i++) {
      const round = xs[i - 1] + 1 - xs[i]
      if (round < wide) [left, wide] = [xs[i], round]
    }
    let [top, foot] = [Infinity, -Infinity]
    for (const point of points) [top, foot] = [Math.min(top, point.y), Math.max(foot, point.y)]
    // (Beside the buttons, and not under them.)
    const box = root.querySelector('[role=toolbar]')?.getBoundingClientRect()
    const buttons = box ? box.width : 0
    const room = (side: number, free: number, less = 0) => Math.max(side / 3, side - 2 * free - less)
    const zoom = inZoom(Math.min(Math.log2(room(size.w, clamp(size.w * FIT.share, FIT.least, FIT.room), buttons) / WORLD / Math.max(wide, 1e-12)), Math.log2(room(size.h, FIT.room) / WORLD / Math.max(foot - top, 1e-12)), Math.max(FIT.zoom, least())))
    const aside = box && box.left > ground.getBoundingClientRect().left + size.w / 2 ? 1 : -1
    return toView(left + wide / 2 + (aside * buttons) / 2 / scale(zoom), (top + foot) / 2, zoom)
  }

  // ── By hand ──
  const fingers = new Map<number, Point>()
  let from: { world: Point; at: Point; apart: number; z: number } | null = null
  let start: Point = { x: 0, y: 0 }
  /** It was on its way when this press came. */
  let halted = false
  let dragged = false
  let before: { x: number; y: number; z: number } | null = null
  let trail: (Point & { t: number })[] = []
  let tap = { t: -Infinity, x: 0, y: 0 }
  const placeOf = (event: { clientX: number; clientY: number }): Point => {
    const box = ground.getBoundingClientRect()
    const by = zoomOf(ground)
    return { x: (event.clientX - box.left) / by, y: (event.clientY - box.top) / by }
  }
  const hold = () => {
    const points = [...fingers.values()]
    const at = { x: 0, y: 0 }
    for (const point of points) [at.x, at.y] = [at.x + point.x / points.length, at.y + point.y / points.length]
    return { at, apart: points.length > 1 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0 }
  }
  const grab = () => {
    const { at, apart } = hold()
    // Caught past an end, it is as far past it as it took to get there: it goes on from where it is seen.
    const kept = inZoom(z)
    const free = kept + slack(z - kept, GIVE.zoom)
    const held = inWorld(y)
    const past = slack((y - held) * scale(), size.h * GIVE.move) / scale()
    from = { world: { x: x + (at.x - size.w / 2) / scale(), y: held + past + (at.y - size.h / 2) / scale() }, at, apart, z: free }
    trail = [{ ...at, t: performance.now() }]
  }
  const pull = () => {
    if (!from) return
    home = null
    const { at, apart } = hold()
    const want = from.apart > 0 && apart > 0 ? from.z + Math.log2(apart / from.apart) : from.z
    const kept = inZoom(want)
    z = kept + rubberBand(want - kept, GIVE.zoom, PULL.resistance)
    const to = middleFor(from.world, at, z)
    const held = inWorld(to.y)
    x = to.x
    y = held + rubberBand((to.y - held) * scale(), size.h * GIVE.move, PULL.resistance) / scale()
    const t = performance.now()
    trail = [...trail.filter((point) => t - point.t < THROW.over), { ...at, t }]
    mine = true
    write()
  }
  const letGo = () => {
    fingers.clear()
    from = before = null
    delete root.dataset.held
    document.removeEventListener('keydown', escape, true)
  }
  const speed = (): Point => {
    const t = performance.now()
    const last = trail.filter((point) => t - point.t < THROW.over)
    const [a, b] = [last[0], last[last.length - 1]]
    if (!a || !b || b.t - a.t < 8) return { x: 0, y: 0 }
    return { x: (b.x - a.x) / ((b.t - a.t) / 1000), y: (b.y - a.y) / ((b.t - a.t) / 1000) }
  }
  /** Laid down, thrown on, or back from past an end. */
  const settle = (thrown: Point = { x: 0, y: 0 }) => {
    const { at } = hold()
    if (Math.abs(inZoom(z) - z) > 1e-4) return zoomTo(z, fingers.size ? at : (from?.at ?? middle()), PACE.back)
    if (Math.abs(inWorld(y) - y) * scale() > 0.5) return slideTo({ x, y: inWorld(y) }, PACE.back, true)
    if (Math.hypot(thrown.x, thrown.y) < THROW.least || still()) return rest()
    // (The map goes the way of the hand, its middle the other. It runs out where this speed leads it, and no spring is felt.)
    const { omega } = PACE.thrown
    const v = { x: -thrown.x, y: -thrown.y }
    slideTo({ x: x + v.x / omega / scale(), y: y + v.y / omega / scale() }, PACE.thrown, true, v)
  }
  const down = (event: PointerEvent) => {
    if (!size.w || (event.pointerType === 'mouse' && event.button !== 0) || rules().fixed) return
    if (!fingers.size) {
      dragged = false
      start = placeOf(event)
      before = { x, y, z }
      // (What is on its way stops under the hand, and that press picks nothing.)
      halted = !!motion
      // (The last of its way is not seen: a press then is one on what lies there.)
      if (motion) dragged = event.pointerType !== 'mouse' && motion.kind === 'slide' && Math.hypot(motion.off.x.v, motion.off.y.v) > THROW.least
    }
    stop()
    fingers.set(event.pointerId, placeOf(event))
    if (fingers.size > 1) lift(event)
    grab()
  }
  /** It is a drag from here on. */
  const lift = (event: PointerEvent) => {
    if (root.dataset.held !== undefined) return
    dragged = true
    root.dataset.held = ''
    document.addEventListener('keydown', escape, true)
    for (const id of fingers.keys())
      try {
        ground.setPointerCapture(id)
      } catch {
        // (The pointer has left already.)
      }
    event.preventDefault()
  }
  const move = (event: PointerEvent) => {
    if (!from || !fingers.has(event.pointerId)) return
    // (Let go of where nobody heard it.)
    if (event.pointerType === 'mouse' && !event.buttons) return up(event)
    fingers.set(event.pointerId, placeOf(event))
    if (root.dataset.held === undefined) {
      const at = placeOf(event)
      const gone = Math.hypot(at.x - start.x, at.y - start.y)
      const slop = event.pointerType === 'mouse' ? SLOP.mouse : SLOP.touch
      if (gone < slop) return
      lift(event)
      // (From where it became a drag, and not from where it came down, or it would leap.)
      from.at = { x: start.x + ((at.x - start.x) * slop) / gone, y: start.y + ((at.y - start.y) * slop) / gone }
    }
    pull()
  }
  const up = (event: PointerEvent) => {
    if (!fingers.has(event.pointerId)) return
    const held = root.dataset.held !== undefined
    if (fingers.size > 1) {
      fingers.delete(event.pointerId)
      return grab()
    }
    const thrown = held && event.type === 'pointerup' ? speed() : undefined
    // The page has taken the finger for a scroll: as it was, and the page keeps the next one too.
    if (held && event.type === 'pointercancel' && before) {
      const to = before
      letGo()
      if (Math.abs(z - to.z) < 1e-4) return slideTo(to, PACE.back, true)
      flyTo(toView(to.x, to.y, to.z), true)
      if (!motion) rest()
      return
    }
    if (held) {
      settle(thrown)
      // (It is the map's from now on, as after a press.)
      if (!ground.contains(document.activeElement)) (ground.querySelector('[role=application]') as HTMLElement | null)?.focus({ preventScroll: true, focusVisible: false } as FocusOptions)
      return letGo()
    }
    letGo()
    // It had been stopped on its way by this press.
    if (Math.abs(inZoom(z) - z) > 1e-4 || Math.abs(inWorld(y) - y) * scale() > 0.5) settle()
    else {
      // (Whoever sent it on its way has to hear that it never came there.)
      // (And a press that moved nothing is nothing to tell.)
      mine = halted
      if (halted) does().change(now(), mine)
      rest()
    }
    if (event.type !== 'pointerup' || (event.target as Element).closest('button')) return void (tap.t = -Infinity)
    const at = placeOf(event)
    if (event.timeStamp - tap.t < DOUBLE.ms && Math.hypot(at.x - tap.x, at.y - tap.y) < DOUBLE.px) {
      tap.t = -Infinity
      return zoomTo(Math.round(aim()) + 1, at, PACE.back)
    }
    tap = { t: event.timeStamp, ...at }
    if (!dragged) does().press()
  }
  const escape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !before) return
    // (Not the dialog around it.)
    event.preventDefault()
    event.stopPropagation()
    const to = before
    letGo()
    flyTo(toView(to.x, to.y, to.z), true)
    if (!motion) rest()
  }
  /** The click after a drag presses nothing. */
  const click = (event: MouseEvent) => {
    if (!dragged || !event.detail) return
    event.preventDefault()
    event.stopPropagation()
  }
  /** Whether there is a page that wants the wheel and the finger: not in a dialog, and not where nothing scrolls. */
  const own = () => {
    let scrolls = document.documentElement.scrollHeight > innerHeight + 1
    if (root.closest('dialog, [role=dialog], [role=alertdialog]')) scrolls = false
    for (let el = root.parentElement; el && el !== document.body && !scrolls; el = el.parentElement) scrolls = el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)
    root.toggleAttribute('data-own', !scrolls)
    return !scrolls
  }
  const wheel = (event: WheelEvent) => {
    if (rules().fixed || !size.w || !(event.ctrlKey || event.metaKey || ground.contains(document.activeElement) || own())) return
    event.preventDefault()
    if (fingers.size) return
    const px = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * size.h : event.deltaY
    // (A pinch of a trackpad says Ctrl and sends little; a wheel with Ctrl sends as much as ever.)
    const by = (-px * (event.ctrlKey && Math.abs(px) < 50 ? WHEEL.pinch : WHEEL.zoom)) / Math.LN2
    if (by) zoomTo((motion?.kind === 'zoom' ? motion.to : z) + by, placeOf(event), PACE.follow)
  }
  // Safari on a Mac tells of a trackpad's pinch in events of its own (and would zoom the page). On a phone they come with the fingers, which are heard already.
  let pinched = 1
  const pinch = (event: Event) => {
    event.preventDefault()
    const { scale: to, clientX, clientY } = event as UIEvent & { scale: number; clientX: number; clientY: number }
    if (event.type === 'gesturechange' && !fingers.size && !rules().fixed) zoomTo((motion?.kind === 'zoom' ? motion.to : z) + Math.log2(to / pinched), placeOf({ clientX, clientY }), PACE.follow)
    pinched = to
  }
  const key = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented || rules().fixed) return
    const by = event.shiftKey ? KEY.far : KEY.move
    const way = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, [number, number]>)[event.key]
    // (On a place the arrow keys go to the next one.)
    if (way && (event.target as Element).getAttribute('role') !== 'application') return
    if (way) {
      const goal = motion?.kind === 'slide' ? motion.to : { x, y }
      slideTo({ x: goal.x + (way[0] * by) / scale(), y: inWorld(goal.y + (way[1] * by) / scale()) }, PACE.back, true)
    } else if (event.key === '+' || event.key === '=') zoomTo(Math.round(aim()) + 1, middle(), PACE.back)
    else if (event.key === '-' || event.key === '_') zoomTo(Math.round(aim()) - 1, middle(), PACE.back)
    else return
    event.preventDefault()
  }

  // ── What is around it ──
  const turned = () => {
    const next = !!getComputedStyle(probe).getPropertyValue('--glass-map-dark')
    if (next !== dark) {
      dark = next
      clear()
    }
    if (size.w) write(true)
  }
  const theme = new MutationObserver(turned)
  for (let el: HTMLElement | null = root; el; el = el.parentElement) theme.observe(el, { attributeFilter: ['class', 'data-theme'] })
  const system = matchMedia('(prefers-color-scheme: dark)')
  let first: (() => GlassMapView) | null = null
  let sized: (() => void) | null = null
  /** The view it began with, for as long as nobody has looked elsewhere: a box that is still opening has a first size that says nothing. */
  let home: (() => GlassMapView) | null = null
  const box = new ResizeObserver(() => {
    own()
    const next = { w: ground.clientWidth, h: ground.clientHeight }
    if (!next.w || !next.h || (next.w === size.w && next.h === size.h)) return
    size = next
    if (first) {
      const to = first
      first = null
      flyTo(to(), false, true)
      sized?.()
      return void (home = to)
    }
    if (motion) land()
    if (home) {
      const to = home
      flyTo(to(), false, true)
      sized?.()
      return void (home = to)
    }
    z = inZoom(z)
    y = inWorld(y)
    write(true)
  })
  const online = () => retry()

  dark = !!getComputedStyle(probe).getPropertyValue('--glass-map-dark')
  box.observe(ground)
  system.addEventListener('change', turned)
  window.addEventListener('online', online)
  ground.addEventListener('pointerdown', down)
  ground.addEventListener('pointermove', move)
  ground.addEventListener('pointerup', up)
  ground.addEventListener('pointercancel', up)
  ground.addEventListener('click', click, true)
  ground.addEventListener('wheel', wheel, { passive: false })
  ground.addEventListener('keydown', key)
  for (const type of ['gesturestart', 'gesturechange', 'gestureend']) ground.addEventListener(type, pinch)

  return {
    now,
    /** Where somebody has moved it to. */
    moved: () => (size.w && !home ? now() : undefined),
    /** Where it looks first, once it has a size. */
    begin: (view: () => GlassMapView) => {
      if (!size.w) return void (first = view)
      flyTo(view(), false, true)
      home = view
    },
    /** Does this once the map has a size, and looks where it looks first. */
    once: (does: (() => void) | null) => void (sized = does),
    flyTo,
    viewOf,
    zoomBy: (by: 1 | -1) => zoomTo(Math.round(aim()) + by, middle(), PACE.back),
    /** Whether a hand, or what it did, still moves it. */
    busy: () => fingers.size > 0 || (!!motion && mine),
    held: () => fingers.size > 0,
    ready: () => size.w > 0,
    zoom: () => z,
    /** Whether a point is on the map, or so near it that it soon will be. */
    near: (point: Point, by = 0.5) => {
      const at = onMap(point)
      return at.x > -size.w * by && at.x < size.w * (1 + by) && at.y > -size.h * by && at.y < size.h * (1 + by)
    },
    mark: (el: HTMLElement, point: Point) => {
      marks.set(el, point)
      if (size.w) placeMark(el, point)
      return () => void marks.delete(el)
    },
    /** A place that lies outside, or under its card, is brought to where it is seen. */
    reveal: (point: Point, foot: number, at: boolean) => {
      if (!size.w || rules().fixed) return
      const seen = onMap(point)
      const free = size.h - Math.min(foot, size.h * 0.7)
      // (No further than it has to: what was looked at round it stays in sight. From far away it comes to the middle.)
      const [low, high] = [44, Math.max(44, free - 60)]
      const to = middleFor(point, seen.x > -size.w && seen.x < 2 * size.w && seen.y > -size.h && seen.y < 2 * size.h ? { x: clamp(seen.x, Math.min(56, size.w / 2), Math.max(size.w / 2, size.w - 88)), y: clamp(seen.y, low, high) } : { x: size.w / 2, y: (low + high) / 2 }, z)
      // (Shown, and not looked elsewhere: in another size it begins where it began, with this place in sight.)
      const kept = home
      flyTo(toView(to.x, inWorld(to.y), z), true, at)
      home = kept
    },
    shapes: (next: Line[]) => {
      lines = next
      draw()
    },
    /** Other pictures, or other limits. */
    /** Whether a tile that lies here has another address by now. */
    stale: () => {
      const [tile] = tiles.values()
      if (!tile) return false
      const n = 2 ** tile.z
      return (addressOf({ z: tile.z, x: ((tile.x % n) + n) % n, y: tile.y, dark }) ?? '') !== (tile.img.getAttribute('src') ?? '')
    },
    relay: () => {
      clear()
      if (size.w) write(true)
    },
    limits: () => {
      if (!size.w || fingers.size) return
      if (Math.abs(inZoom(z) - z) > 1e-4) zoomTo(z, middle(), PACE.back, false)
      else write(true)
    },
    retry,
    tell,
    destroy: () => {
      stop()
      letGo()
      clear()
      clearTimeout(later)
      box.disconnect()
      theme.disconnect()
      system.removeEventListener('change', turned)
      window.removeEventListener('online', online)
      ground.removeEventListener('pointerdown', down)
      ground.removeEventListener('pointermove', move)
      ground.removeEventListener('pointerup', up)
      ground.removeEventListener('pointercancel', up)
      ground.removeEventListener('click', click, true)
      ground.removeEventListener('wheel', wheel)
      ground.removeEventListener('keydown', key)
      for (const type of ['gesturestart', 'gesturechange', 'gestureend']) ground.removeEventListener(type, pinch)
    },
  }
}
type Live = ReturnType<typeof createMap>

const NO_PLACES: GlassMapPlace[] = []
const NO_SHAPES: GlassMapShape[] = []

export function GlassMap({
  tiles,
  darkTiles,
  tileSize = 256,
  maxTileZoom = 19,
  attribution,
  places = NO_PLACES,
  shapes = NO_SHAPES,
  selected: givenSelected,
  defaultSelected = null,
  onSelectedChange,
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  minZoom = 0,
  maxZoom = 19,
  cluster = true,
  controls = true,
  actions,
  fixed = false,
  labels,
  locale: ownLocale,
  'aria-label': label = 'Map',
  className = '',
  ref,
  ...rest
}: GlassMapProps) {
  const words = { ...WORDS, ...labels }
  const locale = usePageLocale(ownLocale)
  const count = (n: number) => new Intl.NumberFormat(locale).format(n)
  const cardId = useId()
  const root = useRef<HTMLDivElement>(null)
  const ground = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const probe = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const pinRow = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const live = useRef<Live | null>(null)
  const left = useRef<GlassMapView>(undefined)
  const [selected, select] = useValue(givenSelected, defaultSelected, onSelectedChange)
  /** The places of a disc that no zoom takes apart: they are a list on the card. */
  const [group, setGroup] = useState<string[] | null>(null)
  const [ends, setEnds] = useState({ near: true, far: true })
  const [failed, setFailed] = useState(false)
  const [marks, setMarks] = useState<Mark[]>([])
  const [said, setSaid] = useState('')

  const pins = useMemo<Pin[]>(
    () => places.flatMap((place, i) => (Number.isFinite(place.lat) && Number.isFinite(place.lng) ? [{ ...toWorld(place.lat, place.lng), id: place.id ?? String(i), place }] : [])),
    [places],
  )
  const lines = useMemo<Line[]>(
    () =>
      shapes.flatMap(({ points, kind, width }) => {
        const all: Point[] = []
        for (const [lat, lng] of points) {
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue
          const next = toWorld(lat, lng)
          const last = all[all.length - 1]
          // (Over the date line it goes on, and not back round the world.)
          all.push(last ? { x: next.x - Math.round(next.x - last.x), y: next.y } : next)
        }
        const xs = all.map((point) => point.x)
        return [{ points: all, left: xs.reduce((a, b) => Math.min(a, b), Infinity), right: xs.reduce((a, b) => Math.max(a, b), -Infinity), area: kind === 'area', width: number(width, kind === 'area' ? 2 : 5) }]
      }),
    [shapes],
  )
  const everything = () => [...pins, ...lines.flatMap((line) => line.points)]
  const viewFrom = (view: Partial<GlassMapView> | undefined, or: GlassMapView): GlassMapView => ({ lat: number(view?.lat, or.lat), lng: number(view?.lng, or.lng), zoom: number(view?.zoom, or.zoom) })

  // What the map asks for as it goes: always this render's.
  /** Nothing to look at yet, and nobody has said where to look: the first places that come are looked at. */
  const waits = useRef(true)
  const banded = useRef({ zoom: NaN, pins, selected, cluster, all: [] as Mark[] })
  const answer = useRef(0)
  const speaks = useRef(false)
  /** The last steps the map has told of: one of them that comes back as `value` is an answer, however late and far from there. */
  const told = useRef<GlassMapView[]>([])
  const latest = useRef<{ everything: () => Point[]; rules: Rules; does: Does; value?: GlassMapView; back: () => void }>(null!)
  latest.current = {
    rules: { minZoom, maxZoom, fixed, tiles, darkTiles, tileSize: tileSize > 0 ? tileSize : 256, maxTileZoom },
    value,
    everything,
    /** The map goes to the `value` it has been given, where that is not where it is. */
    back: () => {
      const map = live.current
      if (!map || !latest.current.value || map.busy()) return
      const to = viewFrom(latest.current.value, map.now())
      if (!same(to, map.now())) map.flyTo(to, false)
    },
    does: {
      change: (view, mine) => {
        if (!mine) return
        told.current = [...told.current.slice(-19), view]
        onValueChange?.(view)
      },
      rest: (view, mine) => {
        if (!mine) return
        waits.current = false
        onValueCommit?.(view)
        clearTimeout(answer.current)
        answer.current = window.setTimeout(() => {
          answer.current = 0
          latest.current.back()
        }, ANSWER)
        if (speaks.current) {
          speaks.current = false
          setSaid(words.position(new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(view.zoom), count(pins.filter((pin) => live.current?.near(pin, 0)).length)))
        }
      },
      marks: () => {
        const map = live.current
        if (!map?.ready()) return
        // (By half steps of zoom: the discs do not come and go under the hand.)
        const zoom = Math.floor(map.zoom() * 2 + 0.01) / 2
        const was = banded.current
        if (was.zoom !== zoom || was.pins !== pins || was.selected !== selected || was.cluster !== cluster) banded.current = { zoom, pins, selected, cluster, all: gather(pins, zoom, selected, cluster) }
        const focused = document.activeElement?.getAttribute('data-mark')
        const next = banded.current.all.filter((mark) => mark.key === focused || map.near(mark))
        setMarks((old) => (old.length === next.length && old.every((mark, i) => mark === next[i]) ? old : next))
      },
      ends: setEnds,
      failed: setFailed,
      press: () => {
        if (selected !== null) select(null)
        setGroup(null)
      },
    },
  }

  useLayoutEffect(() => {
    if (!root.current || !ground.current || !layer.current || !canvas.current || !probe.current) return
    const map = createMap({ root: root.current, ground: ground.current, layer: layer.current, canvas: canvas.current, probe: probe.current }, () => latest.current.rules, () => latest.current.does)
    live.current = map
    // (The names stood by the map before it: they are asked for again.)
    banded.current.zoom = NaN
    // (Kept hidden by React's Activity and shown again, it looks where it was left.)
    map.begin(() => viewFrom(latest.current.value ?? left.current ?? defaultValue, map.viewOf(latest.current.everything())))
    return () => {
      left.current = map.moved() ?? left.current
      clearTimeout(answer.current)
      map.destroy()
      live.current = null
      begun.current = false
    }
  }, [])

  // (A function made anew in every render is the same ground: only another address is another one.)
  const address = (source?: Tiles) => (typeof source === 'function' ? 'function' : (source ?? ''))
  const laid = useRef('')
  useLayoutEffect(() => {
    const key = [address(tiles), address(darkTiles), tileSize, maxTileZoom].join('\n')
    if (laid.current && (laid.current !== key || live.current?.stale())) live.current?.relay()
    laid.current = key
  }, [tiles, darkTiles, tileSize, maxTileZoom])
  useLayoutEffect(() => live.current?.shapes(lines), [lines, shapes])
  useLayoutEffect(() => live.current?.limits(), [minZoom, maxZoom])
  useLayoutEffect(() => latest.current.does.marks(), [pins, selected, cluster])
  useLayoutEffect(() => {
    if (!waits.current || value || defaultValue || !everything().length) return
    waits.current = false
    const map = live.current
    if (map?.ready() && !map.busy()) map.begin(() => map.viewOf(latest.current.everything()))
  }, [pins, lines])
  const { lat, lng, zoom } = value ?? {}
  useEffect(() => {
    const map = live.current
    if (!map?.ready() || lat === undefined) return
    const [to, at] = [viewFrom({ lat, lng, zoom }, map.now()), map.now()]
    // An answer to what the map has just said is no wish of the parent's; a place far from there is.
    const far = !told.current.some((one) => same(one, to)) && (Math.abs(to.zoom - at.zoom) > 0.5 || !map.near(toWorld(to.lat, to.lng), 0))
    if (map.held() || ((map.busy() || answer.current) && !far)) return
    // (A step of a few px is one of many, as of a car that is followed: a flight would leave out the next ones.)
    const [a, b] = [toWorld(to.lat, to.lng), toWorld(at.lat, at.lng)]
    if (!same(to, at)) map.flyTo(to, false, Math.abs(to.zoom - at.zoom) < 0.3 && Math.hypot(a.x - b.x, a.y - b.y) * WORLD * 2 ** at.zoom < 12)
  }, [lat, lng, zoom])

  const goTo = (to: Partial<GlassMapView>) => {
    waits.current = false
    const map = live.current
    if (map?.ready()) map.flyTo(viewFrom(to, map.now()), true)
    else map?.begin(() => viewFrom(to, viewFrom(value ?? defaultValue, map.viewOf(everything()))))
  }
  const fit = (ids?: string[]) => {
    const map = live.current
    const view = () => map!.viewOf(ids ? pins.filter((pin) => ids.includes(pin.id)) : everything())
    if (map?.ready()) map.flyTo(view(), true)
    else map?.begin(view)
  }
  useImperativeHandle(ref, () => ({ goTo, fit }))

  // ── The card ──
  const chosen = pins.find((pin) => pin.id === selected)
  const listed = !chosen && group ? pins.filter((pin) => group.includes(pin.id)) : []
  const open = !!chosen || listed.length > 0
  // (It keeps its words while it goes.)
  const [shown, setShown] = useState<{ pin?: Pin; list: Pin[] } | null>(null)
  if (open && (shown?.pin !== chosen || shown?.list.length !== listed.length || listed.some((pin, i) => pin !== shown?.list[i]))) setShown({ pin: chosen, list: listed })
  useEffect(() => {
    if (open) return
    const timer = setTimeout(() => setShown(null), 200)
    return () => clearTimeout(timer)
  }, [open])
  // (Its place was taken away while somebody was in it: the map has the focus then, and not nobody.)
  useLayoutEffect(() => {
    if (!open && card.current?.parentElement?.contains(document.activeElement)) stage.current?.focus({ preventScroll: true })
  }, [open])
  const opener = useRef<string | null>(null)
  const begun = useRef(false)
  useLayoutEffect(() => {
    if (!chosen) return void (begun.current = true)
    // (Open from the start, it is there from the start: the map has no size before its first measure.)
    const at = !begun.current
    const show = (at: boolean) => {
      const foot = card.current && ground.current ? ground.current.getBoundingClientRect().bottom - card.current.getBoundingClientRect().top : 0
      live.current?.reveal(chosen, foot, at)
    }
    begun.current = true
    // (A view of the parent's own is kept.)
    if (at && value) return
    if (live.current?.ready()) show(at)
    live.current?.once(() => show(true))
    return () => live.current?.once(null)
  }, [chosen?.id])
  const close = () => {
    const from = opener.current
    // (The disc it came from may be gone, or be one of several by now: then the map has the focus.)
    if (card.current?.parentElement?.contains(document.activeElement)) {
      const pin = [...(pinRow.current?.querySelectorAll<HTMLElement>('[data-mark]') ?? [])].find((el) => el.dataset.mark === (selected ?? from))
      ;(pin ?? stage.current)?.focus({ preventScroll: true })
    }
    if (selected !== null) select(null)
    setGroup(null)
  }
  const press = (mark: Mark) => {
    opener.current = mark.key
    if (mark.pins.length === 1) {
      setGroup(null)
      return select(mark.pins[0].id === selected ? null : mark.pins[0].id)
    }
    const map = live.current
    if (!map) return
    const to = map.viewOf(mark.pins)
    const apart = gather(mark.pins, Math.min(maxZoom, Math.max(to.zoom, map.zoom() + 1)), null, true).length > 1
    if (apart && !fixed) {
      speaks.current = true
      return map.flyTo({ ...to, zoom: Math.min(maxZoom, Math.max(to.zoom, map.zoom() + 1)) }, true)
    }
    if (selected !== null) select(null)
    setGroup(mark.pins.map((pin) => pin.id))
  }

  // ── The names under the discs, where they cover nothing ──
  useLayoutEffect(() => {
    const row = pinRow.current
    if (!row) return
    const boxes: { left: number; right: number; top: number; bottom: number }[] = []
    const map = live.current
    if (!map) return
    const s = WORLD * 2 ** map.zoom()
    const all = marks.map((mark, i) => ({ x: mark.x * s, y: mark.y * s, el: row.children[i] as HTMLElement | undefined, first: mark.pins.length === 1 && mark.pins[0].id === selected }))
    for (const { x, y } of all) boxes.push({ left: x - 16, right: x + 16, top: y - 16, bottom: y + 16 })
    const widths = all.map(({ el }) => el?.querySelector<HTMLElement>('[data-name]')?.offsetWidth ?? 0)
    const order = all.map((_, i) => i).sort((a, b) => Number(all[b].first) - Number(all[a].first))
    for (const i of order) {
      const { x, y, el, first } = all[i]
      if (!el || !widths[i]) continue
      const top = y + (first ? 23 : 17)
      const box = { left: x - widths[i] / 2, right: x + widths[i] / 2, top, bottom: top + 16 }
      const free = first || !boxes.some((other, at) => at !== i && other.left < box.right && other.right > box.left && other.top < box.bottom && other.bottom > box.top)
      el.toggleAttribute('data-named', free)
      if (free) boxes.push(box)
    }
    // (Once they have come in, the glass over them has them too.)
    const timer = setTimeout(map.tell, LAY.under)
    return () => clearTimeout(timer)
  }, [marks, selected])

  useRoving(pinRow, '[data-mark]')
  /** The disc that has the focus, or had it when it was taken into another. */
  const last = useRef<HTMLElement | null>(null)

  const speak = (does: () => void) => () => {
    speaks.current = true
    does()
  }
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[28px]'
  const height = ownHeight(className) || /(^|\s)!?aspect-/.test(className) ? '' : `h-80 ${holds(className, 'min-h-80')}`
  return (
    <div
      {...rest}
      ref={root}
      data-glass-map=""
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      onKeyDown={(event) => {
        rest.onKeyDown?.(event)
        if (event.defaultPrevented) return
        if (event.key === 'Escape' && open) {
          // (The card, and not the dialog around the map.)
          event.preventDefault()
          event.stopPropagation()
          return close()
        }
        if (event.ctrlKey || event.metaKey || event.altKey || fixed) return
        // (On the ground, as the others: in a field on the card a nought is a nought.)
        if (event.key === '0' && ground.current?.contains(event.target as Node)) {
          event.preventDefault()
          speak(() => fit())()
        }
      }}
      className={`not-prose group/map [:where(&)]:relative isolate overflow-clip bg-[#e6e9ec] text-neutral-900 dark:bg-[#1c1d20] dark:text-white ${corners} ${height} ${fills(className)} [:where(&)]:text-start ${className}`}
    >
      <div
        ref={ground}
        onKeyDownCapture={(event) => {
          if (/^(Arrow|[-+=_]$)/.test(event.key)) speaks.current = true
        }}
        className={`absolute inset-0 isolate overflow-clip rounded-[inherit] select-none [-webkit-touch-callout:none] ${fixed ? '' : 'cursor-grab touch-pan-y focus-within:touch-none group-data-held/map:cursor-grabbing group-data-own/map:touch-none'}`}
      >
        <div ref={probe} hidden className="dark:[--glass-map-dark:1]" />
        {/* (It runs left to right whatever the page does: the west is on the left.) */}
        <div dir="ltr" aria-hidden className="absolute inset-0">
          <div ref={layer} className="absolute inset-0 isolate" />
          <canvas ref={canvas} className="pointer-events-none absolute inset-0 size-full max-w-none">
            {shapes.map((shape, i) => (
              <span key={i} style={{ color: shape.color ?? BLUE }} />
            ))}
          </canvas>
        </div>
        <div
          ref={stage}
          {...(fixed ? { role: 'img' } : { role: 'application', tabIndex: 0, 'aria-roledescription': 'map' })}
          aria-label={[label, ...shapes.flatMap((shape) => shape.label || [])].join(', ')}
          onClick={fixed ? () => latest.current.does.press() : undefined}
          className={`absolute inset-0 rounded-[inherit] ${FOCUS_INSIDE}`}
        />
        <div ref={pinRow} dir="ltr" className="absolute top-0 left-0">
          {marks.map((mark) => (
            <MarkButton
              key={mark.key}
              mark={mark}
              live={live}
              last={last}
              selected={mark.pins.length === 1 && mark.pins[0].id === selected}
              open={open && (mark.pins.length === 1 ? mark.pins[0].id === selected : !chosen && opener.current === mark.key)}
              card={cardId}
              name={mark.pins.length === 1 ? mark.pins[0].place.label : words.cluster(count(mark.pins.length))}
              count={count(mark.pins.length)}
              onPress={() => press(mark)}
            />
          ))}
        </div>
      </div>
      {/* A hairline round it, over what lies at its edge. */}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] inset-ring inset-ring-black/8 dark:inset-ring-white/8" />
      <div className="pointer-events-none @container absolute inset-3 grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[minmax(0,1fr)_auto] gap-2 *:pointer-events-auto">
        {shown ? (
          <GlassCard
            id={cardId}
            role="region"
            backdrop="[data-glass-map]"
            aria-label={shown.pin ? shown.pin.place.label : words.cluster(count(shown.list.length))}
            inert={!open}
            className={`col-start-1 row-start-1 @max-[15rem]:z-1 @max-[15rem]:col-end-3 flex max-h-full w-full max-w-80 ${OVER_LIGHT} self-end overflow-hidden rounded-3xl transition-opacity duration-150 starting:opacity-0 ${open ? '' : 'opacity-0'}`}
          >
            <div ref={card} className={`min-h-0 w-full min-w-0 overflow-y-auto overscroll-contain p-4 ${NO_BARS}`}>
              {/* (The room for the cross is on the page's side, whichever way the name runs.) */}
              <div className="me-8 text-[17px] leading-6 font-semibold wrap-break-word">
                <p dir="auto">{shown.pin ? shown.pin.place.label : words.cluster(count(shown.list.length))}</p>
              </div>
              {shown.pin?.place.detail !== undefined && <div className={`mt-0.5 text-sm wrap-break-word ${QUIET}`}>{shown.pin.place.detail}</div>}
              {!shown.pin && (
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {shown.list.map((pin) => (
                    <li key={pin.id} className="max-w-full">
                      <GlassSoftButton className="max-w-full" onClick={() => (stage.current?.focus({ preventScroll: true }), select(pin.id))}>
                        <span dir="auto" className="truncate">
                          {pin.place.label}
                        </span>
                      </GlassSoftButton>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <GlassScrollBar />
            <GlassSoftButton size="sm" variant="bare" iconOnly aria-label={words.close} onClick={close} className="absolute! end-2.5 top-3.5">
              <Glyph name="close" />
            </GlassSoftButton>
          </GlassCard>
        ) : (
          <span className="pointer-events-none! col-start-1 row-start-1" />
        )}
        {(controls && !fixed) || actions ? (
          <GlassButtonGroup orientation="vertical" aria-label={controls && !fixed ? `${words.zoomIn}, ${words.zoomOut}` : label} backdrop="[data-glass-map]" className={`col-start-2 row-start-1 self-start ${OVER_LIGHT}`}>
            {controls && !fixed && (
              <GlassButtonGroupItem aria-label={words.zoomIn} aria-disabled={!ends.near || undefined} onClick={speak(() => ends.near && live.current?.zoomBy(1))}>
                <Glyph name="plus" />
              </GlassButtonGroupItem>
            )}
            {controls && !fixed && (
              <GlassButtonGroupItem aria-label={words.zoomOut} aria-disabled={!ends.far || undefined} onClick={speak(() => ends.far && live.current?.zoomBy(-1))}>
                <Glyph name="minus" />
              </GlassButtonGroupItem>
            )}
            {actions}
          </GlassButtonGroup>
        ) : null}
        {(attribution || failed) && (
          <div className="pointer-events-none! col-span-2 row-start-2 flex min-w-0 flex-wrap items-center gap-2 *:pointer-events-auto">
            {failed && (
              <p role="status" className={`flex items-center gap-2 rounded-full py-1 pr-1 pl-3 text-[13px] font-medium rtl:pr-3 rtl:pl-1 ${PAPER}`}>
                {words.error}
                <GlassSoftButton size="sm" onClick={() => live.current?.retry()}>
                  {words.retry}
                </GlassSoftButton>
              </p>
            )}
            {attribution && <div dir="auto" className={`ml-auto max-w-full rtl:mr-auto rtl:ml-0 rounded-full px-2 py-0.5 text-[11px] leading-4 wrap-break-word [&_a]:underline-offset-2 [&_a:hover]:underline ${PAPER}`}>{attribution}</div>}
          </div>
        )}
      </div>
      <span role="status" className="sr-only fixed!">
        {said}
      </span>
    </div>
  )
}

/** Before the glass draws, and without WebGL2, buttons and card have a ground of their own in the dark: a map is often as light there as by day. */
const OVER_LIGHT = 'dark:not-data-[glass-ready]:bg-neutral-900/90'
/** Words that lie on the ground: on a strip of the page's own colour, or they are not read on every ground. */
const PAPER = 'bg-white/85 text-neutral-700 dark:bg-neutral-900/85 dark:text-neutral-300'

function MarkButton({ mark, live, last, selected, open, card, name, count, onPress }: { mark: Mark; live: { current: Live | null }; last: { current: HTMLElement | null }; selected: boolean; open: boolean; card: string; name: string; count: string; onPress: () => void }) {
  const button = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => (button.current ? live.current?.mark(button.current, mark) : undefined), [mark, live])
  const several = mark.pins.length > 1
  const { color, icon } = mark.pins[0].place
  return (
    // kit-ok: a disc on the ground with a name under it; there may be hundreds, and none of them is glass.
    <button
      ref={button}
      type="button"
      data-mark={mark.key}
      aria-label={name}
      aria-expanded={open}
      aria-controls={open ? card : undefined}
      onClick={onPress}
      // (Reached with the keys at the edge, it is brought to where it is seen. The map is no box that the browser could scroll.)
      // (But not when the one before went as the map moved, and left the focus to it: the map would stop short of where it was sent.)
      onFocus={({ currentTarget: el }) => {
        const left = !!last.current && !last.current.isConnected
        last.current = el
        if (!left && el.matches(':focus-visible')) live.current?.reveal(mark, 0, false)
      }}
      onBlur={({ currentTarget: el }) => void setTimeout(() => last.current === el && el.isConnected && (last.current = null))}
      className={`group/mark absolute -top-5.5 -left-5.5 grid size-11 cursor-pointer place-items-center rounded-full starting:opacity-0 transition-opacity duration-150 ${selected ? 'z-2' : 'z-1 focus-visible:z-3'} outline-none`}
    >
      <span
        style={several ? undefined : { backgroundColor: color ?? BLUE }}
        className={`grid place-items-center rounded-full text-[13px] font-semibold text-white ring-2 ring-white transition-[scale] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-focus-visible/mark:outline-2 group-focus-visible/mark:outline-offset-4 group-focus-visible/mark:outline-solid group-focus-visible/mark:outline-[#3291FF] motion-reduce:transition-none [&_svg]:size-4 ${EASED} ${TRACED} ${several ? 'h-8 min-w-8 bg-[#1e6ef4] px-1.5 tabular-nums' : 'size-7'} ${selected ? 'scale-[1.3]' : ''}`}
      >
        {several ? count : (icon ?? <span className="size-2 rounded-full bg-current" />)}
      </span>
      {!several && (
        <span
          data-name=""
          dir="auto"
          aria-hidden
          className={`pointer-events-none absolute max-w-40 truncate px-1 text-xs leading-4 font-semibold opacity-0 transition-opacity duration-150 [text-shadow:0_0_2px_white,0_0_3px_white,0_0_4px_white] group-hover/mark:opacity-100 group-focus-visible/mark:opacity-100 group-data-[named]/mark:opacity-100 dark:[text-shadow:0_0_2px_black,0_0_3px_black,0_0_4px_black] ${selected ? 'top-[calc(100%+1px)]' : 'top-[calc(100%-5px)]'}`}
        >
          {name}
        </span>
      )}
    </button>
  )
}
const EASED = 'duration-[250ms] shadow-[0_1px_4px_rgb(0_0_0/0.35)]'

export default GlassMap
