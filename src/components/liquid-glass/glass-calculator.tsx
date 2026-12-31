'use client'

// GlassCalculator — the four sums, a percentage and a sign, on one pane of glass.
//
//            200 + 30 =
//                   230        what is written, and what comes out, large
//    ⌫    AC    %    ÷
//   [7]  [8]  [9]    ×
//   [4]  [5]  [6]    −
//   [1]  [2]  [3]    +
//    ±   [0]  [.]   [=]
//
//   <GlassCalculator />
//   <GlassCalculator onResult={(total) => setAmount(total)} />
//
// Times and divided by go before plus and minus, and what is written stands over the result, so everybody sees
// why 2 + 3 × 4 is 14. `=` once more does the last step again. 200 + 10 % is a tenth of the 200 more.
// 0.1 + 0.2 is 0.3. With the focus on it a real keyboard writes, copies the result and pastes a number.
//
// What a sum is stands in glass-sum.ts, how the keys are pressed in glass-keys.tsx, the pane is GlassPanel's.
// Needs @ui-sdk/core and @ui-sdk/react. COPY VERBATIM. MIT, see LICENSE.

import { useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type ClipboardEvent, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'

import { usePageLocale } from './glass-dates'
import { PAD_SIZES, PadKey, usePad, type PadSize } from './glass-keys'
import { GlassPanel, type GlassPanelProps } from './glass-panel'
import { FOCUS_INSIDE, Glyph, QUIET, ownHeight, upTo, useAnswers } from './glass-parts'
import { NO_BARS } from './glass-scroll-bar'
import { useSideFade } from './glass-side-fade'
import { MOST, clearsEntry, pressKey, shownOf, sumOf, type Operator, type Sum, type SumKey } from './glass-sum'

export type GlassCalculatorSize = PadSize
export type GlassCalculatorLabels = {
  /** The calculator, for a screen reader. */
  calculator: string
  delete: string
  /** All of it, and only the number that is being written. */
  allClear: string
  clear: string
  percent: string
  sign: string
  point: string
  divide: string
  times: string
  minus: string
  plus: string
  equals: string
  /** In place of a result that there is none of: something divided by 0. */
  error: string
}
const LABELS: GlassCalculatorLabels = {
  calculator: 'Calculator',
  delete: 'Delete',
  allClear: 'All clear',
  clear: 'Clear',
  percent: 'Percent',
  sign: 'Plus or minus',
  point: 'Decimal point',
  divide: 'Divided by',
  times: 'Times',
  minus: 'Minus',
  plus: 'Plus',
  equals: 'Equals',
  error: 'Not possible',
}

export type GlassCalculatorProps = {
  /** The number that is seen large, when it is yours to keep. Null: none, and a sum that cannot be done. */
  value?: number | null
  /** The number it begins with. */
  defaultValue?: number
  /** Runs whenever another number is seen large: with every digit, and with a result. */
  onValueChange?: (value: number | null) => void
  /** Runs as `=` is pressed: the result, and the sum as it is written over it. Not for one that cannot be done. */
  onResult?: (value: number, sum: string) => void
  /** The keys are 40, 48 or 64 px tall. Default `md`. */
  size?: GlassCalculatorSize
  /** The language of the digits, the point and the thousands. Default: the page's. */
  locale?: string
  disabled?: boolean
  /** The words of its keys, for a screen reader, and of `error`, which is seen. */
  labels?: Partial<GlassCalculatorLabels>
} & Omit<GlassPanelProps, 'children' | 'defaultValue' | 'onChange'>

const SIGNS: Record<Operator, string> = { '+': '+', '-': '−', '*': '×', '/': '÷' }
/** What a key of a real keyboard is here. */
const TYPED: Record<string, SumKey> = { '+': '+', '-': '-', '−': '-', '*': '*', x: '*', X: '*', '×': '*', '/': '/', '÷': '/', ':': '/', '%': '%', '=': '=', '.': '.', ',': '.', '٫': '.', Backspace: 'delete', Delete: 'clear', F9: 'sign' }
// kit-ok: the number of a calculator: Number Ticker's 30 and 36 px on the web, 48 for the large one
const SCREEN: Record<PadSize, { width: string; number: number; line: number }> = { sm: { width: 'w-60', number: 30, line: 36 }, md: { width: 'w-72', number: 36, line: 44 }, lg: { width: 'w-88', number: 48, line: 56 } }

/** How a page's language writes a number that is still being typed, and one that is done. */
function writer(locale: string) {
  const whole = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 })
  const plain = new Intl.NumberFormat(locale, { maximumSignificantDigits: MOST })
  const short = new Intl.NumberFormat(locale, { notation: 'scientific', maximumFractionDigits: 7 })
  const parts = new Intl.NumberFormat(locale).formatToParts(-1.1)
  // (With the mark of direction that stands before it in Arabic.)
  const sign = parts.slice(0, parts.findIndex((part) => part.type === 'integer')).map((part) => part.value).join('')
  const point = parts.find((part) => part.type === 'decimal')?.value ?? '.'
  const digits = Array.from({ length: 10 }, (_, i) => whole.format(i))
  const number = (n: number) => {
    const far = Math.abs(n)
    return (n !== 0 && (far >= 1e12 || far < 1e-6) ? short : plain).format(n || 0)
  }
  const entry = (text: string) => {
    const [front, part] = text.replace('-', '').split('.')
    return `${text.startsWith('-') ? sign : ''}${whole.format(Number(front))}${part === undefined ? '' : point + [...part].map((digit) => digits[+digit]).join('')}`
  }
  const read = (text: string) => readNumber([...text].map((char) => (digits.includes(char) ? String(digits.indexOf(char)) : char)).join(''), point)
  return { number, entry, read, digits, point }
}

/**
 * A number out of a text that was pasted, with its currency or its unit; or null. `1,5` and `1.5` are the same one, for
 * people paste from pages of other languages: a sign stands for thousands only where three digits follow it (two
 * in India's way), and is `point` in the page's language where it could be both. What is not sure is not a number.
 */
function readNumber(text: string, point: string) {
  const plain = text.trim().replace(/[\u200e\u200f\u061c]/g, '').replaceAll('−', '-').replaceAll('٫', '.').replaceAll('٬', "'")
  // (Up to three letters in front, with a point of their own: `Rs.500`. A single letter behind is another number: `5k`.)
  const found = /^([-+]?)\s*(?:\p{Sc}|\p{L}{1,3}(?:\.|\p{Sc}|(?=[\s-])))?\s*([-+]?)(\d[\d.,'’\s]*|\.\d+)(e[-+]?\d+)?\s*(?:\p{Sc}|\s\p{L}{2,3}\.?)?$/iu.exec(plain)
  if (!found || (found[1] && found[2])) return null
  const body = found[3].trim().replace(/\s/g, ' ').replaceAll('’', "'")
  const signs: string[] = body.match(/[.,' ]/g) ?? []
  const last = signs.at(-1)
  const [front, behind] = last ? [body.slice(0, body.lastIndexOf(last)), body.slice(body.lastIndexOf(last) + 1)] : [body, '']
  const thousands = (part: string, by: string) => part.split(by).every((some, i, all) => (i === 0 ? /^[1-9]\d{0,2}$/.test(some) : i === all.length - 1 ? /^\d{3}$/.test(some) : /^\d{2,3}$/.test(some)))
  const make = (whole: string, rest = '') => Number(`${found[1] || found[2]}${whole || 0}.${rest || 0}${found[4] ?? ''}`)
  if (!last) return make(body)
  // All of them the same sign, and thousands by what follows: unless it is the point of the page's language, standing alone.
  if (signs.every((sign) => sign === last) && thousands(body, last) && !(signs.length === 1 && last === (point === ',' ? ',' : '.'))) return make(body.replaceAll(last, ''))
  const by = signs[0]!
  if (!/[.,]/.test(last) || !/^\d*$/.test(behind) || signs.lastIndexOf(last) !== signs.indexOf(last) || !signs.slice(0, -1).every((sign) => sign === by)) return null
  return signs.length === 1 ? make(front, behind) : thousands(front, by) ? make(front.replaceAll(by, ''), behind) : null
}

/** The number as it is told: as many digits as are seen. */
const told = (n: number) => (Number.isFinite(n) ? Number(n.toPrecision(MOST)) : null)

/** As large as it goes on one line, and never under `least`. A digit is as wide as 0.66 of its height at the most, what stands between them half of that. */
const fits = (text: string, most: number, least = 0): CSSProperties => {
  const wide = [...text].reduce((sum, char) => sum + (/[\p{Nd}\p{L}−-]/u.test(char) ? 0.66 : 0.36), 0)
  return { fontSize: `clamp(${least}px, ${(100 / Math.max(1, wide)).toFixed(2)}cqw, ${most}px)` }
}

export function GlassCalculator({
  value,
  defaultValue,
  onValueChange,
  onResult,
  size = 'md',
  locale: asked,
  disabled = false,
  labels: own,
  className = '',
  onCopy,
  onPaste,
  ref,
  ...rest
}: GlassCalculatorProps) {
  const labels = { ...LABELS, ...own }
  const locale = usePageLocale(asked)
  const write = useMemo(() => writer(locale), [locale])

  const [sum, setSum] = useState<Sum>(() => sumOf(value === undefined ? defaultValue : value))
  const latest = useRef(sum)
  latest.current = sum
  const tell = useAnswers(value, () => told(shownOf(latest.current)), () => value !== undefined && setSum(sumOf(value)))
  /** What a screen reader hears: only what came out. */
  const [said, setSaid] = useState('')

  const show = (n: number) => (Number.isFinite(n) ? write.number(n) : labels.error)
  const line = ({ parts, result }: Sum) => `${parts.map((part) => (typeof part === 'number' ? write.number(part) : ` ${SIGNS[part]} `)).join('')}${result === null ? '' : ' ='}`.trim()

  const take = (next: Sum) => {
    const was = latest.current
    if (next === was) return
    // (Before the next render: two thumbs may be faster.)
    latest.current = next
    setSum(next)
    const [before, now] = [told(shownOf(was)), told(shownOf(next))]
    if (Object.is(before, now)) return
    tell(now)
    onValueChange?.(now)
  }
  const press = (key: string) => {
    const next = pressKey(latest.current, key as SumKey)
    const done = key === '=' && next !== latest.current
    take(next)
    if (key !== '=') return setSaid('')
    if (!done || next.result === null) return
    // (The same result twice is said twice.)
    setSaid((was) => `${show(next.result!)}${was.endsWith('\u00a0') ? '' : '\u00a0'}`)
    const n = told(next.result)
    if (n !== null) onResult?.(n, line({ ...next, result: null }))
  }

  // Enter presses the key that somebody has gone to with the arrows, and is `=` for somebody who types.
  const walks = useRef(false)
  const read = ({ key }: KeyboardEvent) => {
    if (key === 'Enter') return walks.current ? undefined : '='
    if (key === ' ') return undefined
    const digit = write.digits.indexOf(key)
    const typed = digit >= 0 ? String(digit) : /^\d$/.test(key) ? key : TYPED[key]
    if (typed) walks.current = false
    return typed
  }
  const { ref: pad, down, handlers } = usePad({ press, read, runs: ['delete'], leavesFocus: false, off: disabled })

  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current as HTMLDivElement, [])
  // (Text that is marked, or a field of yours in it, is copied and pasted as ever.)
  const isOurs = (event: ClipboardEvent) => !event.defaultPrevented && !disabled && !(event.target instanceof Element && event.target.closest('input,textarea')) && !getSelection()?.toString()

  const s = PAD_SIZES[size]
  const screen = SCREEN[size]
  const large = sum.result === null && sum.entry && !sum.made ? write.entry(sum.entry) : show(shownOf(sum))
  const over = line(sum)
  // A long sum does not fit at 11 px either: its end is seen, where it is written, and it scrolls.
  const paper = useRef<HTMLDivElement>(null)
  const scrolls = useSideFade(paper)
  useLayoutEffect(() => {
    if (paper.current) paper.current.scrollLeft = paper.current.scrollWidth
  }, [over])
  const key = (value: SumKey, content: ReactNode, label?: string, variant: 'quiet' | 'bare' | 'solid' = 'quiet', word = false) => (
    <PadKey key={value} value={value} size={size} variant={variant} down={down === value} disabled={disabled} word={word} aria-label={label}>
      {content}
    </PadKey>
  )
  const digit = (n: number) => key(String(n) as SumKey, write.digits[n])
  return (
    <GlassPanel
      role="group"
      aria-label={rest['aria-labelledby'] ? undefined : labels.calculator}
      {...rest}
      ref={root}
      onCopy={(event) => {
        onCopy?.(event)
        const n = told(shownOf(latest.current))
        if (!isOurs(event) || n === null) return
        event.preventDefault()
        // (Without thousands, and with the point of the page's language: 1.234 is another number on a German one.)
        event.clipboardData.setData('text/plain', write.point === ',' ? String(n).replace('.', ',') : String(n))
      }}
      onPaste={(event) => {
        onPaste?.(event)
        if (!isOurs(event)) return
        const n = write.read(event.clipboardData.getData('text/plain'))
        if (n === null) return
        event.preventDefault()
        // (Who pastes writes: Enter is `=` from here on.)
        walks.current = false
        const { parts, result } = latest.current
        take({ ...sumOf(n), parts: result === null ? parts : [] })
      }}
      className={`flex flex-col gap-2 p-2 ${upTo(className, screen.width)} ${/(^|\s)!?rounded-/.test(className) ? '' : s.pane} ${className}`}
    >
      {/* (A sum reads from the left in every language, and stands at the right as on paper.) */}
      <div dir="ltr" className="px-4 pt-3 pb-1">
        <div className="@container flex flex-col items-end tabular-nums">
          <div ref={paper} tabIndex={scrolls ? 0 : undefined} className={`max-w-full overflow-x-auto overflow-y-clip rounded ${NO_BARS} ${FOCUS_INSIDE}`}>
            <div className={`flex h-6 w-max items-center leading-6 whitespace-pre ${QUIET}`} style={fits(over, 15, 11)}>
              {over}
            </div>
          </div>
          <span className="flex max-w-full items-center font-semibold tracking-tight whitespace-pre" style={{ height: screen.line, ...fits(large, screen.number) }}>
            {large}
          </span>
        </div>
      </div>
      <div
        ref={pad}
        dir="ltr"
        className={`grid min-h-0 flex-1 grid-cols-4 gap-2 ${ownHeight(className) ? 'auto-rows-[minmax(0,1fr)]' : s.rows}`}
        {...handlers}
        onPointerDownCapture={() => void (walks.current = false)}
        onKeyDownCapture={({ key }) => {
          if (/^(Arrow|Home|End)/.test(key)) walks.current = true
        }}
        onFocusCapture={({ target, relatedTarget }) => {
          if (!pad.current?.contains(relatedTarget as Node | null) && target.matches(':focus-visible')) walks.current = true
        }}
      >
        {key('delete', <Glyph name="backspace" className={s.icon} />, labels.delete, 'bare')}
        {key('clear', clearsEntry(sum) ? 'C' : 'AC', clearsEntry(sum) ? labels.clear : labels.allClear, 'bare', true)}
        {key('%', '%', labels.percent, 'bare')}
        {key('/', SIGNS['/'], labels.divide)}
        {[7, 8, 9].map(digit)}
        {key('*', SIGNS['*'], labels.times)}
        {[4, 5, 6].map(digit)}
        {key('-', SIGNS['-'], labels.minus)}
        {[1, 2, 3].map(digit)}
        {key('+', SIGNS['+'], labels.plus)}
        {key('sign', '±', labels.sign, 'bare')}
        {digit(0)}
        {key('.', write.point, labels.point)}
        {key('=', '=', labels.equals, 'solid')}
      </div>
      <span role="status" className="sr-only">
        {said}
      </span>
    </GlassPanel>
  )
}

export default GlassCalculator
