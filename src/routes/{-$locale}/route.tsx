import { Outlet, createFileRoute, notFound, useLocation } from '@tanstack/react-router'

import { SiteFooter } from '#/site/chrome'
import { SiteHeader } from '#/site/header'
import { localeFromParam } from '#/site/i18n'
import { LandingFoot } from '#/site/landing/foot'
import { LandingNav } from '#/site/landing/nav'
import { UI } from '#/site/ui'

// One layout for both languages: "/…" is English, "/tr/…" is Turkish.
export const Route = createFileRoute('/{-$locale}')({
  beforeLoad: ({ params }) => {
    const locale = localeFromParam(params.locale)
    if (!locale) throw notFound()
    return { locale }
  },
  component: LocaleLayout,
})

function LocaleLayout() {
  const { locale } = Route.useRouteContext()
  // The landing page ("/" and "/tr") has a bar of its own, the kit's, which lies over its picture.
  const home = useLocation({ select: (l) => /^\/(tr\/?)?$/.test(l.pathname) })
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      {home ? (
        <LandingNav locale={locale} />
      ) : (
        <>
          {/* First in the tab order, ahead of the header. (The landing page's bar brings its own.) */}
          <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2">
            {UI[locale].nav.skip}
          </a>
          <SiteHeader locale={locale} />
        </>
      )}
      <div className="flex-1">
        <Outlet />
      </div>
      {home ? <LandingFoot locale={locale} /> : <SiteFooter locale={locale} />}
    </div>
  )
}
