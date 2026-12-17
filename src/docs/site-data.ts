// What the site takes from content.ts, cut to what one page needs.
// Runs while the site is built (scripts/docs-data.ts serves it as modules), never in the browser:
// content.ts holds every text of every page, and no page is to load all that.
import { namesOf, needsOf, nothing, shownDemo } from '../../scripts/shown.ts'
import { CATALOG, FEATURED, FRAMEWORKS, GROUPS, PAGES, REGISTRY, RELEASES, SOON, VERSION, badgeOf, newsOf, pageBySlug, type Block, type Change, type DocPage, type PropRow, type Release } from './content.ts'
import { KINDS } from './kinds.ts'
import { promptFor, taskFor } from './prompts.ts'
import type { ChangeKind } from './versions.ts'

// ── What every page knows: names, not texts ──

/** A page as the menus and the links know it. */
export type NavPage = { slug: string; title: string; badge?: 'new' | 'updated' }
/** The pages before the components; the Docs panel in the header shows what each is about. */
export type StartPage = NavPage & { description: string }
export type NavKind = { id: string; title: string; pages: NavPage[] }

export type Nav = {
  version: string
  /** The title of the release that is news ("What's new"). */
  news: string
  start: { title: string; pages: StartPage[] }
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

/** A block of a page. */
export type SiteBlock =
  | Exclude<Block, { type: 'h' | 'install' | 'index' }>
  /** `id` is made from the text. */
  | { type: 'h'; id: string; text: string }
  /** `needs`: it brings packages along. `more`: what else the code on the page uses, by name in a sentence, and what to install for it. */
  | { type: 'install'; item: string; needs: boolean; more?: { names: string; items: string[]; packages: string[] } }
  /** The component's own prompt for a coding agent (prompts.ts). */
  | { type: 'prompt'; code: string }
  | { type: 'index'; kinds: { id: string; title: string; tiles: Tile[] }[] }

export type SiteRow = PropRow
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

function siteBlock(b: Block, code: string[]): SiteBlock {
  switch (b.type) {
    case 'h':
      return { type: 'h', id: b.id ?? anchor(b.text), text: b.text }
    case 'install': {
      const more = needsOf(code, { items: [b.item], packages: [] })
      return { type: 'install', item: b.item, needs: !!REGISTRY.find((i) => i.name === b.item)?.dependencies?.length, ...(nothing(more) ? {} : { more: { names: namesOf(more), ...more } }) }
    }
    case 'index':
      return {
        type: 'index',
        kinds: KINDS.map((k) => ({
          id: anchor(k.title),
          title: k.title,
          tiles: k.pages.map((slug) => {
            const p = pageBySlug(slug)!
            return { slug, title: p.title, signature: p.signature ?? '' }
          }),
        })),
      }
    default:
      return b as SiteBlock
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
      inExamples = b.type === 'h' && b.text === 'Examples'
      keep = !inExamples || !!shown
    } else if (inExamples && b.type === 'demo') keep = !!shown && shown.includes(b.id)
    if (keep) out.push(b)
  }
  return out
}

/** The prompt stands where the install command and what is said of it end: the other way to begin. */
function withPrompt(blocks: SiteBlock[], slug: string): SiteBlock[] {
  const at = blocks.findIndex((b, i) => b.type === 'h' && i > blocks.findIndex((x) => x.type === 'install'))
  return [...blocks.slice(0, at), { type: 'prompt', code: promptFor(slug) }, ...blocks.slice(at)]
}

export function sitePage(slug: string): SitePage {
  const p = pageBySlug(slug)!
  const component = p.group === 'components'
  const blocks = withoutExamples(p.blocks, slug)
  const code = [...(p.hero ? [shownDemo(p.hero)] : []), ...blocks.flatMap((b) => (b.type === 'demo' ? [shownDemo(b.id)] : b.type === 'code' && typeof b.code === 'string' ? [b.code] : []))]
  const under = component ? KINDS.find((k) => k.pages.includes(slug))!.title : GROUPS.find((g) => g.id === p.group)!.title
  return {
    slug,
    title: p.title,
    description: p.description,
    under: under,
    hero: p.hero,
    tempo: p.tempo,
    blocks: component ? withPrompt(blocks.map((b) => siteBlock(b, code)), slug) : blocks.map((b) => siteBlock(b, code)),
    news: component
      ? newsOf(slug)
          .slice(0, 6)
          .map((n) => ({ version: n.version, date: n.date, kind: n.kind, text: n.text }))
      : [],
    source: component ? (REGISTRY.find((r) => r.name === slug)?.entries[0] ?? `src/components/liquid-glass/${slug}.tsx`) : undefined,
  }
}

/** The prompt of a component, and the sentence it begins with. */
export const sitePrompt = (slug: string) => ({ prompt: promptFor(slug), task: taskFor(slug) })

/** What a component is for, in the words of the docs. */
export type Need = { slug: string; title: string; verb: string; signature: string; description: string; use: string[] }

/** What the landing page looks a need up in. */
export const siteNeeds = (): Need[] =>
  CATALOG.map((p) => ({ slug: p.slug, title: p.title, verb: p.verb!, signature: p.signature ?? '', description: p.description, use: p.blocks.flatMap((b) => (b.type === 'when' ? b.use : [])) }))

/** The demos a page shows, the hero first. */
export const demosOf = (page: SitePage) => [...new Set([...(page.hero ? [page.hero] : []), ...page.blocks.flatMap((b) => (b.type === 'demo' ? [b.id] : []))])]

/** Every page of the docs, by slug. */
export const SLUGS = PAGES.map((p) => p.slug)

/** The demo that stands for each component on the page of all of them. */
export const heroes = () => Object.fromEntries(CATALOG.map((p) => [p.slug, p.hero!]))

// ── The changelog ──

export type SiteChange = Pick<Change, 'kind' | 'page' | 'text'>
export type SiteRelease = { version: string; date: string; title: string; changes: SiteChange[] }

export const siteReleases = (): SiteRelease[] =>
  RELEASES.map((r: Release) => ({ version: r.version, date: r.date, title: r.title, changes: r.changes.map((c) => ({ kind: c.kind, page: c.page, text: c.text })) }))
