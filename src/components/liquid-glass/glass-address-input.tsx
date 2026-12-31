'use client'

// GlassAddressInput — a postal address: the fields a country has, in that country's order, and the street
// that is found as it is typed.
//
//   Country         ( 🇺🇸  United States            ⌄ )
//   Street address  ( 548 mar▏                      )
//                   ( 548 Market Street              )    your suggestions, under the street;
//                   ( San Francisco, CA 94104        )    one that is chosen fills in the rest
//   Apartment       (                                )
//   City            ( San Francisco                  )
//   State           ( CA         )  ZIP code ( 94104 )    in France: Postal code, City, and no state
//
//   <GlassAddressInput
//     legend="Shipping address"
//     name="shipping" autoComplete="shipping" required
//     loadOptions={(query, signal, country) => findAddresses(query, country, signal)}
//   />
//
// The value is one object: `{ country, line1, line2, city, region, postalCode }`. In a form each part has a
// name of its own (`shipping.city`), and in a GlassForm its own message. The browser can fill it in.
//
// It asks no service: `loadOptions` is yours. Each suggestion brings its `address`, or a function that
// fetches it once it is chosen. Without `loadOptions` the street is a plain field.
//
// The labels are `labels`, one word for each thing a country calls its own way (`state`, `zip`…).
//
// Built of the kit's Field, Country Picker, Input and Combobox, and the list of Field List on UI SDK's
// Autocomplete, whose value is the text itself. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 they are
// plain frosted fields. COPY VERBATIM. MIT, see LICENSE.

import { useAsyncOptions } from '@ui-sdk/react/async-options'
import { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteGroup, AutocompleteGroupLabel, AutocompleteInput, AutocompleteItem, AutocompleteList, createAutocompleteController } from '@ui-sdk/react/autocomplete'
import { useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import { tellForm, useReset } from './controls/shared'
import { GlassCombobox, type GlassComboboxProps } from './glass-combobox'
import { GlassCountryPicker, type GlassCountryOptions } from './glass-country-picker'
import { GlassField, GlassFieldError, GlassFieldFormContext, GlassFieldHint, GlassFieldLabel, GlassFieldset, GlassFieldsetLegend, type GlassFieldsetProps } from './glass-field'
import { GlassFieldList, hasCaret, placeOf, plainName, toItems, type GlassFieldFilter, type GlassFieldListParts, type GlassFieldOption } from './glass-field-list'
import { GlassInput } from './glass-input'
import { GlassInputGroup, GlassInputGroupText, INPUT_TEXT } from './glass-input-group'
import { TypedInput, useAnswers, useGoesAlong } from './glass-parts'
import { GlassSpinner } from './glass-spinner'

export type GlassAddress = {
  /** The country's ISO code of two letters, `null` while there is none. */
  country: string | null
  /** The street and the number. */
  line1: string
  /** The apartment, the floor, the company. */
  line2: string
  city: string
  /** The state, the province, the county: what the country has. */
  region: string
  postalCode: string
}
export type GlassAddressPart = keyof GlassAddress

export type GlassAddressOption = GlassFieldOption & {
  /** What choosing it fills in, or a function that fetches it. Left out, its label is the street and the rest stays. */
  address?: Partial<GlassAddress> | ((signal: AbortSignal) => Promise<Partial<GlassAddress>>)
}

/** The addresses for what is typed, in the country that is chosen; aborted when that changes. */
export type GlassLoadAddresses = (query: string, signal: AbortSignal, country: string | null) => Promise<GlassAddressOption[]>

const LABELS = {
  country: 'Country',
  street: 'Street address',
  apartment: 'Apartment, floor',
  city: 'City',
  town: 'Town or city',
  district: 'District',
  region: 'Region',
  state: 'State',
  province: 'Province',
  county: 'County',
  prefecture: 'Prefecture',
  emirate: 'Emirate',
  department: 'Department',
  governorate: 'Governorate',
  postalCode: 'Postal code',
  zip: 'ZIP code',
  postcode: 'Postcode',
  pin: 'PIN code',
  eircode: 'Eircode',
}
export type GlassAddressLabels = typeof LABELS

/** `ME` is Maine before all that has these letters, and a beginning goes before a middle. */
const foundRegion: GlassFieldFilter = ({ label, keywords = [] }, typed) => {
  const query = plainName(typed), others = keywords.map(plainName), own = placeOf(plainName(label ?? ''), query)
  return plainName(label ?? '') === query ? 6 : !query || (others.includes(query) ? 5 : own ? own + 1 : Math.max(0, ...others.map((one) => placeOf(one, query) - 1)))
}

export type GlassAddressInputProps = {
  /** The address, when it is yours to keep. Parts may be left out; `null` is an empty one. */
  value?: Partial<GlassAddress> | null
  /** The address at first, when the fields keep it themselves: `{ country: 'US' }`. */
  defaultValue?: Partial<GlassAddress> | null
  /** Runs with the whole address on every change, and with the suggestion it came from. */
  onValueChange?: (address: GlassAddress, details: { option?: GlassAddressOption }) => void
  /** Finds addresses for the street as it is typed. */
  loadOptions?: GlassLoadAddresses
  /** From how many letters on it is asked. Default 3. */
  minLength?: number
  /** The regions of a country, where they are to be chosen and not typed: `{ US: [{ value: 'CA', label: 'California' }] }`. */
  regions?: Record<string, GlassFieldOption[]>
  /** The name of the group, over it. Without one say it with `aria-label`. */
  legend?: ReactNode
  /** The parts that a letter there needs have to be filled in. */
  required?: boolean
  readOnly?: boolean
  /** Dimmed and not interactive; the form gets none of it. */
  disabled?: boolean
  /** What the form's names begin with: `shipping` gives `shipping.city`. */
  name?: string
  /** Which of the browser's addresses fills it in: `shipping`, `billing`, `section-gift shipping`. `off`: none. */
  autoComplete?: string
  size?: 'sm' | 'md' | 'lg'
  /** The words over the fields, for other ones or another language. */
  labels?: Partial<GlassAddressLabels>
  /** The quiet word beside a part that may be left empty while others may not. Default `Optional`. */
  optionalLabel?: string
  /** What the street says while it is empty. Default `Start typing the address` with `loadOptions`, else nothing. */
  placeholder?: string
  /** What the list says when no address is found. Default `No address found`. */
  empty?: ReactNode
  loadingLabel?: string
  errorLabel?: string
  retryLabel?: string
  /** What it says when the chosen address could not be fetched. Default `Could not fill in the rest`. */
  fillErrorLabel?: string
  /** What a screen reader hears as a list changes, in your language; UI SDK's own option. Default: its English words (`3 results`). */
  announcement?: GlassComboboxProps['announcement']
  className?: string
} & GlassCountryOptions &
  Omit<GlassFieldsetProps, 'className' | 'children' | 'defaultValue' | 'name' | 'form' | 'disabled' | 'onChange'>

type Shape = { part: GlassAddressPart; wide: boolean; optional: boolean }[]
type Word = keyof GlassAddressLabels
type Kind = { shape: string; words?: Partial<Record<GlassAddressPart, Word>> }

const LETTERS: Record<string, GlassAddressPart> = { s: 'line1', a: 'line2', c: 'city', r: 'region', z: 'postalCode' }
// The parts in the order in which they are written there: s(treet), a(partment), c(ity), r(egion), z(ip).
// `!` has the row to itself, `?` may be left empty. Only what is certain is asked for: a country that is not
// here has a city and may have a code.
const KINDS: [codes: string, shape: string, words?: Kind['words']][] = [
  ['AT BE BG CH CY CZ DE DK EE FI FR GR HR IS LI LT LU MC NL NO PL PT RO SE SI SK', 's a z c'],
  ['HU', 'c! s a z!'],
  ['GB GG IM JE', 's a c z', { city: 'town', postalCode: 'postcode' }],
  ['MT NZ ZA', 's a c z', { postalCode: 'postcode' }],
  ['LV', 's a c z'],
  ['US', 's a c! r z', { region: 'state', postalCode: 'zip' }],
  ['AS GU MP PR VI', 's a c z', { postalCode: 'zip' }],
  ['AU', 's a c! r z', { region: 'state', postalCode: 'postcode' }],
  ['MY', 's a z c r!', { region: 'state', postalCode: 'postcode' }],
  ['BR', 's a c! r z', { region: 'state' }],
  ['IN', 's a c! r z', { region: 'state', postalCode: 'pin' }],
  ['NG', 's a c! r z?', { region: 'state' }],
  ['MX', 's a z c r!', { region: 'state' }],
  ['CA ID TH', 's a c! r z', { region: 'province' }],
  ['PH VN', 's a c! r z?', { region: 'province' }],
  ['ES IT TR', 's a z c r!', { region: 'province' }],
  ['AR', 's a z c r!?', { region: 'province' }],
  ['IE', 's a c! r? z?', { city: 'town', region: 'county', postalCode: 'eircode' }],
  ['AE', 's a c? r', { region: 'emirate' }],
  ['CO', 's a c! r z?', { region: 'department' }],
  ['EG', 's a c! r z?', { region: 'governorate' }],
  ['CL PE', 's a c! r z?'],
  ['RU UA', 's a c! r? z'],
  ['CN KR', 'r c s a z!', { region: 'province' }],
  ['JP', 'z r c! s a', { region: 'prefecture' }],
  ['TW', 'z r c! s a', { region: 'county', city: 'district' }],
  ['HK MO', 's a c!', { city: 'district' }],
  ['SG', 's a z!'],
  // No postal codes at all.
  ['AG AO AW BI BJ BO BS BW BZ CF CG CI CK CM CW DM ER FJ GA GD GM GQ GY KM KP LY MR QA RW SB SC SL SO SR SS ST SX SY TD TG TK TL TO TV VU YE ZW', 's a c!'],
]
const ELSEWHERE: Kind = { shape: 's a c z?' }
const kindOf = (country: string | null): Kind => {
  const found = KINDS.find(([codes]) => country && codes.split(' ').includes(country))
  return found ? { shape: found[1], words: found[2] } : ELSEWHERE
}
const shapeOf = (country: string | null): Shape =>
  kindOf(country).shape.split(' ').map((one) => {
    const part = LETTERS[one[0]]
    const line = part === 'line1' || part === 'line2'
    return { part, wide: line || one.includes('!'), optional: part === 'line2' || one.includes('?') }
  })
const has = (country: string | null, part: GlassAddressPart) => part === 'country' || shapeOf(country).some((one) => one.part === part)

const USUAL: Record<GlassAddressPart, Word> = { country: 'country', line1: 'street', line2: 'apartment', city: 'city', region: 'region', postalCode: 'postalCode' }
/** What the browser calls them. */
const TOKENS: Record<GlassAddressPart, string> = { country: 'country', line1: 'address-line1', line2: 'address-line2', city: 'address-level2', region: 'address-level1', postalCode: 'postal-code' }

const PARTS = Object.keys(USUAL) as GlassAddressPart[]
/** A whole address of what is given. (`null`, as a server says that there is none, is an empty text.) */
const whole = (given: Partial<GlassAddress> | null | undefined, only: string | null): GlassAddress => ({
  country: only ?? (given?.country?.toUpperCase() || null),
  line1: given?.line1 ?? '',
  line2: given?.line2 ?? '',
  city: given?.city ?? '',
  region: given?.region ?? '',
  postalCode: given?.postalCode ?? '',
})
/** By which two are the same address, whichever object they are in. */
const keyOf = (address: GlassAddress) => PARTS.map((part) => address[part] ?? '').join('\n')

const LIST: GlassFieldListParts = { Content: AutocompleteContent, List: AutocompleteList, Item: AutocompleteItem, Group: AutocompleteGroup, GroupLabel: AutocompleteGroupLabel, Empty: AutocompleteEmpty }

type StreetProps = Pick<GlassAddressInputProps, 'announcement' | 'size' | 'required' | 'readOnly' | 'placeholder' | 'empty' | 'loadingLabel' | 'errorLabel' | 'retryLabel'> & {
  value: string
  autoComplete: string
  country: string | null
  load: GlassLoadAddresses
  minLength: number
  /** The rest of the chosen address is on its way. */
  filling: boolean
  onText: (text: string) => void
  onChoose: (option: GlassAddressOption) => void
}

/** The street over its suggestions: any text is right in it. */
function Street({ value, country, load, minLength, filling, onText, onChoose, size, required, readOnly, placeholder = 'Start typing the address', autoComplete, empty = 'No address found', loadingLabel, errorLabel, retryLabel, announcement }: StreetProps) {
  const { controller } = useGoesAlong({}, createAutocompleteController)
  const input = useRef<HTMLInputElement>(null)
  const enough = (text: string) => text.trim().length >= Math.max(1, minLength)
  /** In which country each was found. */
  const [found] = useState(() => new WeakMap<GlassAddressOption, string | null>())
  const loaded = useAsyncOptions<GlassAddressOption>(async (text, { signal }) => {
    if (!enough(text)) return []
    const options = await load(text.trim(), signal, country)
    for (const option of options) found.set(option, country)
    return options
  })
  // (While another answer is on its way the last one shows, but never one of another country.)
  const items = useMemo(() => toItems(loaded.items.filter((option) => found.get(option) === country)), [loaded.items, found, country])
  // For which text and country the answers are.
  const asked = useRef('')
  const ask = (text: string) => {
    const key = `${country} ${text}`
    if (asked.current === key) return
    asked.current = key
    loaded.setQuery(text)
  }
  return (
    <Autocomplete
      controller={controller}
      items={items}
      status={loaded.status}
      announcement={announcement}
      // (What was found is right as it is. Until the next answer is here the last one shows what still matches.)
      filter={loaded.status === 'idle' ? false : 'contains'}
      value={value}
      onValueChange={(text, { reason, item }) => {
        // (The whole address goes back at once when its form does.)
        if (reason === 'reset') return
        const option = reason === 'item-press' && item ? loaded.items.find((one) => one.value === item.value) : undefined
        if (option) return onChoose(option)
        onText(text)
        // (Filled in by the browser, it needs no suggestions.)
        if (input.current && !hasCaret(input.current)) return
        if (enough(text)) ask(text)
        else controller.close()
      }}
      onOpenChange={(open, details) => {
        if (!open) return
        const text = input.current?.value ?? ''
        if (!enough(text) || !input.current || !hasCaret(input.current)) return details.cancel()
        ask(text)
      }}
      required={required}
      readOnly={readOnly}
    >
      <GlassFieldList parts={LIST} query={value.trim()} empty={empty} loadingLabel={loadingLabel} errorLabel={errorLabel} retryLabel={retryLabel} onRetry={loaded.reload}>
        <GlassInputGroup size={size} className="w-full">
          <AutocompleteInput
            ref={input}
            render={<TypedInput />}
            autoComplete={autoComplete}
            placeholder={placeholder}
            onKeyDown={(event) => {
              // (The caret never leaves the field: there, Enter is the press on Retry.)
              if (event.key !== 'Enter' || loaded.status !== 'error' || !controller.isOpen() || event.nativeEvent.isComposing) return
              event.preventDefault()
              loaded.reload()
            }}
            className={`h-full flex-1 text-ellipsis ${INPUT_TEXT}`}
          />
          {filling && (
            <GlassInputGroupText>
              <GlassSpinner size="sm" label={loadingLabel ?? 'Loading'} />
            </GlassInputGroupText>
          )}
        </GlassInputGroup>
      </GlassFieldList>
    </Autocomplete>
  )
}

export function GlassAddressInput({
  value,
  defaultValue,
  onValueChange,
  loadOptions,
  minLength = 3,
  regions,
  countries,
  suggested,
  suggestedLabel,
  allLabel,
  locale,
  legend,
  required = false,
  readOnly = false,
  disabled,
  name,
  autoComplete = '',
  size = 'md',
  labels,
  optionalLabel = 'Optional',
  placeholder,
  empty,
  loadingLabel,
  errorLabel,
  retryLabel,
  fillErrorLabel = 'Could not fill in the rest',
  announcement,
  className = '',
  ...rest
}: GlassAddressInputProps) {
  const root = useRef<HTMLFieldSetElement>(null)
  // Where you serve one country there is none to choose.
  const only = countries?.length === 1 ? countries[0].toUpperCase() : null
  const [own, setOwn] = useState(() => whole(value ?? defaultValue, only))
  // (What it is by now, also between two changes of one moment: the browser fills in one part after another.)
  const now = useRef(own)
  const put = (next: GlassAddress) => {
    now.current = next
    setOwn(next)
  }
  // (The one country may come later, with what your server says of the shop.)
  if (only && own.country !== only) put({ ...own, country: only })
  const tell = useAnswers(value === undefined ? undefined : keyOf(whole(value, only)), () => keyOf(now.current), (waits) => {
    stop()
    const next = whole(value, only)
    // (Only where a message stands, and not for what you put right as it is typed: a form that has said Sent takes what it is told for a change.)
    filled.current = PARTS.filter((part) => next[part] !== now.current[part] && root.current?.querySelector(`[data-address=${part}][data-invalid]${waits ? ':not(:focus-within)' : ''}`))
    put(next)
  })
  const change = (patch: Partial<GlassAddress>, option?: GlassAddressOption) => {
    const next = { ...now.current, ...patch }
    if (keyOf(next) === keyOf(now.current)) return
    put(next)
    tell(keyOf(next))
    onValueChange?.(next, { option })
  }

  // ── The rest of a chosen address, on its way ──
  const run = useRef<AbortController | null>(null)
  const [fetching, setFetching] = useState<'idle' | 'loading' | 'error'>('idle')
  const stop = () => {
    run.current?.abort()
    run.current = null
    setFetching('idle')
  }
  useEffect(() => () => run.current?.abort(), [])

  /** The parts that were filled in, for the form and for the messages under them. */
  const filled = useRef<GlassAddressPart[]>([])
  const regionIn = (country: string | null, region: string) => {
    const said = plainName(region)
    return regions?.[country ?? '']?.find(({ value, label, names = [] }) => [value, label, ...names].some((one) => plainName(one) === said))?.value ?? region
  }
  const fill = (option: GlassAddressOption, address: Partial<GlassAddress>) => {
    const country = only ?? (address.country?.toUpperCase() || now.current.country)
    const next = { ...now.current, country, line1: address.line1 ?? option.label }
    // (Another street is in another town. The apartment was written by hand, and stays.)
    for (const part of ['city', 'region', 'postalCode'] as const) next[part] = has(country, part) ? (address[part] ?? '') : ''
    next.region = regionIn(country, next.region)
    if (address.line2 != null) next.line2 = address.line2
    filled.current = PARTS.filter((part) => next[part] !== now.current[part])
    change(next, option)
  }
  const choose = (option: GlassAddressOption) => {
    stop()
    const { address } = option
    if (!address) return change({ line1: option.label }, option)
    if (typeof address !== 'function') return fill(option, address)
    change({ line1: option.label }, option)
    const mine = new AbortController()
    const { line2 } = now.current
    run.current = mine
    setFetching('loading')
    // (In a `then`, so that one which throws at once fails as one that rejects.)
    Promise.resolve()
      .then(async () => {
        const found = await address(mine.signal)
        mine.signal.throwIfAborted()
        return found
      })
      .then(
        (found) => {
          if (run.current !== mine) return
          run.current = null
          setFetching('idle')
          fill(option, now.current.line2 === line2 ? found : { ...found, line2: undefined })
        },
        () => {
          if (run.current !== mine) return
          run.current = null
          setFetching('error')
        },
      )
  }

  const form = useContext(GlassFieldFormContext)
  useLayoutEffect(() => {
    const parts = filled.current
    if (!parts.length) return
    filled.current = []
    for (const part of parts) {
      if (name !== undefined) form?.clear(`${name}.${part}`)
      const field = root.current?.querySelector(`[data-address=${part}]`)
      const input = field?.querySelector('input')
      // (One that has a list takes any word for a letter, and opens it: there the field around it says so.)
      if (input?.matches('[role=combobox]')) tellForm(field, 'change')
      else tellForm(input, 'input', 'change')
    }
  })
  useReset(root, () => {
    stop()
    if (value === undefined) change(whole(defaultValue, only))
  })

  const write = (part: GlassAddressPart) => (text: string) => {
    if (part !== 'line2') stop()
    change({ [part]: text })
  }
  // (Its text is emptied on the way from one to the next.)
  const left = useRef(own.country)
  const move = (country: string | null) => {
    stop()
    const was = now.current.country ?? left.current
    left.current = country ?? was
    const next: Partial<GlassAddress> = { country }
    // (A state is one of its country's. While there was none to begin with, what is written stays.)
    if (was && country && was !== country) {
      next.region = ''
      for (const part of ['city', 'postalCode'] as const) if (!has(country, part)) next[part] = ''
    }
    change(next)
  }

  const { country } = own
  // (A state is written by its code as often as by its name.)
  const states = useMemo(() => (country ? regions?.[country]?.map((one) => ({ ...one, names: [...(one.names ?? []), one.value] })) : undefined), [country, regions])
  const { words } = kindOf(country)
  const said = { ...LABELS, ...labels }
  const shape: Shape = [...(only ? [] : [{ part: 'country' as const, wide: true, optional: false }]), ...shapeOf(country)]
  const token = (part: GlassAddressPart) => (autoComplete === 'off' ? 'off' : `${autoComplete} ${TOKENS[part]}`.trim())

  const control = (part: GlassAddressPart, needed: boolean) => {
    const shared = { size, required: needed, readOnly, autoComplete: token(part), className: 'w-full' }
    const list = part === 'region' ? states : undefined
    if (part === 'country')
      return <GlassCountryPicker {...shared} {...{ announcement, countries, suggested, suggestedLabel, allLabel, locale }} value={country} onValueChange={move} clearable={!required} />
    if (list) return <GlassCombobox key={country} {...shared} announcement={announcement} filter={foundRegion} options={list} value={own.region || null} onValueChange={(region) => write('region')(region ?? '')} clearable={!needed} />
    if (part === 'line1' && loadOptions)
      return (
        <Street
          {...{ announcement, size, readOnly, placeholder, empty, loadingLabel, errorLabel, retryLabel, country, minLength }}
          required={needed}
          autoComplete={token(part)}
          load={loadOptions}
          value={own.line1}
          filling={fetching === 'loading'}
          onText={write('line1')}
          onChoose={choose}
        />
      )
    return (
      <GlassInput
        {...shared}
        value={own[part] ?? ''}
        onValueChange={(text, { reason }) => reason === 'reset' || write(part)(text)}
        placeholder={part === 'line1' ? placeholder : undefined}
        // (Codes are written in capitals, and no language knows them.)
        {...(part === 'postalCode' && { autoCapitalize: 'characters', spellCheck: false })}
        clearable={false}
      />
    )
  }

  return (
    <GlassFieldset ref={root} data-slot="address-input" disabled={disabled} className={className} {...rest}>
      {legend && <GlassFieldsetLegend>{legend}</GlassFieldsetLegend>}
      {/* Two beside each other where each has 232 px, as in GlassFieldRow, and never three: which stand in one row is the country's. */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,max(232px,calc(50%-8px))),1fr))] items-start gap-x-4 gap-y-5">
        {shape.map(({ part, wide, optional }) => (
          <GlassField key={part} data-address={part} name={name === undefined ? undefined : `${name}.${part}`} className={wide ? 'col-span-full' : ''}>
            <GlassFieldLabel optional={required && optional && optionalLabel}>{said[words?.[part] ?? USUAL[part]]}</GlassFieldLabel>
            {control(part, required && !optional)}
            {part === 'line1' && loadOptions && <GlassFieldHint role="status" className="empty:hidden">{fetching === 'error' ? fillErrorLabel : null}</GlassFieldHint>}
            <GlassFieldError />
          </GlassField>
        ))}
        {only && name !== undefined && <input type="hidden" name={`${name}.country`} value={only} />}
      </div>
    </GlassFieldset>
  )
}

export default GlassAddressInput
