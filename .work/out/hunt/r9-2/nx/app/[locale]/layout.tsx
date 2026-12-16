import '../globals.css'
import type { ReactNode } from 'react'
import { NextIntlClientProvider } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { ThemeProvider } from 'next-themes'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { Bar } from '@/components/bar'
import { Suspense } from 'react'
import { routing } from '@/i18n/routing'
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }))
export default async function Layout({ children, modal, params }: { children: ReactNode; modal: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale)
  return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning><body><ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange><NextIntlClientProvider><NuqsAdapter><Suspense><Bar />{children}{modal}</Suspense></NuqsAdapter></NextIntlClientProvider></ThemeProvider></body></html>
}
