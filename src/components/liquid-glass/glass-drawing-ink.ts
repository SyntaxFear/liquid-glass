'use client'

// What GlassDrawingCanvas keeps, and what is made of it: the strokes, the rubber that cuts them, and the
// pictures. No React and no glass. The line itself is GlassSignaturePad's (glass-signature-ink.ts).
//
//   drawingToSvg(drawing)                        an SVG: one path a stroke, sharp at any size
//   drawingToPng(drawing, { scale: 3 })          a data URL
//   rub(strokes, from, to, radius)               the strokes without what a rubber went over
//
// A drawing is a sheet of a size and strokes with points and a colour. The rubber takes points out of them and
// leaves the pieces, so a drawing that was rubbed is still only strokes: it is empty when nothing is seen, and
// its SVG needs no masks. COPY VERBATIM. MIT, see LICENSE.

import { along, inkPath, type GlassSignatureStroke } from './glass-signature-ink'

export type GlassDrawingStroke = {
  /** Where the line goes, and how wide it is there: `[x, y, width]` on the sheet, in px. */
  points: GlassSignatureStroke
  /** Any CSS colour. `currentColor` is the page's own ink: dark on a light page and light on a dark one. */
  color: string
  /** A marker's stroke: what lies under it is seen through it. */
  marker?: boolean
}

/** A drawing, as plain data: the size of the sheet it was made on (px), and its strokes from the lowest to the uppermost. */
export type GlassDrawing = { width: number; height: number; strokes: GlassDrawingStroke[] }

/** How much of a marker's colour there is. */
export const MARKER = 0.4

const paths = new WeakMap<GlassSignatureStroke, string>()
/** The outline of a stroke as the `d` of a path, made once. */
export function pathOf({ points }: GlassDrawingStroke): string {
  const d = paths.get(points) ?? (points.length ? inkPath([points]) : '')
  paths.set(points, d)
  return d
}

// ── The rubber ──────────────────────────────────────────────────────────────

type Point = { x: number; y: number }
const boxes = new WeakMap<GlassSignatureStroke, [number, number, number, number]>()
/** The room a stroke takes up. */
function boxOf(points: GlassSignatureStroke) {
  let box = boxes.get(points)
  if (!box) {
    box = [Infinity, Infinity, -Infinity, -Infinity]
    for (const [x, y, w] of points) box = [Math.min(box[0], x - w), Math.min(box[1], y - w), Math.max(box[2], x + w), Math.max(box[3], y + w)]
    boxes.set(points, box)
  }
  return box
}
/** Strokes whose points are close together already: measured again at every step of the rubber, a line would get smoother and smoother. */
const fine = new WeakSet<GlassSignatureStroke>()

/** The strokes without what a round rubber touched on its way. The same list when it touched none; a stroke it left alone is the same one. */
export function rub(strokes: GlassDrawingStroke[], from: Point, to: Point, radius: number): GlassDrawingStroke[] {
  const [dx, dy] = [to.x - from.x, to.y - from.y]
  const long = dx * dx + dy * dy
  const touches = ([x, y, w]: GlassSignatureStroke[number]) => {
    const t = long ? Math.min(1, Math.max(0, ((x - from.x) * dx + (y - from.y) * dy) / long)) : 0
    return Math.hypot(x - from.x - t * dx, y - from.y - t * dy) < radius + w / 2
  }
  let any = false
  const left = strokes.flatMap((stroke) => {
    const [x0, y0, x1, y1] = boxOf(stroke.points)
    if (Math.max(from.x, to.x) + radius < x0 || Math.min(from.x, to.x) - radius > x1 || Math.max(from.y, to.y) + radius < y0 || Math.min(from.y, to.y) - radius > y1) return stroke
    // (A line made in a hurry has points far apart: they are looked for along its curve.)
    const points = fine.has(stroke.points) || stroke.points.length < 2 ? stroke.points : along(stroke.points)
    if (!points.some(touches)) return stroke
    any = true
    const pieces: GlassSignatureStroke[] = [[]]
    for (const point of points) {
      if (touches(point)) pieces.push([])
      else pieces[pieces.length - 1].push(point)
    }
    // (One point by itself would be a dot nobody made.)
    return pieces.filter((piece) => piece.length > 1).map((piece) => {
      fine.add(piece)
      return { ...stroke, points: piece }
    })
  })
  return any ? left : strokes
}

// ── Pictures ────────────────────────────────────────────────────────────────

export type GlassDrawingExport = {
  /** The colour of what was drawn in `currentColor`. Default `#000000`: on paper it is black, whatever the screen was. */
  ink?: string
  /** What lies under it, in any CSS colour. Default nothing: it is transparent. */
  background?: string
  /** `drawingToPng`: how many times its size. Default 2. */
  scale?: number
}

const colorOf = ({ color }: GlassDrawingStroke, ink: string) => (color.toLowerCase() === 'currentcolor' ? ink : color)
const escape = (text: string) => text.replace(/[&<>"]/g, (sign) => `&#${sign.charCodeAt(0)};`)

/** The drawing as an SVG, as large as its sheet. An empty text when there is none. (On a server too.) */
export function drawingToSvg(drawing: GlassDrawing | null, { ink = '#000000', background }: Omit<GlassDrawingExport, 'scale'> = {}): string {
  if (!drawing?.strokes.length) return ''
  const { width, height } = drawing
  const strokes = drawing.strokes.map((stroke) => `<path fill="${escape(colorOf(stroke, ink))}"${stroke.marker ? ` fill-opacity="${MARKER}"` : ''} d="${pathOf(stroke)}"/>`)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${background ? `<rect width="100%" height="100%" fill="${escape(background)}"/>` : ''}${strokes.join('')}</svg>`
}

/** The drawing as a PNG, in a data URL, as large as its sheet times `scale`. An empty text when there is none. (In the browser.) */
export function drawingToPng(drawing: GlassDrawing | null, { ink = '#000000', background, scale = 2 }: GlassDrawingExport = {}): string {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!drawing?.strokes.length || !ctx) return ''
  canvas.width = Math.round(drawing.width * scale)
  canvas.height = Math.round(drawing.height * scale)
  if (background) {
    ctx.fillStyle = background
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }
  ctx.scale(scale, scale)
  for (const stroke of drawing.strokes) {
    ctx.fillStyle = colorOf(stroke, ink)
    ctx.globalAlpha = stroke.marker ? MARKER : 1
    ctx.fill(new Path2D(pathOf(stroke)))
  }
  return canvas.toDataURL('image/png')
}

/** Whether two drawings look the same, without comparing every point: a parent may give back a copy of what it was told. */
export function sameDrawing(a: GlassDrawing | null, b: GlassDrawing | null): boolean {
  if (a === b) return true
  if (!a?.strokes.length || !b?.strokes.length) return !a?.strokes.length && !b?.strokes.length
  return (
    a.width === b.width &&
    a.height === b.height &&
    a.strokes.length === b.strokes.length &&
    a.strokes.every((one, i) => {
      const two = b.strokes[i]
      return one.color === two.color && !one.marker === !two.marker && (one.points === two.points || (one.points.length === two.points.length && String(one.points[0]) === String(two.points[0]) && String(one.points.at(-1)) === String(two.points.at(-1))))
    })
  )
}
