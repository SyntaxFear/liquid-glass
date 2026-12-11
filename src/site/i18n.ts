// Locales and URLs. English lives at the root (/docs/…), Turkish under /tr (/tr/docs/…).
// Plain TS (no React): also imported by vite.config.ts to list the pages to prerender.
// SITE_ORIGIN and REPO are the only places that know the site's address and the repository: every command,
// page, prompt and agent setup is made from them, and the build checks README.md and the skill against them.
export const SITE_ORIGIN = 'https://liquidglasskit.vercel.app'
/** The repository the kit and its skill are installed from. */
export const REPO = 'SyntaxFear/liquid-glass'
export const REPO_URL = `https://github.com/${REPO}`
/** The shadcn CLI every install command runs, pinned: `@latest` would run a CLI no one has reviewed. Bump it by hand. */
export const SHADCN_VERSION = '4.24.1'

export const LOCALES = ['en', 'tr'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'
/** localStorage key of an explicit language choice. */
export const LOCALE_KEY = 'liquid-glass-locale'
/** localStorage key of an explicit theme choice. */
export const THEME_KEY = 'liquid-glass-theme'
/** sessionStorage key: the landing entrance has played this session. */
export const ENTERED_KEY = 'liquid-glass-entered'

/** localStorage key of the chosen package manager (install commands). */
export const PM_KEY = 'liquid-glass-pm'

export const PACKAGE_MANAGERS = ['pnpm', 'npm', 'yarn', 'bun'] as const
export type PackageManager = (typeof PACKAGE_MANAGERS)[number]

const RUNNERS: Record<PackageManager, string> = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bunx --bun' }

/** The shadcn CLI command that installs one registry item, or several. */
export const installCommand = (item: string | string[], pm: PackageManager = 'npm') => `${RUNNERS[pm]} shadcn@${SHADCN_VERSION} add ${[item].flat().map((name) => `${SITE_ORIGIN}/r/${name}.json`).join(' ')}`

const ADD: Record<PackageManager, string> = { pnpm: 'pnpm add', npm: 'npm install', yarn: 'yarn add', bun: 'bun add' }

/** The commands for what shown code needs besides its page's component. (The packages first: the CLI may ask something, and would take a second line pasted after it for the answer.) */
export const needsCommand = ({ items, packages }: { items: string[]; packages: string[] }, pm: PackageManager = 'npm') => [...(packages.length ? [`${ADD[pm]} ${packages.join(' ')}`] : []), ...(items.length ? [installCommand(items, pm)] : [])]

/** A localized string. */
export type L = { en: string; tr: string }

/** `{-$locale}` param → locale; anything other than "tr" is not a locale. */
export function localeFromParam(param: string | undefined): Locale | null {
  if (param === undefined) return 'en'
  if (param === 'tr') return 'tr'
  return null
}

export function localeParam(locale: Locale): string | undefined {
  return locale === DEFAULT_LOCALE ? undefined : locale
}

/** ('/docs/button', 'tr') → '/tr/docs/button'. */
export function localizedPath(path: string, locale: Locale): string {
  const clean = path === '/' ? '' : path
  return locale === DEFAULT_LOCALE ? clean || '/' : `/${locale}${clean}`
}

/** og:url and og:locale of one locale-less path; the rest of the share card is set once in __root. */
export function shareMeta(path: string, locale: Locale) {
  return [
    { property: 'og:url', content: SITE_ORIGIN + localizedPath(path, locale) },
    { property: 'og:locale', content: locale === 'tr' ? 'tr_TR' : 'en_US' },
    { property: 'og:image', content: `${SITE_ORIGIN}/share.jpg` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
  ]
}

/** canonical + hreflang alternates for one locale-less path. */
export function alternateLinks(path: string, locale: Locale) {
  return [
    { rel: 'canonical', href: SITE_ORIGIN + localizedPath(path, locale) },
    ...LOCALES.map((l) => ({ rel: 'alternate', hrefLang: l, href: SITE_ORIGIN + localizedPath(path, l) })),
    { rel: 'alternate', hrefLang: 'x-default', href: SITE_ORIGIN + localizedPath(path, DEFAULT_LOCALE) },
  ]
}
