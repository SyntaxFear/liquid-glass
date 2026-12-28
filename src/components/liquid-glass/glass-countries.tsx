'use client'

// What the fields that ask for a country share: a country's flag, and its name in any language.
//
//   <CountryFlag code="GE" />
//   countryNames('de').of('GE')     // Georgien
//
// Nothing is drawn or loaded: a flag is the system's emoji, a name the browser's own.
// COPY VERBATIM. MIT, see LICENSE.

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
