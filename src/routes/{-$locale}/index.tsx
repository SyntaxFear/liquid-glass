import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'

import { ENTERED_KEY, REPO_URL, SITE_ORIGIN, alternateLinks, localeFromParam, shareMeta } from '#/site/i18n'
import { Agents } from '#/site/landing/agents'
import { Closing } from '#/site/landing/foot'
import { Hero } from '#/site/landing/hero'
import { Details, Feel, Questions, Screens, Shelf, Start, Statement } from '#/site/landing/sections'
import { fileLinks } from '#/site/pages'
import { UI } from '#/site/ui'

export const Route = createFileRoute('/{-$locale}/')({
  head: ({ params }) => {
    const locale = localeFromParam(params.locale) ?? 'en'
    const t = UI[locale].hero
    return {
      meta: [
        { title: locale === 'tr' ? 'Liquid Glass UI — React için cam bileşenleri' : 'Liquid Glass UI — glass components for React' },
        { name: 'description', content: t.search },
        { property: 'og:title', content: 'Liquid Glass UI' },
        { property: 'og:description', content: t.search },
        ...shareMeta('/', locale),
        { 'script:ld+json': siteData(t.search) },
      ],
      links: [...alternateLinks('/', locale), ...fileLinks('route/{-$locale}/index')],
    }
  },
  component: Home,
})

// What search engines read about the site: its name (the one shown above a result), the
// code it documents, and OneMoreThink as the publisher, which has its own page and entry.
const PUBLISHER = 'https://onemorethink.dev/#organization'
const siteData = (description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE_ORIGIN}/#website`, url: `${SITE_ORIGIN}/`, name: 'Liquid Glass UI', alternateName: ['Liquid Glass', 'LiquidGlass'], inLanguage: ['en', 'tr'], publisher: { '@id': PUBLISHER } },
    { '@type': 'Organization', '@id': PUBLISHER, name: 'OneMoreThink', url: 'https://onemorethink.dev/' },
    {
      '@type': 'SoftwareSourceCode',
      name: 'Liquid Glass UI',
      description,
      url: `${SITE_ORIGIN}/`,
      codeRepository: REPO_URL,
      programmingLanguage: 'TypeScript',
      runtimePlatform: 'React',
      license: 'https://opensource.org/licenses/MIT',
      publisher: { '@id': PUBLISHER },
    },
  ],
})

function Home() {
  const { locale } = Route.useRouteContext()
  // The way in plays once per session; afterwards (and on the way back) the page is just there.
  useEffect(() => {
    const id = window.setTimeout(() => {
      document.documentElement.setAttribute('data-entered', '')
      try {
        sessionStorage.setItem(ENTERED_KEY, '1')
      } catch {}
    }, 2800)
    return () => window.clearTimeout(id)
  }, [])
  return (
    <main id="content" className="overflow-x-clip">
      <Hero locale={locale} />
      <Statement locale={locale} />
      <Feel locale={locale} />
      <Screens locale={locale} />
      <Shelf locale={locale} />
      <Agents locale={locale} />
      <Details locale={locale} />
      <Start locale={locale} />
      <Questions locale={locale} />
      <Closing locale={locale} />
    </main>
  )
}
