// How a text becomes a QR code, and a code the outlines GlassQrCode draws. No React, no DOM: it runs on a
// server too.
//
//   const qr = encodeQr('https://tide.app/i/7QK2')      // null: more than any code holds
//   qr.size, qr.modules                                  // 25, and 625 squares row by row, 1 where one is dark
//   drawQr(qr).join('')                                  // the `d` of an SVG path, for a viewBox of 0 0 33 33
//
// It is the code of ISO/IEC 18004: versions 1 to 40, levels L to H, digits, capitals and bytes (a text goes
// in as UTF-8, with no sign that says so, as phones expect it), the mask with the fewest places a camera could mistake. A text is cut
// into runs of each kind where that makes the code smaller, and where the size it comes to has room for a
// higher level it takes that: it costs nothing. The tables are the standard's. Do not change a number here
// without decoding every version and level again.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

/** How much of a code may be covered or dirty and it is still read: about 7, 15, 25 or 30%. */
export type GlassQrLevel = 'L' | 'M' | 'Q' | 'H'

export type GlassQr = {
  /** Squares along a side: 21 to 177. */
  size: number
  /** 1 to 40. */
  version: number
  /** The level it has: the one asked for, or higher. */
  level: GlassQrLevel
  mask: number
  /** Row by row, 1 where it is dark. */
  modules: Uint8Array
  /** Which byte of the code each square is a bit of, or -1 where it is part of the frame (the eyes, the lines between them). */
  bytes: Int16Array
  /** How many bytes can be put right in each block, and how many blocks there are. */
  repairs: number
  blocks: number
}

const LEVELS: GlassQrLevel[] = ['L', 'M', 'Q', 'H']
/** As the format bits name them. */
const LEVEL_BITS: Record<GlassQrLevel, number> = { L: 1, M: 0, Q: 3, H: 2 }
/** Bytes of error correction in each block, for versions 1 to 40. */
const ECC: Record<GlassQrLevel, number[]> = {
  L: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  M: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
  Q: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  H: [17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
}
/** The number of blocks, for versions 1 to 40. */
const BLOCKS: Record<GlassQrLevel, number[]> = {
  L: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  M: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
  Q: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
  H: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81],
}

/** All the bytes a version holds, error correction included. */
function bytesIn(version: number) {
  const marks = version > 1 ? Math.floor(version / 7) + 2 : 0
  const free = (16 * version + 128) * version + 64 - (marks ? (25 * marks - 10) * marks - 55 : 0) - (version > 6 ? 36 : 0)
  return free >> 3
}
const roomFor = (version: number, level: GlassQrLevel) => bytesIn(version) - ECC[level][version - 1] * BLOCKS[level][version - 1]

// ── The text ────────────────────────────────────────────────────────────────

const CAPITALS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:'
/** The three ways a run is written: its sign, and how many bits its length takes in versions 1–9, 10–26 and 27–40. */
const KINDS = [
  { sign: 1, length: [10, 12, 14] },
  { sign: 2, length: [9, 11, 13] },
  { sign: 4, length: [8, 16, 16] },
]
const DIGITS = 0
const WORDS = 1
const BYTES = 2

type Run = { kind: number; text: string }

/** Cuts a text into the runs that take the fewest bits. (A digit is a third of ten bits and a capital half of eleven: everything is counted in sixths.) */
function runsOf(text: string, span: number): Run[] {
  const letters = Array.from(text)
  const utf8 = new TextEncoder()
  const start = KINDS.map(({ length }) => (4 + length[span]) * 6)
  let cost = start.slice()
  // For each letter and each way it could be written, the way the letter before it was.
  const before: number[][] = []
  letters.forEach((letter, i) => {
    const each = [/^\d$/.test(letter) ? 20 : Infinity, CAPITALS.includes(letter) ? 33 : Infinity, utf8.encode(letter).length * 48]
    const from = KINDS.map((_, kind) => {
      let best = kind
      if (i) KINDS.forEach((_, other) => {
        // (A run that ends takes whole bits.)
        if (other !== kind && Math.ceil(cost[other] / 6) * 6 + start[kind] < (best === kind ? cost[kind] : Math.ceil(cost[best] / 6) * 6 + start[kind])) best = other
      })
      return best
    })
    cost = from.map((other, kind) => (other === kind ? cost[kind] : Math.ceil(cost[other] / 6) * 6 + start[kind]) + each[kind])
    before.push(from)
  })
  const runs: Run[] = []
  let kind = cost.indexOf(Math.min(...cost))
  for (let i = letters.length - 1; i >= 0; i--) {
    if (runs[0]?.kind === kind) runs[0].text = letters[i] + runs[0].text
    else runs.unshift({ kind, text: letters[i] })
    kind = before[i][kind]
  }
  return runs
}

/** The runs as bits. */
function bitsOf(runs: Run[], span: number) {
  const bits: number[] = []
  const put = (value: number, length: number) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >> i) & 1)
  }
  for (const { kind, text } of runs) {
    const bytes = kind === BYTES ? new TextEncoder().encode(text) : null
    put(KINDS[kind].sign, 4)
    put(bytes ? bytes.length : text.length, KINDS[kind].length[span])
    bytes?.forEach((byte) => put(byte, 8))
    if (kind === DIGITS) for (const part of text.match(/.{1,3}/g) ?? []) put(+part, part.length * 3 + 1)
    if (kind === WORDS)
      for (const pair of text.match(/.{1,2}/g) ?? []) {
        const [a, b] = [CAPITALS.indexOf(pair[0]), CAPITALS.indexOf(pair[1])]
        if (pair.length > 1) put(a * 45 + b, 11)
        else put(a, 6)
      }
  }
  return bits
}

// ── Error correction (Reed–Solomon over GF(256), by 0x11d) ──────────────────

const POWER = new Uint8Array(510)
const LOG = new Uint8Array(256)
for (let i = 0, x = 1; i < 255; i++) {
  POWER[i] = POWER[i + 255] = x
  LOG[x] = i
  x = (x << 1) ^ (x & 128 ? 0x11d : 0)
}
const times = (a: number, b: number) => (a && b ? POWER[LOG[a] + LOG[b]] : 0)

/** The bytes that put a block right, `length` of them. */
function correctionOf(data: Uint8Array, length: number) {
  // The product of (x − 2^i), its first factor left out: that is 1.
  const divisor = new Uint8Array(length)
  divisor[length - 1] = 1
  for (let i = 0; i < length; i++) for (let j = 0; j < length; j++) divisor[j] = times(divisor[j], POWER[i]) ^ (divisor[j + 1] ?? 0)
  const rest = new Uint8Array(length)
  for (const byte of data) {
    const by = byte ^ rest[0]
    rest.copyWithin(0, 1)
    rest[length - 1] = 0
    for (let j = 0; j < length; j++) rest[j] ^= times(divisor[j], by)
  }
  return rest
}

/** Fills the data up, cuts it into blocks and lays them through one another, a byte of each in turn. */
function codeOf(bits: number[], version: number, level: GlassQrLevel) {
  const room = roomFor(version, level)
  const data = new Uint8Array(room)
  bits.forEach((bit, i) => (data[i >> 3] |= bit << (7 - (i & 7))))
  // (Four empty bits end it, or as many as fit; then two bytes in turn, as the standard has them.)
  for (let i = Math.ceil(Math.min(bits.length + 4, room * 8) / 8), odd = false; i < room; i++, odd = !odd) data[i] = odd ? 0x11 : 0xec
  const blocks = BLOCKS[level][version - 1]
  const ecc = ECC[level][version - 1]
  // The first blocks may be a byte shorter than the last.
  const short = Math.floor(room / blocks)
  const long = room % blocks
  let at = 0
  const parts = Array.from({ length: blocks }, (_, i) => {
    const part = data.subarray(at, (at += short + (i < blocks - long ? 0 : 1)))
    return { part, fix: correctionOf(part, ecc) }
  })
  const code: number[] = []
  for (let i = 0; i <= short; i++) for (const { part } of parts) if (i < part.length) code.push(part[i])
  for (let i = 0; i < ecc; i++) for (const { fix } of parts) code.push(fix[i])
  return code
}

// ── The squares ─────────────────────────────────────────────────────────────

/** What each mask turns round. */
const MASKS: ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0,
  (_, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => ((x / 3 | 0) + (y / 2 | 0)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
]

/** A number with the rest of its division behind it, which is how a camera knows that it has read it right. */
function guarded(value: number, by: number, length: number) {
  let rest = value
  for (let i = 0; i < length; i++) rest = (rest << 1) ^ ((rest >> (length - 1)) * by)
  return (value << length) | rest
}

/** Where the small marks lie, along either side. */
function marksOf(version: number) {
  if (version === 1) return []
  const many = Math.floor(version / 7) + 2
  const step = version === 32 ? 26 : Math.ceil((version * 4 + 4) / (many * 2 - 2)) * 2
  return [6, ...Array.from({ length: many - 1 }, (_, i) => version * 4 + 10 - (many - 2 - i) * step)]
}

/** The code before a mask: the frame, and the bits along their way through what is left. */
function lay(code: number[], version: number) {
  const size = version * 4 + 17
  const modules = new Uint8Array(size * size)
  const bytes = new Int16Array(size * size).fill(-2)
  const put = (x: number, y: number, dark: boolean | number) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return
    modules[y * size + x] = +dark
    bytes[y * size + x] = -1
  }
  const square = (cx: number, cy: number, reach: number, dark: (ring: number) => boolean) => {
    for (let dy = -reach; dy <= reach; dy++) for (let dx = -reach; dx <= reach; dx++) put(cx + dx, cy + dy, dark(Math.max(Math.abs(dx), Math.abs(dy))))
  }
  for (let i = 0; i < size; i++) {
    put(6, i, i % 2 === 0)
    put(i, 6, i % 2 === 0)
  }
  for (const [x, y] of [[3, 3], [size - 4, 3], [3, size - 4]]) square(x, y, 4, (ring) => ring !== 2 && ring !== 4)
  const marks = marksOf(version)
  const last = marks.length - 1
  marks.forEach((x, i) => marks.forEach((y, j) => {
    // (Not where an eye is.)
    if (!((!i && !j) || (!i && j === last) || (i === last && !j))) square(x, y, 2, (ring) => ring !== 1)
  }))
  setFormat(modules, size, 0, (x, y) => (bytes[y * size + x] = -1))
  if (version > 6) {
    const bits = guarded(version, 0x1f25, 12)
    for (let i = 0; i < 18; i++) {
      const [far, near] = [size - 11 + (i % 3), (i / 3) | 0]
      put(far, near, (bits >> i) & 1)
      put(near, far, (bits >> i) & 1)
    }
  }
  // Two columns at a time, from the right, up and down in turn, past the line that stands in the way.
  let i = 0
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right = 5
    for (let step = 0; step < size; step++)
      for (const x of [right, right - 1]) {
        const at = ((right + 1) & 2 ? step : size - 1 - step) * size + x
        if (bytes[at] !== -2) continue
        // (A few squares are left over at the end: they stay light, and no byte's.)
        bytes[at] = i < code.length * 8 ? i >> 3 : -3
        if (i < code.length * 8) modules[at] = (code[i >> 3] >> (7 - (i & 7))) & 1
        i++
      }
  }
  return { size, modules, bytes }
}

/** The level and the mask, written twice around the eyes. */
function setFormat(modules: Uint8Array, size: number, format: number, seen?: (x: number, y: number) => void) {
  const bits = guarded(format, 0x537, 10) ^ 0x5412
  const put = (x: number, y: number, dark: number) => {
    modules[y * size + x] = dark
    seen?.(x, y)
  }
  for (let i = 0; i < 15; i++) {
    const bit = (bits >> i) & 1
    if (i < 8) put(8, i < 6 ? i : i + 1, bit)
    else put(i === 8 ? 7 : 14 - i, 8, bit)
    if (i < 8) put(size - 1 - i, 8, bit)
    else put(8, size - 15 + i, bit)
  }
  put(8, size - 8, 1)
}

/** How much of it a camera could mistake: the standard's four counts (long runs, blocks of four, what looks like an eye, too much of one). */
function penaltyOf(modules: Uint8Array, size: number) {
  let sum = 0
  let dark = 0
  for (const across of [true, false])
    for (let a = 0; a < size; a++) {
      let run = 0
      let last = -1
      // (What lies around the code is light, and counts as part of an eye.)
      let seen = 0
      for (let b = 0; b < size + 4; b++) {
        const now = b < size ? modules[across ? a * size + b : b * size + a] : 0
        seen = ((seen << 1) | now) & 0x7ff
        if (seen === 0x5d0 || seen === 0x05d) sum += 40
        if (b >= size) continue
        run = now === last ? run + 1 : 1
        last = now
        if (run === 5) sum += 3
        else if (run > 5) sum++
        if (across) dark += now
        if (across && a && b) {
          const four = now + modules[a * size + b - 1] + modules[(a - 1) * size + b] + modules[(a - 1) * size + b - 1]
          if (four % 4 === 0) sum += 3
        }
      }
    }
  return sum + Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5) * 10
}

/**
 * The smallest code that holds a text at this level (or a higher one, where that is free), or `null` for
 * more than any code holds: 2953 bytes at `L`, 1273 at `H`. `least` is the smallest version it may be.
 */
export function encodeQr(text: string, level: GlassQrLevel = 'M', least = 1): GlassQr | null {
  if (text.length > 7089) return null
  let bits: number[] = []
  let version = 0
  for (let v = least, span = -1; v <= 40 && !version; v++) {
    const next = v < 10 ? 0 : v < 27 ? 1 : 2
    if (next !== span) bits = bitsOf(runsOf(text, (span = next)), span)
    if (bits.length <= roomFor(v, level) * 8) version = v
  }
  if (!version) return null
  const best = LEVELS.filter((other) => LEVELS.indexOf(other) >= LEVELS.indexOf(level) && bits.length <= roomFor(version, other) * 8).at(-1)!

  const { size, modules: bare, bytes } = lay(codeOf(bits, version, best), version)
  let fewest = Infinity
  let chosen = { mask: 0, modules: bare }
  MASKS.forEach((turns, mask) => {
    const modules = bare.map((dark, i) => (bytes[i] !== -1 && turns(i % size, (i / size) | 0) ? 1 - dark : dark))
    setFormat(modules, size, (LEVEL_BITS[best] << 3) | mask)
    const penalty = penaltyOf(modules, size)
    if (penalty < fewest) {
      fewest = penalty
      chosen = { mask, modules }
    }
  })
  return { size, version, level: best, ...chosen, bytes: bytes.map((byte) => Math.max(-1, byte)), repairs: ECC[best][version - 1] >> 1, blocks: BLOCKS[best][version - 1] }
}

// ── What is covered ─────────────────────────────────────────────────────────

/** Whether a square lies in the hole in the middle, `hole` squares wide. */
const inHole = (qr: GlassQr, hole: number, x: number, y: number) => Math.max(Math.abs(x - (qr.size - 1) / 2), Math.abs(y - (qr.size - 1) / 2)) < hole / 2

/** How much of what the code can put right a hole in its middle uses up, in the block it hurts most: 1 is all of it. Every byte it touches counts as lost. */
export function qrDamage(qr: GlassQr, hole: number) {
  const lost = new Set(qr.bytes.filter((_, i) => inHole(qr, hole, i % qr.size, (i / qr.size) | 0)))
  lost.delete(-1)
  const data = roomFor(qr.version, qr.level)
  const short = Math.floor(data / qr.blocks)
  const long = data % qr.blocks
  const hurt = new Array<number>(qr.blocks).fill(0)
  for (const byte of lost) {
    // (Which block a byte is of: in turn, but the last round of the data is of the longer blocks alone.)
    const whole = short * qr.blocks
    const block = byte < whole ? byte % qr.blocks : byte < data ? qr.blocks - long + byte - whole : (byte - data) % qr.blocks
    hurt[block]++
  }
  return Math.max(...hurt) / qr.repairs
}

// ── The outlines ────────────────────────────────────────────────────────────

/** Light squares around the code: without them a camera does not find it. */
export const QUIET_ZONE = 4
/** How round a corner is where the dark ends, and where two arms of it meet (in squares). */
const ROUND = { out: 0.5, in: 0.3 }
/** An eye: 7 squares wide, the hole in it 5, its middle 3. */
const EYE = [
  { inset: 0, r: 2.25, out: true },
  { inset: 1, r: 1.25, out: false },
  { inset: 2, r: 1, out: true },
]
/** East, south, west, north: the way along an edge with the dark on the right. */
const WAYS = [[1, 0], [0, 1], [-1, 0], [0, -1]]

/** A corner of an outline: the way that leads to it, whether the dark ends there (it turns right) or goes on (left), and how round it is. */
type Corner = { x: number; y: number; way: number; out: boolean; r: number }

/** A number as a path needs it. */
const n = (value: number) => String(Math.round(value * 100) / 100).replace(/^(-?)0\./, '$1.')

/** One line around the dark, through these corners. (In steps from where it is, which takes half the letters.) */
function around(corners: Corner[]) {
  const [{ x, y, way, r }] = corners
  let path = `M${n(x - WAYS[way][0] * r)} ${n(y - WAYS[way][1] * r)}`
  corners.forEach(({ x, y, way, out, r }, i) => {
    const [ax, ay] = WAYS[way]
    const [bx, by] = WAYS[(way + (out ? 1 : 3)) % 4]
    path += `a${n(r)} ${n(r)} 0 0 ${+out} ${n((ax + bx) * r)} ${n((ay + by) * r)}`
    const next = corners[i + 1]
    const on = next ? Math.abs(next.x - x + next.y - y) - r - next.r : 0
    if (on > 0.001) path += `${bx ? 'h' : 'v'}${n(on * (bx || by))}`
  })
  return `${path}z`
}

const eyeAt = (left: number, top: number) =>
  EYE.map(({ inset, r, out }) => {
    // (A hole goes the other way round.)
    const corners = out ? [[1, 0, 0], [1, 1, 1], [0, 1, 2], [0, 0, 3]] : [[0, 1, 1], [1, 1, 0], [1, 0, 3], [0, 0, 2]]
    return around(corners.map(([x, y, way]) => ({ x: left + inset + x * (7 - 2 * inset), y: top + inset + y * (7 - 2 * inset), way, out, r })))
  }).join('')

/**
 * The code as outlines, from its middle out: `rings` paths of what lies about as far from the middle, the
 * last of them the three eyes. Squares that touch are one shape, so no hairline shows between them. All of
 * them together (`join('')`) are the whole code. It has its quiet zone: the viewBox is `size + 8` wide.
 */
export function drawQr(qr: GlassQr, hole = 0, rings = 12): string[] {
  const { size, modules } = qr
  const eye = (x: number, y: number) => (x < 7 || x > size - 8) && (y < 7 || y > size - 8) && !(x > size - 8 && y > size - 8)
  const dark = (x: number, y: number) => x >= 0 && y >= 0 && x < size && y < size && modules[y * size + x] === 1 && !eye(x, y) && !inHole(qr, hole, x, y)

  // Which shape each square is of, and which ring the shape lies in, by the middle of it.
  const shape = new Int16Array(size * size).fill(-1)
  const ringOf: number[] = []
  const middle = (size - 1) / 2
  for (let i = 0; i < size * size; i++) {
    if (shape[i] >= 0 || !dark(i % size, (i / size) | 0)) continue
    const all = [i]
    shape[i] = ringOf.length
    let far = 0
    for (const at of all) {
      const [x, y] = [at % size, (at / size) | 0]
      far += Math.hypot(x - middle, y - middle)
      for (const [dx, dy] of WAYS) {
        const next = (y + dy) * size + x + dx
        if (!dark(x + dx, y + dy) || shape[next] >= 0) continue
        shape[next] = ringOf.length
        all.push(next)
      }
    }
    ringOf.push(Math.min(rings - 2, Math.floor((far / all.length / (middle * Math.SQRT2)) * (rings - 1))))
  }

  // Along every edge that has light on its left, once round.
  const paths = new Array<string>(rings).fill('')
  const walked = new Uint8Array(size * size)
  for (let i = 0; i < size * size; i++) {
    let [x, y] = [i % size, (i / size) | 0]
    if (shape[i] < 0 || dark(x, y - 1) || walked[i]) continue
    const corners: Corner[] = []
    let way = 0
    do {
      if (way === 0) walked[y * size + x] = 1
      const [fx, fy] = WAYS[way]
      const [lx, ly] = WAYS[(way + 3) % 4]
      // (Where this edge ends: the corner ahead, on the light side.)
      const corner = { x: QUIET_ZONE + x + 0.5 + (fx + lx) / 2, y: QUIET_ZONE + y + 0.5 + (fy + ly) / 2, way }
      if (!dark(x + fx, y + fy)) {
        corners.push({ ...corner, out: true, r: ROUND.out })
        way = (way + 1) % 4
      } else {
        x += fx
        y += fy
        if (dark(x + lx, y + ly)) {
          corners.push({ ...corner, out: false, r: ROUND.in })
          x += lx
          y += ly
          way = (way + 3) % 4
        }
      }
    } while (way !== 0 || y * size + x !== i)
    paths[ringOf[shape[i]]] += around(corners)
  }
  paths[rings - 1] = eyeAt(QUIET_ZONE, QUIET_ZONE) + eyeAt(QUIET_ZONE + size - 7, QUIET_ZONE) + eyeAt(QUIET_ZONE, QUIET_ZONE + size - 7)
  return paths
}
