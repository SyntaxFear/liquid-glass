'use client'

// GlassTimeZonePicker — one time zone, by the city people know it by.
//
//   ( ◷  Time zone                    ⌄ )      a press opens the list; a few letters are enough
//        Your time zone
//        Tbilisi                  GMT+4
//        Georgia Standard Time
//        All time zones
//        Midway                  GMT-11
//
//   <GlassField name="zone">
//     <GlassFieldLabel>Time zone</GlassFieldLabel>
//     <GlassTimeZonePicker defaultValue="local" className="w-full" />
//   </GlassField>
//
// The value is the zone's IANA name: `Asia/Tbilisi`. A zone is found by its city, by the big cities that
// share it (Mumbai is Kolkata's), by its country, by its name, by letters such as PST, and by how far it is
// from Greenwich: `+4`, `utc+5:30`. The zones, their names and their distances are the browser's own, for
// today or for the day in `date`: summer time comes and goes by itself.
//
//   <GlassMultiSelect aria-label="Team" {...useTimeZoneOptions({ chosen: value })} value={value} … />
//
// useTimeZoneOptions is the same list for another field of the kit.
//
// It is GlassCombobox (the field, the list, the keys, the form, ARIA) with the zones in it, and takes the
// rest of its props: `required`, `size`, `clearable`, `clearLabel`, `announcement`, `shake`, `tempo`, `surface`,
// `inputClassName`… Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted field and list.
// COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useMemo, useRef, useState } from 'react'

import { useReset } from './controls/shared'
import { GlassCombobox, type GlassComboboxProps } from './glass-combobox'
import { alsoCalled, COUNTRIES, countryNames } from './glass-countries'
import { usePageLocale, useToday } from './glass-dates'
import { arranged, placeOf, plainName, type GlassFieldFilter, type GlassFieldOption } from './glass-field-list'
import { Glyph } from './glass-parts'

/** The names of today for those that browsers still give out from before a city was renamed, or its zone moved. */
const RENAMED: Record<string, string> = {
  'Africa/Asmera': 'Africa/Asmara',
  'America/Buenos_Aires': 'America/Argentina/Buenos_Aires',
  'America/Catamarca': 'America/Argentina/Catamarca',
  'America/Coral_Harbour': 'America/Atikokan',
  'America/Cordoba': 'America/Argentina/Cordoba',
  'America/Godthab': 'America/Nuuk',
  'America/Indianapolis': 'America/Indiana/Indianapolis',
  'America/Jujuy': 'America/Argentina/Jujuy',
  'America/Louisville': 'America/Kentucky/Louisville',
  'America/Mendoza': 'America/Argentina/Mendoza',
  'Asia/Calcutta': 'Asia/Kolkata',
  'Asia/Katmandu': 'Asia/Kathmandu',
  'Asia/Rangoon': 'Asia/Yangon',
  'Asia/Saigon': 'Asia/Ho_Chi_Minh',
  'Atlantic/Faeroe': 'Atlantic/Faroe',
  'Etc/GMT': 'UTC',
  'Etc/UTC': 'UTC',
  'Europe/Kiev': 'Europe/Kyiv',
  GMT: 'UTC',
  'Pacific/Enderbury': 'Pacific/Kanton',
  'Pacific/Ponape': 'Pacific/Pohnpei',
  'Pacific/Truk': 'Pacific/Chuuk',
}

/** The cities whose name is more than its zone says. */
const WRITTEN: Record<string, string> = {
  Araguaina: 'Araguaína',
  Asuncion: 'Asunción',
  Belem: 'Belém',
  Bogota: 'Bogotá',
  Busingen: 'Büsingen',
  Canary: 'Canary Islands',
  Cancun: 'Cancún',
  Chatham: 'Chatham Islands',
  Christmas: 'Christmas Island',
  Ciudad_Juarez: 'Ciudad Juárez',
  Cocos: 'Cocos Islands',
  Cordoba: 'Córdoba',
  Cuiaba: 'Cuiabá',
  Curacao: 'Curaçao',
  DumontDUrville: 'Dumont d’Urville',
  Easter: 'Easter Island',
  Eirunepe: 'Eirunepé',
  Faroe: 'Faroe Islands',
  Ho_Chi_Minh: 'Ho Chi Minh City',
  Lome: 'Lomé',
  Lord_Howe: 'Lord Howe Island',
  Maceio: 'Maceió',
  Mazatlan: 'Mazatlán',
  Merida: 'Mérida',
  Ndjamena: 'N’Djamena',
  Norfolk: 'Norfolk Island',
  Noumea: 'Nouméa',
  Reunion: 'Réunion',
  Rio_Gallegos: 'Río Gallegos',
  Santarem: 'Santarém',
  Sao_Paulo: 'São Paulo',
  Sao_Tome: 'São Tomé',
  St_Barthelemy: 'St. Barthélemy',
  St_Helena: 'St. Helena',
  St_Johns: 'St. John’s',
  St_Kitts: 'St. Kitts',
  St_Lucia: 'St. Lucia',
  St_Thomas: 'St. Thomas',
  St_Vincent: 'St. Vincent',
  Tucuman: 'Tucumán',
  Wake: 'Wake Island',
}

/** The zones most people live in, with the other big cities on their clock: they stand before their like when both are found. */
const CITIES: Record<string, string[]> = {
  'Africa/Cairo': ['Alexandria'],
  'Africa/Johannesburg': ['Cape Town', 'Pretoria', 'Durban'],
  'Africa/Lagos': ['Abuja'],
  'Africa/Nairobi': [],
  'America/Argentina/Buenos_Aires': [],
  'America/Chicago': ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Minneapolis', 'New Orleans', 'Nashville'],
  'America/Denver': ['Salt Lake City'],
  'America/Edmonton': ['Calgary'],
  'America/Halifax': [],
  'America/Los_Angeles': ['San Francisco', 'San Diego', 'San Jose', 'Seattle', 'Portland', 'Las Vegas'],
  'America/Mexico_City': ['Guadalajara'],
  'America/New_York': ['New York City', 'NYC', 'Washington', 'Washington DC', 'Boston', 'Philadelphia', 'Atlanta', 'Miami', 'Orlando'],
  'America/Sao_Paulo': ['Rio de Janeiro', 'Brasília'],
  'America/Toronto': ['Montreal', 'Ottawa', 'Québec'],
  'America/Guayaquil': ['Quito'],
  'America/Santiago': [],
  'Asia/Dubai': ['Abu Dhabi'],
  'Asia/Ho_Chi_Minh': ['Hanoi'],
  'Asia/Jerusalem': ['Tel Aviv'],
  'Asia/Karachi': ['Lahore', 'Islamabad'],
  'Asia/Kolkata': ['Mumbai', 'Bombay', 'Delhi', 'New Delhi', 'Bangalore', 'Bengaluru', 'Chennai', 'Hyderabad'],
  'Asia/Riyadh': ['Jeddah', 'Mecca'],
  'Asia/Seoul': ['Busan'],
  'Asia/Shanghai': ['Beijing', 'Shenzhen', 'Guangzhou', 'Chengdu'],
  'Asia/Singapore': [],
  'Asia/Tokyo': ['Osaka', 'Kyoto', 'Yokohama'],
  'Asia/Yangon': ['Naypyidaw'],
  'Australia/Sydney': ['Canberra'],
  'Europe/Amsterdam': ['Rotterdam', 'The Hague'],
  'Europe/Berlin': ['Munich', 'Hamburg', 'Frankfurt', 'Cologne'],
  'Europe/Istanbul': ['Ankara', 'Izmir'],
  'Europe/Lisbon': ['Porto'],
  'Europe/London': ['British Summer Time', 'Manchester', 'Birmingham', 'Edinburgh', 'Glasgow', 'Cardiff', 'Belfast'],
  'Europe/Madrid': ['Barcelona', 'Valencia', 'Seville'],
  'Europe/Moscow': ['Saint Petersburg'],
  'Europe/Paris': ['Lyon', 'Marseille'],
  'Europe/Rome': ['Milan', 'Naples', 'Venice'],
  'Europe/Warsaw': ['Krakow'],
  'Europe/Zurich': ['Geneva', 'Basel', 'Bern'],
  'Pacific/Auckland': ['Wellington'],
}

/** What people write for a zone, by its English name in the browser: few of the letters are in there. */
const LETTERS: Record<string, string> = {
  'Alaska Time': 'AKST AKDT',
  'Arabian Standard Time': 'AST',
  'Argentina Standard Time': 'ART',
  'Atlantic Standard Time': 'AST',
  'Atlantic Time': 'AST ADT',
  'Australian Central Standard Time': 'ACST',
  'Australian Central Time': 'ACST ACDT',
  'Australian Eastern Standard Time': 'AEST',
  'Australian Eastern Time': 'AEST AEDT',
  'Australian Western Standard Time': 'AWST',
  'Brasilia Standard Time': 'BRT',
  'Central Africa Time': 'CAT',
  'Central European Standard Time': 'CET',
  'Central European Time': 'CET CEST',
  'Central Standard Time': 'CST',
  'Central Time': 'CT CST CDT',
  'China Standard Time': 'CST',
  'Coordinated Universal Time': 'UTC GMT',
  'East Africa Time': 'EAT',
  'Eastern European Standard Time': 'EET',
  'Eastern European Time': 'EET EEST',
  'Eastern Standard Time': 'EST',
  'Eastern Time': 'ET EST EDT',
  'Georgia Standard Time': 'GET',
  'Greenwich Mean Time': 'GMT',
  'Gulf Standard Time': 'GST',
  'Hawaii-Aleutian Standard Time': 'HST',
  'Hong Kong Standard Time': 'HKT',
  'India Standard Time': 'IST',
  'Ireland Time': 'GMT',
  'Israel Time': 'IDT',
  'Japan Standard Time': 'JST',
  'Korean Standard Time': 'KST',
  'Moscow Standard Time': 'MSK',
  'Mountain Standard Time': 'MST',
  'Mountain Time': 'MT MST MDT',
  'New Zealand Time': 'NZST NZDT',
  'Newfoundland Time': 'NST NDT',
  'Pacific Time': 'PT PST PDT',
  'Pakistan Standard Time': 'PKT',
  'Singapore Standard Time': 'SGT',
  'South Africa Standard Time': 'SAST',
  'United Kingdom Time': 'GMT BST',
  'West Africa Time': 'WAT',
  'Western European Time': 'WET WEST',
  'Western Indonesia Time': 'WIB',
}

export type GlassTimeZoneOptions = {
  /** Only these zones, by their IANA names, in any order. Default: all the browser knows, and `UTC`. */
  zones?: readonly string[]
  /** The ones that stand first, in your order; `local` is the visitor's own. Default `['local']`. */
  suggested?: readonly string[]
  /** The heading over them. Default `Your time zone`, and `Suggested` where you say which. */
  suggestedLabel?: string
  /** The heading over the rest, where some are suggested. Default `All time zones`. */
  allLabel?: string
  /** The day whose distances from Greenwich are shown (`2026-07-01`): a meeting in July is on summer time. Default: today. */
  date?: string
  /** The language of the zones' names. Default: the page's (`<html lang>`). The cities are in English. */
  locale?: string
}

export type GlassTimeZonePickerProps = GlassTimeZoneOptions &
  Omit<GlassComboboxProps, 'options' | 'loadOptions' | 'filter' | 'allowCustom' | 'customLabel' | 'value' | 'defaultValue' | 'onValueChange'> & {
    /** The IANA name of the zone, when it is yours to keep. `null`: none. */
    value?: string | null
    /** The zone at first, when the field keeps it itself; `local` is the visitor's own. */
    defaultValue?: string | null
    /** Runs with the IANA name of the zone that is chosen, `null` when it is cleared. */
    onValueChange?: (value: string | null) => void
  }

const NONE: never[] = []
type NameStyle = 'long' | 'longGeneric' | 'shortOffset'
/** What a zone is called at a moment. */
const nameOf = (zone: string, locale: string, timeZoneName: NameStyle, at?: Date) => new Intl.DateTimeFormat(locale, { timeZone: zone, timeZoneName }).formatToParts(at).find(({ type }) => type === 'timeZoneName')?.value ?? ''

/** The name the browser knows a zone by (`US/Eastern` is New York's), or none when it knows no such zone. */
const resolved = (zone: string) => {
  try {
    return new Intl.DateTimeFormat('en', { timeZone: zone }).resolvedOptions().timeZone
  } catch {
    return null
  }
}
/** A zone's name of today. `asks`: the browser may be asked. The server's may know others, so its page is made without. */
const zoneOf = (zone: string, asks: boolean) => {
  const now = RENAMED[zone] ?? zone
  if (!asks) return now
  const known = resolved(now)
  // (One the browser does not know yet keeps the name it had.)
  if (!known) return zone
  return allZones().includes(now) ? now : (RENAMED[known] ?? known)
}
let zones: string[] | undefined
const allZones = () => (zones ??= [...new Set(['UTC', ...Intl.supportedValuesOf('timeZone').map((zone) => (RENAMED[zone] && resolved(RENAMED[zone]) ? RENAMED[zone] : zone))])])
const localZone = () => zoneOf(new Intl.DateTimeFormat().resolvedOptions().timeZone, true)

const plain = (part: string) => WRITTEN[part] ?? part.replaceAll('_', ' ')
/** `America/New_York` → New York, `America/Indiana/Knox` → Knox, Indiana. */
const cityOf = (zone: string) => {
  const parts = zone.split('/').map(plain)
  return parts.length > 2 && parts[1] !== 'Argentina' ? `${parts.at(-1)}, ${parts[1]}` : parts.at(-1)!
}

/** `GMT-3:30`, `-0330` → -210. None in a text that has no distance, or not in these digits. */
const minutesOf = (offset: string) => {
  const [, sign, hours, minutes] = offset.match(/([+\-\u2212])\s*(\d{1,2})[:.]?(\d\d)?/) ?? NONE
  return hours ? (sign === '+' ? 1 : -1) * (Number(hours) * 60 + Number(minutes ?? 0)) : undefined
}
/** The names it had. */
const before = (zone: string) => Object.keys(RENAMED).filter((old) => RENAMED[old] === zone)
const lists = new Map<string, GlassFieldOption[]>()
/** Every zone in a language on a day, from west to east. Kept: each is asked for by itself. */
function zonesIn(locale: string, day: string) {
  const key = `${locale} ${day}`
  const had = lists.get(key)
  if (had) return had
  // (Its noon in Greenwich: the clocks change at night.)
  const noon = new Date(`${day}T12:00:00Z`)
  const list = allZones()
    .map((zone) => {
      const trailing = nameOf(zone, locale, 'shortOffset', noon)
      const minutes = minutesOf(trailing) ?? minutesOf(nameOf(zone, 'en', 'shortOffset', noon)) ?? 0
      const name = nameOf(zone, locale, zone === 'UTC' ? 'long' : 'longGeneric', noon)
      // (Some have no name but their distance, which stands at the row's end.)
      const description = /\d/.test(name) ? undefined : name
      return { minutes, option: { value: zone, label: cityOf(zone), description, trailing, keywords: [zone, String(minutes), locale, name], names: [zone, ...before(zone), ...(CITIES[zone] ?? NONE)] } }
    })
    .sort((a, b) => a.minutes - b.minutes || a.option.label.localeCompare(b.option.label, 'en'))
    .map(({ option }) => option)
  lists.set(key, list)
  return list
}

const countries = new Map<string, string[]>()
/** The countries of each zone, where the browser can say it. */
function countriesOf(zone: string) {
  if (!countries.size) {
    countries.set('', NONE)
    for (const code of COUNTRIES) {
      const country = new Intl.Locale(`und-${code}`) as Intl.Locale & { getTimeZones?: () => string[]; timeZones?: string[] }
      for (const each of country.getTimeZones?.() ?? country.timeZones ?? NONE) {
        const name = RENAMED[each] ?? each
        countries.set(name, [...(countries.get(name) ?? NONE), code])
      }
    }
  }
  return countries.get(zone) ?? NONE
}
const others = new Map<string, { letters: string[]; names: string[] }>()
/** What else finds a zone, in a language and in English. Asked for once something is typed. */
function othersOf(zone: string, locale: string, name: string) {
  const key = `${locale} ${zone}`
  const had = others.get(key)
  if (had) return had
  const english = nameOf(zone, 'en', zone === 'UTC' ? 'long' : 'longGeneric').replace(/ \(.*/, '')
  // (`Pacific Time` is said with Standard, Daylight or Summer in it as well, and `Moscow Standard Time` without.)
  const spoken = english.endsWith(' Time') ? ['', ' Standard', ' Daylight', ' Summer'].map((season) => english.replace(/( Standard)? Time$/, `${season} Time`)) : [english]
  const seasons = /^en\b/.test(locale) ? NONE : ['2026-01-01', '2026-07-01'].map((day) => nameOf(zone, locale, 'long', new Date(day)))
  const places = countriesOf(zone).flatMap((code) => [countryNames(locale).of(code) ?? code, ...alsoCalled(code)])
  const names = [...(CITIES[zone] ?? NONE), ...places, name, ...spoken, ...seasons, zone, ...before(zone)].map(plainName)
  const all = { letters: LETTERS[english]?.toLowerCase().split(' ') ?? NONE, names }
  others.set(key, all)
  return all
}

/**
 * How a distance that is typed fits one in minutes: whole (`+4`, `utc+5:30`, `-0330`) 5, on its way there
 * (`+`, `+5:`, `+5:3`) 3, not at all 0; undefined where it is no distance.
 */
function distanceOf(typed: string, minutes: number) {
  const [, sign, digits] = typed.replace(/\s/g, '').replace('\u2212', '-').match(/^(?:gmt|utc)?([+-])([\d:.,]*)$/i) ?? typed.replace(/\s/g, '').match(/^(?:gmt|utc(?=\d)|(?=\d{1,2}[:.,]))()(\d[\d:.,]*)$/i) ?? NONE
  if (digits === undefined) return undefined
  // (`4` after its letters and `5:30` are ahead of UTC, and `5.5` is half an hour.)
  const asked = (sign || '+') + digits.replace(/[.,](\d*)$/, (_, part: string) => `:${part ? String(Math.round(Number(`0.${part}`) * 60)).padStart(2, '0') : ''}`)
  const [hours, rest] = [Math.floor(Math.abs(minutes) / 60), String(Math.abs(minutes) % 60).padStart(2, '0')]
  const written = [String(hours), String(hours).padStart(2, '0')].flatMap((h) => (minutes < 0 ? ['-'] : minutes ? ['+'] : ['+', '-']).flatMap((sign) => [...(rest === '00' ? [`${sign}${h}`] : NONE), `${sign}${h}:${rest}`, `${sign}${h}${rest}`]))
  return written.includes(asked) ? 5 : written.some((one) => one.startsWith(asked)) ? 3 : 0
}
/** A distance or letters are exact. Then what is written whole, a city that begins so, and what has it somewhere. */
const found: GlassFieldFilter = ({ label = '', keywords }, typed) => {
  const query = plainName(typed)
  if (!query || !keywords?.length) return true
  // (What follows them in the list is its second line again, and its heading, by which no zone is found.)
  const [zone, minutes, locale, name] = keywords
  // The ones most people mean come first among their like.
  const more = zone in CITIES || zone === 'UTC' ? 0.5 : 0
  const distance = distanceOf(typed, Number(minutes))
  if (distance !== undefined) return distance && distance + more
  const { letters, names } = othersOf(zone, locale, name)
  const city = plainName(label)
  if (letters.includes(query) || names.includes(query) || city === query) return 5 + more
  const place = placeOf(city, query)
  const best = place ? place + 1 : Math.max(0, ...names.map((name) => placeOf(name, query) - 1))
  return best && best + more
}

/** `wanted`: the whole list is needed. Until then it is the zone that is seen, and no more: the browser takes a while to name them all. */
function useZones({ zones: only, suggested, suggestedLabel = suggested ? 'Suggested' : 'Your time zone', allLabel = 'All time zones', date, locale: own }: GlassTimeZoneOptions, today: string | null, wanted: boolean, chosen: readonly (string | null | undefined)[]) {
  const locale = usePageLocale(own)
  const day = date && !Number.isNaN(Date.parse(`${date.slice(0, 10)}T12:00:00Z`)) ? date.slice(0, 10) : today
  const keys = [only?.join(' '), suggested?.join(' '), chosen.join(' ')]
  return useMemo(() => {
    const given = [...new Set(chosen.filter((zone): zone is string => !!zone))]
    if (!today || !day || !wanted) return given.map((zone): GlassFieldOption => ({ value: zone, label: cityOf(zoneOf(zone, !!today)) }))
    const first = (suggested ?? ['local']).map((zone) => (zone === 'local' ? localZone() : zoneOf(zone, true)))
    const held = new Map<string, string[]>()
    for (const zone of given) held.set(zoneOf(zone, true), [...(held.get(zoneOf(zone, true)) ?? []), zone])
    // (One that is held under an old name goes on under it: with the name of today it would be there twice.)
    return arranged(zonesIn(locale, day), { only: only?.map((zone) => zoneOf(zone, true)), suggested: first, suggestedLabel, allLabel, held: [...held.keys()] }).flatMap((option) => held.get(option.value)?.map((value) => ({ ...option, value })) ?? option)
  }, [locale, today, day, wanted, suggestedLabel, allLabel, ...keys])
}

/** The zones as another field takes them: `<GlassMultiSelect {...useTimeZoneOptions()} />`. */
export function useTimeZoneOptions({ chosen = NONE, ...options }: GlassTimeZoneOptions & { /** The zones that are chosen: the server writes their cities, they keep them where `zones` has them no more, and one that is held under an old name (`Asia/Calcutta`) is known by it. */ chosen?: readonly string[] } = {}) {
  return { options: useZones(options, useToday(), true, chosen), filter: found }
}

export function GlassTimeZonePicker({ zones, suggested, suggestedLabel, allLabel, date, locale, value, defaultValue, placeholder = 'Time zone', empty = 'No time zone found', start, onFocus, onValueChange, ...rest }: GlassTimeZonePickerProps) {
  const today = useToday()
  const [wanted, setWanted] = useState(false)
  // (An empty text, as a server says that there is none, is none.)
  const tidy = (zone: string | null | undefined) => (zone === undefined ? undefined : zone ? zoneOf(zone, !!today) : null)
  // The visitor's own zone is known once the page is alive. Until something else is chosen it is held here, and a reset goes back to it.
  const local = defaultValue === 'local' && value === undefined
  const [own, setOwn] = useState<string | null>()
  const field = useRef<HTMLElement | null>(null)
  // (Somebody may be in the field already when the page comes alive.)
  useEffect(() => {
    if (field.current?.contains(document.activeElement)) setWanted(true)
  }, [])
  useReset(field, local ? () => setOwn(undefined) : null, rest.form)
  const [now, first] = local ? [own === undefined ? today && localZone() : own] : [tidy(value), tidy(defaultValue)]
  const options = useZones({ zones, suggested, suggestedLabel, allLabel, date, locale }, today, wanted, [now, first])
  return (
    <GlassCombobox
      {...rest}
      options={options}
      filter={found}
      value={now}
      defaultValue={first}
      placeholder={placeholder}
      empty={empty}
      onValueChange={(zone) => {
        setOwn(zone)
        onValueChange?.(zone)
      }}
      start={
        <span ref={(icon) => void (field.current = icon?.parentElement ?? null)} className="contents">
          {start ?? <Glyph name="clock" className="opacity-60" />}
        </span>
      }
      onFocus={(event) => {
        setWanted(true)
        onFocus?.(event)
      }}
    />
  )
}

export default GlassTimeZonePicker
