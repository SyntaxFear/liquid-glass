'use client'

// GlassCountryPicker — one country out of all of them.
//
//   ( ⊕  Country                  ⌄ )         a press opens the list; a few letters are enough
//        Suggested
//        🇬🇪 Georgia
//        All countries
//        🇫🇮 Finland
//        🇫🇷 France
//   ( 🇫🇷  France               ⌄ )  ( × )     its flag stands in the field
//
//   <GlassField name="country">
//     <GlassFieldLabel>Country</GlassFieldLabel>
//     <GlassCountryPicker suggested={['GE', 'TR']} required className="w-full" />
//   </GlassField>
//
// The value is the country's ISO code of two letters: `FR`. A country is found by its name in the page's
// language or in English, by its code, and by what else people call it (UK, Holland). `countries` are the
// only ones you want, `suggested` the ones that stand first. The names are the browser's own, the flags its
// emoji: there is no list of names here to keep up.
//
//   <GlassMultiSelect aria-label="Ships to" {...useCountryOptions({ chosen: value })} value={value} … />
//
// useCountryOptions is the same list for another field of the kit.
//
// It is GlassCombobox (the field, the list, the keys, the form, ARIA) with the countries in it, and takes the
// rest of its props: `size`, `clearable`, `clearLabel`, `announcement`, `shake`, `tempo`, `surface`,
// `inputClassName`… Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted field and list.
// COPY VERBATIM. MIT, see LICENSE.

import { useMemo } from 'react'

import { GlassCombobox, type GlassComboboxProps } from './glass-combobox'
import { COUNTRIES, CountryFlag, countryNames, Globe } from './glass-countries'
import { usePageLocale } from './glass-dates'
import { arranged, placeOf, plainName, type GlassFieldFilter, type GlassFieldOption } from './glass-field-list'
import { useWritten } from './glass-parts'

export { COUNTRIES }

/** What people write, and no name or code says. */
const ALSO: Record<string, string[]> = {
  AE: ['UAE', 'Emirates'],
  BQ: ['Bonaire'],
  CD: ['DRC', 'DR Congo', 'Democratic Republic of the Congo'],
  CG: ['Republic of the Congo'],
  CI: ['Ivory Coast'],
  CV: ['Cape Verde'],
  CZ: ['Czech Republic'],
  GB: ['UK', 'Great Britain', 'England', 'Scotland', 'Wales', 'Northern Ireland'],
  HK: ['Hong Kong'],
  KP: ['DPRK'],
  KR: ['Republic of Korea'],
  MK: ['Macedonia'],
  MM: ['Myanmar', 'Burma'],
  MO: ['Macau', 'Macao'],
  NL: ['Holland'],
  PS: ['Palestine'],
  RU: ['Russian Federation'],
  SZ: ['Swaziland'],
  TL: ['East Timor'],
  TR: ['Turkey', 'Türkiye'],
  US: ['USA', 'America', 'United States of America'],
  VA: ['Vatican', 'Holy See'],
  VN: ['Viet Nam'],
}

export type GlassCountryOptions = {
  /** Only these countries, by their ISO codes, in any order; a code that is no country's is passed over. Default: all. */
  countries?: readonly string[]
  /** The ones that stand first, in your order: where you are, where most of your visitors are. Default: none. */
  suggested?: readonly string[]
  /** The heading over them. Default `Suggested`. */
  suggestedLabel?: string
  /** The heading over the rest, where some are suggested. Default `All countries`. */
  allLabel?: string
  /** The language of the names. Default: the page's (`<html lang>`). */
  locale?: string
}

export type GlassCountryPickerProps = GlassCountryOptions &
  Omit<GlassComboboxProps, 'options' | 'loadOptions' | 'filter' | 'allowCustom' | 'customLabel' | 'value' | 'defaultValue' | 'onValueChange'> & {
    /** The ISO code of the country, when it is yours to keep. `null`: none. */
    value?: string | null
    /** The country at first, when the field keeps it itself. */
    defaultValue?: string | null
    /** Runs with the ISO code of the country that is chosen, `null` when it is cleared. */
    onValueChange?: (value: string | null) => void
  }

const NONE: never[] = []
const lists = new Map<string, GlassFieldOption[]>()
const alsoCalled = (code: string) => [countryNames('en').of(code) ?? code, ...(ALSO[code] ?? NONE)]
const plain = new Map<string, string[]>()
/** The same as they are compared. Kept: they are asked for with every letter. */
const plainCalled = (code: string) => {
  const names = plain.get(code) ?? alsoCalled(code).map(plainName)
  plain.set(code, names)
  return names
}
const optionOf = (code: string, locale: string): GlassFieldOption => ({
  value: code,
  label: countryNames(locale).of(code) ?? code,
  icon: <CountryFlag code={code} />,
  keywords: [code],
  names: [code, ...alsoCalled(code)],
})
/** Every country under its name in a language, in that language's order. Kept: each name is asked for by itself. */
function countriesIn(locale: string) {
  const had = lists.get(locale)
  if (had) return had
  const { compare } = new Intl.Collator(locale)
  const list = COUNTRIES.map((code) => optionOf(code, locale)).sort((a, b) => compare(a.label, b.label))
  lists.set(locale, list)
  return list
}

/** A code or another name, whole, before a name that begins so, and that before one which has it somewhere. */
const found: GlassFieldFilter = ({ label, keywords }, typed) => {
  const query = plainName(typed)
  if (!query || !keywords) return true
  // (The words of the list end with its heading, by which no country is found.)
  const [code] = keywords
  const names = plainCalled(code)
  const own = placeOf(plainName(label ?? ''), query)
  if (code.toLowerCase() === query || names.includes(query)) return 5
  // (Another name counts for less than the one that is seen, and only from the start of a word: `land` is not to find Finland by its English name on a page in French.)
  return own ? own + 1 : Math.max(0, ...names.map((name) => placeOf(name, query) - 1))
}

function useCountries({ countries = COUNTRIES, suggested = NONE, suggestedLabel = 'Suggested', allLabel = 'All countries', locale: own }: GlassCountryOptions, chosen: readonly (string | null | undefined)[]) {
  const locale = usePageLocale(own)
  const [only, first] = [countries, suggested].map((codes) => codes.map((code) => code.toUpperCase()))
  // The first render is the server's, whose names may be spelled otherwise: it has the one that is seen, and no more.
  const written = useWritten()
  const keys = [only.join(' '), first.join(' '), chosen.join(' ')]
  return useMemo(() => {
    const seen = chosen.filter((code): code is string => !!code && COUNTRIES.includes(code))
    if (written) return [...new Set(seen)].map((code) => optionOf(code, locale))
    return arranged(countriesIn(locale), { only, suggested: first, suggestedLabel, allLabel, held: seen })
  }, [locale, written, suggestedLabel, allLabel, ...keys])
}

/** The countries as another field takes them: `<GlassMultiSelect {...useCountryOptions()} />`. */
export function useCountryOptions({ chosen = NONE, ...options }: GlassCountryOptions & { /** The codes that are chosen: the server writes their names, and they keep them where `countries` has them no more. */ chosen?: readonly string[] } = {}) {
  return { options: useCountries(options, chosen), filter: found }
}

/** A code as it is written in the list, whatever its capitals; an empty text, as a server says that there is none, is none. */
const codeOf = (value: string | null | undefined) => (value === undefined ? undefined : value ? value.toUpperCase() : null)

export function GlassCountryPicker({ countries, suggested, suggestedLabel, allLabel, locale, value, defaultValue, placeholder = 'Country', empty = 'No country found', start, ...rest }: GlassCountryPickerProps) {
  const [now, first] = [codeOf(value), codeOf(defaultValue)]
  const options = useCountries({ countries, suggested, suggestedLabel, allLabel, locale }, [now, first])
  return (
    <GlassCombobox
      {...rest}
      options={options}
      filter={found}
      value={now}
      defaultValue={first}
      placeholder={placeholder}
      empty={empty}
      start={
        start ?? (
          // (As wide as a flag, so that the words stand where they stood once there is one.)
          <span className="grid w-[1.3em] shrink-0 place-items-center text-[1.25em] leading-none opacity-60">
            <Globe />
          </span>
        )
      }
    />
  )
}

export default GlassCountryPicker
