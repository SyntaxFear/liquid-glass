'use client'

// GlassNumberKeypad — the ten digits as keys, for a thumb: a PIN, an amount, a number to call.
//
//   [ 1 ] [ 2 ] [ 3 ]
//   [ 4 ] [ 5 ] [ 6 ]      the keys lie on one pane; what is written stands where you show it
//   [ 7 ] [ 8 ] [ 9 ]
//   [ . ] [ 0 ]   ⌫        held, the last one runs back
//
//   <GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} />
//   <GlassNumberKeypad type="decimal" value={amount} onValueChange={setAmount} />
//
// It writes a text and shows none of it itself: put it in a GlassOtpInput, a GlassNumberTicker or words of your
// own. With the focus on it a real keyboard writes too, and its keys go down as they do there. In a form it is
// a control of its own (`name`, `required`). The digits are those of the page's language, and what you get is
// always 0 to 9 and a point.
//
// The pane is GlassPanel's, how the keys are pressed stands in glass-keys.tsx. A number that is typed in a
// field is GlassNumberInput's, sums are GlassCalculator's. Needs @ui-sdk/core and @ui-sdk/react.
// COPY VERBATIM. MIT, see LICENSE.

import { useFieldControl } from '@ui-sdk/react/field'
import { useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

import { tellForm, useReset } from './controls/shared'
import { usePageLocale } from './glass-dates'
import { PAD_SIZES, PadKey, usePad, type PadSize } from './glass-keys'
import { GlassPanel, type GlassPanelProps } from './glass-panel'
import { Glyph, QUIET, ownHeight, upTo, useAnswers } from './glass-parts'

export type GlassNumberKeypadSize = PadSize
export type GlassNumberKeypadType = 'digits' | 'decimal' | 'phone'
export type GlassNumberKeypadLabels = {
  /** The pad, where no Field names it. */
  pad: string
  delete: string
  decimal: string
  plus: string
}
const LABELS: GlassNumberKeypadLabels = { pad: 'Number keypad', delete: 'Delete', decimal: 'Decimal point', plus: 'Plus' }

export type GlassNumberKeypadProps = {
  /** What is written, when it is yours to keep: 0 to 9, a point and a plus, whatever the language. An empty one: none. */
  value?: string
  /** What is written at first, when the pad keeps it itself. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** `digits`: nothing else, and a zero in front stays. `decimal`: an amount, with a point. `phone`: with a plus in front. Default `digits`. */
  type?: GlassNumberKeypadType
  /** So many digits may be written; in an amount, before the point. */
  maxLength?: number
  /** `decimal`: so many after the point. Default 2. */
  places?: number
  /** The last digit was pressed, and there are `maxLength` of them. Not for an amount. */
  onComplete?: (value: string) => void
  /** The letters under the digits, as on a telephone. Default false. */
  letters?: boolean
  /** Something of yours in the corner at the bottom left, where a pad for digits has no key: a way out, a sign-in without the digits. */
  corner?: ReactNode
  /** The keys are 40, 48 or 64 px tall. Default `md`. */
  size?: GlassNumberKeypadSize
  /** The language of the digits and the point. Default: the page's. */
  locale?: string
  name?: string
  form?: string
  /** The form is not sent while nothing is written. Default false. */
  required?: boolean
  disabled?: boolean
  /** The pad's own words. */
  labels?: Partial<GlassNumberKeypadLabels>
} & Omit<GlassPanelProps, 'children' | 'defaultValue' | 'onChange'>

const ROWS = ['1', '2', '3', '4', '5', '6', '7', '8', '9']
const LETTERS: Record<string, string> = { 2: 'ABC', 3: 'DEF', 4: 'GHI', 5: 'JKL', 6: 'MNO', 7: 'PQRS', 8: 'TUV', 9: 'WXYZ' }
const DELETE = 'Backspace'
/** Its corners run round those of the keys: half a key and the room around it. */
const PANE: Record<PadSize, { width: string; corners: string }> = {
  sm: { width: 'w-56', corners: 'rounded-[28px]' },
  md: { width: 'w-72', corners: 'rounded-[32px]' },
  lg: { width: 'w-80', corners: 'rounded-[40px]' },
}

/** `text` with `key` after it; the same text where that key has no place. */
function write(text: string, key: string, type: GlassNumberKeypadType, most: number, places: number) {
  if (key === DELETE) return text.slice(0, -1)
  if (key === '+') return type === 'phone' && !text ? '+' : text
  const [whole, part] = text.split('.')
  if (key === '.') return type === 'decimal' && part === undefined && places > 0 ? `${whole || '0'}.` : text
  if (type !== 'decimal') return whole.replace('+', '').length < most ? text + key : text
  if (part !== undefined) return part.length < places ? text + key : text
  // (An amount has no zero in front.)
  if (whole === '0') return key
  return whole.length < most ? text + key : text
}

export function GlassNumberKeypad({
  value: given,
  defaultValue = '',
  onValueChange,
  type = 'digits',
  maxLength = Infinity,
  places = 2,
  onComplete,
  letters = false,
  corner,
  size = 'md',
  locale: asked,
  name,
  form,
  required = false,
  disabled = false,
  labels: own,
  className = '',
  ref,
  id,
  ...rest
}: GlassNumberKeypadProps) {
  const labels = { ...LABELS, ...own }
  const locale = usePageLocale(asked)
  const { digits, point } = useMemo(() => {
    const digit = new Intl.NumberFormat(locale, { useGrouping: false })
    return { digits: Array.from({ length: 10 }, (_, i) => digit.format(i)), point: new Intl.NumberFormat(locale).formatToParts(1.1).find((part) => part.type === 'decimal')?.value ?? '.' }
  }, [locale])

  // (`null`, as a server says that there is none, is an empty one.)
  const value = given === null ? '' : given === undefined ? undefined : String(given)
  const [text, setText] = useState(value ?? defaultValue ?? '')
  const latest = useRef(text)
  latest.current = text
  const tell = useAnswers(value, () => latest.current, () => value !== undefined && setText(value))

  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const sent = useRef<HTMLInputElement>(null)
  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current as HTMLDivElement, [])
  // (An amount that ends in its point is one without it.)
  const posts = text.replace(/\.$/, '')
  const fill = () => {
    if (sent.current) sent.current.value = posts
  }
  useLayoutEffect(fill, [posts])
  const [first] = useState(text)
  useReset(root, () => {
    // (The browser has put its own text back into the input: it says again what is written.)
    fill()
    setText(value ?? first)
  })

  const set = (next: string) => {
    if (next === latest.current) return false
    // (Before the next render: two thumbs may be faster.)
    latest.current = next
    setText(next)
    tell(next)
    onValueChange?.(next)
    setTimeout(() => latest.current === next && tellForm(sent.current, 'input', 'change'))
    return true
  }
  const press = (key: string) => {
    const next = write(latest.current, key, type, maxLength, places)
    if (set(next) && key !== DELETE && type !== 'decimal' && next.replace('+', '').length === maxLength) onComplete?.(next)
  }
  const read = ({ key }: KeyboardEvent) => {
    if (key === DELETE || key === 'Delete') return DELETE
    if (type === 'phone' && key === '+') return '+'
    if (type === 'decimal' && ['.', ',', '٫', 'Decimal'].includes(key)) return '.'
    if (key.length > 1) return undefined
    const digit = digits.indexOf(key)
    return digit >= 0 ? String(digit) : /^[0-9]$/.test(key) ? key : undefined
  }
  const { ref: pad, down, handlers } = usePad({ press, read, runs: [DELETE], off })

  const s = PAD_SIZES[size]
  const key = (value: string, content: ReactNode, label?: string, bare = false) => (
    <PadKey
      key={value}
      value={value}
      size={size}
      variant={bare ? 'bare' : 'quiet'}
      down={down === value}
      disabled={off}
      off={!off && write(text, value, type, maxLength, places) === text && !(value === '0' && text === '0')}
      aria-label={label}
    >
      {content}
    </PadKey>
  )
  const digit = (n: string) =>
    key(
      n,
      letters ? (
        <span className="grid justify-items-center leading-none">
          {digits[+n]}
          <span aria-hidden className={`mt-0.5 h-3 text-xs leading-3 font-medium ${QUIET}`}>
            {LETTERS[n]}
          </span>
        </span>
      ) : (
        digits[+n]
      ),
    )

  // (An id of its own: the Field's is on the input a form reads, and its label leads there.)
  const made = useId()
  const props: Record<string, unknown> = field ? field.props({ id: id ?? made, ...rest }) : { id, ...rest }
  return (
    <GlassPanel
      role="group"
      aria-label={props['aria-labelledby'] ? undefined : labels.pad}
      {...props}
      ref={root}
      className={`flex flex-col p-2 ${upTo(className, PANE[size].width)} ${/(^|\s)!?rounded-/.test(className) ? '' : PANE[size].corners} ${className}`}
    >
      {/* What a form reads and checks, and where the browser points if nothing is written. */}
      <input
        ref={sent}
        id={(field?.props({}) as { id?: string } | undefined)?.id}
        name={name ?? field?.name}
        form={form}
        required={required}
        disabled={off}
        defaultValue={posts}
        autoComplete="off"
        inputMode="none"
        aria-hidden
        tabIndex={-1}
        onFocus={() => pad.current?.querySelector<HTMLElement>('[data-glass-key]')?.focus()}
        className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
      />
      {/* (A keypad reads from the left in every language.) */}
      <div ref={pad} dir="ltr" className={`grid min-h-0 flex-1 grid-cols-3 gap-2 ${ownHeight(className) ? 'auto-rows-[minmax(0,1fr)]' : s.rows}`} {...handlers}>
        {ROWS.map(digit)}
        {type === 'decimal' && places > 0 ? key('.', point, labels.decimal, true) : type === 'phone' ? key('+', '+', labels.plus, true) : <div className="grid min-w-0 place-items-center">{corner}</div>}
        {digit('0')}
        {key(DELETE, <Glyph name="backspace" className={s.icon} />, labels.delete, true)}
      </div>
    </GlassPanel>
  )
}

export default GlassNumberKeypad
