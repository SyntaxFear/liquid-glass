'use client'

// GlassLanguageSwitcher — a button that says which language the page is in, and the menu it grows into with the others.
//
//   ( 🌐 Deutsch ⌄ )     <GlassLanguageSwitcher languages={['en', 'de', 'ka']} value={language} onValueChange={setLanguage} />
//
// Every language is written in itself, so that whoever needs it can read it, with its name in the page's language
// quietly after it. No flags: a language is not a country. Give a language an `href` and its row is a real link to the
// page in it, which a middle press opens in a new tab. (The rows are on the page only while the menu is open: a search
// engine learns of the other pages from the `<link rel="alternate" hreflang>` in your page's head.)
//
// The value is a language tag (`de`, `pt-BR`). One that is not in the list finds the nearest: `de-AT` is `de`,
// `zh-TW` is `zh-Hant`. Without a value it is the page's own `lang`.
// The menu is GlassMenu (its glass, its keys, typing to find a row). Needs @ui-sdk/core and @ui-sdk/react.
// COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'

import type { GlassTempo } from './engine'
import { countryNames, Globe } from './glass-countries'
import { usePageLocale } from './glass-dates'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuTrigger, type GlassMenuContentProps } from './glass-menu'
import { noWider, giveWay, Glyph, QUIET_ON_GLASS } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import type { GlassSurface } from './glass-surface'

export type GlassLanguage = {
  /** Its tag: `de`, `pt-BR`, `zh-Hant`. */
  value: string
  /** Its name, in itself. Default from the tag. */
  label?: string
  /** The page in this language: the row is then a link to it. */
  href?: string
}

export type GlassLanguageSwitcherProps = {
  /** The languages, in your order, by their tags or with what else is to be said of them. */
  languages: readonly (string | GlassLanguage)[]
  /** The language the page is in, when it is yours to keep. */
  value?: string
  /** The one at first. Default the page's own `lang`. */
  defaultValue?: string
  /** Called with the `value` of the language that is chosen, for a link just before it is followed. */
  onValueChange?: (value: string) => void
  /** What the button shows after the globe: the language's name, its code or nothing. Default `name`. */
  display?: 'name' | 'code' | 'icon'
  /** `plain` leaves the button's glass out, for a bar or a panel that is glass already. Default `glass`. */
  variant?: 'glass' | 'plain'
  /** 32, 40 or 48 px, as GlassButton. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** In place of the globe. */
  icon?: ReactNode
  /** The language the quiet names are written in. Default the page's own `lang`. */
  locale?: string
  /** Where the menu lies against the button. Default `bottom` and `start`; it flips where there is no room. */
  side?: GlassMenuContentProps['side']
  align?: GlassMenuContentProps['align']
  /** Whether the menu is open. Pass it to control it. */
  open?: boolean
  /** Whether it starts open. Default `false`. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  /** Which glass the button is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `quick`: the menu opens in 250 ms and shuts in 200. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  id?: string
  /** What is switched here. Default `Language`; the language is said after it. */
  'aria-label'?: string
  /** On the button: its width, its corners and its place. */
  className?: string
}

/** The languages in themselves. (No browser has them all, and one that lacks Georgian calls it so in English.) */
const NAMES: Record<string, string> = {
  af: 'Afrikaans', am: 'አማርኛ', ar: 'العربية', az: 'Azərbaycan', be: 'Беларуская', bg: 'Български', bn: 'বাংলা', bs: 'Bosanski', ca: 'Català', cs: 'Čeština', cy: 'Cymraeg', da: 'Dansk', de: 'Deutsch',
  el: 'Ελληνικά', en: 'English', eo: 'Esperanto', es: 'Español', et: 'Eesti', eu: 'Euskara', fa: 'فارسی', fi: 'Suomi', fil: 'Filipino', fo: 'Føroyskt', fr: 'Français', ga: 'Gaeilge', gd: 'Gàidhlig',
  gl: 'Galego', gu: 'ગુજરાતી', he: 'עברית', hi: 'हिन्दी', hr: 'Hrvatski', hu: 'Magyar', hy: 'Հայերեն', id: 'Bahasa Indonesia', is: 'Íslenska', it: 'Italiano', ja: '日本語', ka: 'ქართული',
  kk: 'Қазақ тілі', km: 'ខ្មែរ', kn: 'ಕನ್ನಡ', ko: '한국어', ky: 'Кыргызча', lb: 'Lëtzebuergesch', lo: 'ລາວ', lt: 'Lietuvių', lv: 'Latviešu', mk: 'Македонски', ml: 'മലയാളം', mn: 'Монгол', mr: 'मराठी',
  ms: 'Bahasa Melayu', mt: 'Malti', my: 'မြန်မာ', nb: 'Norsk bokmål', ne: 'नेपाली', nl: 'Nederlands', nn: 'Norsk nynorsk', no: 'Norsk', pa: 'ਪੰਜਾਬੀ', pl: 'Polski', ps: 'پښتو', pt: 'Português',
  rm: 'Rumantsch', ro: 'Română', ru: 'Русский', sk: 'Slovenčina', sl: 'Slovenščina', so: 'Soomaali', sq: 'Shqip', sr: 'Српски', sv: 'Svenska', sw: 'Kiswahili', ta: 'தமிழ்', te: 'తెలుగు', th: 'ไทย',
  tr: 'Türkçe', uk: 'Українська', ur: 'اردو', uz: 'O‘zbek', vi: 'Tiếng Việt', zh: '中文', zu: 'IsiZulu',
  'en-GB': 'English (UK)', 'en-US': 'English (US)', 'es-419': 'Español (Latinoamérica)', 'pt-BR': 'Português (Brasil)', 'pt-PT': 'Português (Portugal)', 'sr-Latn': 'Srpski', 'zh-CN': '简体中文', 'zh-Hans': '简体中文', 'zh-Hant': '繁體中文', 'zh-HK': '繁體中文（香港）', 'zh-TW': '繁體中文',
}

const tagOf = (tag: string) => {
  try {
    return new Intl.Locale(tag.replaceAll('_', '-'))
  } catch {
    // (Not a language at all, `klingon!`: it is what it says.)
  }
}
const baseOf = (tag: string) => tagOf(tag)?.language ?? tag
/** A capital at its beginning, as at the beginning of a line. (Georgian has none there.) */
const capital = (text: string, locale: string) => text.replace(/^(?!\p{Script=Georgian})\p{Ll}/u, (letter) => letter.toLocaleUpperCase(locale))

/** A language in itself. Its country is named where another of the list is the same language. */
function ownName(tag: string, alone: boolean): string {
  const locale = tagOf(tag)
  if (!locale) return tag
  // (Without its extensions, `ar-u-nu-latn`: a language has no name with them.)
  const { language, script, region, baseName } = locale
  const base = NAMES[language]
  // (Chinese is written in two ways, and says which.)
  const exact = NAMES[baseName]
  if (exact && (language === 'zh' || script || !alone)) return exact
  if (base && (alone || !region) && !script) return base
  if (base && region && !script) return `${base} (${countryNames(baseName).of(region)})`
  return capital(new Intl.DisplayNames(baseName, { type: 'language' }).of(baseName) ?? tag, baseName)
}
/** The same in the page's language. */
function namedIn(page: string, tag: string, alone: boolean): string {
  const locale = tagOf(tag)
  if (!locale) return tag
  return capital(new Intl.DisplayNames(page, { type: 'language' }).of(alone && !locale.script && locale.language !== 'zh' ? locale.language : locale.baseName) ?? tag, page)
}

/** (Norwegian without more is Bokmål, nearly always.) */
const spoken = (language: string) => (language === 'no' ? 'nb' : language)
/** The one of `tags` that is nearest to a language: the same, then the same as it is written there: of the same country, of none, of another. Then in another script. */
function nearest(tags: string[], wanted: string) {
  const full = (tag: string) => tagOf(tag)?.maximize()
  const asked = full(wanted)
  const near = (tag: string) => {
    if (tag.replaceAll('_', '-').toLowerCase() === wanted.replaceAll('_', '-').toLowerCase()) return 5
    const own = full(tag)
    if (!asked || !own || spoken(own.language) !== spoken(asked.language)) return 0
    return own.script !== asked.script ? 1 : own.region === asked.region ? 4 : tagOf(tag)?.region ? 2 : 3
  }
  const best = Math.max(0, ...tags.map(near))
  return best ? tags.find((tag) => near(tag) === best) : undefined
}

const SIZES = { sm: { box: 'h-8 gap-1.5!', text: 'text-[13px]!', pad: 'px-3.5', round: 'w-8 px-0' }, md: { box: 'h-10', text: 'text-sm!', pad: 'px-4', round: 'w-10 px-0' }, lg: { box: 'h-12', text: '', pad: 'px-5', round: 'w-12 px-0' } }
/** A GlassSoftButton of the same height. */
const PLAIN = { sm: 'md', md: 'lg', lg: 'xl' } as const

/** A list longer than the window opens at the language the page is in. (It stands in the menu, so it is there as long as that is open.) */
function Reveal({ rows }: { rows: RefObject<HTMLElement | null> }) {
  useLayoutEffect(() => {
    const row = rows.current?.querySelector<HTMLElement>('[aria-checked=true],[aria-current]')
    const list = row?.closest('[data-glass-list]')
    if (!row || !list) return
    // (How tall it may be is known once it has its place.)
    const size = new ResizeObserver(() => {
      if (list.scrollHeight <= list.clientHeight) return
      const [box, own] = [list.getBoundingClientRect(), row.getBoundingClientRect()]
      list.scrollTop += own.top + own.height / 2 - box.top - box.height / 2
      // (With the keys the focus is on the first row, which is out of sight now.)
      if (rows.current?.contains(document.activeElement)) row.focus({ preventScroll: true })
      size.disconnect()
    })
    size.observe(list)
    return () => size.disconnect()
  }, [rows])
  return null
}

export function GlassLanguageSwitcher({ languages, value: given, defaultValue, onValueChange, display = 'name', variant = 'glass', size = 'md', icon, locale, side, align, open, defaultOpen, onOpenChange, disabled = false, surface, tempo, id, 'aria-label': label = 'Language', className = '' }: GlassLanguageSwitcherProps) {
  const page = usePageLocale(locale)
  const lang = usePageLocale()
  const [own, setOwn] = useState(defaultValue)
  // (What was chosen stands until the page says another language: it follows that. One with a `defaultValue` keeps its own.)
  const [said, setSaid] = useState(lang)
  if (said !== lang) {
    setSaid(lang)
    if (defaultValue === undefined && !own?.startsWith(`${lang}-`)) setOwn(undefined)
  }
  const value = given === undefined ? own : given
  const setValue = (next: string) => {
    setOwn(next)
    onValueChange?.(next)
  }
  const list = [...new Map(languages.map((one) => (typeof one === 'string' ? { value: one } : one)).map((one): [string, GlassLanguage] => [one.value, one])).values()]
  const alone = (tag: string) => list.filter((one) => baseOf(one.value) === baseOf(tag)).length < 2
  const nameOf = (one: GlassLanguage) => one.label ?? ownName(one.value, alone(one.value))
  const tag = nearest(list.map((one) => one.value), value ?? lang)
  const current = list.find((one) => one.value === tag)

  const rows = useRef<HTMLDivElement>(null)
  const shown = current && display !== 'icon'
  const inside = (
    <>
      {icon ?? <Globe />}
      {shown && (
        // (A server may know the name of a rare language that this browser does not: what it wrote stays.)
        <span suppressHydrationWarning lang={display === 'name' ? current.value : undefined} className="max-w-48 min-w-0 truncate">
          {display === 'name' ? nameOf(current) : (alone(current.value) ? baseOf(current.value) : current.value).toUpperCase()}
        </span>
      )}
      {shown && <Glyph name="chevron-down" className="opacity-60" />}
    </>
  )
  const button = { id, disabled: disabled || !list.length, 'aria-label': current ? `${label}, ${nameOf(current)}` : label, suppressHydrationWarning: true }
  const s = SIZES[size]
  return (
    <GlassMenu {...{ open, defaultOpen, onOpenChange, surface, tempo }}>
      {variant === 'glass' ? (
        <GlassMenuTrigger {...button} className={`${noWider(className)} *:min-w-0 *:max-w-full ${giveWay(className, `${s.box} ${s.text} ${shown ? s.pad : s.round}`)} ${className}`}>
          {inside}
        </GlassMenuTrigger>
      ) : (
        <GlassMenuTrigger asChild>
          <GlassSoftButton {...button} variant="bare" size={PLAIN[size]} iconOnly={!shown} className={`${noWider(className)} data-[open]:opacity-100 *:min-w-0 *:max-w-full ${className}`}>
            {inside}
          </GlassSoftButton>
        </GlassMenuTrigger>
      )}
      <GlassMenuContent side={side} align={align} aria-label={label}>
        <GlassMenuRadioGroup ref={rows} aria-label={label} value={tag ?? ''} onValueChange={(next) => setValue(String(next))}>
          {list.map((one) => {
            const [name, quiet] = [nameOf(one), namedIn(page, one.value, alone(one.value))]
            const words = (
              <>
                <span lang={one.value}>{name}</span>{' '}
                {quiet.toLowerCase() !== name.toLowerCase() && <span className={`text-[13px] font-normal ${QUIET_ON_GLASS}`}>{quiet}</span>}
              </>
            )
            return one.href === undefined ? (
              <GlassMenuRadioItem key={one.value} value={one.value} closeOnSelect>
                {words}
              </GlassMenuRadioItem>
            ) : (
              <GlassMenuItem key={one.value} asChild>
                <a
                  href={one.href}
                  hrefLang={one.value}
                  aria-current={one.value === tag ? 'true' : undefined}
                  // (With one of these keys it opens somewhere else, and this page stays in its language.)
                  onClick={(event) => event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || (setValue(one.value), addEventListener('pageshow', (back) => back.persisted && document.documentElement.lang === lang && setOwn(own), { once: true }))}
                >
                  {words}
                  {one.value === tag && (
                    <span className="ms-auto ps-4">
                      <span aria-hidden className="block size-2 rounded-full bg-current" />
                    </span>
                  )}
                </a>
              </GlassMenuItem>
            )
          })}
        </GlassMenuRadioGroup>
        <Reveal rows={rows} />
      </GlassMenuContent>
    </GlassMenu>
  )
}

export default GlassLanguageSwitcher
