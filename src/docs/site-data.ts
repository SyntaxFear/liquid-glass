// What the site takes from content.ts, cut to what one page needs and put into one language.
// Runs while the site is built (scripts/docs-data.ts serves it as modules), never in the browser:
// content.ts holds every text of every page in both languages, and no page is to load all that.
import { namesOf, needsOf, nothing, shownDemo } from '../../scripts/shown.ts'
import type { L, Locale } from '../site/i18n'
import { CATALOG, FEATURED, FRAMEWORKS, GROUPS, PAGES, REGISTRY, RELEASES, SOON, VERSION, badgeOf, newsOf, pageBySlug, type Block, type Change, type DocPage, type PropRow, type Release } from './content.ts'
import { KINDS } from './kinds.ts'
import { promptFor, taskFor } from './prompts.ts'
import type { ChangeKind } from './versions.ts'

/** The same thing with every text in one language. */
export type In<T> = T extends L ? string : T extends (infer U)[] ? In<U>[] : T extends object ? { [K in keyof T]: In<T[K]> } : T

const isText = (v: object): v is L => 'en' in v && 'tr' in v

function inLocale<T>(value: T, locale: Locale): In<T> {
  if (Array.isArray(value)) return value.map((v) => inLocale(v, locale)) as In<T>
  if (typeof value !== 'object' || value === null) return value as In<T>
  if (isText(value)) return value[locale] as In<T>
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, inLocale(v, locale)])) as In<T>
}

// ── What every page knows: names, not texts ──

/** A page as the menus and the links know it. */
export type NavPage = { slug: string; title: L; badge?: 'new' | 'updated' }
/** The pages before the components; the Docs panel in the header shows what each is about. */
export type StartPage = NavPage & { description: L }
export type NavKind = { id: string; title: L; pages: NavPage[] }

export type Nav = {
  version: string
  /** The title of the release that is news ("What's new"). */
  news: L
  start: { title: L; pages: StartPage[] }
  kinds: NavKind[]
  /** Held back: a name and "Soon". */
  soon: NavPage[]
  frameworks: typeof FRAMEWORKS
}

export function navData(): Nav {
  const entry = (p: DocPage): NavPage => {
    const badge = p.group === 'components' ? badgeOf(p.slug) : null
    return { slug: p.slug, title: p.title, ...(badge ? { badge } : {}) }
  }
  return {
    version: VERSION,
    news: FEATURED.title,
    start: { title: GROUPS.find((g) => g.id === 'start')!.title, pages: PAGES.filter((p) => p.group === 'start').map((p) => ({ ...entry(p), description: p.description })) },
    kinds: KINDS.map((k) => ({ id: k.id, title: k.title, pages: k.pages.map((slug) => entry(CATALOG.find((p) => p.slug === slug)!)) })),
    soon: SOON.map(entry),
    frameworks: FRAMEWORKS,
  }
}

// ── A page ──

/** A component on the page of all of them. */
export type Tile = { slug: string; title: string; signature: string }

/** A block of a page, in one language. */
export type SiteBlock =
  | Exclude<In<Block>, { type: 'h' | 'install' | 'index' }>
  /** `id` is made from the English text, so both languages share their anchors. */
  | { type: 'h'; id: string; text: string }
  /** `needs`: it brings packages along. `more`: what else the code on the page uses, by name in a sentence, and what to install for it. */
  | { type: 'install'; item: string; needs: boolean; more?: { names: string; items: string[]; packages: string[] } }
  /** The component's own prompt for a coding agent (prompts.ts). */
  | { type: 'prompt'; code: string }
  | { type: 'index'; kinds: { id: string; title: string; tiles: Tile[] }[] }

export type SiteRow = In<PropRow>
export type News = { version: string; date: string; kind: ChangeKind; text: string }

export type SitePage = {
  slug: string
  title: string
  description: string
  /** What it stands under in the sidebar. */
  under: string
  hero?: string
  tempo?: boolean
  blocks: SiteBlock[]
  /** Its latest changes, newest first, and no more than the page shows. */
  news: News[]
  /** Components: the file it is, from the root of the repo. */
  source?: string
}

const anchor = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function siteBlock(b: Block, locale: Locale, code: string[]): SiteBlock {
  switch (b.type) {
    case 'h':
      return { type: 'h', id: b.id ?? anchor(b.text.en), text: b.text[locale] }
    case 'install': {
      const more = needsOf(code, { items: [b.item], packages: [] })
      return { type: 'install', item: b.item, needs: !!REGISTRY.find((i) => i.name === b.item)?.dependencies?.length, ...(nothing(more) ? {} : { more: { names: namesOf(more, locale), ...more } }) }
    }
    case 'index':
      return {
        type: 'index',
        kinds: KINDS.map((k) => ({
          id: anchor(k.title.en),
          title: k.title[locale],
          tiles: k.pages.map((slug) => {
            const p = pageBySlug(slug)!
            return { slug, title: p.title[locale], signature: p.signature?.[locale] ?? '' }
          }),
        })),
      }
    default:
      return inLocale(b, locale) as SiteBlock
  }
}

/**
 * The Examples sections are held back for now: the site leaves them out, heading and
 * all, and promises nothing in their place. The blocks stay in content.ts (and in the
 * Markdown and llms files); set this to false to bring them back. Pages listed in
 * EXAMPLES_SHOWN (by slug) show theirs already: all of them, or only the demos named
 * (each with the text that follows it, up to the next demo).
 */
const EXAMPLES_HIDDEN = true
const EXAMPLES_SHOWN: Record<string, 'all' | string[]> = {
  'slide-to-confirm': 'all',
  tabs: ['glass-tabs-vertical'],
  button: ['glass-button-props'],
  carousel: ['glass-carousel-basic'],
}

/** Drops each Examples section (or all of it but the demos its page shows): its heading and everything up to the next one. */
function withoutExamples(blocks: Block[], slug: string): Block[] {
  const shown = EXAMPLES_SHOWN[slug]
  if (!EXAMPLES_HIDDEN || shown === 'all') return blocks
  const out: Block[] = []
  let inExamples = false
  let keep = true
  for (const b of blocks) {
    if (b.type === 'h' || b.type === 'install') {
      inExamples = b.type === 'h' && b.text.en === 'Examples'
      keep = !inExamples || !!shown
    } else if (inExamples && b.type === 'demo') keep = !!shown && shown.includes(b.id)
    if (keep) out.push(b)
  }
  return out
}

/** The prompt stands where the install command and what is said of it end: the other way to begin. */
function withPrompt(blocks: SiteBlock[], slug: string, locale: Locale): SiteBlock[] {
  const at = blocks.findIndex((b, i) => b.type === 'h' && i > blocks.findIndex((x) => x.type === 'install'))
  return [...blocks.slice(0, at), { type: 'prompt', code: promptFor(slug, locale) }, ...blocks.slice(at)]
}

export function sitePage(slug: string, locale: Locale): SitePage {
  const p = pageBySlug(slug)!
  const component = p.group === 'components'
  const blocks = withoutExamples(p.blocks, slug)
  const code = [...(p.hero ? [shownDemo(p.hero)] : []), ...blocks.flatMap((b) => (b.type === 'demo' ? [shownDemo(b.id)] : b.type === 'code' && typeof b.code === 'string' ? [b.code] : []))]
  const under = component ? KINDS.find((k) => k.pages.includes(slug))!.title : GROUPS.find((g) => g.id === p.group)!.title
  return {
    slug,
    title: p.title[locale],
    description: p.description[locale],
    under: under[locale],
    hero: p.hero,
    tempo: p.tempo,
    blocks: component ? withPrompt(blocks.map((b) => siteBlock(b, locale, code)), slug, locale) : blocks.map((b) => siteBlock(b, locale, code)),
    news: component
      ? newsOf(slug)
          .slice(0, 6)
          .map((n) => ({ version: n.version, date: n.date, kind: n.kind, text: n.text[locale] }))
      : [],
    source: component ? (REGISTRY.find((r) => r.name === slug)?.entries[0] ?? `src/components/liquid-glass/${slug}.tsx`) : undefined,
  }
}

/** The prompt of a component, and the sentence it begins with. */
export const sitePrompt = (slug: string, locale: Locale) => ({ prompt: promptFor(slug, locale), task: taskFor(slug, locale) })

type Words = { title: string; verb: string; signature: string; description: string; use: string[] }
/** What a component is for, in English, and in the page's language where that is another. */
export type Need = { slug: string; en: Words; own?: Words }

/** What the landing page looks a need up in. */
export const siteNeeds = (locale: Locale): Need[] =>
  CATALOG.map((p) => {
    const words = (l: Locale): Words => ({
      title: p.title[l],
      verb: p.verb![l],
      signature: p.signature?.[l] ?? '',
      description: p.description[l],
      use: p.blocks.flatMap((b) => (b.type === 'when' ? b.use.map((u) => u[l]) : [])),
    })
    return { slug: p.slug, en: words('en'), ...(locale === 'en' ? {} : { own: words(locale) }) }
  })

/** The demos a page shows, the hero first. */
export const demosOf = (page: SitePage) => [...new Set([...(page.hero ? [page.hero] : []), ...page.blocks.flatMap((b) => (b.type === 'demo' ? [b.id] : []))])]

/** Every page of the docs, by slug. */
export const SLUGS = PAGES.map((p) => p.slug)

/** The demo that stands for each component on the page of all of them. */
export const heroes = () => Object.fromEntries(CATALOG.map((p) => [p.slug, p.hero!]))

// ── The changelog ──

export type SiteChange = In<Pick<Change, 'kind' | 'page' | 'text'>>
export type SiteRelease = { version: string; date: string; title: string; changes: SiteChange[] }

export const siteReleases = (locale: Locale): SiteRelease[] =>
  RELEASES.map((r: Release) => ({ version: r.version, date: r.date, title: r.title[locale], changes: r.changes.map((c) => ({ kind: c.kind, page: c.page, text: c.text[locale] })) }))
