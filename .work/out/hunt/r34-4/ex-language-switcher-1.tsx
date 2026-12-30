'use client'

import { useState } from 'react'

import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'

const greetings: Record<string, string> = {
  en: 'Good morning',
  de: 'Guten Morgen',
  es: 'Buenos días',
  fr: 'Bonjour',
  ka: 'დილა მშვიდობისა',
  'pt-BR': 'Bom dia',
  ar: 'صباح الخير',
  ja: 'おはようございます',
}

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the button: its glass grows into the languages, each written in itself, with its English name quietly after
// it. Type the first letters of one to go there. The greeting is the page that changes with it. Behind it, only the
// Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter
// towards the edge.
export default function Demo() {
  const [language, setLanguage] = useState('en')
  return (
    <div className="relative isolate flex h-[33rem] w-full max-w-xl flex-col items-center gap-5 pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <p lang={language} dir="auto" className="text-[28px] leading-9 font-semibold text-neutral-900 dark:text-white">
        {greetings[language]}
      </p>
      <GlassLanguageSwitcher languages={Object.keys(greetings)} value={language} onValueChange={setLanguage} align="center" />
    </div>
  )
}
