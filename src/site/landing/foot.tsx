import { Link, useRouter } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { SWEEP, pullPage, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

import { KINDS, START, VERSION } from '@/docs/nav'

import { REPO_URL, SITE_ORIGIN, localeParam, type Locale } from '../i18n'
import { LANDING_TURN } from '../landing-turn'
import { DocLink, exactActive } from '../links'
import { UI } from '../ui'
import { LANDING } from './copy'
import { SITE_NAME } from './nav'
import { Liquid, LiquidHome } from './liquid.tsx'
import { h2, page } from './parts'

/**
 * The page ends in a slide, and the slide in the docs. The page leans in towards it as it is pulled;
 * the docs load while the track draws in and the page leans in further; then the check shows, a ring
 * of colour opens from where the slide ended, and the docs are there behind it (the kit's
 * glass-sweep.ts, with this page's own values: src/site/landing-turn.ts).
 */
export function Closing({ locale }: { locale: Locale }) {
  const t = LANDING[locale].closing
  const router = useRouter()
  const slide = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const pill = slide.current?.querySelector('[data-glass-value]')
    if (pill) return pullPage(pill, LANDING_TURN.from)
  }, [])
  const openDocs = async () => {
    const docs = { to: '/{-$locale}/docs', params: { locale: localeParam(locale) } } as const
    const loaded = router.preloadRoute(docs).catch(() => {})
    const pill = slide.current?.querySelector('[data-glass-value]')
    if (pill) {
      // The page is given the time it takes to lean in, however soon the docs are there.
      // (`under: null`: the slide is not kept in front of the wave, which crosses it as it crosses the page.)
      const work = Promise.all([loaded, new Promise((leaned) => window.setTimeout(leaned, SWEEP.gather))])
      if (sweepPage({ ...sweepFrom(pill, LANDING_TURN.from), under: null, colors: LANDING_TURN.colors, tune: LANDING_TURN.tune, work, change: () => router.navigate(docs) })) return work
    }
    // No sweep (reduced motion, no WebGL, no view transitions): the check shows for a beat, and the page turns.
    await loaded
    window.setTimeout(() => router.navigate(docs), 520)
  }
  // The liquid swells as the slide is pulled.
  const drive = () => {
    const pulled = (Number(slide.current?.querySelector('[data-glass-value]')?.getAttribute('data-glass-value')) || 0) / 100
    return { size: 1 + 0.28 * pulled, wild: 0.5 * pulled }
  }
  return (
    <section className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-24 text-center">
      <Liquid drive={drive} className="-z-10" />
      <h2 className={h2}>{t.title}</h2>
      <LiquidHome className="my-4 h-[42svh] min-h-[260px] w-full max-w-[680px]" />
      <div ref={slide} className="flex w-full justify-center">
        {/* Room for the thumb's shadow: the page leans in around this box, not around the track alone.
            It reaches as far as the held thumb's glass does (about 80 px to the sides, 110 px below
            at this size): smaller, and the leaning page cuts the shadow off where the slide ends. */}
        <div data-sweep-keep="" className="-mx-20 -mt-12 -mb-28 box-content w-full max-w-sm rounded-[80px] px-20 pt-12 pb-28">
          <GlassSlideToConfirm size="xl" fill={false} pendingLabel={t.opening} successLabel={t.opening} onConfirm={openDocs}>
            {t.slide}
          </GlassSlideToConfirm>
        </div>
      </div>
      <noscript>
        <Link to="/{-$locale}/docs" params={{ locale: localeParam(locale) }}>
          {t.slide}
        </Link>
      </noscript>
    </section>
  )
}

/** The foot of the landing page: every page there is, by kind, small and quiet. */
export function LandingFoot({ locale }: { locale: Locale }) {
  const t = LANDING[locale].footer
  const ui = UI[locale]
  const p = { locale: localeParam(locale) }
  const head = 'mb-2.5 text-caption font-semibold text-foreground'
  const link = 'text-caption leading-[2.1] text-muted-foreground transition-colors duration-150 hover:text-foreground'
  return (
    <footer className="bg-muted">
      <div className={`${page} pt-14 pb-10`}>
        <div className="columns-2 gap-8 md:columns-4 lg:columns-6">
          <nav aria-label={ui.nav.docs} className="mb-8 break-inside-avoid">
            <p className={head}>{ui.nav.docs}</p>
            <ul>
              {START.pages.map((x) => (
                <li key={x.slug}>
                  <DocLink page={x} locale={locale} className={link}>
                    {x.title[locale]}
                  </DocLink>
                </li>
              ))}
              <li>
                <Link to="/{-$locale}/changelog" params={p} activeOptions={exactActive} className={link}>
                  {ui.changelog.title}
                </Link>
              </li>
              <li>
                <a href={`${SITE_ORIGIN}/llms.txt`} className={link}>
                  llms.txt
                </a>
              </li>
              <li>
                <a href={REPO_URL} target="_blank" rel="noreferrer" className={link}>
                  GitHub
                </a>
              </li>
            </ul>
          </nav>
          {KINDS.map((k) => (
            <nav key={k.id} aria-label={k.title[locale]} className="mb-8 break-inside-avoid">
              <p className={head}>{k.title[locale]}</p>
              <ul>
                {k.pages.map((x) => (
                  <li key={x.slug}>
                    <DocLink page={x} locale={locale} className={link}>
                      {x.title[locale]}
                    </DocLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-border-strong pt-6 text-caption text-muted-foreground">
          <p>
            {SITE_NAME} {VERSION}. {t.line} {t.credit}{' '}
            <a href="https://github.com/bilalgursen/liquid-glass" target="_blank" rel="noreferrer" className="text-foreground underline-offset-4 hover:underline">
              bilalgursen
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
