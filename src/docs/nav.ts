import nav from 'virtual:docs/nav'

import type { NavPage } from './site-data'

// What every page of the site knows of the docs: names, kinds and the version, made from
// content.ts while the site is built. The texts come with the page they are on (src/site/pages.ts).

export type { NavKind, NavPage } from './site-data'

export const { version: VERSION, news: NEWS, start: START, kinds: KINDS, soon: SOON, frameworks: FRAMEWORKS } = nav

/** The components, by kind. */
export const CATALOG: NavPage[] = KINDS.flatMap((k) => k.pages)

/** Every page, in reading order: previous and next. */
export const PAGES: NavPage[] = [...START.pages, ...CATALOG]

export const pageBySlug = (slug: string) => PAGES.find((p) => p.slug === slug)
