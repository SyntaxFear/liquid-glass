import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'

import { ENTERED_KEY, REPO_URL, SITE_ORIGIN, canonical, shareMeta } from '#/site/config'
import { Agents } from '#/site/landing/agents'
import { Closing } from '#/site/landing/foot'
import { Hero } from '#/site/landing/hero'
import { Details, Feel, Questions, Screens, Shelf, Start, Statement } from '#/site/landing/sections'
import { fileLinks } from '#/site/pages'
import { UI } from '#/site/ui'

export const Route = createFileRoute('/')({
  head: () => {
    const t = UI.hero
    return {
      meta: [
        { title: 'Liquid Glass UI — glass components for React' },
        { name: 'description', content: t.search },
        { property: 'og:title', content: 'Liquid Glass UI' },
        { property: 'og:description', content: t.search },
        ...shareMeta('/'),
        { 'script:ld+json': siteData(t.search) },
      ],
      links: [canonical('/'), ...fileLinks('route/index')],
    }
  },
  component: Home,
})

// What search engines read about the site: its name (the one shown above a result) and the code it documents.
const siteData = (description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE_ORIGIN}/#website`, url: `${SITE_ORIGIN}/`, name: 'Liquid Glass UI', alternateName: ['Liquid Glass', 'LiquidGlass'], inLanguage: 'en' },
    {
      '@type': 'SoftwareSourceCode',
      name: 'Liquid Glass UI',
      description,
      url: `${SITE_ORIGIN}/`,
      codeRepository: REPO_URL,
      programmingLanguage: 'TypeScript',
      runtimePlatform: 'React',
      license: 'https://opensource.org/licenses/MIT',
    },
  ],
})

function Home() {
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
      <Hero />
      <Statement />
      <Feel />
      <Screens />
      <Shelf />
      <Agents />
      <Details />
      <Start />
      <Questions />
      <Closing />
    </main>
  )
}
