'use client'

// What the fields that ask for a country share: the countries there are, a country's flag, its name in any language, and what
// else people call it.
//
//   <CountryFlag code="GE" />
//   countryNames('de').of('GE')     // Georgien
//
// Nothing is drawn or loaded: a flag is the system's emoji, a name the browser's own.
// COPY VERBATIM. MIT, see LICENSE.

/** Every country and territory of ISO 3166-1, and Kosovo under the code that is used for it. */
export const COUNTRIES: readonly string[] = (
  'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ ' +
  'DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP ' +
  'KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ ' +
  'OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ ' +
  'UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'
).split(' ')

/** A country's flag, as an emoji of its two letters. (Windows has none and shows the letters.) */
const flagOf = (code: string) => String.fromCodePoint(...Array.from(code, (letter) => 0x1f1a5 + letter.charCodeAt(0)))

export const CountryFlag = ({ code }: { code: string }) => (
  <span aria-hidden className="w-[1.3em] shrink-0 text-center text-[1.25em] leading-none">
    {flagOf(code)}
  </span>
)

/** The mark of no country in particular. */
export const Globe = () => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3.5 9h17M3.5 15h17M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" />
  </svg>
)

const known = new Map<string, Intl.DisplayNames>()
/** The names of countries in a language, by their ISO codes. */
export function countryNames(locale: string) {
  const names = known.get(locale) ?? new Intl.DisplayNames(locale, { type: 'region' })
  known.set(locale, names)
  return names
}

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
  US: ['US', 'USA', 'America', 'United States of America'],
  VA: ['Vatican', 'Holy See'],
  VN: ['Viet Nam'],
}

const NONE: never[] = []
/** A country's English name, and what else it is called. */
export const alsoCalled = (code: string) => [countryNames('en').of(code) ?? code, ...(ALSO[code] ?? NONE)]
