// What GlassCardInput knows of payment cards: whose a number is by how it begins, how long it is, how it is
// grouped, and whether its last digit fits the others. No React and no network: it says that a number is written
// right, never that there is such a card. COPY VERBATIM. MIT, see LICENSE.

export type GlassCardBrand = 'visa' | 'mastercard' | 'amex' | 'discover' | 'diners' | 'jcb' | 'unionpay' | 'maestro'
/** As far as they are written: the digits of the number, `MM/YY`, and the digits of the code. */
export type GlassCardValue = { number: string; expiry: string; cvc: string }

type Kind = { name: string; begins: RegExp; lengths: number[]; /** The one nearly all of them have. */ usual: number; groups: number[]; cvc: number; /** Some have a last digit that proves nothing. */ unchecked?: boolean }
const FOURS = [4, 4, 4, 4, 3]
const TO_19 = [16, 17, 18, 19]
/** The first that fits: UnionPay's 62 before Discover's 6, Maestro's few beginnings last. */
export const CARD_BRANDS: Record<GlassCardBrand, Kind> = {
  visa: { name: 'Visa', begins: /^4/, lengths: [13, 16, 19], usual: 16, groups: FOURS, cvc: 3 },
  mastercard: { name: 'Mastercard', begins: /^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/, lengths: [16], usual: 16, groups: FOURS, cvc: 3 },
  amex: { name: 'Amex', begins: /^3[47]/, lengths: [15], usual: 15, groups: [4, 6, 5], cvc: 4 },
  diners: { name: 'Diners', begins: /^3(0[0-5]|095|[689])/, lengths: [14], usual: 14, groups: [4, 6, 4], cvc: 3 },
  jcb: { name: 'JCB', begins: /^35(2[89]|[3-8])/, lengths: TO_19, usual: 16, groups: FOURS, cvc: 3 },
  unionpay: { name: 'UnionPay', begins: /^62/, lengths: TO_19, usual: 16, groups: FOURS, cvc: 3, unchecked: true },
  discover: { name: 'Discover', begins: /^6(011|4[4-9]|5)/, lengths: TO_19, usual: 16, groups: FOURS, cvc: 3 },
  maestro: { name: 'Maestro', begins: /^(50|5[6-8]|6[37])/, lengths: [12, 13, 14, 15, 16, 17, 18, 19], usual: 16, groups: FOURS, cvc: 3 },
}
const BRANDS = Object.keys(CARD_BRANDS) as GlassCardBrand[]
const LONGEST = 19

/** The digits in a text, as 0 to 9: Arabic, Persian and full-width ones too. */
export const cardDigits = (text: string) => text.replace(/[\u0660-\u0669\u06f0-\u06f9\uff10-\uff19]/g, (digit) => String(digit.charCodeAt(0) & 15)).replace(/\D/g, '')

/** Whose card it is, or `null` while its first digits do not say. */
export const cardBrand = (digits: string): GlassCardBrand | null => BRANDS.find((brand) => CARD_BRANDS[brand].begins.test(digits)) ?? null
const longest = (digits: string) => {
  const brand = cardBrand(digits)
  return brand ? Math.max(...CARD_BRANDS[brand].lengths) : LONGEST
}

/** Whether the last digit fits the others (Luhn): it catches a digit that is wrong and two that are the wrong way round. */
const fits = (digits: string) => {
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    const digit = Number(digits[digits.length - 1 - i]) * (i % 2 ? 2 : 1)
    sum += digit > 9 ? digit - 9 : digit
  }
  return sum % 10 === 0
}
/** Whether the number is written right: as long as those of its brand, with a last digit that fits. */
export function isCardNumber(digits: string) {
  const brand = cardBrand(digits)
  const { lengths, unchecked } = brand ? CARD_BRANDS[brand] : { lengths: CARD_BRANDS.maestro.lengths, unchecked: false }
  return lengths.includes(digits.length) && !/^0+$/.test(digits) && (!!unchecked || fits(digits))
}
/** Whether it has as many digits as nearly all of its brand: nobody has to write on. (Where no last digit says that a shorter one is whole, as many as there can be: a UnionPay number may have 16 to 19.) */
export const isUsualLength = (digits: string) => {
  const { usual, unchecked, lengths } = CARD_BRANDS[cardBrand(digits) ?? 'visa']
  return digits.length === (unchecked ? Math.max(...lengths) : usual)
}

/** A number at the beginning of a text, as its groups say, with no stroke of a date behind it: `6212 3456 7890 0000 003`, or 16 to 19 digits in one, or 6 and 13. */
const AT_FIRST = /^\D*(\d{16,19}|\d{6}[\s-]\d{13}|\d{4}([\s-])\d{4}\2\d{4}\2\d{4}(?:\2\d{3}|\2\d{1,2}(?!\s*[/.-]))?)(?![\d/])/

/** The number's digits, no more than there can be. `pasted`: with something after it (`4242 4242 4242 4242 12/28`), the number is its first digits that fit, or its first groups where no last digit says it. */
export function readCardNumber(text: string, pasted = false) {
  const all = cardDigits(text)
  const { usual, unchecked } = CARD_BRANDS[cardBrand(all) ?? 'visa']
  const [, first] = (pasted && unchecked && AT_FIRST.exec(text.replace(/\p{Nd}/gu, cardDigits))) || []
  if (first) return cardDigits(first)
  return pasted && all.length > usual && !isCardNumber(all) && isCardNumber(all.slice(0, usual)) ? all.slice(0, usual) : all.slice(0, longest(all))
}
/** As it stands on the card: `4242 4242 4242 4242`, `3782 822463 10005`. */
export function writeCardNumber(digits: string) {
  const brand = cardBrand(digits)
  const parts: string[] = []
  let at = 0
  for (const size of brand ? CARD_BRANDS[brand].groups : FOURS) {
    if (at < digits.length) parts.push(digits.slice(at, at + size))
    at += size
  }
  return parts.join(' ')
}

/**
 * Month and year as `MM/YY`, as far as they are written, out of anything a person or a browser writes: `12/28`,
 * `12 / 2028`, `2028-12`, `1228`, `5` (which can only be May). A year of four digits is three for a moment, `12/202`.
 */
export function readCardExpiry(text: string) {
  const [, year, after] = /^\D*(\d{4})\D+(\d{1,2})\D*$/.exec(text.replace(/\p{Nd}/gu, cardDigits)) ?? []
  if (year) return `${after.padStart(2, '0')}/${year.slice(2)}`
  const [, one, rest] = /^\D*(\d)\D+(.*)$/.exec(text.replace(/\p{Nd}/gu, cardDigits)) ?? []
  let digits = one && one !== '0' ? `0${one}${cardDigits(rest)}` : cardDigits(text)
  // (No month begins with 2, and there is no 13th: a nought was left out.)
  if (/^[2-9]/.test(digits) || /^1[3-9]/.test(digits)) digits = `0${digits}`
  const month = digits.slice(0, 2)
  const written = digits.slice(2)
  const short = /^20\d\d/.test(written) ? written.slice(2, 4) : /^20\d/.test(written) ? written.slice(0, 3) : written.slice(0, 2)
  return digits.length < 2 ? digits : `${month}/${short}`
}
/** `12 / 28`; the stroke stands as soon as there is a month. */
export const writeCardExpiry = (expiry: string) => expiry.replace('/', ' / ')

export type GlassCardProblem = 'expiry' | 'past'
/** What is wrong with a date on a card, today. A card is good until the last day of its month. */
export function cardExpiryProblem(expiry: string, today: Date): GlassCardProblem | null {
  const [, month, year] = /^(0[1-9]|1[0-2])\/(\d\d)$/.exec(expiry) ?? []
  if (!month) return 'expiry'
  const months = (2000 + Number(year) - today.getFullYear()) * 12 + Number(month) - 1 - today.getMonth()
  // (No card is good for more than twenty years: 28 meant for 26 is let through, 82 is not.)
  return months < 0 ? 'past' : months > 240 ? 'expiry' : null
}
/** How many digits its security code has: 4 on an American Express, else 3; either while nobody knows. */
export const isCardCode = (cvc: string, brand: GlassCardBrand | null) => (brand ? cvc.length === CARD_BRANDS[brand].cvc : cvc.length === 3 || cvc.length === 4)
