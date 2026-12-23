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

import { useImperativeHandle, useMemo, useRef, useState, type ClipboardEvent, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'

import { usePageLocale } from './glass-dates'
import { PAD_SIZES, PadKey, usePad, type PadSize } from './glass-keys'
import { GlassPanel, type GlassPanelProps } from './glass-panel'
import { Glyph, QUIET, ownHeight, upTo, useAnswers } from './glass-parts'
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
  const sign = parts.find((part) => part.type === 'minusSign')?.value ?? '-'
  const point = parts.find((part) => part.type === 'decimal')?.value ?? '.'
  const digits = Array.from({ length: 10 }, (_, i) => whole.format(i))
  const group = whole.formatToParts(1234567).find((part) => part.type === 'group')?.value ?? ''
  const number = (n: number) => {
    const far = Math.abs(n)
    return (n !== 0 && (far >= 1e12 || far < 1e-6) ? short : plain).format(n || 0)
  }
  const entry = (text: string) => {
    const [front, part] = text.replace('-', '').split('.')
    return `${text.startsWith('-') ? sign : ''}${whole.format(Number(front))}${part === undefined ? '' : point + [...part].map((digit) => digits[+digit]).join('')}`
  }
  /** A number out of a text that was pasted, or null. */
  const read = (text: string) => {
    const said = [...text.trim()].map((char) => (digits.includes(char) ? String(digits.indexOf(char)) : char)).join('').replace(/[\s\u200e\u200f\u061c]/g, '').replace(/[−–]/, '-')
    const tidy = (group.trim() ? said.replaceAll(group, '') : said).replace(point, '.').replace(/^[^\d.-]+|[^\d]+$/g, '')
    return /^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(tidy) ? Number(tidy) : null
  }
  return { number, entry, read, digits, point }
}

/** The number as it is told: as many digits as are seen. */
const told = (n: number) => (Number.isFinite(n) ? Number(n.toPrecision(MOST)) : null)

/** As large as it goes on one line, and never cut. A digit is as wide as 0.66 of its height at the most, what stands between them half of that. */
const fits = (text: string, most: number): CSSProperties => {
  const wide = [...text].reduce((sum, char) => sum + (/[\p{Nd}\p{L}−-]/u.test(char) ? 0.66 : 0.36), 0)
  return { fontSize: `min(${most}px, ${(100 / Math.max(1, wide)).toFixed(2)}cqw)` }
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
  const { ref: pad, down, handlers } = usePad({ press, read, runs: ['delete'], off: disabled })

  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current as HTMLDivElement, [])
  // (Text that is marked, or a field of yours in it, is copied and pasted as ever.)
  const isOurs = (event: ClipboardEvent) => !event.defaultPrevented && !disabled && !(event.target instanceof Element && event.target.closest('input,textarea')) && !getSelection()?.toString()

  const s = PAD_SIZES[size]
  const screen = SCREEN[size]
  const large = sum.result === null && sum.entry && !sum.made ? write.entry(sum.entry) : show(shownOf(sum))
  const over = line(sum)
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
        event.clipboardData.setData('text/plain', String(n))
      }}
      onPaste={(event) => {
        onPaste?.(event)
        if (!isOurs(event)) return
        const n = write.read(event.clipboardData.getData('text/plain'))
        if (n === null) return
        event.preventDefault()
        const { parts, result } = latest.current
        take({ ...sumOf(n), parts: result === null ? parts : [] })
      }}
      className={`flex flex-col gap-2 p-2 ${upTo(className, screen.width)} ${/(^|\s)!?rounded-/.test(className) ? '' : s.pane} ${className}`}
    >
      {/* (A sum reads from the left in every language, and stands at the right as on paper.) */}
      <div dir="ltr" className="px-4 pt-3 pb-1">
        <div className="@container flex flex-col items-end tabular-nums">
          <span className={`flex h-6 max-w-full items-center leading-6 whitespace-pre ${QUIET}`} style={fits(over, 15)}>
            {over}
          </span>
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
