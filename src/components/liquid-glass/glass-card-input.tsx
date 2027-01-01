'use client'

// GlassCardInput — a payment card in one field of glass: its number, the date it ends and its security code.
//
//   ( ▭  4242 4242 4242 4242   Visa │ 12 / 28 │ 123 )     where there is room, one line
//
//   ( ▭  4242 4242 4242 4242        Visa )
//   ( 12 / 28            │  123          )                two on a phone
//
//   <GlassField name="card">
//     <GlassFieldLabel>Card</GlassFieldLabel>
//     <GlassCardInput required className="w-full" onValueChange={(card, { complete }) => setReady(complete)} />
//     <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
//     <GlassFieldError match="customError" />
//   </GlassField>
//
// The number is grouped as it stands on its card, and says by its first digits whose it is. A part that is whole
// takes the caret on to the next, and Backspace in an empty one takes it back. Whatever is pasted or filled in by
// the browser is read as someone writes it: `4242-4242…`, `12/2028`, `2028-12`.
//
// It checks that a card is written right (the number's length and last digit, a date that is not past, the
// code's length), never that there is such a card, and it sends nothing anywhere. READ THIS: whoever takes card
// numbers on a server of their own answers for them (PCI DSS). Hand what `onValueChange` gives to your payment
// provider's own code in the browser. A form sends none of it unless you give the input a `name`.
//
// GlassInputGroup is the field; the numbers it knows are in glass-card-number.ts. Needs @ui-sdk/core and
// @ui-sdk/react. Without WebGL2 it is a plain frosted field. COPY VERBATIM. MIT, see LICENSE.

import { Field, useFieldControl } from '@ui-sdk/react/field'
import { useId, useImperativeHandle, useLayoutEffect, useRef, useState, type ClipboardEvent, type FocusEvent, type FormEvent, type HTMLAttributes, type KeyboardEvent, type ReactNode, type Ref } from 'react'

import { tellForm, useReset } from './controls/shared'
import { CARD_BRANDS, cardBrand, cardDigits, cardExpiryProblem, isCardCode, isCardNumber, isUsualLength, readCardExpiry, readCardNumber, writeCardExpiry, writeCardNumber, type GlassCardBrand, type GlassCardValue } from './glass-card-number'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupSeparator, GlassInputGroupText, type GlassInputGroupProps } from './glass-input-group'
import { LINE, TONE, noContent, ownWidth, useAnswers, useLetter } from './glass-parts'

export type { GlassCardBrand, GlassCardValue } from './glass-card-number'

export type GlassCardDetails = {
  /** Whose card it is, or `null` while its first digits do not say. */
  brand: GlassCardBrand | null
  /** Whether all three parts are written right. */
  complete: boolean
}

const LABELS = {
  /** The parts, for a screen reader. */
  number: 'Card number',
  expiry: 'Expiry date',
  cvc: 'Security code',
  /** What stands in them while they are empty. */
  numberHint: '1234 1234 1234 1234',
  expiryHint: 'MM / YY',
  cvcHint: 'CVC',
  /** What is wrong, in a GlassFieldError without words of its own, or by the browser. */
  wrongNumber: 'Check the card number.',
  wrongBrand: 'This kind of card is not accepted.',
  wrongExpiry: 'Enter the month and the year on the card.',
  past: 'This card has expired.',
  wrongCvc: 'Enter the security code of the card.',
}
export type GlassCardLabels = typeof LABELS

type Part = keyof GlassCardValue
const PARTS: Part[] = ['number', 'expiry', 'cvc']
const EMPTY: GlassCardValue = { number: '', expiry: '', cvc: '' }

export type GlassCardInputProps = {
  /** The card as far as it is written, when it is yours to keep: the digits of `number`, `expiry` as `MM/YY`, the digits of `cvc`. `null` empties it. */
  value?: Partial<GlassCardValue> | null
  /** What it begins with, when the field keeps it itself. */
  defaultValue?: Partial<GlassCardValue>
  /** Runs with every change, with whose card it is and whether all of it is written right. */
  onValueChange?: (value: GlassCardValue, details: GlassCardDetails) => void
  /** Only cards of these brands: any other counts as wrong. Default all. */
  brands?: readonly GlassCardBrand[]
  /** Your own pictures for brands, in place of their names. */
  marks?: Partial<Record<GlassCardBrand, ReactNode>>
  /** Its words, in the page's language. */
  labels?: Partial<GlassCardLabels>
  /** 32, 40 or 48 px a line, as Input. Default `md`. */
  size?: GlassInputGroupProps['size']
  /** With it a form sends `name-number`, `name-expiry` and `name-cvc`. (A GlassField's `name` does not do it: raw card numbers are sent nowhere by accident.) */
  name?: string
  form?: string
  required?: boolean
  readOnly?: boolean
  autoFocus?: boolean
  /** On the glass: its width (`w-full`; 28rem by default) and its corners (`rounded-*`). */
  className?: string
  /** The native input of the number. */
  ref?: Ref<HTMLInputElement>
} & Pick<GlassInputGroupProps, 'disabled' | 'shake' | 'surface' | 'material'> &
  Omit<HTMLAttributes<HTMLInputElement>, 'children' | 'defaultValue' | 'className' | 'autoFocus' | 'placeholder'>

/** From here on it is one line: a number of 19 digits, a brand, a date and a code side by side. (Each a literal, for Tailwind.) */
const WIDE = {
  sm: { box: 'w-md', own: '[--glass-own:28rem]', line: '@[25.75rem]:flex-nowrap', first: '@[25.75rem]:basis-0', second: '@[25.75rem]:order-none @[25.75rem]:basis-auto @[25.75rem]:grow-0', rule: '@[25.75rem]:hidden', side: '@[25.75rem]:block', brand: '@[25.75rem]:order-none', expiry: 'w-[4.25rem] flex-none', cvc: '@[25.75rem]:w-11 @[25.75rem]:flex-none', high: 'h-[30px]' },
  md: { box: 'w-md', own: '[--glass-own:28rem]', line: '@[25.75rem]:flex-nowrap', first: '@[25.75rem]:basis-0', second: '@[25.75rem]:order-none @[25.75rem]:basis-auto @[25.75rem]:grow-0', rule: '@[25.75rem]:hidden', side: '@[25.75rem]:block', brand: '@[25.75rem]:order-none', expiry: 'w-17 flex-none sm:w-15', cvc: '@[25.75rem]:w-11 sm:@[25.75rem]:w-10 @[25.75rem]:flex-none', high: 'h-[38px]' },
  lg: { box: 'w-lg', own: '[--glass-own:32rem]', line: '@[29.5rem]:flex-nowrap', first: '@[29.5rem]:basis-0', second: '@[29.5rem]:order-none @[29.5rem]:basis-auto @[29.5rem]:grow-0', rule: '@[29.5rem]:hidden', side: '@[29.5rem]:block', brand: '@[29.5rem]:order-none', expiry: 'w-20 flex-none', cvc: '@[29.5rem]:w-12 @[29.5rem]:flex-none', high: 'h-[46px]' },
}

/** As it is held: only what can be on a card. */
const tidy = (card?: Partial<GlassCardValue> | null): GlassCardValue => {
  const number = readCardNumber(String(card?.number ?? ''))
  return { number, expiry: readCardExpiry(String(card?.expiry ?? '')), cvc: cardDigits(String(card?.cvc ?? '')).slice(0, 4) }
}
const keyOf = (card: GlassCardValue) => PARTS.map((part) => card[part]).join(' ')
const written = (card: GlassCardValue, part: Part) => (part === 'number' ? writeCardNumber(card.number) : part === 'expiry' ? writeCardExpiry(card.expiry) : card.cvc)

export function GlassCardInput({
  value: given,
  defaultValue,
  onValueChange,
  brands,
  marks,
  labels: words,
  size = 'md',
  name,
  form,
  required = false,
  disabled = false,
  readOnly = false,
  autoFocus,
  shake,
  surface,
  material,
  className = '',
  ref,
  onInput,
  onPaste,
  onBlur,
  onKeyDown,
  ...rest
}: GlassCardInputProps) {
  const labels = { ...LABELS, ...words }
  const [first] = useState(() => tidy(given === undefined ? defaultValue : given))
  const [card, setCard] = useState(first)
  const mine = given === undefined ? undefined : tidy(given)
  const latest = useRef({ card, mine })
  latest.current = { card, mine }
  // (Its three texts as one, which is what can be compared.)
  const tell = useAnswers(
    mine && keyOf(mine),
    () => keyOf(latest.current.card),
    () => {
      const { mine } = latest.current
      if (!mine) return
      setCard(mine)
      // (What was shown as wrong may be right in yours.)
      blame([], mine)
    },
  )
  const brand = cardBrand(card.number)
  const inputs = useRef<Partial<Record<Part, HTMLInputElement | null>>>({})
  useImperativeHandle(ref, () => inputs.current.number as HTMLInputElement, [])

  // The inputs keep their own text, and are told of one they do not have: a value of yours, a digit your code refused.
  const root = useRef<HTMLDivElement>(null)
  const letter = useLetter(root)
  useLayoutEffect(() => {
    if (letter.current) return
    for (const part of PARTS) {
      const el = inputs.current[part]
      const text = written(card, part)
      if (el && el.value !== text) el.value = text
    }
  })

  // ── What is wrong ─────────────────────────────────────────────────────────

  const wrongIn = (now: GlassCardValue): Partial<Record<Part, string>> => {
    // (Nothing in it is nothing wrong; `required` is the browser's.)
    if (keyOf(now) === keyOf(EMPTY)) return {}
    const whose = cardBrand(now.number)
    const date = cardExpiryProblem(now.expiry, new Date())
    return {
      ...(brands && whose && !brands.includes(whose) ? { number: labels.wrongBrand } : !isCardNumber(now.number) || (brands && !whose) ? { number: labels.wrongNumber } : {}),
      ...(date ? { expiry: date === 'past' ? labels.past : labels.wrongExpiry } : {}),
      ...(isCardCode(now.cvc, whose) ? {} : { cvc: labels.wrongCvc }),
    }
  }
  const detailsOf = (now: GlassCardValue): GlassCardDetails => ({ brand: cardBrand(now.number), complete: !!now.number && !Object.keys(wrongIn(now)).length })
  // The number's own field carries what is wrong in any of the three: it is the control a GlassField looks at.
  const why = useRef('')
  const whose = useRef('')
  useLayoutEffect(() => {
    const el = inputs.current.number
    const wrong = wrongIn(card)
    const text = wrong.number ?? wrong.expiry ?? wrong.cvc ?? ''
    const same = whose.current === keyOf(card)
    whose.current = keyOf(card)
    if (!el || why.current === text) return
    // (A GlassField has looked already, as the digit was written: it looks again. And so where the card is the same and the words are others.)
    const again = !why.current !== !text || same
    why.current = text
    el.setCustomValidity(text)
    if (again) tellForm(el, 'change')
  })
  /** The parts that are shown as wrong: one that was left so, or that the form was held back for, until it is right. */
  const [red, setRed] = useState<Part[]>([])
  const blame = (which: Part[], now = latest.current.card) => {
    const wrong = wrongIn(now)
    setRed((had) => {
      const next = PARTS.filter((part) => wrong[part] && (had.includes(part) || which.includes(part)))
      return next.join() === had.join() ? had : next
    })
  }

  // ── Writing ───────────────────────────────────────────────────────────────

  const go = (part: Part | undefined, end: boolean) => {
    const el = part && inputs.current[part]
    if (!el) return
    el.focus({ preventScroll: true })
    const at = end ? el.value.length : 0
    el.setSelectionRange(at, at)
  }
  const next = (part: Part) => PARTS[PARTS.indexOf(part) + 1]
  const previous = (part: Part) => PARTS[PARTS.indexOf(part) - 1]

  const write = (part: Part, event: FormEvent<HTMLInputElement>) => {
    const { isComposing, inputType = '' } = event.nativeEvent as InputEvent
    if (isComposing) return
    letter.current = false
    const el = event.currentTarget
    const caret = el.selectionStart ?? el.value.length
    let before = el.value.slice(0, caret)
    let after = el.value.slice(caret)
    const had = latest.current.card
    // A space or the stroke was deleted: it comes back by itself, so the digit beyond it goes.
    if (inputType.startsWith('delete') && cardDigits(el.value) === cardDigits(had[part])) {
      if (inputType.endsWith('Forward')) after = after.replace(/\p{Nd}/u, '')
      else before = before.replace(/\p{Nd}(?=\P{Nd}*$)/u, '')
    }
    // The month is written anew: what is there of it is no whole month (`1` is not January yet), and the year goes with it.
    if (part === 'expiry' && cardDigits(before).length < 2 && /^(delete|insertText)/.test(inputType) && !inputType.endsWith('Forward')) {
      after = ''
      if (inputType.startsWith('delete')) before = cardDigits(before)
    }
    const text = before + after
    const now = { ...had, [part]: part === 'number' ? readCardNumber(text, !inputType.startsWith('insertText')) : part === 'expiry' ? readCardExpiry(text) : cardDigits(text).slice(0, cardBrand(had.number) ? CARD_BRANDS[cardBrand(had.number)!].cvc : 4) }
    const shown = written(now, part)
    el.value = shown
    // The caret stands before the same digits as before.
    let at = shown.length
    for (let left = cardDigits(after).length; at > 0 && left > 0; at--) if (/\d/.test(shown[at - 1])) left--
    const here = el.ownerDocument.activeElement === el
    if (here) el.setSelectionRange(at, at)
    if (keyOf(now) !== keyOf(had)) {
      latest.current.card = now
      setCard(now)
      tell(keyOf(now))
      onValueChange?.(now, detailsOf(now))
    }
    const wrong = wrongIn(now)
    const whole = part === 'number' ? isUsualLength(now.number) : part === 'expiry' ? /^\d\d\/(?!20$)\d\d$/.test(now.expiry) : false
    // (Whole and wrong is said at once, before anybody goes on.)
    blame(whole ? [part] : [], now)
    // (Not as the browser fills it in: that has the caret where it wants it.)
    if (here && whole && !wrong[part] && at === shown.length && /^insert(Text|FromPaste|CompositionText)/.test(inputType) && keyOf(now) !== keyOf(had)) (go(next(part), true), inputs.current[next(part)]?.select())
  }
  const paste = (part: Part, event: ClipboardEvent<HTMLInputElement>) => {
    const text = event.clipboardData.getData('text')
    // A whole number takes the place of what is there, and so does a whole date; a few digits go where the caret is.
    if (event.defaultPrevented || readOnly || (part === 'number' ? cardDigits(text).length < 12 : part === 'expiry' ? cardDigits(text).length < 3 : true)) return
    event.preventDefault()
    const el = event.currentTarget
    el.value = text
    el.setSelectionRange(text.length, text.length)
    el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertFromPaste' }))
  }
  const keys = (part: Part, event: KeyboardEvent<HTMLInputElement>) => {
    const el = event.currentTarget
    if (event.defaultPrevented || event.nativeEvent.isComposing || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey || el.selectionStart !== el.selectionEnd) return
    const { key } = event
    const start = el.selectionStart === 0
    const to = (key === 'Backspace' && !el.value) || (key === 'ArrowLeft' && start) ? previous(part) : key === 'ArrowRight' && el.selectionStart === el.value.length ? next(part) : undefined
    if (!to) return
    event.preventDefault()
    go(to, key !== 'ArrowRight')
  }

  useReset(root, () => {
    // (The browser has emptied the inputs: they say again what is shown, which may be yours to keep.)
    setRed([])
    setCard({ ...(latest.current.mine ?? first) })
  })

  // ── What is drawn ─────────────────────────────────────────────────────────

  const field = useFieldControl()
  const id = useId()
  const wrong = red.length ? wrongIn(card) : {}
  const off = disabled || !!field?.disabled
  const wide = WIDE[size]
  const own = ownWidth(className) || /(^|\s)!?max-w-(?!full)/.test(className) ? '' : !/(^|\s)!?max-w-full/.test(className) ? wide.box : size === 'lg' ? 'w-[min(32rem,100%)]' : 'w-[min(28rem,100%)]'
  const input = (part: Part, look: string) => (
    <GlassInputGroupInput
      {...(part === 'number' ? { ...rest, autoFocus, required } : {})}
      ref={(el: HTMLInputElement | null) => void (inputs.current[part] = el)}
      type="text"
      inputMode="numeric"
      autoComplete={part === 'number' ? 'cc-number' : part === 'expiry' ? 'cc-exp' : 'cc-csc'}
      autoCorrect="off"
      spellCheck={false}
      enterKeyHint={part === 'cvc' ? 'done' : 'next'}
      aria-label={(part === 'number' && rest['aria-label']) || labels[part]}
      aria-invalid={red.includes(part) || undefined}
      aria-describedby={[part === 'number' && rest['aria-describedby'], red.includes(part) && !(part === 'number' && field) && `${id}${part}`].filter(Boolean).join(' ') || undefined}
      placeholder={labels[`${part}Hint`]}
      name=""
      form={form}
      defaultValue={written(first, part)}
      disabled={off}
      readOnly={readOnly}
      onCompositionEnd={(event) => write(part, event)}
      onInput={(event) => {
        if (part === 'number') onInput?.(event)
        write(part, event)
      }}
      onPaste={(event) => {
        if (part === 'number') onPaste?.(event)
        paste(part, event)
      }}
      onKeyDown={(event) => {
        if (part === 'number') onKeyDown?.(event)
        keys(part, event)
      }}
      onBlur={(event: FocusEvent<HTMLInputElement>) => {
        if (part === 'number') onBlur?.(event)
        if (latest.current.card[part]) blame([part])
      }}
      onInvalid={
        part !== 'number'
          ? undefined
          : () => {
              blame(PARTS)
              // (The browser takes the caret to the number, which speaks for all three: it goes on to the one that is wrong.)
              const wrong = wrongIn(latest.current.card)
              const at = PARTS.find((one) => wrong[one])
              if (at && at !== 'number') setTimeout(() => inputs.current.number?.ownerDocument.activeElement === inputs.current.number && go(at, true))
            }
      }
      className={`tabular-nums ${red.includes(part) ? TONE.red.text : ''} ${look}`}
    />
  )
  return (
    <GlassInputGroup size={size} disabled={disabled} shake={shake} surface={surface} material={material} className={`${own} ${noContent(className, wide.own)} ${className}`}>
      {/* (A card reads from the left in every language.) */}
      <div ref={root} data-input-group-lines="" dir="ltr" className="@container w-full min-w-0">
        <div className={`flex flex-wrap items-center gap-x-2 ${wide.line}`}>
          <div className={`flex min-w-0 grow basis-full items-center gap-x-2 ${wide.high} ${wide.first}`}>
            <GlassInputGroupText>
              <CardGlyph />
            </GlassInputGroupText>
            {input('number', '')}
          </div>
          {/* (On two lines the number has its own for itself: the brand stands at the end of the second.) */}
          <GlassInputGroupText aria-live="polite" className={`order-2 text-[13px] ${wide.brand}`}>
            {brand && (marks?.[brand] ?? CARD_BRANDS[brand].name)}
          </GlassInputGroupText>
          <span aria-hidden className={`h-px w-full ${LINE} ${wide.rule}`} />
          {/* (Fields of their own: the one around it is about the card.) */}
          <Field disabled={off} render={<div />} className={`order-1 flex min-w-0 grow basis-0 items-center gap-x-2 ${wide.high} ${wide.second}`}>
            <span className={`hidden ${wide.side}`}>
              <GlassInputGroupSeparator className="block" />
            </span>
            {input('expiry', wide.expiry)}
            <GlassInputGroupSeparator />
            <Field disabled={off} render={<span className="contents" />}>
              {input('cvc', wide.cvc)}
            </Field>
          </Field>
        </div>
        {/* (Why a part is wrong, for whoever hears it. In a GlassField the number's is the Field's own message.) */}
        {red.map((part) => (
          <span key={part} id={`${id}${part}`} hidden>
            {wrong[part]}
          </span>
        ))}
        {!!name && PARTS.map((part) => <input key={part} type="hidden" name={`${name}-${part}`} form={form} value={card[part]} disabled={off} />)}
      </div>
    </GlassInputGroup>
  )
}

/** A card, drawn as the kit's marks are. */
const CardGlyph = () => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 5.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2M3 10h18M6.5 14.5h4" />
  </svg>
)

export default GlassCardInput
