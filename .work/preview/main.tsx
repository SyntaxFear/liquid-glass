import '../gallery/blobs'
import './app.css'
import { Link, Outlet, RouterProvider, createMemoryHistory, createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { localeFromParam, localeParam, type Locale } from '@/site/i18n'
import { Agents } from '@/site/landing/agents'
import { Closing, LandingFoot } from '@/site/landing/foot'
import { Hero } from '@/site/landing/hero'
import { LandingNav } from '@/site/landing/nav'
import { People } from '@/site/landing/people'
import { Details, Feel, Questions, Screens, Shelf, Start } from '@/site/landing/sections'
import { Making, Ordering } from '@/site/landing/try'

// The landing page without the rest of the site. (Its order is that of routes/{-$locale}/index.tsx.)
const Root = createRootRoute({ component: Outlet })
const useLocale = (): Locale => localeFromParam(Local.useParams().locale) ?? 'en'

const Local = createRoute({
  getParentRoute: () => Root,
  path: '/{-$locale}',
  component: function Layout() {
    const locale = useLocale()
    useEffect(() => void (document.documentElement.lang = locale), [locale])
    return (
      <div className="flex min-h-dvh flex-col bg-background text-foreground">
        <LandingNav locale={locale} />
        <div className="flex-1">
          <Outlet />
        </div>
        <LandingFoot locale={locale} />
      </div>
    )
  },
})

const Home = createRoute({
  getParentRoute: () => Local,
  path: '/',
  component: function Page() {
    const locale = useLocale()
    useEffect(() => {
      const id = setTimeout(() => document.documentElement.setAttribute('data-entered', ''), 2800)
      return () => clearTimeout(id)
    }, [])
    return (
      <main id="content" className="overflow-x-clip">
        {[Hero, People, Making, Feel, Ordering, Screens, Shelf, Agents, Details, Start, Questions, Closing].map((Section, i) => (
          <Section key={i} locale={locale} />
        ))}
      </main>
    )
  },
})

/** Where a link leaves the page: the preview has no docs. */
function Elsewhere() {
  const locale = useLocale()
  return (
    <main id="content" className="flex min-h-[80svh] flex-col items-center justify-center gap-6 px-5 text-center">
      <h1 className="text-[clamp(34px,5vw,56px)] leading-[1.05] font-semibold tracking-[-0.04em]">{locale === 'tr' ? 'Burada dokümanlar açılır.' : 'The docs open here.'}</h1>
      <p className="max-w-[30rem] text-[17px] text-muted-foreground">{locale === 'tr' ? 'Bu önizlemede yalnızca ana sayfa var.' : 'This preview has the home page only.'}</p>
      <GlassButton asChild size="lg">
        <Link to="/{-$locale}" params={{ locale: localeParam(locale) }}>
          {locale === 'tr' ? 'Ana sayfaya dön' : 'Back to the home page'}
        </Link>
      </GlassButton>
    </main>
  )
}
const elsewhere = ['docs', 'docs/$slug', 'changelog', 'sponsors'].map((path) => createRoute({ getParentRoute: () => Local, path, component: Elsewhere }))

const router = createRouter({
  routeTree: Root.addChildren([Local.addChildren([Home, ...elsewhere])]),
  history: createMemoryHistory({ initialEntries: ['/'] }),
  scrollRestoration: false,
})
router.subscribe('onResolved', ({ pathChanged }) => pathChanged && scrollTo({ top: 0, behavior: 'instant' }))
createRoot(document.getElementById('root')!).render(<RouterProvider router={router as never} />)
