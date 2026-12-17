import type { ComponentType, ReactNode } from 'react'
import { files, table } from 'virtual:docs/entries'

import { PAGES } from '@/docs/nav'
import type { SiteBlock, SitePage, SiteRelease } from '@/docs/site-data'


// The pages of the docs, each a file of its own with its text, its demos and their
// source (scripts/docs-data.ts). Whoever shows one has loaded it before: the route's loader on the
// way to it (a link does so as soon as it is pointed at), and on the first page client.tsx, before
// React starts. So a page is never rendered without its text, and nothing flashes or jumps.

export type Demo = { Component: ComponentType; source: string }

/** What a page brings along when it has the block, or the speed switch (`tempo`), it is for. */
export type PageParts = {
  index?: ComponentType<{ kinds: Extract<SiteBlock, { type: 'index' }>['kinds'] }>
  playground?: ComponentType<{}>
  prompt?: ComponentType<{ code: string }>
  tempo?: ComponentType<{ children: (quick: boolean, control: ReactNode) => ReactNode }>
}

export type PageModule = { page: SitePage; demos: Record<string, Demo>; parts: PageParts }
export type ReleasesModule = { releases: SiteRelease[] }

const here = new Map<string, unknown>()

/** What a lazy import brings, or what is there already (on the server everything is). */
const got = async <T extends object>(entry: T | (() => Promise<T>)): Promise<T> => (typeof entry === 'function' ? entry() : entry)

export async function loadPage(slug: string) {
  if (!here.has(slug)) here.set(slug, await got((await got(table)).entries[slug]))
}
export const loadReleases = () => loadPage('changelog')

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
  const path = pathname.replace(/^\/|\/$/g, '')
  const slug = path === 'docs' ? 'introduction' : path.startsWith('docs/') ? path.slice(5) : ''
  if (path === 'changelog') await loadReleases()
  else if (hasPage(slug)) await loadPage(slug)
}

export const hasPage = (slug: string) => PAGES.some((p) => p.slug === slug)
export const pageNow = (slug: string) => here.get(slug) as PageModule | undefined
export const releasesNow = () => (here.get('changelog') as ReleasesModule).releases

/**
 * For a route's head: the links that name, in the prerendered page, every file the browser will want
 * for a page of the docs (`button`) or a route's component (`route/index`), so that it
 * fetches them at once and not one after the other as each asks for the next. Behind the stylesheet
 * (`low`): the page is read before it comes alive. On the server only.
 */
export const fileLinks = (...keys: string[]) =>
  import.meta.env.SSR ? [...new Set(keys.flatMap((k) => files[k] ?? []))].map((href) => ({ rel: 'modulepreload', href, fetchPriority: 'low' as const })) : []
