'use client'

// GlassPhoneInput — a telephone number from anywhere, in one field of glass.
//
//   ( [ 🇬🇪 +995 ⌄ ]  555 12 34 56        )     the country's code is a button in the field
//   ( [ 🇫🇷 +33 ⌄ ]   6 12 34 56 78       )     the number is grouped as it is written there
//       ⌕ Search
//       🇫🇮 Finland                 +358        the list of countries, found by name or by code
//       🇫🇷 France                   +33  ✓
//
//   <GlassField name="phone">
//     <GlassFieldLabel>Phone</GlassFieldLabel>
//     <GlassPhoneInput defaultCountry="GE" required className="w-full" />
//     <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
//   </GlassField>
//
// Whatever is written or pasted is read as someone writes it: spaces, brackets, the 0 that is dialled
// at home. A number that begins with + (or 00) says its country itself, and the code goes into the
// button. What you get, in `onValueChange` and in the form, is one text without spaces, as E.164 has it:
// `+995555123456`.
//
// It knows how long the numbers of a country are, and no more: a number that is too short or too long is
// not sent with the form, but one of the right length may still belong to nobody. Send it a code
// (GlassOtpInput) where that matters. The countries are in glass-phone-data.ts, their names the browser's own.
//
// UI SDK's Select owns the list (the keys, the search, the focus, ARIA), GlassFieldList draws it, and
// GlassInputGroup is the field. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain
// frosted field and list. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Field, useFieldControl } from '@ui-sdk/react/field'
import { Select, SelectContent, SelectEmpty, SelectGroup, SelectGroupLabel, SelectInput, SelectItem, SelectList, SelectTrigger, type SelectProps } from '@ui-sdk/react/select'
import { matchRanges } from '@ui-sdk/react/text-match'
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ClipboardEvent, type CSSProperties, type FormEvent } from 'react'

import { tellForm } from './controls/shared'
import { useWritten } from './glass-alert'
import { usePageLocale } from './glass-dates'
import { GlassFieldList, type GlassFieldListParts, type GlassFieldListProps, type GlassFieldOption } from './glass-field-list'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, type GlassInputGroupInputProps, type GlassInputGroupProps } from './glass-input-group'
import { Glyph } from './glass-parts'
import { PHONE_COUNTRIES, digitsOf, isWholePhone, phoneCountry, phoneShape, phoneValue, readPhone, tidyPhone, writePhone, type PhoneNumber } from './glass-phone-data'

export type GlassPhoneDetails = {
  /** The ISO code of its country: `GE`. */
  country: string
  /** Whether it is as long as that country's numbers are. */
  complete: boolean
}

export type GlassPhoneInputProps = {
  /** The number as E.164 has it (`+995555123456`), when it is yours to keep. An empty text: none. */
  value?: string
  /** The number at first, when the field keeps it itself. */
  defaultValue?: string
  /** Runs with the number as far as it is written, always with its plus and code, and with its country and whether it is complete. */
  onValueChange?: (value: string, details: GlassPhoneDetails) => void
  /** The country it begins with, by its ISO code. Give the visitor's, if you know it. Default `US`. */
  defaultCountry?: string
  /** Runs with the ISO code of the country when that changes: chosen, or read off the number. */
  onCountryChange?: (country: string) => void
  /** Only these countries, by their ISO codes: the others are not in the list, and a number with another dial code is not sent. Default all. */
  countries?: readonly string[]
  /** The language of the countries' names. Default: the page's (`<html lang>`). */
  locale?: string
  /** What a screen reader says before the country on its button. Default `Country`. */
  countryLabel?: string
  /** The placeholder and the name of the search over the list. Default `Search countries`. */
  searchLabel?: string
  /** What a form without a GlassFieldError says of a number that is too short or too long. Default `Enter a complete phone number.` */
  incompleteLabel?: string
  /** What a screen reader hears as the list is searched: UI SDK's own option. Default its English words (`3 results`). */
  announcement?: SelectProps['announcement']
  /** The number is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** On the glass: its width (`w-80`, `w-full`; 18rem by default) and its corners (`rounded-*`). */
  className?: string
  /** On the native input inside. */
  inputClassName?: string
} & Pick<GlassInputGroupProps, 'size' | 'disabled' | 'shake'> &
  Pick<GlassFieldListProps, 'empty' | 'tempo' | 'surface'> &
  Omit<GlassInputGroupInputProps, 'value' | 'defaultValue' | 'onValueChange' | 'controller' | 'className' | 'name' | 'type' | 'debug'>

/** A country's flag, as an emoji of its two letters. (Windows has none and shows the letters.) */
const flagOf = (code: string) => String.fromCodePoint(...Array.from(code, (letter) => 0x1f1a5 + letter.charCodeAt(0)))
const Flag = ({ code }: { code: string }) => (
  <span aria-hidden className="w-[1.3em] shrink-0 text-center text-[1.25em] leading-none">
    {flagOf(code)}
  </span>
)

/** Every country under its name in a language, in that language's order. Kept: each name is asked for by itself. */
const named = new Map<string, GlassFieldOption[]>()
function countriesIn(locale: string) {
  const had = named.get(locale)
  if (had) return had
  const names = new Intl.DisplayNames(locale, { type: 'region' })
  // (Found by its English name too.)
  const english = new Intl.DisplayNames('en', { type: 'region' })
  const list = PHONE_COUNTRIES.map(({ code, dial }) => ({
    value: code,
    label: names.of(code) ?? code,
    icon: <Flag code={code} />,
    end: <span dir="ltr">+{dial}</span>,
    keywords: [code, dial, english.of(code) ?? code],
  })).sort((a, b) => a.label.localeCompare(b.label, locale))
  named.set(locale, list)
  return list
}

/** What is typed, against a country: its code before a code that only begins so, a name that begins so before one that has it somewhere. */
const found: SelectProps['filter'] = ({ label, keywords }, typed) => {
  const query = typed.trim()
  if (!query || !keywords) return true
  const [code, dial, english] = keywords
  const digits = digitsOf(query)
  if (digits || query === '+') return dial === digits ? 3 : dial.startsWith(digits) ? 2 : 0
  if (code === query.toUpperCase()) return 4
  const [at] = matchRanges(label, query, 'contains')
  return at ? (at.start === 0 ? 3 : 2) : matchRanges(english, query, 'contains').length ? 1 : 0
}

const PARTS: GlassFieldListParts = { Content: SelectContent, List: SelectList, Item: SelectItem, Group: SelectGroup, GroupLabel: SelectGroupLabel, Empty: SelectEmpty }

/** The number, whether its country was chosen by hand, the value it was last read from or gave, and whether nobody has written anything yet. */
type Held = PhoneNumber & { fixed: boolean; value: string; fresh: boolean }

export function GlassPhoneInput({
  value,
  defaultValue = '',
  onValueChange,
  defaultCountry = 'US',
  onCountryChange,
  countries,
  locale: ownLocale,
  countryLabel = 'Country',
  searchLabel = 'Search countries',
  incompleteLabel = 'Enter a complete phone number.',
  announcement,
  empty,
  tempo,
  surface,
  size = 'md',
  disabled = false,
  readOnly = false,
  shake,
  name,
  form,
  placeholder,
  className = '',
  inputClassName = '',
  onInput,
  onPaste,
  onBlur,
  ref,
  ...rest
}: GlassPhoneInputProps) {
  const begin = phoneCountry(defaultCountry)
  /** Two of `countries` may share a dial code with one that is not among them: the number is theirs then. */
  const allowed = (number: PhoneNumber): PhoneNumber => {
    if (!countries || countries.includes(number.country.code)) return number
    const same = countries.find((code) => phoneCountry(code).dial === number.country.dial)
    return same ? { ...number, country: phoneCountry(same) } : number
  }
  const read = (text: string): Held => ({ ...tidyPhone(allowed(readPhone(text, begin))), fixed: false, value: text, fresh: !text })
  const [own, setOwn] = useState(() => read(value ?? defaultValue))
  // A value of yours that is not the one it gave: another number.
  let held = own
  if (value !== undefined && value !== own.value) setOwn((held = read(value)))
  // (Until something is written the country is yours, also when you learn it late.)
  else if (own.fresh) held = { ...own, country: begin }

  const input = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => input.current as HTMLInputElement)
  const sent = useRef<HTMLInputElement>(null)
  const text = writePhone(held)
  const [first] = useState(text)
  // The input keeps its own text, and is told of one that it does not have: a value of yours, a country chosen, a digit that your code refused.
  useLayoutEffect(() => {
    if (input.current && input.current.value !== text) input.current.value = text
  })

  const complete = (number: PhoneNumber) => isWholePhone(number) && (!countries || countries.includes(number.country.code))
  const take = (next: PhoneNumber, fixed: boolean) => {
    const now = phoneValue(next)
    const changed = now !== phoneValue(held)
    setOwn({ ...next, fixed, value: now, fresh: false })
    const country = next.country.code
    if (country !== held.country.code) onCountryChange?.(country)
    if (changed) onValueChange?.(now, { country, complete: complete(next) })
    return changed
  }

  const write = (event: FormEvent<HTMLInputElement>) => {
    const el = event.currentTarget
    const caret = el.selectionStart ?? el.value.length
    let before = el.value.slice(0, caret)
    let after = el.value.slice(caret)
    const { inputType = '' } = event.nativeEvent as InputEvent
    // A space or a bracket was deleted: it comes back by itself, so the digit beyond it goes.
    if (inputType.startsWith('delete') && held.plus === undefined && digitsOf(el.value) === held.digits) {
      if (inputType.endsWith('Forward')) after = after.replace(/\d/, '')
      else before = before.replace(/\d(?=\D*$)/, '')
    }
    const next = allowed(readPhone(before + after, held.country, held.fixed))
    const written = writePhone(next)
    el.value = written
    // The caret stands behind the same digit as before: as many are left after it.
    let at = written.length
    for (let left = digitsOf(after).length; at > 0 && (left > 0 || !/[\d+]/.test(written[at - 1])); at--) if (/\d/.test(written[at - 1])) left--
    if (document.activeElement === el) el.setSelectionRange(at, at)
    take(next, held.fixed && next.country === held.country)
  }
  const paste = (event: ClipboardEvent<HTMLInputElement>) => {
    // (An extension, `x12`, is no part of the number.)
    const [text] = event.clipboardData.getData('text').split(/ext|[x#;,]/i)
    // A whole number takes the place of what is there; a few digits go where the caret is.
    if (event.defaultPrevented || readOnly || (!/^\D*(\+|00)/.test(text) && digitsOf(text).length < 7)) return
    event.preventDefault()
    const el = event.currentTarget
    el.value = text
    el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertFromPaste' }))
  }

  // Too short, too long or from elsewhere: the browser holds the form back.
  const wrong = text !== '' && !complete(held) ? incompleteLabel : ''
  useLayoutEffect(() => {
    const el = input.current
    if (!el || el.validationMessage === wrong) return
    const was = el.validity.customError
    el.setCustomValidity(wrong)
    // (A GlassField has looked already, as the digit was written: it looks again.)
    if (was !== !!wrong) tellForm(el, 'change')
  }, [wrong])

  const reset = useRef(() => {})
  reset.current = () => value === undefined && setOwn(read(defaultValue))
  useEffect(() => {
    const onReset = (event: Event) => {
      if (event.target === sent.current?.form) setTimeout(() => event.defaultPrevented || reset.current())
    }
    document.addEventListener('reset', onReset, true)
    return () => document.removeEventListener('reset', onReset, true)
  }, [])

  // The names are the browser's, which a server may not share: they come once the page is alive.
  const written = useWritten()
  // (`en_US` is what some pages say, and no language to the browser.)
  const locale = usePageLocale(ownLocale).replace('_', '-')
  const all = written ? [] : countriesIn(locale)
  const options = countries ? all.filter((option) => countries.includes(option.value)) : all
  const { code, dial } = held.country
  const abroad = held.plus !== undefined
  const [query, setQuery] = useState('')
  const head = useRef<HTMLDivElement>(null)

  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const icon = { sm: 'text-sm', md: 'text-[15px]', lg: 'text-[17px]' }[size]
  return (
    <Select
      items={options}
      value={abroad ? null : code}
      onValueChange={(chosen) => {
        if (chosen && take(tidyPhone({ country: phoneCountry(chosen), digits: held.digits }), true)) tellForm(sent.current, 'input', 'change')
      }}
      onOpenChange={(open, details) => {
        if (readOnly) return details.cancel()
        // Chosen, the number is what comes next.
        if (!open) return void (details.reason === 'item-press' && setTimeout(() => input.current?.focus({ preventScroll: true })))
        // It opens at the country there is. (UI SDK looks for a list that scrolls, and while it swells out of the field it does not.)
        setTimeout(() => {
          const rows = head.current?.parentElement?.querySelector<HTMLElement>('[role=listbox]')
          const row = rows?.querySelector<HTMLElement>('[aria-selected=true]')
          if (rows && row) rows.scrollTop = row.offsetTop - rows.offsetTop - (rows.clientHeight - row.offsetHeight) / 2
        })
      }}
      onQueryChange={setQuery}
      filter={found}
      announcement={announcement}
      disabled={disabled}
      // (The number is what the form gets, not the country.)
      name=""
    >
      <GlassFieldList
        parts={PARTS}
        query={query}
        empty={empty}
        tempo={tempo}
        surface={surface}
        header={
          <div ref={head} data-glass-item="" style={{ '--glass-i': 0 } as CSSProperties}>
            <div className="flex h-10 items-center gap-2.5 px-3.5">
              <Glyph name="search" className="opacity-60" />
              <SelectInput aria-label={searchLabel} placeholder={searchLabel} autoCorrect="off" className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px]" />
            </div>
            <div aria-hidden className="mx-3.5 mb-1.5 h-px bg-current/10" />
          </div>
        }
      >
        <GlassInputGroup size={size} disabled={disabled} shake={shake} className={className}>
          {/* (A Field of its own: the one around it is about the number.) */}
          <Field disabled={off} render={<span data-slot="input-group-button" className="contents" />}>
            <SelectTrigger aria-label={`${countryLabel}: ${all.find((option) => option.value === code)?.label ?? ''} +${dial}`} disabled={off} render={<GlassInputGroupButton className="gap-1! px-2.5" />}>
              <span dir="ltr" className={`inline-flex items-center gap-1 ${icon}`}>
                {abroad ? <Globe /> : <Flag code={code} />}
                <span className="text-[13px] tabular-nums">+{abroad ? '' : dial}</span>
              </span>
              <Glyph name="chevron-down" className="size-3.5! opacity-60" />
            </SelectTrigger>
          </Field>
          <GlassInputGroupInput
            autoComplete="tel"
            {...rest}
            ref={input}
            type="tel"
            form={form}
            // (A number reads from the left in every language; it stands at the field's start.)
            dir="ltr"
            name=""
            defaultValue={first}
            placeholder={placeholder ?? phoneShape(held.country)}
            disabled={disabled}
            readOnly={readOnly}
            onInput={(event) => {
              onInput?.(event)
              write(event)
            }}
            onPaste={(event) => {
              onPaste?.(event)
              paste(event)
            }}
            onBlur={(event) => {
              onBlur?.(event)
              // (The 0 that is dialled at home has no place after the code.)
              if (!abroad) setOwn({ ...held, ...tidyPhone(held) })
            }}
            className={`tabular-nums rtl:text-right ${inputClassName}`}
          />
          <input ref={sent} type="hidden" name={name ?? field?.name} form={form} value={phoneValue(held)} disabled={off} />
        </GlassInputGroup>
      </GlassFieldList>
    </Select>
  )
}

/** While a code is being written and could be anybody's. */
const Globe = () => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3.5 9h17M3.5 15h17M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" />
  </svg>
)

export default GlassPhoneInput
