<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCookieConsent

> Asks once what may be kept in the browser, and remembers the answer: a card at the foot of the window with yes and no of the same weight, and a switch for each category.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'

const categories = [
  { id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true },
  { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' },
  { id: 'maps', label: 'Maps', description: 'The map of the harbour comes from another site.' },
]

const KEY = 'demo-cookies'

// On a page of yours it comes by itself, at the foot of the window. Here a button lets it in, and takes the
// last answer back, so that it asks as if you were new.
export default function Demo() {
  const [visited, setVisited] = useState(false)
  const { choice, forget } = useCookieConsent({ storageKey: KEY })
  const allowed = choice && categories.filter(({ id }) => choice[id]).map(({ label }) => label)
  return (
    <div className="flex flex-col items-center gap-4">
      <GlassButton
        onClick={() => {
          forget()
          setVisited(true)
        }}
      >
        Visit the page
      </GlassButton>
      <p role="status" className="text-sm text-muted-foreground">
        {allowed ? `Allowed: ${allowed.join(', ')}` : 'No answer yet'}
      </p>
      {visited && <GlassCookieConsent storageKey={KEY} categories={categories} policy={<a href="#privacy">Read more</a>} />}
    </div>
  )
}
```

**Use it for**

- A page that wants to count its visitors, or shows maps, films or adverts of others.
- A first question where no is as good an answer as yes.

**Not for**

- A page that keeps nothing but what it needs: say so on its privacy page, and ask nobody.
- A question that must be answered before anything else: use Dialog.
- News for everybody: use Banner.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/cookie-consent.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> The coming and going, the focus and the ARIA are UI SDK's Dialog, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'

export function Page() {
  const { choice, ask } = useCookieConsent()
  return (
    <>
      <GlassCookieConsent
        policy={<a href="/privacy">Read more</a>}
        categories={[
          { id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true },
          { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' },
        ]}
      />
      {choice?.statistics && <Statistics />}
      <GlassButton onClick={ask}>Cookies</GlassButton>
    </>
  )
}
```

> It asks and remembers, and stops nothing by itself. Load what needs a yes only where `choice` says so; until somebody has answered, `choice` is `null`. What the law asks of your page depends on where it is read: have it checked there.

Wherever you write it, it becomes the first thing in the page: Tab from the top comes to it before all that it lies over. Keep a way back to it on every page, in the footer for example: `ask()` brings the card back with what was chosen.

## Examples

### Something that waits for a yes

```tsx
'use client'

import { useState } from 'react'

import { GlassCookieConsent, type GlassCookieChoice, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const categories = [
  { id: 'necessary', label: 'Necessary', description: 'That you are signed in.', required: true },
  { id: 'maps', label: 'Maps', description: 'They come from another site, which then sees your address.' },
]

const KEY = 'demo-map-cookies'

// The map is there only with a yes. The answer is kept by the page itself (`choice`), and both buttons ask for
// it again: what was chosen is still switched on.
export default function Demo() {
  const [choice, setChoice] = useState<GlassCookieChoice>({ necessary: true, maps: false })
  const { ask } = useCookieConsent({ storageKey: KEY })
  return (
    <GlassPanel className="flex w-full max-w-md flex-col gap-3 p-4">
      <div className="grid h-52 place-items-center overflow-clip rounded-2xl bg-current/5">
        {choice.maps ? (
          <svg role="img" aria-label="The harbour on a map" viewBox="0 0 160 80" preserveAspectRatio="xMidYMid slice" className="size-full">
            <path fill="#cfe3c4" d="M0 0h160v80H0z" />
            <path fill="#8cc4dc" d="M0 52c30-12 50 6 78-4s50-30 82-22v54H0z" />
            <path fill="none" stroke="#fff" strokeWidth="4" d="M-4 30c40 4 60-10 90-8s40-14 80-16M58-4l14 52" />
            <circle cx="76" cy="46" r="5" fill="#df2530" stroke="#fff" strokeWidth="2" />
          </svg>
        ) : (
          <GlassEmptyState size="sm" title="The map needs your yes" actions={<GlassEmptyStateAction onClick={ask}>Choose</GlassEmptyStateAction>}>
            It comes from another site.
          </GlassEmptyState>
        )}
      </div>
      <GlassSoftButton variant="bare" className="self-center" onClick={ask}>
        Cookies on this page
      </GlassSoftButton>
      <GlassCookieConsent storageKey={KEY} categories={categories} choice={choice} onConsent={setChoice} align="end" />
    </GlassPanel>
  )
}
```

This example also uses Card and Empty State:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/empty-state.json
```

Everybody is asked again after 180 days (`days`), where a category is new, and where you count up `version`; give the hook the same `storageKey` and `version` as the card. An answer in one tab is one in the others. To keep it in a cookie of your own, give `choice` and write what `onConsent` hands you: nothing is stored in the browser then, and what you know on the server is not asked at all.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `categories` | `{ id, label, description?, required? }[]` | — | What there is to choose from. One that is `required` is always on. With no other the card has one button. |
| `children` | `ReactNode` | — | What it says, in place of its own two sentences. |
| `policy` | `ReactNode` | — | After that: a link to the page that has it all. |
| `onConsent` | `(choice: Record<string, boolean>) => void` | — | Runs with each answer. |
| `choice` | `Record<string, boolean> \| null` | — | The answer, where you keep it yourself: `null` is none yet. |
| `storageKey` | `string` | `'cookie-consent'` | Under which name the browser remembers it. |
| `version` | `number` | `1` | Count it up, and everybody is asked again. |
| `days` | `number` | `180` | After how many days it asks again. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Where at the foot of the window it stands. On a phone it is as wide as the window. |
| `labels` | `{ title, accept, reject, choose, save, ok, close }` | — | Its words, English of themselves. |
| `className` | `string` | — | On the card: its width, 26rem of itself. |
| `useCookieConsent({ storageKey, version })` | `{ choice, ask, forget }` | — | What was allowed, `ask()` to bring the card back, and `forget()` to take the answer back. |

## Accessibility

- The card is a `dialog` with its title. It holds nothing back: the page under it can be read and used, and it takes no focus when it comes by itself. Its title is said aloud then, and it is the first thing that Tab comes to.
- Where it was asked for, the focus goes into it, and back when it closes.
- Choose opens the categories and goes to the first that can be changed. Each is a `switch` with its name and its description.
- Escape and a press beside it are no answer. Where there is one already, Escape or the cross leaves it as it was.
- With reduced motion it fades. Without WebGL2 it is a plain frosted card.

Source: https://liquidglasskit.vercel.app/docs/cookie-consent
