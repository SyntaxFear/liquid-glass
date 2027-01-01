'use client'

// GlassMaskedInput — a field for a text that always has the same shape: a number plate, a serial number, a tax number.
//
//   ( AB-12|3 CD         )     mask="@@-### @@": the dash and the space come by themselves
//   ( SN-20|__-____      )     what is still to come stands there, faint
//
//   <GlassField name="plate">
//     <GlassFieldLabel>Number plate</GlassFieldLabel>
//     <GlassMaskedInput mask="@@-###-@@" uppercase required className="w-full" />
//     <GlassFieldError match="customError" />
//   </GlassField>
//
// In a mask `#` is a digit, `@` a letter and `*` either; every other character stands there by itself. Nobody has
// to write those: a text may be written or pasted with them, without them or with others (`ab 123.cd`). With several
// masks the first one that the text fits in is taken, so a short and a long form are one field.
//
// What you get is what was written and not what the mask put in, `AB123CD`, unless you ask for all of it
// (`literals`). A text that has been begun and is not whole is not sent with its form.
//
// A character taken out of the middle is never paid for with others: what can move up does, and where a letter
// would come to stand in the place of a digit its own place is left open, and is the next to be written.
//
// GlassInputGroup is the field; what a mask is and does stands in glass-mask.ts. A telephone number is GlassPhoneInput's,
// a payment card GlassCardInput's, a date GlassDatePicker's: they know more than a shape. Needs @ui-sdk/core and
// @ui-sdk/react. Without WebGL2 it is a plain frosted field. COPY VERBATIM. MIT, see LICENSE.

import { useFieldControl } from '@ui-sdk/react/field'
import { useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'

import { flushSync } from 'react-dom'

import { tellForm, useReset } from './controls/shared'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupText, type GlassInputGroupInputProps, type GlassInputGroupProps } from './glass-input-group'
import { HOLE, charsOf, isWhole, parseMasks, putIn, readKeys, readMask, takeOut, writeMask, type GlassMaskTokens, type Written } from './glass-mask'
import { useAnswers, useLetter } from './glass-parts'

export { maskText, type GlassMaskTokens } from './glass-mask'

export type GlassMaskDetails = {
  /** As it is seen: with what the mask puts in. */
  text: string
  /** Whether every place of the mask is filled. */
  complete: boolean
}

export type GlassMaskedInputProps = {
  /** Its shape: `#` is a digit, `@` a letter, `*` either, and everything else stands there as it is (`@@-###`). After a backslash one of the three is itself. Several, from short to long, where the text may have more than one shape. */
  mask: string | readonly string[]
  /** Characters of your own in the mask, each with what may stand in its place: `{ h: /[0-9a-f]/i }`. */
  tokens?: GlassMaskTokens
  /** Letters are written as capitals. Default false. */
  uppercase?: boolean
  /** `value`, what you are told and what a form sends are the text as it is seen, with what the mask puts in. Default false: only what was written. */
  literals?: boolean
  /** The text, when it is yours to keep. An empty one: none. It is put into the mask, whole or as far as it goes. */
  value?: string
  /** The text at first, when the field keeps it itself. */
  defaultValue?: string
  /** Runs with every change, with the text as it is seen and whether it is whole. An open place in the middle is a `_`. */
  onValueChange?: (value: string, details: GlassMaskDetails) => void
  /** What stands in it while it is empty. As long as the mask (`MM/YYYY`), what is left of it stays while one writes. Default an example of the mask, `AA-000`, whose places are then open ones, `AB-1__`. */
  placeholder?: string
  /** What a form without words of its own (a GlassFieldError's) says of a text that is not whole. Default `This is not complete.` */
  incompleteLabel?: string
  /** Inside the glass, before the text: an icon, or a word. Not part of the value. */
  start?: ReactNode
  /** Inside the glass, after the text. */
  end?: ReactNode
  /** The text is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** On the glass: its width (`w-80`, `w-full`; 18rem by default) and its corners (`rounded-*`). */
  className?: string
  /** On the native input inside. */
  inputClassName?: string
} & Pick<GlassInputGroupProps, 'size' | 'disabled' | 'shake' | 'material' | 'surface'> &
  Omit<GlassInputGroupInputProps, 'value' | 'defaultValue' | 'onValueChange' | 'controller' | 'className' | 'name' | 'type' | 'placeholder' | 'maxLength' | 'debug'>

/** `ahead`: the mask's own characters after the last one written are seen, because one of them was written. */
type Held = Written & { ahead: boolean }

export function GlassMaskedInput({
  mask,
  tokens,
  uppercase = false,
  literals = false,
  value: given,
  defaultValue = '',
  onValueChange,
  placeholder,
  incompleteLabel = 'This is not complete.',
  start,
  end,
  size = 'md',
  disabled = false,
  readOnly = false,
  shake,
  material,
  surface,
  name,
  form,
  className = '',
  inputClassName = '',
  onInput,
  onCompositionStart,
  onCompositionEnd,
  ref,
  ...rest
}: GlassMaskedInputProps) {
  // (By what they say: a list or an object that you write in place is another one on every render.)
  const says = JSON.stringify([mask, Object.entries(tokens ?? {}).map(([token, takes]) => [token, String(takes)]), uppercase])
  const masks = useMemo(() => parseMasks(mask, tokens, uppercase), [says])

  // (`null`, as a server says that there is none, is an empty one.)
  const value = given === null ? '' : given
  const read = (text: string): Held => ({ ...readMask(masks, String(text), !literals, uppercase, true), ahead: false })
  const [own, setOwn] = useState(() => read(value ?? defaultValue))
  // Another mask: the same text in that one. (What has no place in it is only forgotten once somebody writes.)
  const held = masks.includes(own.mask) ? own : { ...own, ...readMask(masks, own.chars.join(''), true, uppercase, true) }
  const outOf = (one: Written) => (literals ? writeMask(one).text : one.chars.join(''))
  const latest = useRef(held)
  latest.current = held
  const tell = useAnswers(value, () => outOf(latest.current), () => value !== undefined && setOwn(read(value)))

  const input = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => input.current as HTMLInputElement, [])
  const { text } = writeMask(held, held.ahead)
  const [first] = useState(text)
  // The input keeps its own text, and is told of one that it does not have: a value of yours, a character that your code refused.
  const composing = useRef(false)
  /** Where the caret was before the browser wrote what it is about to tell of. */
  const stood = useRef<number | null>(null)
  /** The keys since the field was empty, while they were all written at its end; else null. */
  const keys = useRef<string | null>(null)
  /** The text before the last change, and where the caret was in it. */
  const prior = useRef({ text: '', caret: 0 })
  useEffect(() => {
    const el = input.current
    const note = () => void (composing.current || (stood.current = el?.selectionStart ?? null))
    // (The browser's own event: React's is another.)
    el?.addEventListener('beforeinput', note)
    return () => el?.removeEventListener('beforeinput', note)
  }, [])
  const letter = useLetter(input)
  useLayoutEffect(() => {
    const el = input.current
    if (!el || el.value === text || composing.current || letter.current) return
    // (The caret stays where it was. In a text that comes back, because your code refused the next one, it is where it was in that.)
    const caret = text === prior.current.text ? prior.current.caret : el.selectionStart === el.value.length ? text.length : (el.selectionStart ?? 0)
    keys.current = null
    el.value = text
    if (el.ownerDocument.activeElement === el) el.setSelectionRange(caret, caret)
  })

  const write = (event: FormEvent<HTMLInputElement>) => {
    const { isComposing, inputType = '' } = event.nativeEvent as InputEvent
    if (isComposing || composing.current) return
    letter.current = false
    const el = event.currentTarget
    const had = latest.current
    const was = writeMask(had, had.ahead)
    const before = was.text
    // (Nothing to give back: it is no Backspace.)
    if (inputType === 'historyRedo' && el.value === before) return
    const caret = el.selectionStart ?? el.value.length
    // What the browser has changed: what stood between `begin` and `end` is `written` now. (With no word of it before, somebody has put in a whole text: a browser that fills in a form, a script.)
    const most = stood.current ?? 0
    stood.current = null
    prior.current = { text: before, caret: most }
    let typed = before ? keys.current : ''
    keys.current = null
    let after = el.value.length - caret
    if (after > before.length || !before.endsWith(el.value.slice(caret))) after = 0
    const end = before.length - after
    const now = el.value.slice(0, el.value.length - after)
    let begin = 0
    while (begin < Math.min(most, end, now.length) && before[begin] === now[begin]) begin++
    const written = now.slice(begin)
    let from = was.at.filter((at) => at < begin).length
    let to = was.at.filter((at) => at < end).length
    // (Written over all that was there: it begins anew, as in an empty field.)
    if (written && !begin && !after) typed = ''
    const forward = inputType.endsWith('Forward')

    let next: Held
    let at: number
    if (begin === 0 && after === 0 && written.length > 1) {
      // All of it is new: a paste, or the browser fills it in. It may have the mask's own characters in it.
      const { lost: _, ...whole } = readMask(masks, written, false, uppercase)
      next = { ...whole, ahead: false }
      at = next.chars.length
    } else {
      const deletes = !written
      if (deletes && from === to && !had.ahead) {
        // Only what the mask puts in was deleted: that comes back by itself, so the character beyond it goes.
        if (forward) to = Math.min(had.chars.length, to + 1)
        else from = Math.max(0, from - 1)
      }
      let one = takeOut(masks, had, from, to)
      at = forward && one.chars[from] === HOLE ? to : from
      // (Written right behind open places, as Delete leaves the caret: it goes into the first of them, and not over what comes next.)
      if (written && from === to) {
        let open = at
        while (one.chars[open - 1] === HOLE) open--
        const [char] = charsOf(written, uppercase)
        if (open < at && char && one.mask.slots[open](char)) at = open
      }
      let ahead = false
      if (deletes && typed !== null) typed = after === 0 && to - from === 1 ? typed.replace(/[\p{L}\p{Nd}][^\p{L}\p{Nd}]*$/u, '') : null
      for (const char of charsOf(written, uppercase)) {
        if (at < one.chars.length) typed = null
        let put = typed === null ? undefined : readKeys(masks, typed + char, uppercase)
        const placed = put ? null : char === HOLE ? null : putIn(masks, one, at, char)
        if (typed !== null && !put && !placed && one.chars.length === one.mask.slots.length) put = readKeys(masks, typed + char, uppercase, true)
        if (put) {
          // (Nothing went in: it is one of the mask's own, and seen.)
          ahead = put.chars.length <= one.chars.length && (ahead || had.ahead || !put.chars.length || one.mask.fixed[one.chars.length].includes(char))
          one = put
          at = one.chars.length
          typed += char
          continue
        }
        if (placed) {
          one = placed
          at++
          ahead = false
          if (typed !== null) typed += char
        } else if (at === one.chars.length && at < one.mask.slots.length && one.mask.fixed[at].toLowerCase().includes(char.toLowerCase())) {
          ahead = true
          if (typed !== null) typed += char
        }
        // (The mask's own characters are written after all of them have come: they are still there.)
        else ahead ||= had.ahead && from === to && at === one.chars.length && at === from
      }
      next = { ...one, ahead }
      keys.current = typed
    }

    const shown = writeMask(next, next.ahead)
    el.value = shown.text
    // The caret stands after what was written, or where something went.
    const place = shown.text === before && written ? begin : at >= next.chars.length ? shown.text.length : inputType.startsWith('delete') && !forward ? (at ? shown.at[at - 1] + 1 : 0) : written && at ? shown.at[at - 1] + 1 : shown.at[at]
    if (el.ownerDocument.activeElement === el) el.setSelectionRange(place, place)
    latest.current = next
    // (Written at once: your handler may send the form.)
    flushSync(() => setOwn(next))
    const say = outOf(next)
    if (say === outOf(had)) return
    tell(say)
    onValueChange?.(say, { text: writeMask(next).text, complete: isWhole(next) })
  }

  // Begun and not whole, if only with what the mask begins with: the browser holds the form back.
  const wrong = text !== '' && !isWhole(held) ? incompleteLabel : ''
  useLayoutEffect(() => {
    const el = input.current
    // (Not by its `validationMessage`: that of a field that is off is empty.)
    if (!el) return
    const was = el.validity.customError
    el.setCustomValidity(wrong)
    // (A GlassField has looked already, as the character was written: it looks again.)
    if (was !== !!wrong) tellForm(el, 'change')
  }, [wrong])

  const root = useRef<HTMLSpanElement>(null)
  useReset(root, () => setOwn(read(value ?? defaultValue)))

  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  // (Once something is written its places are open ones: zeros after it would be read as part of it.)
  const hint = placeholder ?? held.mask.open
  // (While an input method writes, its letters are in the field and not in here.)
  const [writes, setWrites] = useState(false)
  // (Only where the text begins at the field's start.)
  const aside = /(^|\s)!?text-(center|right|end)(?!\S)/.test(inputClassName)
  const left = text && !writes && !aside && hint.length === held.mask.open.length ? hint.slice(text.length) : ''
  return (
    <GlassInputGroup size={size} disabled={disabled} shake={shake} material={material} surface={surface} className={className}>
      {start && <GlassInputGroupText>{start}</GlassInputGroupText>}
      {/* (A text of a shape reads from the left in every language; it stands at the field's start. The input is one line tall, so that what is left of the hint lies on its line.) */}
      <span ref={root} dir="ltr" className="relative flex h-full min-w-0 flex-1 items-center tabular-nums">
        <GlassInputGroupInput
          inputMode={masks.every((one) => one.digits) ? 'numeric' : 'text'}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize={uppercase ? 'characters' : 'none'}
          spellCheck={false}
          {...rest}
          ref={input}
          type="text"
          form={form}
          name=""
          defaultValue={first}
          placeholder={placeholder ?? held.mask.shape}
          disabled={disabled}
          readOnly={readOnly}
          onInput={(event) => {
            onInput?.(event)
            write(event)
          }}
          onCompositionStart={(event) => {
            onCompositionStart?.(event)
            stood.current = event.currentTarget.selectionStart
            composing.current = true
            setWrites(true)
          }}
          onCompositionEnd={(event) => {
            onCompositionEnd?.(event)
            composing.current = false
            setWrites(false)
            write(event)
          }}
          className={`h-[1lh]! w-full rtl:text-right ${inputClassName}`}
        />
        {left && (
          <span aria-hidden className={`pointer-events-none absolute inset-0 flex items-center overflow-clip bg-transparent! whitespace-pre select-none rtl:hidden ${inputClassName}`}>
            <span className={`invisible ${/(^|\s)!?font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)(?!\S)/.test(inputClassName) ? '' : 'font-medium'}`}>{text}</span>
            {/* (Open places next to each other are not to look like one line.) */}
            <span className={`font-normal text-current/50 ${placeholder === undefined ? 'tracking-[0.12em]' : ''}`}>{left}</span>
          </span>
        )}
      </span>
      {end && <GlassInputGroupText>{end}</GlassInputGroupText>}
      <input type="hidden" name={name ?? field?.name} form={form} value={outOf(held)} disabled={off} />
    </GlassInputGroup>
  )
}

export default GlassMaskedInput
