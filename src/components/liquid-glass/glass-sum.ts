// What GlassCalculator knows of sums: a key goes in, and the next state of the sum comes out. No React and no DOM.
//
// Times and divided by go before plus and minus, as they are written on paper: 2 + 3 × 4 is 14. Numbers are kept
// to 15 digits and shown to 12, so 0.1 + 0.2 is 0.3 and a third of 1, three times, is 1 again.
// COPY VERBATIM. MIT, see LICENSE.

export type Operator = '+' | '-' | '*' | '/'
export type SumKey = Operator | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '.' | '=' | '%' | 'sign' | 'clear' | 'delete'

export type Sum = {
  /** What is written before the number that is being written: a number, a sign, a number, a sign. */
  parts: (number | Operator)[]
  /** The number that is being written, as it was typed (`-12.50`). Empty: none yet. */
  entry: string
  /** The number was worked out and not typed (a percentage): the next digit begins another. */
  made: boolean
  /** What came out, once `=` was pressed. NaN: it cannot be done. */
  result: number | null
  /** What `=` does once more. */
  again: { operator: Operator; by: number } | null
}

export const EMPTY: Sum = { parts: [], entry: '', made: false, result: null, again: null }
/** So many digits may be typed, and are shown. */
export const MOST = 12
const KEPT = 15

const tidy = (n: number) => Number(n.toPrecision(KEPT))

function work(a: number, operator: Operator, b: number) {
  if (operator === '*') return tidy(a * b)
  // (0 divided by 0 is NaN by itself; nothing else that is divided by it is a number either.)
  if (operator === '/') return b === 0 ? NaN : tidy(a / b)
  const sum = operator === '+' ? a + b : a - b
  // (Two numbers that are nearly the same leave little, and what they were rounded by is most of it: 1.21 - 1.20999.)
  const places = KEPT - 1 - Math.floor(Math.log10(Math.max(Math.abs(a), Math.abs(b), Number.MIN_VALUE)))
  return places >= 0 && places <= 100 ? Number(sum.toFixed(places)) : tidy(sum)
}

/** A sum that ends in a number: first every times and divided by, then the rest, from the left. */
export function evaluate(parts: readonly (number | Operator)[]): number {
  const rest: (number | Operator)[] = [parts[0] ?? 0]
  for (let i = 1; i + 1 < parts.length; i += 2) {
    const [operator, by] = [parts[i] as Operator, parts[i + 1] as number]
    if (operator === '*' || operator === '/') rest.push(work(rest.pop() as number, operator, by))
    else rest.push(operator, by)
  }
  let sum = rest[0] as number
  for (let i = 1; i + 1 < rest.length; i += 2) sum = work(sum, rest[i] as Operator, rest[i + 1] as number)
  // (Too large for a number of this machine is no result either.)
  return Number.isFinite(sum) ? sum : NaN
}

/** The number that is seen large: what came out, what is being written, or else the last one that was. */
export const shownOf = ({ parts, entry, result }: Sum): number => result ?? (entry ? Number(entry) : ((parts.at(-2) as number | undefined) ?? 0))

/** Whether the next press of clear takes only the number that is being written. */
export const clearsEntry = ({ parts, entry, result }: Sum) => result === null && entry !== '' && parts.length > 0

/** A number of yours, as if it had come out of a sum: the next digit begins another. */
export const sumOf = (value: number | null | undefined): Sum => (value === null || value === undefined ? EMPTY : { ...EMPTY, entry: String(value), made: true })

/** The sum after a key; the same one where that key does nothing. */
export function pressKey(sum: Sum, key: SumKey): Sum {
  const { parts, entry, made, result, again } = sum
  const failed = Number.isNaN(result) || entry === 'NaN'
  if (/^\d$/.test(key)) {
    if (result !== null) return { ...EMPTY, entry: key }
    if (made) return { ...sum, entry: key, made: false }
    if (entry.replace(/\D/g, '').length >= MOST) return sum
    return { ...sum, entry: entry.replace(/^(-?)0$/, '$1') + key }
  }
  if (key === 'clear') return clearsEntry(sum) ? { ...sum, entry: '', made: false } : EMPTY
  if (key === 'delete') {
    if (result !== null) return EMPTY
    if (made) return { ...sum, entry: '', made: false }
    if (entry) return { ...sum, entry: entry.slice(0, -1).replace(/^-$/, '') }
    if (!parts.length) return sum
    // (The sign goes, and the number before it is being written again: one with more digits than are seen as a whole.)
    const last = String(parts.at(-2))
    return { ...sum, parts: parts.slice(0, -2), entry: last, made: last.includes('e') || last.replace(/\D/g, '').length > MOST }
  }
  if (failed) return sum
  const now = shownOf(sum)
  switch (key) {
    case '.':
      if (result !== null) return { ...EMPTY, entry: '0.' }
      if (made) return { ...sum, entry: '0.', made: false }
      return entry.includes('.') ? sum : { ...sum, entry: `${entry || '0'}.` }
    case 'sign':
      if (result !== null) return { ...sumOf(result === 0 ? 0 : -result) }
      if (!entry) return { ...sum, entry: '-0' }
      return { ...sum, entry: entry.startsWith('-') ? entry.slice(1) : `-${entry}` }
    case '%': {
      if (result === null && !entry) return sum
      // (200 + 10 % is a tenth of the 200 more.)
      const operator = parts.at(-1)
      const of = operator === '+' || operator === '-' ? evaluate(parts.slice(0, -1)) : 1
      const share = tidy((of * now) / 100)
      return result !== null ? sumOf(share) : { ...sum, entry: String(share), made: true }
    }
    case '=': {
      if (result !== null) return again ? { ...sum, parts: [result, again.operator, again.by], result: evaluate([result, again.operator, again.by]) } : sum
      if (!parts.length && !entry) return sum
      const all = entry ? [...parts, now] : parts.slice(0, -1)
      const operator = all.at(-2) as Operator | undefined
      return { parts: all, entry: '', made: false, result: evaluate(all), again: operator ? { operator, by: all.at(-1) as number } : null }
    }
    default: {
      const operator = key as Operator
      if (result !== null) return { ...EMPTY, parts: [result, operator] }
      if (!entry && parts.length) return parts.at(-1) === operator ? sum : { ...sum, parts: [...parts.slice(0, -1), operator] }
      return { ...EMPTY, parts: [...parts, now, operator] }
    }
  }
}
