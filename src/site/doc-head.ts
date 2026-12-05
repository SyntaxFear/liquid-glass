import { SITE_ORIGIN, alternateLinks, localeFromParam, localizedPath, shareMeta, type Locale } from './i18n'
import { fileLinks, pageNow } from './pages'

// The head of a docs page. Apart from the page itself (doc-page.tsx): a route's head is in the script
// every page of the site starts with, and what it imports comes along.

export const markdownPath = (slug: string, locale: Locale) => `${localizedPath(`/docs/${slug}`, locale)}.md`

export function docHead(slug: string, param: string | undefined, path: string) {
  const locale = localeFromParam(param) ?? 'en'
  const page = pageNow(slug, locale)?.page
  if (!page) return {}
  const title = `${page.title} — Liquid Glass UI`
  return {
    meta: [
      { title },
      { name: 'description', content: page.description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: page.description },
      ...shareMeta(path, locale),
    ],
    links: [...alternateLinks(path, locale), { rel: 'alternate', type: 'text/markdown', href: `${SITE_ORIGIN}${markdownPath(slug, locale)}` }, ...fileLinks(`${locale}/${slug}`, 'route/{-$locale}/docs/$slug')],
  }
}
