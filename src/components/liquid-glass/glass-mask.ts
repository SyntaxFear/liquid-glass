// What GlassMaskedInput knows of masks: reading a text into the places of one, writing it out again with what
// the mask puts in, and what a letter written in the middle, a deletion or a paste does. No React and no DOM, so
// a server can write a kept value the same way: `maskText('##-##', '1234')` is `12-34`.
//
// A mask is written as what is seen: `#` is a digit, `@` a letter, `*` either, and every other character
// stands there by itself. After a backslash one of the three is itself, too (`\\#`).
// COPY VERBATIM. MIT, see LICENSE.

/** Characters of your own in a mask, each with what may stand in its place: `{ h: /[0-9a-f]/i }`. */
export type GlassMaskTokens = Record<string, RegExp>

export type Mask = {
  /** What each place takes. */
  slots: ((char: string) => boolean)[]
  /** What stands before each place, and, last, after them all. */
  fixed: string[]
  /** An example of it, for a placeholder: `00-AA`. */
  shape: string
  /** The same with its places open: `__-__`. */
  open: string
  /** Whether nothing but digits is written in it. */
  digits: boolean
}

/** What is written: a character for each place, and `HOLE` where one was taken out from between others that cannot move up. */
export type Written = { mask: Mask; chars: string[] }

export const HOLE = '_'

const isLetter = (char: string) => /^\p{L}\p{M}*$/u.test(char)
const isDigit = (char: string) => /^\d$/.test(char)
const COUNTS = /[\p{L}\p{Nd}]/u
const TOKENS: Record<string, { takes: (char: string) => boolean; example: string }> = {
  '#': { takes: isDigit, example: '0' },
  '@': { takes: isLetter, example: 'A' },
  '*': { takes: (char) => isLetter(char) || isDigit(char), example: 'X' },
}

function parseMask(text: string, tokens: GlassMaskTokens = {}, uppercase = false): Mask {
  const mask: Mask = { slots: [], fixed: [''], shape: '', open: '', digits: true }
  const all = [...text]
  for (let i = 0; i < all.length; i++) {
    const own = Object.hasOwn(tokens, all[i]) ? tokens[all[i]] : undefined
    const known = own ? { takes: (char: string) => char.search(own) >= 0 || (uppercase && char.toLowerCase().search(own) >= 0), example: all[i] } : Object.hasOwn(TOKENS, all[i]) ? TOKENS[all[i]] : undefined
    if (known) {
      mask.slots.push(known.takes)
      mask.fixed.push('')
      mask.shape += known.example
      mask.open += HOLE
      mask.digits &&= known.takes === isDigit
      continue
    }
    if (all[i] === '\\' && i + 1 < all.length) i++
    mask.fixed[mask.fixed.length - 1] += all[i]
    mask.shape += all[i]
    mask.open += all[i]
  }
  return mask
}

/** One mask, or several. (None at all takes nothing.) */
export const parseMasks = (mask: string | readonly string[], tokens?: GlassMaskTokens, uppercase = false) => (mask.length ? [mask].flat() : ['']).map((one) => parseMask(one, tokens, uppercase))

/** A text as single characters: a letter with its accent is one, and digits of other scripts are 0 to 9. */
export const charsOf = (text: string, uppercase = false) =>
  [...text.normalize('NFC').replace(/[\u0660-\u0669\u06f0-\u06f9\uff10-\uff19]/g, (digit) => String(digit.charCodeAt(0) & 15))].map((char) => {
    const large = uppercase ? char.toUpperCase() : char
    // (A letter whose capital is two of them, as ß's, stays one.)
    return [...large].length === 1 ? large : char
  })

const trim = (chars: string[]) => {
  let end = chars.length
  while (end && chars[end - 1] === HOLE) end--
  return chars.slice(0, end)
}
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase()

/** Whether these characters, without a gap, are all taken by the first places of a mask. */
const goesIn = (mask: Mask, chars: string[]) => chars.length <= mask.slots.length && chars.every((char, i) => mask.slots[i](char))
/** Another mask for what is written, or the same: one that begins as `now` does, for the `+44` of a number is not to turn into `+1`. */
const maskFor = (masks: Mask[], now: Mask, had: string[], chars: string[]) => masks.find((mask) => (!had.length || mask.fixed[0] === now.fixed[0]) && goesIn(mask, chars))

/**
 * A whole text into one mask, and how many letters and digits had no place in it. `fixed` is how the mask's own
 * letters and digits in it are known: written out with their signs (`+1 (`), by themselves, or not at all. Only a
 * text that was in a field before has `holes`; in another one a `_` is a sign like a dash. `begun`: what the mask begins with is off already.
 */
function readInto(mask: Mask, text: string[], fixed: 'exact' | 'loose' | 'none', { holes = false, begun = false } = {}) {
  const chars: string[] = []
  let lost = 0
  let i = 0
  /** So many `_` that come next are the mask's own. */
  let signs = 0
  const own = (at: number) => {
    signs = fixed === 'none' ? 0 : mask.fixed[at].split(HOLE).length - 1
    const wanted = [...mask.fixed[at]].filter((char) => (fixed === 'exact' ? /\S/.test(char) : COUNTS.test(char)))
    if (fixed === 'none' || !wanted.some((char) => COUNTS.test(char))) return
    let to = i
    for (const char of wanted) {
      while (to < text.length && (fixed === 'exact' ? /\s/.test(text[to]) : !COUNTS.test(text[to]))) to++
      if (to >= text.length || !same(text[to], char)) return
      to++
    }
    i = to
    signs = 0
  }
  if (!begun) own(0)
  for (; i < text.length; ) {
    const char = text[i++]
    const at = chars.length
    if (char === HOLE && signs) signs--
    else if (at < mask.slots.length && (char === HOLE ? holes : mask.slots[at](char))) {
      chars.push(char)
      own(at + 1)
    } else if (COUNTS.test(char)) lost++
  }
  return { chars: trim(chars), lost }
}

/** A whole text, a value of yours or one that was pasted, into the mask it fits best: the first of those that lose the least of it. `plain`: without the mask's own characters, unless it only fits with them. `lost`: so many letters and digits found no place. */
export function readMask(masks: Mask[], text: string, plain: boolean, uppercase = false, holes = false): Written & { lost: number } {
  const all = charsOf(text, uppercase)
  let best: (Written & { lost: number }) | undefined
  for (const fixed of plain ? (['none', 'exact', 'loose'] as const) : (['exact', 'none', 'loose'] as const))
    for (const mask of masks) {
      const { chars, lost } = readInto(mask, all, fixed, { holes })
      if (!best || lost < best.lost) best = { mask, chars, lost }
    }
  return best!
}

/** How many of these characters are what the mask begins with, all of it: `SN-`, `20`. Where a sign says so earlier, that will do: `+1` of `+1 (`. */
function frontOf(mask: Mask, text: string[]) {
  const front = [...mask.fixed[0]].filter((char) => /\S/.test(char))
  const last = front.map((char) => COUNTS.test(char)).lastIndexOf(true)
  if (last < 0) return 0
  const wanted = front.slice(0, last + 1).every((char) => COUNTS.test(char)) ? front : front.slice(0, last + 1)
  let i = 0
  for (const char of wanted) {
    while (i < text.length && /\s/.test(text[i])) i++
    if (i >= text.length || !same(text[i++], char)) return 0
  }
  return i
}

/**
 * What was typed since the field was empty, key by key: whoever types what the mask begins with means that, and not the
 * first places. Undefined where the keys are to be taken one by one: they do not begin with it, or some would be lost.
 * `full`: there is no place left for the last of them, so any of the mask's own may have been typed.
 */
export function readKeys(masks: Mask[], keys: string, uppercase = false, full = false): Written | undefined {
  const all = charsOf(keys, uppercase)
  for (const mask of masks) {
    const from = frontOf(mask, all)
    if (!from) continue
    for (const fixed of ['exact', 'none', 'loose'] as const) {
      const { chars, lost } = readInto(mask, all.slice(from), fixed, { begun: true })
      if (!lost) return { mask, chars }
    }
  }
  if (!full) return undefined
  const { mask, chars, lost } = readMask(masks, keys, false, uppercase)
  return lost ? undefined : { mask, chars }
}

export const isWhole = ({ mask, chars }: Written) => chars.length === mask.slots.length && !chars.includes(HOLE)

/** What is seen: with what the mask puts in between, and before what comes next only where `ahead` asks for it. `at` is where each character stands. */
export function writeMask({ mask, chars }: Written, ahead = false) {
  let text = ''
  const at: number[] = []
  chars.forEach((char, i) => {
    text += mask.fixed[i]
    at.push(text.length)
    text += char
  })
  if (ahead || (chars.length > 0 && chars.length === mask.slots.length)) text += mask.fixed[chars.length]
  return { text, at }
}

/** Those from `from` up to `to` go. What stands after them moves up, unless that would lose some of it: then their places are left open. */
export function takeOut(masks: Mask[], { mask, chars }: Written, from: number, to: number): Written {
  if (from >= to) return { mask, chars }
  const left = [...chars.slice(0, from), ...chars.slice(to)]
  const next = left.includes(HOLE) ? undefined : maskFor(masks, mask, chars, left)
  return next ? { mask: next, chars: left } : { mask, chars: trim(chars.map((char, i) => (i >= from && i < to ? HOLE : char))) }
}

/** One character at a place: what stands there moves on where all of it still fits, or an open place takes it up; else it is written over. Null where it is not taken. */
export function putIn(masks: Mask[], { mask, chars }: Written, at: number, char: string): Written | null {
  const moved = [...chars.slice(0, at), char, ...chars.slice(at)]
  if (!chars.includes(HOLE)) {
    const next = maskFor(masks, mask, chars, moved)
    if (next) return { mask: next, chars: moved }
  }
  if (at >= mask.slots.length || !mask.slots[at](char)) return null
  const hole = chars.indexOf(HOLE, at)
  if (hole > at) {
    const up = [...chars.slice(0, at), char, ...chars.slice(at, hole), ...chars.slice(hole + 1)]
    if (up.every((one, i) => one === HOLE || mask.slots[i](one))) return { mask, chars: up }
  }
  return { mask, chars: [...chars.slice(0, at), char, ...chars.slice(at + 1)] }
}

/** A kept value written out for reading, in a table or a letter: `maskText('@@-###', 'ab123', { uppercase: true })` is `AB-123`. */
export const maskText = (mask: string | readonly string[], value: string, { tokens, uppercase }: { tokens?: GlassMaskTokens; uppercase?: boolean } = {}) =>
  writeMask(readMask(parseMasks(mask, tokens, uppercase), value, true, uppercase, true)).text
