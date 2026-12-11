import type { ComponentType, ReactNode } from 'react'
import { files, table } from 'virtual:docs/entries'

import { PAGES } from '@/docs/nav'
import type { SiteBlock, SitePage, SiteRelease } from '@/docs/site-data'

import type { Locale } from './i18n'

// The pages of the docs, each a file of its own with its text in one language, its demos and their
// source (scripts/docs-data.ts). Whoever shows one has loaded it before: the route's loader on the
// way to it (a link does so as soon as it is pointed at), and on the first page client.tsx, before
// React starts. So a page is never rendered without its text, and nothing flashes or jumps.

export type Demo = { Component: ComponentType; source: string }

/** What a page brings along when it has the block, or the speed switch (`tempo`), it is for. */
export type PageParts = {
  index?: ComponentType<{ locale: Locale; kinds: Extract<SiteBlock, { type: 'index' }>['kinds'] }>
  playground?: ComponentType<{ locale: Locale }>
  prompt?: ComponentType<{ locale: Locale; code: string }>
  tempo?: ComponentType<{ locale: Locale; children: (quick: boolean, control: ReactNode) => ReactNode }>
}

export type PageModule = { page: SitePage; demos: Record<string, Demo>; parts: PageParts }
export type ReleasesModule = { releases: SiteRelease[] }

const here = new Map<string, unknown>()

/** What a lazy import brings, or what is there already (on the server everything is). */
const got = async <T extends object>(entry: T | (() => Promise<T>)): Promise<T> => (typeof entry === 'function' ? entry() : entry)

export async function loadPage(slug: string, locale: Locale) {
  const key = `${locale}/${slug}`
  if (!here.has(key)) here.set(key, await got((await got(table[locale])).entries[slug]))
}
export const loadReleases = (locale: Locale) => loadPage('changelog', locale)

/**
 * For a route's loader. When a page's file cannot be had on the way to it (a new version of the site
 * has other files), the browser goes there itself and gets the page as it is now.
 */
export async function arrive({ cause, location }: { cause: 'preload' | 'enter' | 'stay'; location: { href: string } }, page: Promise<void>) {
  try {
    await page
  } catch (error) {
    if (cause !== 'preload' && typeof window !== 'undefined') window.location.assign(location.href)
    throw error
  }
}

/** The page the browser is on, by its address. */
export async function loadAddress(pathname: string) {
  const [, tr, path] = /^(\/tr(?=\/|$))?\/?(.*?)\/?$/.exec(pathname)!
  const locale = tr ? 'tr' : 'en'
  const slug = path === 'docs' ? 'introduction' : path.startsWith('docs/') ? path.slice(5) : ''
  if (path === 'changelog') await loadReleases(locale)
  else if (hasPage(slug)) await loadPage(slug, locale)
}

export const hasPage = (slug: string) => PAGES.some((p) => p.slug === slug)
export const pageNow = (slug: string, locale: Locale) => here.get(`${locale}/${slug}`) as PageModule | undefined
export const releasesNow = (locale: Locale) => (here.get(`${locale}/changelog`) as ReleasesModule).releases

/**
 * For a route's head: the links that name, in the prerendered page, every file the browser will want
 * for a page of the docs (`tr/button`) or a route's component (`route/{-$locale}/index`), so that it
 * fetches them at once and not one after the other as each asks for the next. Behind the stylesheet
 * (`low`): the page is read before it comes alive. On the server only.
 */
export const fileLinks = (...keys: string[]) =>
  import.meta.env.SSR ? [...new Set(keys.flatMap((k) => files[k] ?? []))].map((href) => ({ rel: 'modulepreload', href, fetchPriority: 'low' as const })) : []
