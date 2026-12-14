import { SITE_ORIGIN, canonical, shareMeta } from './config'
import { fileLinks, pageNow } from './pages'

// The head of a docs page. Apart from the page itself (doc-page.tsx): a route's head is in the script
// every page of the site starts with, and what it imports comes along.

export const markdownPath = (slug: string) => `/docs/${slug}.md`

export function docHead(slug: string, path: string) {
  const page = pageNow(slug)?.page
  if (!page) return {}
  const title = `${page.title} — Liquid Glass UI`
  return {
    meta: [
      { title },
      { name: 'description', content: page.description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: page.description },
      ...shareMeta(path),
    ],
    links: [canonical(path), { rel: 'alternate', type: 'text/markdown', href: `${SITE_ORIGIN}${markdownPath(slug)}` }, ...fileLinks(slug, 'route/docs/$slug')],
  }
}
