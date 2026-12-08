<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDateReel

> A date and time picker of wheels that turn like a drum. Flick one and it glides on and lands on an entry; drag one past its end and it stretches and comes back. Every wheel is a segment of UI SDK's Date Input, so the keyboard, typing and the form work as in any date field.

```tsx
'use client'

import { createDateInputController } from '@ui-sdk/react/date-input'
import { useId, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'

const pad = (n: number) => String(n).padStart(2, '0')
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

/** Tomorrow at nine, and the next Monday at nine. */
const at = (days: number) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(9, 0, 0, 0)
  return iso(d)
}
const lang = () => document.documentElement.lang || undefined
const nextMonday = () => (8 - new Date().getDay()) % 7 || 7

/** Words in the page's language (its `lang`), chosen by CSS so the first paint is already right. */
const Say = ({ en, tr }: { en: string; tr: string }) => (
  <>
    <span className="[&:lang(tr)]:hidden">{en}</span>
    <span className="hidden [&:lang(tr)]:inline">{tr}</span>
  </>
)

// Flick a reel: it glides on and lands on an entry. Drag the year past its end and it stretches
// back. The buttons set the value through UI SDK's controller and the reels turn to it, one after
// another; the orange and the green are tinted glass, the middle one clear all through (`surface="liquid"`). The band across the
// reels is a flat fill, not glass, and nothing is drawn behind them. The reels, the buttons and the
// line under them speak the page's language.
export default function Demo() {
  const label = useId()
  const [send] = useState(createDateInputController)
  const [value, setValue] = useState<string | null>(null)
  // Set once a reel has come to rest, so only in the browser.
  const when = value ? new Date(value) : null
  return (
    <div className="flex h-[26rem] w-full max-w-xl flex-col items-center justify-center gap-5">
      <span id={label} className="sr-only">
        <Say en="Send at" tr="Gönderim zamanı" />
      </span>
      <GlassDateReel aria-labelledby={label} controller={send} defaultValue={at(1)} minuteStep={5} onValueChange={setValue} />
      <div className="flex flex-wrap justify-center gap-2">
        <GlassButton size="sm" material="tinted" className="bg-orange-500 text-white" onClick={() => send.setValue(at(0).slice(0, 11) + pad(Math.min(23, new Date().getHours() + 1)) + ':00')}>
          <Say en="In an hour" tr="Bir saat sonra" />
        </GlassButton>
        <GlassButton size="sm" surface="liquid" onClick={() => send.setValue(at(1))}>
          <Say en="Tomorrow, 9:00" tr="Yarın, 09:00" />
        </GlassButton>
        <GlassButton size="sm" material="tinted" className="bg-purple-600 text-white" onClick={() => send.setValue(at(nextMonday()))}>
          <Say en="Monday, 9:00" tr="Pazartesi, 09:00" />
        </GlassButton>
      </div>
      <p aria-live="polite" className="h-5 text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
        {when ? when.toLocaleString(lang(), { weekday: 'long', month: 'long', day: 'numeric', hour: lang() === 'tr' ? '2-digit' : 'numeric', minute: '2-digit' }) : ''}
      </p>
    </div>
  )
}
```

**Use it for**

- A time that is near and roughly known: sending later, a reminder, a booking in the next weeks.
- A time alone (`mode="time"`), with a minute step that matches what can be booked (`minuteStep`).
- A touch screen, where turning a wheel is quicker than typing digits.

**Not for**

- A date people know by heart (a birthday) or one far off: typing it is quicker. Use Date Picker.
- Choosing a day by where it falls in the week or month: a calendar shows that, a wheel does not. Use Calendar.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/date-reel.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json
```

> The behaviour (the segments in the locale's order, the arrow keys, typing digits, AM and PM, min and max, unavailable dates, the hidden input the form submits, the Field it is in) comes from UI SDK's Date Input (Time Input with `mode="time"`), so Date Reel needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'

<GlassDateReel aria-label="Send at" defaultValue="2026-12-10T09:00" minuteStep={5} onValueChange={(value) => schedule(value)} />
```

In Next.js with Cache Components, put it in a `<Suspense>`: today is only known when the page is asked for.

The value is UI SDK's: an ISO string, `"2026-12-10T09:00"` (`"2026-12-10"` with `mode="date"`, `"09:00"` with `mode="time"`), and `onValueChange` runs once a wheel has come to rest, not while it turns. The month, the day, the hour and the minute go round; the year ends. The clock is the page language's: 24 hours in Turkish, with no AM/PM wheel; in a 12 hour language (English) that wheel ends too. A tap on an entry above or below the band turns it in, and the mouse wheel turns a wheel too. To set the value from elsewhere (a button for tomorrow at nine), pass UI SDK's controller (`createDateInputController()`): the wheels turn to it one after another.

The motion was measured frame by frame on Arc UI's Date reel and rebuilt on the kit's own code (`DATE_REEL`): a row turns the drum 20° and narrows as it turns away, under the finger the drum's face moves with it, a flick slows by friction and is reshaped a little so that it lands on an entry exactly, and a wheel let go settles on a spring that does not bounce. The band across the wheels is a flat fill, not glass, and a sharp copy of the wheels above it shows what it holds.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'datetime' \| 'date' \| 'time'` | `'datetime'` | Which wheels: the date and the time, the date alone, or the time alone (on UI SDK's Time Input). |
| `value / defaultValue / onValueChange` | `string \| null` | — | As on UI SDK's Date Input, with the reason for each change. Left out, the wheels start at now. |
| `min / max` | `string` | — | The earliest and latest value (ISO); outside them the value is invalid and the text on the band turns red. They also bound the year wheel (100 years back and 20 ahead by default). |
| `minuteStep` | `1 \| 5 \| 10 \| 15 \| 30` | `1` | Minutes between two entries of the minute wheel. The arrow keys go from entry to entry, and a typed minute between two is taken to the nearer one. |
| `hourCycle` | `12 \| 24` | — | A 12 or 24 hour clock. Defaults to the locale's: 12 in American English, 24 in Turkish. |
| `locale` | `string` | — | The order of the wheels, the month names and the clock (AM/PM only where the language uses a 12 hour clock). Defaults to the page's language. |
| `unavailable` | `DateMatchers` | — | Dates that can't be chosen, as in UI SDK's Calendar. |
| `intro` | `boolean` | `true` | The wheels turn in one after another the first time the picker is seen. |
| `controller` | `DateInputController` | — | UI SDK's controller, to set, clear or focus it from elsewhere: the wheels turn to a value set this way. |
| `name / form / required / disabled / readOnly` | `UI SDK Date Input` | — | As on UI SDK's Date Input: the form submits the ISO value under `name`. |

## Accessibility

- It is UI SDK's group of spinbuttons, named by its Field's label or `aria-label`: each wheel is the input of its segment, named by its unit and read with its value.
- Tab moves from wheel to wheel; the arrow keys, Page Up and Page Down, Home and End and digits change the focused one, and the wheel turns to what they set.
- On a phone a press turns the wheel and brings up no keyboard.
- With reduced motion the wheels go to their entry at once and only fade in.

Source: https://liquidglass.onemorethink.dev/docs/date-reel
