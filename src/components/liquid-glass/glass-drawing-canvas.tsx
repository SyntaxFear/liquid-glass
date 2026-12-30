'use client'

// GlassDrawingCanvas — a sheet to draw on: a pen, a marker and a rubber, in the colours you give.
//
//   ( ✎ ▱ ⌫ | ● ⌄  • ⌄ | ↶ ↷ | Clear )      the tools; what does not fit is behind three dots
//   (                                   )
//   (        ⌒⌒╲                        )      a line is thick where the hand is slow and thin where
//   (             ╲___◯                 )      it is quick; the ring is the rubber
//
//   <GlassDrawingCanvas aria-label="Sketch" />
//   <GlassDrawingCanvas value={drawing} onValueChange={setDrawing} colors={['#ff383c', '#0088ff']} />
//   <GlassDrawingCanvas aria-label="Mark the scratch"><img src={photo} alt="The left door" /></GlassDrawingCanvas>
//   const file = drawingToPng(drawing)                      // or drawingToSvg
//
// Draw with a finger, a pen or a mouse. The line is GlassSignaturePad's: its width comes from the speed of the
// hand, and from the pressure of a pen that has one. The marker is broad and even, and what lies under it shows
// through. The rubber takes away what it touches and leaves the rest of the line; the other end of a pen
// is a rubber too. With the keyboard the arrow keys move the pen (Shift makes longer steps), Space puts it down
// and lifts it, Escape takes the line back that is being drawn. ⌘ or Ctrl with Z is Undo, with Shift Redo.
//
// What stands in it lies under the ink, a photograph or a plan, and gives the sheet its height. The value is plain
// data (glass-drawing-ink.ts), so it can be kept, shown again on a sheet of another size, smaller where it has
// to be, and made into a picture. The form gets a PNG in a data URL under `name`. A GlassField around
// it gives it a label and errors.
//
// The sheet is Input's glass, still under the hand; the tools are a GlassToolbar. The strokes are paths of an
// SVG, so they follow the theme and are there before a script runs. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 the sheet and the bar are plain and frosted. COPY VERBATIM. MIT, see LICENSE.

import { useFieldControl } from '@ui-sdk/react/field'
import { memo, useEffect, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

import { tellForm } from './controls/shared'
import { usePageLocale } from './glass-dates'
import { MARKER, drawingToPng, pathOf, rub, sameDrawing, type GlassDrawing, type GlassDrawingStroke } from './glass-drawing-ink'
import { INPUT_GLASS, useInputShake } from './glass-input'
import { GlassLayer } from './glass-layer'
import { GlassMenuRadioGroup, GlassMenuRadioItem } from './glass-menu'
import { FOCUS, Glyph, noContent, ownHeight, upTo, useAnswers } from './glass-parts'
import { createPen, inkPath, type GlassSignatureStroke } from './glass-signature-ink'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu, GlassToolbarToggle, GlassToolbarToggleGroup, type GlassToolbarSize } from './glass-toolbar'

export { drawingToPng, drawingToSvg, type GlassDrawing, type GlassDrawingExport, type GlassDrawingStroke } from './glass-drawing-ink'

export type GlassDrawingTool = 'pen' | 'marker' | 'eraser'

/** What one draws with. */
export type GlassDrawingBrush = {
  tool: GlassDrawingTool
  /** Any CSS colour. `currentColor` is the page's own ink. */
  color: string
  /** How wide the pen's line is where the hand is slow (px). The marker is four times as wide, the rubber five. */
  thickness: number
}

export type GlassDrawingColor = string | { value: string; label: string }

/** Every word it brings itself. */
export type GlassDrawingCanvasLabels = {
  /** The whole, where nothing else names it. `Drawing` */
  canvas: string
  /** The sheet, and what a screen reader hears of its keys. `Sheet`, `Arrow keys move the pen, …` */
  sheet: string
  keys: string
  /** On the empty sheet. `Draw here` */
  hint: string
  /** How much there is: `{n}` is the number. `Empty`, `Lines: {n}` */
  empty: string
  lines: string
  /** The pen, with the keyboard. `Pen down`, `Pen up` */
  down: string
  up: string
  /** The bar and its tools. */
  tools: string
  pen: string
  marker: string
  eraser: string
  color: string
  thickness: string
  fine: string
  medium: string
  broad: string
  undo: string
  redo: string
  clear: string
  more: string
}

const LABELS: GlassDrawingCanvasLabels = {
  canvas: 'Drawing',
  sheet: 'Sheet',
  keys: 'Arrow keys move the pen, Shift makes longer steps. Space puts the pen down and lifts it.',
  hint: 'Draw here',
  empty: 'Empty',
  lines: 'Lines: {n}',
  down: 'Pen down',
  up: 'Pen up',
  tools: 'Drawing tools',
  pen: 'Pen',
  marker: 'Marker',
  eraser: 'Eraser',
  color: 'Color',
  thickness: 'Thickness',
  fine: 'Fine',
  medium: 'Medium',
  broad: 'Broad',
  undo: 'Undo',
  redo: 'Redo',
  clear: 'Clear',
  more: 'More tools',
}

/** The kit's own colours, and the page's ink. */
const COLORS: GlassDrawingColor[] = [
  { value: 'currentColor', label: 'Ink' },
  { value: '#ff383c', label: 'Red' },
  { value: '#ff8d28', label: 'Orange' },
  { value: '#34c759', label: 'Green' },
  { value: '#0088ff', label: 'Blue' },
]

/** Over something of yours: that is the same on a light page and on a dark one, and so are the colours. Red first, which is seen on most things. */
const OVER: GlassDrawingColor[] = [...COLORS.slice(1), { value: '#000000', label: 'Black' }, { value: '#ffffff', label: 'White' }]

export type GlassDrawingCanvasProps = {
  /** The drawing, when it is yours to keep: what `onValueChange` gave, also from a sheet of another size. `null`: none. */
  value?: GlassDrawing | null
  /** What is there at first, and again when its form resets. */
  defaultValue?: GlassDrawing | null
  /** Runs after each line, each time the rubber is lifted, and after Undo, Redo and Clear, with the drawing or `null`. */
  onValueChange?: (value: GlassDrawing | null) => void
  /** The tool, the colour and the thickness, when they are yours to keep: those you give. */
  brush?: Partial<GlassDrawingBrush>
  /** Those at first. Default: a pen of 4 px in the first of `colors`. */
  defaultBrush?: Partial<GlassDrawingBrush>
  /** Runs with all three when one of them is chosen. */
  onBrushChange?: (brush: GlassDrawingBrush) => void
  /** The colours there are, each a CSS colour, or one with its name. With one there is nothing to choose. Default: the page's ink, red, orange, green, blue; over something of yours black and white in place of the ink. */
  colors?: GlassDrawingColor[]
  /** Whether the tools stand over the sheet. Default true. */
  toolbar?: boolean
  /** The tools' size: 32, 40 or 48 px. Default `md`. */
  size?: GlassToolbarSize
  /** What lies under the ink: a photograph, a plan. The sheet is as high as it is. */
  children?: ReactNode
  /** The form gets the drawing under this name, as a PNG in a data URL. Default: the name of the GlassField around it. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** The form is not sent without a drawing. Default false. */
  required?: boolean
  /** Nothing can be done with it, and it is not sent. Default false. */
  disabled?: boolean
  /** It is shown and not changed: no tools. Default false. */
  readOnly?: boolean
  /** The language of its numbers. Default: the page's. */
  locale?: string
  /** Which glass it is: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** Its own words, in your language: those you give replace the English ones. */
  labels?: Partial<GlassDrawingCanvasLabels>
  /** On all of it: its width (as wide as its place by default), its height (`h-*`; the sheet alone is 18rem by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

/** How wide each tool is, as shares of the brush. */
const WIDE: Record<GlassDrawingTool, number> = { pen: 1, marker: 4, eraser: 5 }
const THICKNESS = [
  { px: 2, label: 'fine', dot: 5 },
  { px: 4, label: 'medium', dot: 8 },
  { px: 8, label: 'broad', dot: 12 },
] as const
/** The line of glass-signature-ink.ts is this wide where the hand is slow (px). */
const PEN = 3.4
/** One press of an arrow key, and with Shift (px). */
const STEP = { one: 8, long: 40 }
/** The glass of a small field, on a sheet this large: its rim and its shadow do not grow with it. */
const SHADE = 80
/** This many steps back are kept. */
const KEPT = 100

const round = (n: number) => Math.round(n * 100) / 100
const valueOf = (color: GlassDrawingColor) => (typeof color === 'string' ? { value: color, label: color } : color)

/** How large a drawing is shown on a sheet: as large as it was made, or smaller where it has to be. Over something of yours it is as large as that. */
const zoomOn = (drawing: GlassDrawing | null, width: number, height: number, over: boolean) => {
  const fit = drawing?.strokes.length && drawing.width > 0 && drawing.height > 0 ? Math.min(width / drawing.width, height / drawing.height) : 1
  return (over ? fit : Math.min(1, fit)) || 1
}

/** One stroke. (Drawn again only when it is another.) */
const Stroke = memo(({ stroke }: { stroke: GlassDrawingStroke }) => <path d={pathOf(stroke)} fill={stroke.color} fillOpacity={stroke.marker ? MARKER : undefined} />)
Stroke.displayName = 'Stroke'

const mark = { 'aria-hidden': true, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'size-4 shrink-0' } as const
/** The two marks the kit had none of. */
const MarkerMark = () => (
  <svg {...mark}>
    <path d="m9.5 12.5 7-8 4 3.5-7 8zM9.5 12.5l-2 5 6-1.5M7.5 17.5 5 20M12 20.5h8" />
  </svg>
)
const EraserMark = () => (
  <svg {...mark}>
    <path d="m8.5 19.5-3.9-3.9a2 2 0 0 1 0-2.8l7.7-7.7a2 2 0 0 1 2.8 0l4 4a2 2 0 0 1 0 2.8l-7.6 7.6zM8.7 8.7l6.8 6.8M8.5 19.5h11.5" />
  </svg>
)

type Hand = {
  /** The pointer that has the pen, or `keys`. */
  id: number | 'keys'
  finger: boolean
  brush: GlassDrawingBrush
  /** Of the pen and the marker. */
  pen: ReturnType<typeof createPen> | null
  /** Of the rubber: where it is, what is left, and whether anything has gone. */
  at: { x: number; y: number }
  left: GlassDrawingStroke[] | null
}

export function GlassDrawingCanvas({
  value: given,
  defaultValue = null,
  onValueChange,
  brush: ownBrush,
  defaultBrush,
  onBrushChange,
  colors: ownColors,
  toolbar = true,
  size = 'md',
  children,
  name,
  form,
  required = false,
  disabled = false,
  readOnly = false,
  locale,
  surface,
  labels: own,
  className = '',
  onKeyDown,
  ...rest
}: GlassDrawingCanvasProps) {
  const labels = { ...LABELS, ...own }
  const id = useId()
  const language = usePageLocale(locale)
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const still = off || readOnly
  const over = children !== undefined && children !== null && children !== false && children !== ''
  const colors = ownColors ?? (over ? OVER : COLORS)
  const made = useGlassSurface(surface, DEFAULT_SURFACE)
  const host = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const live = useRef<SVGPathElement>(null)
  const ring = useRef<HTMLSpanElement>(null)
  const sent = useRef<HTMLInputElement>(null)
  useInputShake(host, true)

  // ── What it is drawn with ─────────────────────────────────────────────────

  const [kept, keep] = useState(defaultBrush)
  const brush: GlassDrawingBrush = { tool: 'pen', color: colors.length ? valueOf(colors[0]).value : 'currentColor', thickness: 4, ...kept, ...ownBrush }
  const choose = (part: Partial<GlassDrawingBrush>) => {
    keep({ ...kept, ...part })
    onBrushChange?.({ ...brush, ...part })
  }

  // ── The drawing, and what it was before ───────────────────────────────────

  const [value, setValue] = useState<GlassDrawing | null>((given === undefined ? defaultValue : given) ?? null)
  const latest = useRef(value)
  /** What the rubber has left so far, while it is down. */
  const [rubbed, setRubbed] = useState<GlassDrawingStroke[] | null>(null)
  const [steps, setSteps] = useState<{ past: (GlassDrawing | null)[]; next: (GlassDrawing | null)[] }>({ past: [], next: [] })
  const show = (next: GlassDrawing | null) => {
    latest.current = next
    setValue(next)
  }
  // What you say is what is shown: one you refused is gone, and another drawing of yours begins with no steps back.
  const tell = useAnswers(
    given === undefined ? undefined : (given ?? null),
    () => latest.current,
    () => {
      const now = given ?? null
      if (sameDrawing(now, latest.current)) return
      const at = steps.past.map((one) => sameDrawing(one, now)).lastIndexOf(true)
      setSteps({ past: at < 0 ? [] : steps.past.slice(0, at), next: [] })
      if (held.current?.left) release(false)
      show(now)
    },
  )
  /** A change the visitor made. */
  const take = (next: GlassDrawing | null, back: typeof steps) => {
    setSteps(back)
    show(next)
    tell(next)
    onValueChange?.(next)
    tellForm(sent.current, 'input', 'change')
  }
  const change = (next: GlassDrawing | null) => take(next, { past: [...steps.past, latest.current].slice(-KEPT), next: [] })
  const undo = () => {
    if (held.current) return release(false)
    if (still || !steps.past.length) return
    take(steps.past[steps.past.length - 1], { past: steps.past.slice(0, -1), next: [latest.current, ...steps.next] })
  }
  const redo = () => {
    if (still || held.current || !steps.next.length) return
    take(steps.next[0], { past: [...steps.past, latest.current], next: steps.next.slice(1) })
  }
  const clear = () => {
    release(false)
    if (latest.current?.strokes.length) change(null)
  }

  // ── The hand ──────────────────────────────────────────────────────────────

  const held = useRef<Hand | null>(null)
  /** Where the pen is for the keyboard (px on the sheet). */
  const spot = useRef<{ x: number; y: number } | null>(null)
  const [said, say] = useState<'' | 'down' | 'up'>('')

  const room = () => ({ width: sheet.current?.clientWidth ?? 0, height: sheet.current?.clientHeight ?? 0 })
  const zoom = () => {
    const { width, height } = room()
    return zoomOn(latest.current, width, height, over)
  }
  /** The stroke as it is on the sheet: a pen's line in its thickness, a marker's even. */
  const inked = ({ brush }: Hand, points: GlassSignatureStroke): GlassSignatureStroke =>
    points.map(([x, y, w]) => [x, y, brush.tool === 'marker' ? brush.thickness * WIDE.marker : (w * brush.thickness) / PEN])
  const paint = (points: GlassSignatureStroke | null) => {
    const hand = held.current
    if (!live.current) return
    live.current.setAttribute('d', hand && points ? inkPath([inked(hand, points)]) : '')
    if (!hand) return
    live.current.setAttribute('fill', hand.brush.color)
    live.current.setAttribute('fill-opacity', String(hand.brush.tool === 'marker' ? MARKER : 1))
  }
  /** The ring that says where the rubber is, or the keyboard's pen. */
  const point = (at: { x: number; y: number } | null, tool: GlassDrawingTool = brush.tool) => {
    const el = ring.current
    if (!el) return
    el.hidden = !at
    if (!at) return
    const wide = Math.max(tool === 'eraser' ? 0 : 8, brush.thickness * WIDE[tool])
    Object.assign(el.style, { width: `${wide}px`, height: `${wide}px`, transform: `translate(${at.x - wide / 2}px, ${at.y - wide / 2}px)` })
  }

  const wipe = (hand: Hand, to: { x: number; y: number }) => {
    const k = zoom()
    const [a, b] = [hand.at, to].map(({ x, y }) => ({ x: x / k, y: y / k }))
    const now = hand.left ?? latest.current?.strokes ?? []
    const left = rub(now, a, b, (hand.brush.thickness * WIDE.eraser) / 2 / k)
    hand.at = to
    if (left === now) return
    hand.left = left
    setRubbed(left)
  }
  const begin = (who: Pick<Hand, 'id' | 'finger'>, tool: GlassDrawingTool, x: number, y: number, time: number, force: number | null) => {
    const hand: Hand = { ...who, brush: { ...brush, tool }, at: { x, y }, left: null, pen: tool === 'eraser' ? null : createPen(x, y, time, force) }
    held.current = hand
    host.current?.toggleAttribute('data-drawing', true)
    if (hand.pen) paint(hand.pen.soFar())
    else wipe(hand, hand.at)
  }
  const go = (hand: Hand, x: number, y: number, time: number, force: number | null) => {
    if (hand.pen) hand.pen.move(x, y, time, force)
    else wipe(hand, { x, y })
  }
  /** The pen is lifted, and what it did is kept or not. */
  const release = (keeps: boolean) => {
    const hand = held.current
    if (!hand) return
    const points = hand.pen && inked(hand, hand.pen.end())
    const k = zoom()
    held.current = null
    host.current?.toggleAttribute('data-drawing', false)
    paint(null)
    setRubbed(null)
    if (!keeps || still) return
    const was = latest.current
    if (!points) {
      // (Ink past the edge, where the rubber cannot go, is nothing once all that is seen of its line is gone.)
      const [w, h] = [Math.max(was?.width ?? 0, room().width / k), Math.max(was?.height ?? 0, room().height / k)]
      const left = hand.left?.filter((one) => one.points.some(([x, y, wide]) => x + wide / 2 > 0 && y + wide / 2 > 0 && x - wide / 2 < w && y - wide / 2 < h))
      if (left && was) change(left.length ? { ...was, strokes: left } : null)
      return
    }
    const stroke: GlassDrawingStroke = { points: points.map(([x, y, w]) => [round(x / k), round(y / k), round(w / k)]), color: hand.brush.color, ...(hand.brush.tool === 'marker' ? { marker: true } : {}) }
    const { width, height } = room()
    // (Drawn on where the sheet has got larger: the drawing's own grows as far as the ink, or that would be past its edge.)
    const far = (axis: 0 | 1) => Math.ceil(Math.max(...stroke.points.map((at) => at[axis] + at[2] / 2)))
    const strokes = was?.strokes.length ? was.strokes : null
    change({
      width: strokes ? Math.max(was!.width, Math.min(round(width / k), far(0))) : round(width),
      height: strokes ? Math.max(was!.height, Math.min(round(height / k), far(1))) : round(height),
      strokes: [...(strokes ?? []), stroke],
    })
  }
  // Turned off, or gone from the page, in the middle of a line: it ends there, and is not kept.
  useEffect(() => {
    if (still) release(false)
  }, [still])

  /** Where each step of the pointer is on the sheet. (The browser joins the steps of a frame into one event; all of them count.) */
  const where = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget
    const box = el.getBoundingClientRect()
    const k = el.offsetWidth / box.width || 1
    const joined = event.nativeEvent.getCoalescedEvents?.() ?? []
    return (joined.length ? joined : [event.nativeEvent]).map((one) => ({
      x: (one.clientX - box.left) * k,
      y: (one.clientY - box.top) * k,
      time: one.timeStamp,
      force: one.pointerType === 'pen' && one.pressure ? one.pressure : null,
    }))
  }
  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    const finger = event.pointerType === 'touch'
    // (The far end of a pen is a button of its own, 5.)
    const back = event.pointerType === 'pen' && event.button === 5
    // (A fieldset around it turns it off without a word to it: the form's own field knows.)
    if (still || (event.button > 0 && !back) || sent.current?.matches(':disabled')) return
    // A hand that rests on the sheet was there first: the pen takes over from it. Of two fingers the first draws.
    if (held.current && !(held.current.finger && event.pointerType === 'pen')) {
      if (held.current.id !== 'keys') return
      release(true)
    } else release(false)
    const at = where(event).at(-1)!
    event.currentTarget.setPointerCapture(event.pointerId)
    begin({ id: event.pointerId, finger }, back ? 'eraser' : brush.tool, at.x, at.y, at.time, at.force)
    spot.current = { x: at.x, y: at.y }
    point(held.current!.pen ? null : at, 'eraser')
  }
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const hand = held.current
    const steps = where(event)
    const at = steps[steps.length - 1]
    if (hand?.id !== event.pointerId) {
      // (The rubber is seen before it is pressed. A finger has nothing to show then.)
      if (!hand && !still) point(brush.tool === 'eraser' && event.pointerType !== 'touch' ? at : null)
      return
    }
    for (const { x, y, time, force } of steps) go(hand, x, y, time, force)
    if (hand.pen) paint(hand.pen.soFar())
    else point(at, 'eraser')
    spot.current = { x: at.x, y: at.y }
  }
  const onLift = (event: PointerEvent<HTMLDivElement>, keeps: boolean) => {
    if (held.current?.id !== event.pointerId) return
    release(keeps)
    if (event.pointerType === 'touch') point(null)
  }

  // ── The keys ──────────────────────────────────────────────────────────────

  const inside = ({ x, y }: { x: number; y: number }) => {
    const { width, height } = room()
    return { x: Math.min(width, Math.max(0, x)), y: Math.min(height, Math.max(0, y)) }
  }
  const pen = () => inside(spot.current ?? { x: room().width / 2, y: room().height / 2 })
  const onSheetKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    const hand = held.current
    if (event.key === 'Escape') {
      if (!hand) return
      // (It is answered: the dialog around it stays.)
      event.preventDefault()
      release(false)
      if (hand.id === 'keys') say('up')
      return
    }
    if (hand && hand.id !== 'keys') return
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      if (event.repeat || sent.current?.matches(':disabled')) return
      const at = pen()
      spot.current = at
      if (hand) release(true)
      else begin({ id: 'keys', finger: false }, brush.tool, at.x, at.y, event.timeStamp, null)
      point(at)
      say(hand ? 'up' : 'down')
      return
    }
    const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key]
    if (!way) return
    event.preventDefault()
    const far = event.shiftKey ? STEP.long : STEP.one
    const at = pen()
    const to = inside({ x: at.x + way[0] * far, y: at.y + way[1] * far })
    spot.current = to
    point(to)
    if (!hand) return
    // (Without a hurry: a key held down is no quick hand.)
    go(hand, to.x, to.y, event.timeStamp + 1e6, null)
    if (hand.pen) paint(hand.pen.soFar())
  }
  const onLeave = () => {
    if (held.current?.id === 'keys') release(true)
    say('')
    point(null)
  }

  // ── The form ──────────────────────────────────────────────────────────────

  const posts = name ?? field?.name
  const fill = () => {
    // (Without a name nothing is sent, but it can still be missing.)
    if (sent.current) sent.current.value = !value?.strokes.length ? '' : posts ? drawingToPng(value) : ' '
  }
  useLayoutEffect(fill, [value, posts])
  const first = useRef(defaultValue)
  const reset = useRef(() => {})
  reset.current = () => {
    // (The browser has emptied it: it says again what is shown, which may be yours to keep, or as it was at first.)
    fill()
    release(false)
    if (given !== undefined) return void (first.current && !sameDrawing(first.current, latest.current) && onValueChange?.(first.current))
    setSteps({ past: [], next: [] })
    show(first.current)
  }
  useEffect(() => {
    const onReset = (event: Event) => {
      if (event.target !== sent.current?.form) return
      // (Somebody may still stop it.)
      setTimeout(() => event.defaultPrevented || reset.current())
    }
    document.addEventListener('reset', onReset, true)
    return () => document.removeEventListener('reset', onReset, true)
  }, [])

  // ── What is seen ──────────────────────────────────────────────────────────

  const strokes = rubbed ?? value?.strokes ?? []
  const many = strokes.length ? labels.lines.replace('{n}', new Intl.NumberFormat(language).format(strokes.length)) : labels.empty
  const paper = value && value.width > 0 && value.height > 0 ? value : null
  // (An id of its own: the Field's goes to the input a form reads, and its label leads there.)
  const props: Record<string, unknown> = field ? field.props({ id, ...rest }) : rest
  const tall = ownHeight(className)
  const colorNow = colors.map(valueOf).find((one) => one.value.toLowerCase() === brush.color.toLowerCase()) ?? valueOf(brush.color)
  const thick = THICKNESS.find((one) => one.px === brush.thickness)
  const dot = (color: string) => <span aria-hidden className="size-4 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)] in-data-[glass-tone=dark]:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)]! in-data-[glass-tone=light]:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)]! forced-color-adjust-none" style={{ background: over && color.toLowerCase() === 'currentcolor' ? '#000000' : color }} />
  const width = (px: number) => (
    <span aria-hidden className="grid size-4 shrink-0 place-items-center">
      <span className="rounded-full bg-current forced-colors:bg-[CanvasText]" style={{ width: px, height: px }} />
    </span>
  )
  return (
    <div
      role="group"
      aria-label={props['aria-labelledby'] ? undefined : labels.canvas}
      {...props}
      data-glass-drawing=""
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        const from = event.target as Element
        // (What is typed in a field of yours, or in something that opened out of it, has its own steps back.)
        if (event.defaultPrevented || still || event.altKey || !(event.metaKey || event.ctrlKey) || from.closest('input,textarea,[contenteditable=true]') || from.closest('[popover],dialog') !== event.currentTarget.closest('[popover],dialog')) return
        const key = event.key.toLowerCase()
        const again = (key === 'z' && event.shiftKey) || (key === 'y' && event.ctrlKey && !event.shiftKey)
        if (key !== 'z' && !again) return
        event.preventDefault()
        if (again) redo()
        else undo()
      }}
      className={`flex flex-col gap-2 ${upTo(className, 'w-full', 'w-full')} ${noContent(className, '[--glass-own:100%]')} ${className}`}
    >
      {toolbar && !readOnly && (
        // (Off, it dims as one, as the sheet does, and what is off in it not once more.)
        <div className="[:has([data-glass-sent]:disabled)>&]:opacity-40 [:has([data-glass-sent]:disabled)>&_:is(:disabled,[data-disabled],[aria-disabled=true])]:opacity-100!">
          <GlassToolbar aria-label={labels.tools} moreLabel={labels.more} size={size} disabled={off} surface={surface}>
            <GlassToolbarToggleGroup priority={5} label={labels.tools} deselectable={false} value={brush.tool} onValueChange={(tool) => tool && choose({ tool })}>
              <GlassToolbarToggle value="pen" label={labels.pen} icon={<Glyph name="pencil" />} />
              <GlassToolbarToggle value="marker" label={labels.marker} icon={<MarkerMark />} />
              <GlassToolbarToggle value="eraser" label={labels.eraser} icon={<EraserMark />} />
            </GlassToolbarToggleGroup>
            {colors.length > 1 && (
              <GlassToolbarMenu priority={3} label={`${labels.color}: ${colorNow.label}`} icon={dot(brush.color)}>
                <GlassMenuRadioGroup value={colorNow.value} onValueChange={(color) => choose({ color: String(color) })}>
                  {colors.map(valueOf).map((one) => (
                    <GlassMenuRadioItem key={one.value} value={one.value} label={one.label} closeOnSelect>
                      {dot(one.value)}
                      {one.label}
                    </GlassMenuRadioItem>
                  ))}
                </GlassMenuRadioGroup>
              </GlassToolbarMenu>
            )}
            <GlassToolbarMenu priority={2} label={`${labels.thickness}: ${thick ? labels[thick.label] : brush.thickness}`} icon={width(thick?.dot ?? Math.min(16, Math.max(3, brush.thickness * 1.5)))}>
              <GlassMenuRadioGroup value={String(brush.thickness)} onValueChange={(px) => choose({ thickness: Number(px) })}>
                {THICKNESS.map((one) => (
                  <GlassMenuRadioItem key={one.px} value={String(one.px)} label={labels[one.label]} closeOnSelect>
                    {width(one.dot)}
                    {labels[one.label]}
                  </GlassMenuRadioItem>
                ))}
              </GlassMenuRadioGroup>
            </GlassToolbarMenu>
            <GlassToolbarGroup priority={4} label={`${labels.undo}, ${labels.redo}`}>
              <GlassToolbarButton label={labels.undo} icon={<Glyph name="undo" />} shortcut="mod+z" disabled={!steps.past.length} onSelect={undo} />
              <GlassToolbarButton label={labels.redo} icon={<Glyph name="undo" className="-scale-x-100 rtl:scale-x-100" />} shortcut="mod+shift+z" disabled={!steps.next.length} onSelect={redo} />
            </GlassToolbarGroup>
            <GlassToolbarButton priority={1} label={labels.clear} icon={<Glyph name="trash" />} disabled={!value?.strokes.length} onSelect={clear} />
          </GlassToolbar>
        </div>
      )}
      <div
        ref={host}
        data-glass-host=""
        className={`group/glass relative min-w-0 rounded-[28px] select-none has-[[data-glass-sent]:disabled]:opacity-40 ${tall ? 'min-h-0 flex-1' : over ? '' : 'h-72 shrink-0'} ${INPUT_GLASS.fallback.clear}`}
      >
        {/* The glass layer must be the host's first child. Still under the hand, as a field is. */}
        <GlassLayer surface={made} tint={INPUT_GLASS.tint} blur={INPUT_GLASS.blur} swell={false} optics={INPUT_GLASS.optics} restHeight={SHADE} />
        {over && <div className="pointer-events-none h-full overflow-clip rounded-[inherit]">{children}</div>}
        {/* (Gone with the first touch.) */}
        {!over && !readOnly && (
          <p aria-hidden className={`pointer-events-none absolute inset-0 grid place-items-center text-center text-[15px] leading-6 transition-opacity duration-150 in-data-drawing:opacity-0! ${strokes.length ? 'opacity-0' : 'opacity-60'}`}>
            {labels.hint}
          </p>
        )}
        <div
          ref={sheet}
          role={readOnly ? 'img' : 'application'}
          aria-label={readOnly ? `${(props['aria-label'] as string) ?? labels.canvas}: ${many}` : labels.sheet}
          aria-describedby={readOnly ? undefined : `${id}-keys ${id}-many`}
          aria-disabled={off || undefined}
          tabIndex={still ? undefined : 0}
          data-drawer-no-drag=""
          data-carousel-no-drag=""
          // (Its left is left in every language.)
          dir="ltr"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={(event) => onLift(event, true)}
          onPointerCancel={(event) => onLift(event, false)}
          onLostPointerCapture={(event) => onLift(event, true)}
          onPointerLeave={() => !held.current && point(null)}
          onFocus={(event) => event.currentTarget.matches(':focus-visible') && point(pen())}
          onBlur={onLeave}
          onKeyDown={onSheetKey}
          className={`absolute inset-0 rounded-[inherit] ${FOCUS} ${still ? '' : brush.tool === 'eraser' ? 'cursor-none touch-none' : 'cursor-crosshair touch-none'}`}
        >
          {/* (Over something of yours the ink is black in either theme, as it is in the pictures: what lies under it has no other theme.) */}
          <div className={`pointer-events-none absolute inset-0 overflow-clip rounded-[inherit] ${over ? 'text-black' : ''}`}>
            {/* As large as the drawing's own sheet, or smaller where it has to be: that is `zoomOn`, said in CSS, so that it is right before a script runs. */}
            {paper && (
              <svg aria-hidden viewBox={`0 0 ${paper.width} ${paper.height}`} preserveAspectRatio="xMinYMin" className="absolute top-0 left-0 size-full forced-color-adjust-none" style={over ? undefined : { maxWidth: paper.width, maxHeight: paper.height }}>
                {strokes.map((stroke, i) => (
                  <Stroke key={i} stroke={stroke} />
                ))}
              </svg>
            )}
            <svg aria-hidden className="absolute inset-0 size-full forced-color-adjust-none">
              <path ref={live} />
            </svg>
            <span ref={ring} hidden aria-hidden className={`absolute top-0 left-0 rounded-full border border-current ${over ? 'shadow-[0_0_0_1px_rgb(255_255_255/0.8)]' : 'shadow-[0_0_0_1px_rgb(255_255_255/0.5)] in-data-[glass-tone=dark]:shadow-[0_0_0_1px_rgb(0_0_0/0.5)]'}`} />
          </div>
        </div>
        <span id={`${id}-keys`} hidden>
          {labels.keys}
        </span>
        <span id={`${id}-many`} role="status" className="sr-only fixed!">
          {said ? `${labels[said]}. ${many}` : many}
        </span>
        {/* What a form reads and checks, and where the browser points if it is missing. */}
        <input
          ref={sent}
          data-glass-sent=""
          name={posts}
          form={form}
          required={required}
          disabled={off}
          aria-invalid={props['aria-invalid'] as boolean | undefined}
          aria-hidden
          tabIndex={-1}
          onFocus={() => sheet.current?.focus({ preventScroll: true })}
          className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
        />
      </div>
    </div>
  )
}

export default GlassDrawingCanvas
