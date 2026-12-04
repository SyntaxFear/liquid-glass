'use client'

// The ink of GlassSignaturePad: how a hand's movement becomes a line of changing width, the outline of
// that line, and the pictures made from it. No React and no glass.
//
//   const pen = createPen(x, y, time, null)      a stroke begins
//   pen.move(x, y, time, null)                   as the pointer goes, every point the browser has
//   inkPath([pen.end()])                         `M12.4 40.1Q…`, for a canvas (`new Path2D`) or an SVG
//
//   signatureToPng(signature)                    a data URL: black, cut to the ink, twice its size
//   signatureToSvg(signature)                    the same as an SVG with one path
//
// A line is thick where the hand is slow and thin where it is quick, and a pen that knows its pressure adds
// that. The points are joined by quadratic curves from the middle of one step to the middle of the next,
// with the point between them as the handle: the line has no corners a hand did not make. What is drawn on
// the screen and what is exported is the same outline.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

/** The points of one stroke: where it is (px), and how wide it is there. */
export type GlassSignatureStroke = [x: number, y: number, width: number][]

/** A signature, as plain data: strokes on a pad of this size (px), or a name that was typed. */
export type GlassSignature = { width: number; height: number; strokes: GlassSignatureStroke[] } | { text: string }

/** The face a typed name is written in: the script each system brings. */
export const SCRIPT = '"Snell Roundhand", "Savoye LET", "Apple Chancery", "Segoe Script", "Dancing Script", "Lucida Handwriting", "URW Chancery L", cursive'

const INK = {
  /** The line where the hand hardly moves, and where it is quickest (px). */
  thick: 3.4,
  thin: 1.1,
  /** How much a speed of 1 px a millisecond takes off it: the width is `thick / (1 + speed × quick)`. */
  quick: 0.9,
  /** The way (px) over which it takes on a new width. */
  settle: 14,
  /** How far each point goes towards the pointer: the rest is the shake of a hand. */
  follow: 0.65,
  /** The least way between two points (px). */
  step: 1.4,
  /** A dot, and where the pen is lifted, as shares of the width. */
  dot: 1.25,
  lift: 0.55,
}

const round = (n: number) => Math.round(n * 100) / 100

/** A stroke as it is made. `pressure` is 0 to 1 from a pen that has it, null from a finger or a mouse. */
export function createPen(x: number, y: number, time: number, pressure: number | null) {
  const hard = (force: number | null) => (force === null ? 1 : 0.4 + 1.2 * force)
  let last = { x, y, time }
  let at = { x, y }
  let speed = 0
  let width = INK.thick * 0.7 * hard(pressure)
  const points: GlassSignatureStroke = [[round(x), round(y), round(width)]]
  return {
    move(x: number, y: number, time: number, pressure: number | null) {
      const far = Math.hypot(x - last.x, y - last.y)
      if (!far) return
      speed += (far / Math.max(1, time - last.time) - speed) * Math.min(1, far / INK.settle)
      last = { x, y, time }
      at = { x: at.x + (x - at.x) * INK.follow, y: at.y + (y - at.y) * INK.follow }
      const [fromX, fromY] = points[points.length - 1]
      const way = Math.hypot(at.x - fromX, at.y - fromY)
      if (way < INK.step) return
      const aim = Math.max(INK.thin, INK.thick / (1 + speed * INK.quick)) * hard(pressure)
      width += (aim - width) * Math.min(1, way / INK.settle)
      points.push([round(at.x), round(at.y), round(width)])
    },
    /** The stroke up to the pointer. */
    soFar: (): GlassSignatureStroke => (points.length > 1 ? [...points, [last.x, last.y, width]] : points),
    /** The pen is lifted: the stroke as it stays. */
    end(): GlassSignatureStroke {
      if (points.length === 1) return [[points[0][0], points[0][1], round(INK.thick * INK.dot * hard(pressure))]]
      return [...points, [round(last.x), round(last.y), round(width * INK.lift)]]
    },
  }
}

/** How far apart (px) the outline is measured. */
const SPACE = 3

/** Points along the curve through the middles of its steps. */
function along(stroke: GlassSignatureStroke): GlassSignatureStroke {
  const out: GlassSignatureStroke = [stroke[0]]
  const middle = (i: number) => stroke[i].map((n, k) => (n + stroke[i + 1][k]) / 2) as GlassSignatureStroke[number]
  let from = stroke[0]
  for (let i = 1; i < stroke.length; i++) {
    const last = i === stroke.length - 1
    const to = last ? stroke[i] : middle(i)
    const handle = last ? from : stroke[i]
    const steps = Math.max(1, Math.ceil((Math.hypot(handle[0] - from[0], handle[1] - from[1]) + Math.hypot(to[0] - handle[0], to[1] - handle[1])) / SPACE))
    for (let s = 1; s <= steps; s++) {
      const t = s / steps
      const u = 1 - t
      out.push(last ? [u * from[0] + t * to[0], u * from[1] + t * to[1], u * from[2] + t * to[2]] : [u * u * from[0] + 2 * u * t * handle[0] + t * t * to[0], u * u * from[1] + 2 * u * t * handle[1] + t * t * to[1], u * from[2] + t * to[2]])
    }
    from = to
  }
  return out
}

const num = (value: number) => String(Math.round(value * 10) / 10)

/** One side of a line: through its points as the curves are, from the middle of one step to the middle of the next. */
const side = (points: number[][]) => points.map(([x, y], i) => (i === points.length - 1 ? `L${num(x)} ${num(y)}` : `Q${num(x)} ${num(y)} ${num((x + points[i + 1][0]) / 2)} ${num((y + points[i + 1][1]) / 2)}`)).join('')

/** The outline of a stroke, closed, with round ends. Where the hand turns back it is two pieces, so that none folds over itself. */
function outline(stroke: GlassSignatureStroke): string {
  const line = along(stroke).filter(([x, y], i, all) => !i || Math.hypot(x - all[i - 1][0], y - all[i - 1][1]) > 0.05)
  if (line.length === 1) {
    const [x, y, w] = line[0]
    const r = num(w / 2)
    return `M${num(x - w / 2)} ${num(y)}a${r} ${r} 0 1 1 ${num(w)} 0a${r} ${r} 0 1 1 ${num(-w)} 0z`
  }
  const ways = line.slice(1).map(([x, y], i) => {
    const long = Math.hypot(x - line[i][0], y - line[i][1])
    return [(x - line[i][0]) / long, (y - line[i][1]) / long]
  })
  let path = ''
  let first = 0
  for (let i = 1; i <= ways.length; i++) {
    const on = i < ways.length && ways[i][0] * ways[i - 1][0] + ways[i][1] * ways[i - 1][1] > 0.2
    if (on) continue
    // From `first` to the point `i`.
    const left: number[][] = []
    const right: number[][] = []
    for (let k = first; k <= i; k++) {
      const [ax, ay] = ways[Math.max(first, k - 1)]
      const [bx, by] = ways[Math.min(i - 1, k)]
      const long = Math.hypot(ax + bx, ay + by) || 1
      const [x, y, w] = line[k]
      const [dx, dy] = [(((ay + by) / long) * w) / 2, ((-(ax + bx) / long) * w) / 2]
      left.push([x + dx, y + dy])
      right.unshift([x - dx, y - dy])
    }
    const cap = (w: number, [x, y]: number[]) => `A${num(w / 2)} ${num(w / 2)} 0 0 1 ${num(x)} ${num(y)}`
    path += `M${num(left[0][0])} ${num(left[0][1])}${side(left)}${cap(line[i][2], right[0])}${side(right)}${cap(line[first][2], left[0])}z`
    first = i
  }
  return path
}

/** The ink of these strokes as the `d` of one path, to be filled. */
export const inkPath = (strokes: GlassSignatureStroke[]) => strokes.map(outline).join('')

// ── Pictures ────────────────────────────────────────────────────────────────

export type GlassSignatureExport = {
  /** The colour of the ink. Default `#000000`: on paper it is black, whatever the screen was. */
  color?: string
  /** `signatureToPng`: how many times its size on the screen. Default 2. */
  scale?: number
  /** `signatureToPng`: what lies under it, in any CSS colour. Default nothing: it is transparent. */
  background?: string
}

type Box = { x: number; y: number; width: number; height: number }
const TYPED = `64px ${SCRIPT}`

/** What there is of the ink, on whole pixels: what went past the pad's edge was not seen, and is not in it. */
function boxOf(signature: GlassSignature): Box | null {
  if ('text' in signature) {
    const ctx = document.createElement('canvas').getContext('2d')
    if (!ctx || !signature.text.trim()) return null
    ctx.font = TYPED
    const { actualBoundingBoxLeft: left, actualBoundingBoxRight: right, actualBoundingBoxAscent: up, actualBoundingBoxDescent: down } = ctx.measureText(signature.text.trim())
    return { x: -Math.ceil(left), y: -Math.ceil(up), width: Math.ceil(left) + Math.ceil(right), height: Math.ceil(up) + Math.ceil(down) }
  }
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity]
  for (const [x, y, w] of signature.strokes.flat()) {
    x0 = Math.min(x0, x - w / 2)
    y0 = Math.min(y0, y - w / 2)
    x1 = Math.max(x1, x + w / 2)
    y1 = Math.max(y1, y + w / 2)
  }
  const [x, y] = [Math.max(0, Math.floor(x0)), Math.max(0, Math.floor(y0))]
  const box = { x, y, width: Math.min(signature.width, Math.ceil(x1)) - x, height: Math.min(signature.height, Math.ceil(y1)) - y }
  return box.width > 0 && box.height > 0 ? box : null
}

/** The signature as a PNG, in a data URL: cut to the ink, on nothing. An empty text when there is none. (In the browser.) */
export function signatureToPng(signature: GlassSignature | null, { color = '#000000', scale = 2, background }: GlassSignatureExport = {}): string {
  const box = signature && boxOf(signature)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!box || !ctx) return ''
  canvas.width = Math.ceil(box.width * scale)
  canvas.height = Math.ceil(box.height * scale)
  if (background) {
    ctx.fillStyle = background
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }
  ctx.setTransform(scale, 0, 0, scale, -box.x * scale, -box.y * scale)
  ctx.fillStyle = color
  if ('text' in signature) {
    ctx.font = TYPED
    ctx.fillText(signature.text.trim(), 0, 0)
  } else ctx.fill(new Path2D(inkPath(signature.strokes)))
  return canvas.toDataURL('image/png')
}

const escape = (text: string) => text.replace(/[&<>"]/g, (sign) => `&#${sign.charCodeAt(0)};`)

/** The signature as an SVG: one path, cut to the ink. A typed name is a text in it, in the script of whoever opens it; for the very letters take the PNG. */
export function signatureToSvg(signature: GlassSignature | null, { color = '#000000' }: Pick<GlassSignatureExport, 'color'> = {}): string {
  const box = signature && boxOf(signature)
  if (!box) return ''
  const ink = 'text' in signature ? `<text font-family="${escape(SCRIPT)}" font-size="64" fill="${escape(color)}">${escape(signature.text.trim())}</text>` : `<path fill="${escape(color)}" d="${inkPath(signature.strokes)}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${box.width}" height="${box.height}" viewBox="${box.x} ${box.y} ${box.width} ${box.height}">${ink}</svg>`
}
