'use client'
import { useTheme } from 'next-themes'
import { useLocale, useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useTransition } from 'react'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'
export function Bar() {
  const t = useTranslations(), path = usePathname(), router = useRouter(), locale = useLocale(), { resolvedTheme, setTheme } = useTheme(), [busy, start] = useTransition()
  return <><GlassNavbar><GlassNavbarBrand asChild><Link href="/">App</Link></GlassNavbarBrand><GlassNavbarLinks>{['', 'form', 'list', 'photos'].map((h) => <GlassNavbarLink key={h} asChild current={path === '/' + h}><Link href={'/' + h}>{t(h || 'home')}</Link></GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><button data-theme-turn="" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>theme</button></GlassNavbarActions></GlassNavbar>
    <GlassSelect label="" disabled={busy} className="m-4 w-32" options={[{ value: 'en', label: 'English' }, { value: 'de', label: 'Deutsch' }, { value: 'ar', label: 'العربية' }]} value={locale} onValueChange={(l) => start(() => router.replace(path, { locale: l! }))} /><GlassToaster /></>
}
