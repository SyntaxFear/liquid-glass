'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'

const languages = ['en-GB', 'en-US', 'de', 'fr', 'pt-BR', 'pt-PT'].map((value) => ({ value, href: `#${value}` }))

// At the end of a page, on a panel of glass: plain, so that no glass stands on glass, and opening upwards. Every
// row is a link to the page in that language; here they only go to a place in this one.
export default function Demo() {
  const [language, setLanguage] = useState('en-GB')
  return (
    <div className="flex h-[26rem] w-full items-end justify-center">
      <GlassCard className="flex w-full max-w-xl items-center justify-between gap-4 rounded-full py-2 ps-6 pe-2 text-[13px] font-medium">
        <span className="truncate">Wayfare, 2026</span>
        <GlassLanguageSwitcher variant="plain" size="sm" side="top" align="end" languages={languages} value={language} onValueChange={setLanguage} />
      </GlassCard>
    </div>
  )
}
