import { HeadContent, Outlet, ScriptOnce, Scripts, createRootRoute, useLocation } from '@tanstack/react-router'

import { SiteFooter } from '#/site/chrome'
import { headScript } from '#/site/head-script'
import { SiteHeader } from '#/site/header'
import { LandingFoot } from '#/site/landing/foot'
import { LandingNav } from '#/site/landing/nav'
import { NotFound } from '#/site/not-found'
import { UI } from '#/site/ui'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      // The browser's bars take the page's background (--background); a theme chosen on the site rewrites both (theme.ts, head-script.ts).
      { name: 'theme-color', content: '#fbfbfc', media: '(prefers-color-scheme: light)' },
      { name: 'theme-color', content: '#08090a', media: '(prefers-color-scheme: dark)' },
      { title: 'Liquid Glass UI' },
      { property: 'og:site_name', content: 'Liquid Glass UI' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cal+Sans&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap' },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
  component: Layout,
  notFoundComponent: () => <NotFound />,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    // data-theme and color-scheme are set before paint by the head script.
    <html lang="en" suppressHydrationWarning>
      <head>
        <ScriptOnce>{headScript()}</ScriptOnce>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

/** What is round every page: a bar, the page and a foot. */
function Layout() {
  // The landing page has a bar of its own, the kit's, which lies over its picture.
  const home = useLocation({ select: (l) => l.pathname === '/' })
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      {home ? (
        <LandingNav />
      ) : (
        <>
          {/* First in the tab order, ahead of the header. (The landing page's bar brings its own.) */}
          <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2">
            {UI.nav.skip}
          </a>
          <SiteHeader />
        </>
      )}
      <div className="flex-1">
        <Outlet />
      </div>
      {home ? <LandingFoot /> : <SiteFooter />}
    </div>
  )
}
