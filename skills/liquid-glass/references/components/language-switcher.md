<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassLanguageSwitcher

> A button that says which language the page is in, and grows into a menu of the others. Every language is written in itself, so whoever needs it can read it.

```tsx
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
```

**Use it for**

- The language of a site or an app, in its header, its footer or its settings.
- Pages that exist once in each language: give each an `href`.
- A bar that is glass already: `variant="plain"`.

**Not for**

- A language in a form, such as the ones somebody speaks: use Select, or Multi Select for several.
- Hundreds of languages: use Combobox, which has a search.
- A country: use Country Picker.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/language-switcher.json
```

> The behaviour (the arrow keys, typing to find a row, focus, positioning, ARIA) comes from UI SDK's Menu, so Language Switcher needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'

const [language, setLanguage] = useState('en')

<GlassLanguageSwitcher languages={['en', 'de', 'ka', 'pt-BR']} value={language} onValueChange={setLanguage} />
```

It says what was chosen; loading the words and setting `lang` on the page is your code's part. Without a `value` it shows the page's own `lang`, and follows it. A tag that is not in the list finds the nearest that is: `de-AT` finds `de`, `zh-TW` finds `zh-Hant`. Where two are as near, your order decides.

A language is called by its name in itself, with its country only where the list has the same language twice (`pt-BR` and `pt-PT`). For a name of your own pass `{ value, label }`.

## Examples

### Links in a footer

```tsx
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
```

With an `href` each row is a real link, and it opens in a new tab as any other. The rows are on the page only while the menu is open: a search engine learns of the other pages from the `<link rel="alternate" hreflang>` in your page's head. `onValueChange` runs just before, to remember the choice. On a panel of glass the button is plain, and the menu opens upwards.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `languages` | `(string \| { value; label?; href? })[]` | — | The languages, in your order. `value` is the tag, `label` the name where the one from the tag is not yours, `href` the page in it. |
| `value` | `string` | — | The language the page is in (controlled). |
| `defaultValue` | `string` | — | The one at first, when the switcher keeps it itself. Without it, the page's `lang`. |
| `onValueChange` | `(value: string) => void` | — | Called with the `value` of the language that is chosen. |
| `display` | `'name' \| 'code' \| 'icon'` | `'name'` | What the button shows after the globe: the name, `DE`, or nothing. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | `plain`: a button without glass, for a bar or a panel that is glass. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The button: 32, 40 or 48 px. |
| `icon` | `ReactNode` | — | In place of the globe. |
| `locale` | `string` | — | The language of the quiet names. Default the page's `lang`. |
| `side / align` | `UI SDK Menu` | — | Where the menu lies against the button. Default `bottom` and `start`; it flips where there is no room. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Whether the menu is open: yours to control, or only at first. |
| `disabled` | `boolean` | `false` | Dimmed, and opens nothing. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the button is made of. |
| `tempo` | `'default' \| 'quick'` | — | `quick`: the menu opens in 250 ms and shuts in 200. |
| `id / aria-label` | `string` | `'Language'` | On the button. `aria-label` is what is switched here; the language is said after it. |
| `className` | `string` | — | On the button: its width, its corners, its place. |

## Accessibility

- The button is read as “Language, Deutsch”, and each name is marked with its own `lang`, so a screen reader says it with the right voice.
- Enter, Space or ↓ open the menu; the arrow keys move through it, the first letters of a name go to it, Enter takes one and Escape shuts it. The focus returns to the button.
- The language the page is in is the checked row, or for links the current one. A list longer than the window opens at it.
- With reduced motion the menu fades in place; without WebGL2 it is a plain frosted list.

Source: https://liquidglasskit.vercel.app/docs/language-switcher
