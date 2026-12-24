import { HugeiconsIcon } from '@hugeicons/react'
import { MoonStarIcon, Sun01Icon } from '@hugeicons/core-free-icons'
import { Link } from '@tanstack/react-router'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'

import { GitHubMark } from '../chrome'
import { REPO_URL, localeParam, type Locale } from '../i18n'
import { exactActive } from '../links'
import { turnTheme, useTheme, warmTheme } from '../theme'
import { UI } from '../ui'
import { LANDING } from './copy'

/** The name of the site, as its bar and its foot write it. */
export const SITE_NAME = 'Liquid Glass'

/** The landing page's bar: the kit's own Navbar, over the picture. */
export function LandingNav({ locale }: { locale: Locale }) {
  const t = LANDING[locale].nav
  const p = { locale: localeParam(locale) }
  const [theme] = useTheme()
  return (
    <GlassNavbar className="fixed z-[41] max-w-[60rem]" skipTo="#content" skipLabel={UI[locale].nav.skip}>
      <GlassNavbarBrand asChild>
        <Link to="/{-$locale}" params={p} activeOptions={exactActive}>
          {SITE_NAME}
        </Link>
      </GlassNavbarBrand>
      <GlassNavbarLinks aria-label={t.label} menuLabel={t.menu} closeLabel={t.close}>
        <GlassNavbarLink href="#components">{t.components}</GlassNavbarLink>
        <GlassNavbarLink href="#agents">{t.agents}</GlassNavbarLink>
        <GlassNavbarLink href="#start">{t.start}</GlassNavbarLink>
        <GlassNavbarLink asChild>
          <Link to="/{-$locale}/docs" params={p} activeOptions={exactActive}>
            {t.docs}
          </Link>
        </GlassNavbarLink>
      </GlassNavbarLinks>
      <GlassNavbarActions>
        <GlassNavbarAction className="w-10 px-0" aria-label={t.theme} onPointerEnter={warmTheme} onFocus={warmTheme} onClick={(event) => turnTheme(theme === 'dark' ? 'light' : 'dark', event.currentTarget)}>
          <HugeiconsIcon icon={Sun01Icon} className="size-[18px] dark:hidden" />
          <HugeiconsIcon icon={MoonStarIcon} className="hidden size-[18px] dark:block" />
        </GlassNavbarAction>
        <GlassNavbarAction asChild className="w-10 px-0" aria-label={t.github}>
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            <GitHubMark />
          </a>
        </GlassNavbarAction>
      </GlassNavbarActions>
    </GlassNavbar>
  )
}
