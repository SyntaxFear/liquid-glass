// Telephone numbers of the world, for GlassPhoneInput: for each country its code, how its numbers are
// written, how long they are, and the digit people dial before them at home. No package and no list of
// numbers in use: this knows how long a number is, never whether anybody answers it.
//
// One line is one country: its ISO code, its dial code, the shape of a number (each figure is so many
// digits, a dot is a space; a second shape after a slash is for longer ones), how many digits it has
// without the dial code, the trunk digit that is dialled at home and falls away after the code (`_`:
// none), and, where countries share a code, the first digits that are this one's.
// (Mexico's 1 is no trunk digit: it stood after the code in mobile numbers until 2019, and still does in old
// address books.)
// Countries of one code stand together, the one that a number belongs to when nothing says otherwise first.
// Names are not here: the browser knows them in every language (Intl.DisplayNames).
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

export type GlassPhoneCountry = {
  /** Its ISO 3166 code: `GE`. */
  code: string
  /** What stands after the plus: `995`. */
  dial: string
  /** How its numbers are written, shortest first. */
  shapes: string[]
  /** How many digits a number has, without the dial code. */
  min: number
  max: number
  /** What is dialled before a number at home, and is no part of it: `0`. */
  trunk: string
  /** The first digits that are its own, among the countries of its code. */
  leads: string[]
}

const TABLE = `
US 1 (3).3-4 10 1
AG 1 (3).3-4 10 1 268
AI 1 (3).3-4 10 1 264
AS 1 (3).3-4 10 1 684
BB 1 (3).3-4 10 1 246
BM 1 (3).3-4 10 1 441
BS 1 (3).3-4 10 1 242
CA 1 (3).3-4 10 1 204,226,236,249,250,257,263,273,289,306,343,354,365,367,368,382,403,416,418,428,431,437,438,450,468,474,506,514,519,548,579,581,584,587,604,613,639,647,672,683,705,709,742,753,778,780,782,807,819,825,867,873,879,902,905,942
DM 1 (3).3-4 10 1 767
DO 1 (3).3-4 10 1 809,829,849
GD 1 (3).3-4 10 1 473
GU 1 (3).3-4 10 1 671
JM 1 (3).3-4 10 1 658,876
KN 1 (3).3-4 10 1 869
KY 1 (3).3-4 10 1 345
LC 1 (3).3-4 10 1 758
MP 1 (3).3-4 10 1 670
MS 1 (3).3-4 10 1 664
PR 1 (3).3-4 10 1 787,939
SX 1 (3).3-4 10 1 721
TC 1 (3).3-4 10 1 649
TT 1 (3).3-4 10 1 868
VC 1 (3).3-4 10 1 784
VG 1 (3).3-4 10 1 284
VI 1 (3).3-4 10 1 340
RU 7 3.3-2-2 10 8
KZ 7 3.3-2-2 10 8 33622,7
EG 20 3.3.4 8-10 0
ZA 27 2.3.4 9 0
GR 30 3.3.4 10 _
NL 31 1.8 9 0
BE 32 3.2.2.2 8-9 0
FR 33 1.2.2.2.2 9 0
ES 34 3.2.2.2 9 _
HU 36 2.3.4 8-9 06
IT 39 3.3.4 6-12 _
VA 39 3.3.4 6-12 _ 06698
RO 40 3.3.3 9 0
CH 41 2.3.2.2 9 0
AT 43 3.7 4-13 0
GB 44 4.6 9-10 0
GG 44 4.6 10 0 1481,7781,7839,79111,79117
IM 44 4.6 10 0 1624,74576,7524,7624,7924
JE 44 4.6 10 0 1534,7509,77003,77007,77008,7797,7829,7937
DK 45 2.2.2.2 8 _
SE 46 2.3.2.2 7-9 0
NO 47 3.2.3 8 _
SJ 47 3.2.3 8 _ 79
PL 48 3.3.3 9 _
DE 49 3.8 5-15 0
PE 51 3.3.3 8-9 0
MX 52 3.3.4 10 1
CU 53 1.7 6-10 0
AR 54 2.4-4/1.2.4-4 10-11 0
BR 55 (2).5-4 10-11 0
CL 56 1.4.4 9 _
CO 57 3.3.4 10 0
VE 58 3-7 10 0
MY 60 2-3.4/2-4.4 8-10 0
AU 61 3.3.3 9 0
CC 61 3.3.3 9 0 89162
CX 61 3.3.3 9 0 89164
ID 62 3-4-4 7-12 0
PH 63 3.3.4 6-10 0
NZ 64 2.3.4 8-10 0
SG 65 4.4 8 _
TH 66 2.3.4 8-9 0
JP 81 2-4-4 9-10 0
KR 82 2-4-4 8-10 0
VN 84 3.3.3 9-10 0
CN 86 3.4.4 10-11 0
TR 90 3.3.2.2 10 0
IN 91 5.5 10 0
PK 92 3.7 9-10 0
AF 93 2.3.4 9 0
LK 94 2.3.4 9 0
MM 95 1.3.4 6-10 0
IR 98 3.3.4 10 0
SS 211 3.3.3 9 0
MA 212 1.2.2.2.2 9 0
EH 212 1.2.2.2.2 9 0 5288,5289
DZ 213 3.2.2.2 8-9 0
TN 216 2.3.3 8 _
LY 218 2-7 9 0
GM 220 3.4 7-9 _
SN 221 2.3.2.2 9 _
MR 222 2.2.2.2 8 _
ML 223 2.2.2.2 8 _
GN 224 3.2.2.2 8-9 _
CI 225 2.2.2.4 10 _
BF 226 2.2.2.2 8 _
NE 227 2.2.2.2 8 _
TG 228 2.2.2.2 8 _
BJ 229 2.2.2.2.2 10 _
MU 230 4.4 7-8 _
LR 231 2.3.4 7-9 0
SL 232 2.6 8 0
GH 233 2.3.4 9 0
NG 234 3.3.4 10 0
TD 235 2.2.2.2 8 _
CF 236 2.2.2.2 8 _
CM 237 1.2.2.2.2 9 _
CV 238 3.2.2 7 _
ST 239 3.4 7 _
GQ 240 3.3.3 9 _
GA 241 2.2.2.2 7-8 _
CG 242 2.3.4 9 _
CD 243 3.3.3 7-10 0
AO 244 3.3.3 9 _
GW 245 3.3.3 9 _
IO 246 3.4 7 _
AC 247 5 5 _
SC 248 1.3.3 7 _
SD 249 2.3.4 9 0
RW 250 3.3.3 8-9 0
ET 251 2.3.4 9 0
SO 252 1.7 7-9 0
DJ 253 2.2.2.2 8 _
KE 254 3.6 7-9 0
TZ 255 3.3.3 9 0
UG 256 3.6 9 0
BI 257 2.2.2.2 8 _
MZ 258 2.3.4 8-9 _
ZM 260 2.3.4 9 0
MG 261 2.2.3.2 9 0
RE 262 3.2.2.2 9 0
YT 262 3.2.2.2 9 0 269,639
ZW 263 2.3.4 9 0
NA 264 2.3.4 8-9 0
MW 265 3.2.2.2 7-9 0
LS 266 4.4 8 _
BW 267 2.3.3 7-8 _
SZ 268 4.4 8 _
KM 269 3.2.2 7 _
SH 290 5 4-5 _
TA 290 4 4 _ 8
ER 291 1.3.3 7 0
AW 297 3.4 7 _
FO 298 2.2.2 6 _
GL 299 2.2.2 6 _
GI 350 4.4 8 _
PT 351 3.3.3 9 _
LU 352 3.3.3 4-11 _
IE 353 2.3.4 7-10 0
IS 354 3.4 7-9 _
AL 355 2.3.4 8-9 0
MT 356 4.4 8 _
CY 357 2.6 8 _
FI 358 2.3.4 5-10 0
AX 358 2.3.4 6-10 0 18
BG 359 2.3.3/2.3.4 6-9 0
LT 370 3.5 8 0
LV 371 2.3.3 8 _
EE 372 4.4 7-8 _
MD 373 3.2.3 8 0
AM 374 2.6 8 0
BY 375 2.3-2-2 9 80
AD 376 3.3 6-9 _
MC 377 1.2.2.2.2 8-9 0
SM 378 2.2.2.2 6-10 _
UA 380 2.3.2.2 9 0
RS 381 2.3.4 7-10 0
ME 382 2.3.3 8 0
XK 383 2.3.3 8 0
HR 385 2.3.4 8-9 0
SI 386 2.3.3 8 0
BA 387 2.3.3 8-9 0
MK 389 2.3.3 8 0
CZ 420 3.3.3 9 _
SK 421 3.3.3 9 0
LI 423 3.2.2/3.3.3 7-9 0
FK 500 5 5 _
BZ 501 3-4 7 _
GT 502 4.4 8 _
SV 503 4.4 8 _
HN 504 4-4 8 _
NI 505 4.4 8 _
CR 506 4.4 8 _
PA 507 4-4 7-8 _
PM 508 2.2.2/3.2.2.2 6-9 0
HT 509 2.2.4 8 _
GP 590 3.2.2.2 9 0
BL 590 3.2.2.2 9 0
MF 590 3.2.2.2 9 0
BO 591 8 8 0
GY 592 3.4 7 _
EC 593 2.3.4 8-9 0
GF 594 3.2.2.2 9 0
PY 595 3.6 7-9 0
MQ 596 3.2.2.2 9 0
SR 597 3-4 6-7 _
UY 598 2.3.3 8 0
CW 599 1.3.4 7-8 _
BQ 599 3.4 7 _ 3,4,7
TL 670 4.4 7-8 _
NF 672 1.5 6 _
BN 673 3.4 7 _
NR 674 3.4 7 _
PG 675 4.4 7-8 _
TO 676 3.4 5-7 _
SB 677 2.5 5-7 _
VU 678 3.4 5-7 _
FJ 679 3.4 7 _
PW 680 3.4 7 _
WF 681 2.2.2 6 _
CK 682 2.3 5 _
NU 683 3.4 4-7 _
WS 685 2.5 5-10 _
KI 686 8 5-8 0
NC 687 2.2.2 6 _
TV 688 2.4 5-7 _
PF 689 2.2.2.2 8 _
TK 690 4 4-7 _
FM 691 3.4 7 _
MH 692 3-4 7 1
KP 850 3.3.4 8-10 0
HK 852 4.4 8 _
MO 853 4.4 8 _
KH 855 2.3.3/2.3.4 8-9 0
LA 856 2.2.3.3 8-10 0
BD 880 4-6 6-10 0
TW 886 3.3.3 8-9 0
MV 960 3-4 7 _
LB 961 2.3.3 7-8 0
JO 962 1.4.4 8-9 0
SY 963 3.3.3 8-9 0
IQ 964 3.3.4 8-10 0
KW 965 3.5 8 _
SA 966 2.3.4 9 0
YE 967 3.3.3 7-9 0
OM 968 4.4 8 _
PS 970 3.3.3 8-9 0
AE 971 2.3.4 8-9 0
IL 972 2-3-4 8-9 0
BH 973 4.4 8 _
QA 974 4.4 8 _
BT 975 2.2.2.2 7-8 _
MN 976 4.4 8-10 0
NP 977 3-7 8-10 0
TJ 992 2.3.4 9 _
TM 993 2.2-2-2 8 8
AZ 994 2.3.2.2 9 0
GE 995 3.2.2.2 9 0
KG 996 3.3.3 9 0
UZ 998 2.3.2.2 9 _
`

/** Every country that has numbers of its own, by dial code. */
export const PHONE_COUNTRIES: GlassPhoneCountry[] = TABLE.trim()
  .split('\n')
  .map((line) => {
    const [code, dial, shapes, length, trunk, leads] = line.split(' ')
    const [min, max = min] = length.split('-').map(Number)
    return { code, dial, shapes: shapes.split('/'), min, max, trunk: trunk === '_' ? '' : trunk, leads: leads?.split(',') ?? [] }
  })
const byCode = new Map<string, GlassPhoneCountry>()
/** The countries of each dial code. No code begins with another one, so the first that fits is the one. */
const byDial = new Map<string, GlassPhoneCountry[]>()
for (const country of PHONE_COUNTRIES) {
  byCode.set(country.code, country)
  byDial.set(country.dial, [...(byDial.get(country.dial) ?? []), country])
}

/** The country of an ISO code, or the first in the table for one that is not in it. */
export const phoneCountry = (code: string) => byCode.get(code.toUpperCase()) ?? PHONE_COUNTRIES[0]

/** A number as far as it is written. */
export type PhoneNumber = {
  country: GlassPhoneCountry
  /** What stands after the dial code, with the trunk digit if it was written. */
  digits: string
  /** What stands after a plus while no country's code begins like it; there are no `digits` then. */
  plus?: string
}

/** The digits in a text, as 0 to 9: Arabic, Persian and full-width ones too. */
export const digitsOf = (text: string) => text.replace(/[\u0660-\u0669\u06f0-\u06f9\uff10-\uff19]/g, (digit) => String(digit.charCodeAt(0) & 15)).replace(/\D/g, '')

/** The trunk digit at the start of these, if it is one. (In Russia a number may begin with an 8 of its own: there it is one digit too many that tells.) */
const trunkOf = ({ trunk, max }: GlassPhoneCountry, digits: string) => (trunk && digits.startsWith(trunk) && (trunk[0] !== '8' || digits.length > max) ? trunk : '')
/** The number as it is dialled after the code. */
const nationalOf = ({ country, digits }: PhoneNumber) => digits.slice(trunkOf(country, digits).length)

/** Whose number it is, among the countries of one dial code: by its first digits, else the one there is, else the first. */
function ownerOf(dial: string, national: string, now: GlassPhoneCountry) {
  const all = byDial.get(dial) ?? [now]
  const sure = all.find(({ leads }) => leads.some((lead) => national.startsWith(lead)))
  if (sure) return sure
  return now.dial === dial && (!now.leads.length || now.leads.some((lead) => lead.startsWith(national))) ? now : all[0]
}

/**
 * Reads a number however it is written: at home (`0555 12-34-56`, in the country there is), or from
 * abroad (`+995 555…`, `00995…`), which says its country itself. `fixed`: the country was chosen by hand,
 * and digits alone do not change it.
 */
export function readPhone(text: string, now: GlassPhoneCountry, fixed = false): PhoneNumber {
  const sign = Math.max(text.lastIndexOf('+'), text.lastIndexOf('\uff0b'))
  const all = digitsOf(sign < 0 ? text : text.slice(sign))
  // (No number has more than 15 digits, its dial code among them.)
  const cut = (country: GlassPhoneCountry, digits: string) => digits.slice(0, 15 - country.dial.length + trunkOf(country, digits).length)
  if (sign < 0 && !all.startsWith('00')) {
    const country = fixed ? now : ownerOf(now.dial, nationalOf({ country: now, digits: all }), now)
    return { country, digits: cut(country, all) }
  }
  const abroad = sign < 0 ? all.slice(2) : all
  for (const length of [1, 2, 3]) {
    const dial = abroad.slice(0, length)
    if (dial.length < length || !byDial.has(dial)) continue
    const country = ownerOf(dial, abroad.slice(length), now)
    // (`+44 (0)20…`: the trunk digit has no place there.)
    const digits = nationalOf({ country, digits: abroad.slice(length) })
    return { country: ownerOf(dial, digits, now), digits: cut(country, digits) }
  }
  return { country: now, digits: '', plus: abroad.slice(0, 15) }
}

const roomOf = (shape: string) => Array.from(shape.matchAll(/\d/g), Number).reduce((sum, n) => sum + n, 0)

/** The number as it is written in its country, as far as it goes; digits that are too many stand at the end. */
export function writePhone(number: PhoneNumber): string {
  const { country, digits, plus } = number
  if (plus !== undefined) return `+${plus}`
  const national = nationalOf(number)
  const trunk = digits.slice(0, digits.length - national.length)
  const shape = country.shapes.find((one) => roomOf(one) >= national.length) ?? country.shapes[country.shapes.length - 1]
  let text = ''
  let between = ''
  let at = 0
  for (const part of shape) {
    if (!/\d/.test(part)) between += part === '.' ? ' ' : part
    else if (at < national.length) {
      text += between + national.slice(at, at + Number(part))
      at += Number(part)
      between = ''
    }
  }
  // (A bracket opens once there is something to close it for.)
  if (!text.includes(')')) text = text.replace('(', '')
  text += national.slice(at)
  // `0555 12…`, `(011) 9…`, but `8 912…`
  return trunk === '0' ? text.replace(/^\(?/, (bracket) => `${bracket}0`) : trunk && text ? `${trunk} ${text}` : trunk + text
}

/** As E.164 has it, `+995555123456`, as far as it goes; an empty text for none. */
export function phoneValue(number: PhoneNumber): string {
  if (number.plus !== undefined) return `+${number.plus}`
  const national = nationalOf(number)
  return national && `+${number.country.dial}${national}`
}

/** Whether it is as long as its country's numbers are. It says nothing of whether there is such a number. */
export function isWholePhone(number: PhoneNumber): boolean {
  const { length } = nationalOf(number)
  return number.plus === undefined && length >= number.country.min && length <= number.country.max
}

/** The same without its trunk digit, as it stands after the dial code. */
export const tidyPhone = (number: PhoneNumber): PhoneNumber => ({ ...number, digits: nationalOf(number) })

/** What a number of this country looks like, in noughts. */
export const phoneShape = ({ shapes }: GlassPhoneCountry) => shapes[shapes.length - 1].replace(/\d/g, (n) => '0'.repeat(Number(n))).replaceAll('.', ' ')
