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
//   <GlassMultiSelect aria-label="Ships to" {...useCountryOptions()} />
//
// useCountryOptions is the same list for another field of the kit.
//
// It is GlassCombobox (the field, the list, the keys, the form, ARIA) with the countries in it. Needs
// @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted field and list.
// COPY VERBATIM. MIT, see LICENSE.

import { matchRanges } from '@ui-sdk/react/text-match'
import { useMemo } from 'react'

import { GlassCombobox, type GlassComboboxProps } from './glass-combobox'
import { CountryFlag, countryNames, Globe } from './glass-countries'
import { usePageLocale } from './glass-dates'
import type { GlassFieldFilter, GlassFieldOption } from './glass-field-list'
import { useWritten } from './glass-parts'

/** Every country and territory of ISO 3166-1, and Kosovo under the code that is used for it. */
export const COUNTRIES: readonly string[] = (
  'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ ' +
  'DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP ' +
  'KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ ' +
  'OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ ' +
  'UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'
).split(' ')

/** What people write, and no name or code says. */
const ALSO: Record<string, string[]> = {
  AE: ['UAE', 'Emirates'],
  BA: ['Bosnia and Herzegovina'],
  CD: ['DRC', 'DR Congo', 'Democratic Republic of the Congo'],
  CI: ['Ivory Coast'],
  CV: ['Cape Verde'],
  CZ: ['Czech Republic'],
  GB: ['UK', 'Great Britain', 'England', 'Scotland', 'Wales', 'Northern Ireland'],
  KP: ['DPRK'],
  KR: ['Republic of Korea'],
  MK: ['Macedonia'],
  MM: ['Burma'],
  NL: ['Holland'],
  RU: ['Russian Federation'],
  SZ: ['Swaziland'],
  TL: ['East Timor'],
  TR: ['Turkey', 'Türkiye'],
  US: ['USA', 'America', 'United States of America'],
  VA: ['Holy See'],
}

export type GlassCountryOptions = {
  /** Only these countries, by their ISO codes, in any order. Default: all. */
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
const optionOf = (code: string, locale: string): GlassFieldOption => ({
  value: code,
  label: countryNames(locale).of(code) ?? code,
  icon: <CountryFlag code={code} />,
  keywords: [code, ...alsoCalled(code)],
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

const isLetter = (letter: string | undefined) => !!letter && /\p{L}/u.test(letter)
/** Where a text has what is typed: at its start 3, at the start of a word 2, inside one 1. */
const placeOf = (text: string, query: string) => {
  const [at] = matchRanges(text, query, 'contains')
  return !at ? 0 : at.start === 0 ? 3 : isLetter(text[at.start - 1]) ? 1 : 2
}
/** A code or another name, whole, before a name that begins so, and that before one which has it somewhere. */
const found: GlassFieldFilter = ({ label, keywords }, typed) => {
  const query = typed.trim()
  if (!query || !keywords) return true
  // (The words of the list end with its heading, by which no country is found.)
  const [code] = keywords
  const names = alsoCalled(code)
  const own = placeOf(label ?? '', query)
  if (code === query.toUpperCase() || names.some((name) => name.toUpperCase() === query.toUpperCase())) return 5
  // (Another name counts for less than the one that is seen, and only from the start of a word: `land` is not to find Finland by its English name on a page in French.)
  return own ? own + 1 : Math.max(0, ...names.map((name) => placeOf(name, query) - 1))
}

function useCountries({ countries = COUNTRIES, suggested = NONE, suggestedLabel = 'Suggested', allLabel = 'All countries', locale: own }: GlassCountryOptions, chosen: (string | null | undefined)[]) {
  const locale = usePageLocale(own)
  // The first render is the server's, whose names may be spelled otherwise: it has the one that is seen, and no more.
  const written = useWritten()
  const keys = [countries.join(' '), suggested.join(' '), chosen.join(' ')]
  return useMemo(() => {
    const seen = chosen.filter((code): code is string => !!code && COUNTRIES.includes(code))
    if (written) return [...new Set(seen)].map((code) => optionOf(code, locale))
    const all = countriesIn(locale)
    const mine = all.filter(({ value }) => countries.includes(value))
    const first = [...new Set(suggested)].flatMap((code) => mine.find(({ value }) => value === code) ?? NONE)
    const rest = mine.filter((country) => !first.includes(country))
    return [
      ...first.map((country) => ({ ...country, group: suggestedLabel })),
      ...(first.length ? rest.map((country) => ({ ...country, group: allLabel })) : rest),
      // (One that is held and cannot be chosen any more still has its name.)
      ...all.filter((country) => seen.includes(country.value) && !mine.includes(country)).map((country) => ({ ...country, disabled: true, ...(first.length ? { group: allLabel } : null) })),
    ]
  }, [locale, written, suggestedLabel, allLabel, ...keys])
}

/** The countries as another field takes them: `<GlassMultiSelect {...useCountryOptions()} />`. */
export function useCountryOptions(options: GlassCountryOptions = {}) {
  return { options: useCountries(options, NONE), filter: found }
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
