<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTrace

> What an assistant did on the way to its answer: what it thought, looked for, read and ran. It is open while it works, and folds into one line when it is done.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassTrace, type GlassSource, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'

const sources: GlassSource[] = [
  { title: 'State of the Georgian Military Road', url: 'https://example.com/georoad', site: 'georoad.ge' },
  { title: 'Forecast for Gudauri and Stepantsminda', url: 'https://example.com/meteo', site: 'meteo.gov.ge' },
  { title: 'Kazbek in October, a week by week guide', url: 'https://example.com/caucasus', site: 'caucasus-trekking.com' },
]
const thoughts = 'They want to drive up on Friday. That is late in October, so the pass may already be icy in the morning. I should look at the road first, then at the weather, and only then say when to leave.'

/** What happens, and when it is over (ms after the question). Yours comes from the model. */
const script: { from: number; to: number; running: string; step: GlassTraceStep }[] = [
  { from: 0, to: 3600, running: 'Thinking about the pass', step: { id: 'think', kind: 'think', title: 'Thought about the pass', detail: thoughts } },
  { from: 3600, to: 6000, running: 'Looking for the state of the road', step: { id: 'road', kind: 'search', title: 'Looked for the state of the road', sources } },
  { from: 6000, to: 8000, running: 'Reading 3 pages', step: { id: 'read', kind: 'read', title: 'Read 3 pages' } },
]
const END = 8000

// It runs once by itself: the thoughts are written, the pages are found, and when the answer comes it all
// folds into one line. Press that line, or a step in it, to look again. Touch it while it runs, and it stays
// open at the end. "Ask again" plays it anew.
export default function Demo() {
  const [turn, setTurn] = useState(0)
  const [at, setAt] = useState(0)
  useEffect(() => {
    const from = performance.now()
    const timer = setInterval(() => {
      const now = performance.now() - from
      setAt(now)
      if (now > END) clearInterval(timer)
    }, 100)
    return () => clearInterval(timer)
  }, [turn])
  const steps = script
    .filter(({ from }) => at >= from)
    .map(({ from, to, running, step }): GlassTraceStep => {
      if (at >= to) return step
      const words = thoughts.split(' ')
      return { ...step, title: running, status: 'running', sources: undefined, detail: step.detail && words.slice(0, Math.ceil((words.length * (at - from)) / (to - from - 600))).join(' ') }
    })
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col items-start gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white">
      <GlassMessage from="me" className="w-full">
        Can we drive to Kazbek on Friday?
      </GlassMessage>
      <GlassTrace key={turn} running={at < END} steps={steps} />
      {at >= END && (
        <div className="flex flex-col items-start gap-5 transition-opacity duration-200 starting:opacity-0">
          <p>Yes, but not early. The road is open, and the pass is below zero until nine. Leave Tbilisi at eight and you cross it in the sun.</p>
          <GlassButton
            size="sm"
            onClick={() => {
              setAt(0)
              setTurn(turn + 1)
            }}
          >
            Ask again
          </GlassButton>
        </div>
      )}
    </div>
  )
}
```

**Use it for**

- Over the answer of an assistant that thinks, searches or uses tools.
- Numbers in an answer that lead to the pages it stands on (`GlassCitation`).

**Not for**

- The history of an order or a page: use Timeline.
- The steps somebody has to take themselves: use Stepper.
- A wait with nothing to tell about it: use Spinner, or the dots of Message.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/trace.json
```

The code on this page also uses Message:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

> The folding is Collapsible's and the card Hover Card's, which stand on UI SDK, so Trace needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTrace } from '@/components/liquid-glass/glass-trace'

<GlassTrace
  running={busy}
  steps={[
    { id: 'think', kind: 'think', title: 'Thought about the pass', duration: 4000, detail: thoughts },
    { id: 'road', kind: 'search', title: 'Searched for the road', duration: 3000, sources },
    { id: 'files', kind: 'read', title: 'Reading 3 files', status: 'running' },
  ]}
/>
```

A light runs over the step that is at work, and its `detail` is open: thoughts can be read as they are written, the last nine lines of them. When the step is done its detail folds, and when all of it is done so does the whole. Whatever somebody has touched stays as they left it. The time is counted by itself while it runs on the page; for an answer from before, give it the `duration` in milliseconds. Write the `title` for the state it is in: Searching, then Searched.

## Examples

### Numbers in the answer

```tsx
'use client'

import type { ReactNode } from 'react'

import { GlassCitation, GlassCitations, GlassTraceSources, type GlassSource } from '@/components/liquid-glass/glass-trace'

/** Yours is an `<img>` of the page's favicon. */
const icon = (letter: string, colour: string): ReactNode => <span className={`grid size-full place-items-center text-[10px] leading-none font-bold text-white ${colour}`}>{letter}</span>

const sources: GlassSource[] = [
  { title: 'State of the Georgian Military Road', url: 'https://example.com/georoad', site: 'georoad.ge', icon: icon('G', 'bg-red-700'), excerpt: 'Jvari pass: open for all vehicles. Winter tyres are required above Pasanauri from the first of November.' },
  { title: 'Forecast for Gudauri and Stepantsminda', url: 'https://example.com/meteo', site: 'meteo.gov.ge', icon: icon('M', 'bg-sky-700'), excerpt: 'Friday: clear, −2° at sunrise, 9° at noon. Light wind from the north.' },
  { title: 'Kazbek in October, a week by week guide', url: 'https://example.com/caucasus', icon: icon('C', 'bg-emerald-700'), excerpt: 'The last week is quiet: the huts are shut, the village is not. Bring something warm for the evening.' },
]

// Rest the pointer on a number: a card says what stands on that page, and goes along to the next number, or
// to the chips under the answer. A press opens the page. From the keyboard, Tab does the same.
export default function Demo() {
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white">
      <GlassCitations sources={sources}>
        <p>
          Yes, but not early. The road is open <GlassCitation n={1} />, and the pass is below zero until nine <GlassCitation n={2} />. Leave Tbilisi at eight and you cross it in the sun. The huts are shut by then <GlassCitation n={3} />, so book a room in the village.
        </p>
        <GlassTraceSources />
      </GlassCitations>
    </div>
  )
}
```

Put `GlassCitations` around the answer with the pages it stands on. `GlassCitation n={1}` is a number in the text, a link that opens a card first, and all of them share that card. `GlassTraceSources` without `sources` lists the same pages with their numbers. `icon` is the place for a favicon.

### What a tool was given

```tsx
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassTrace, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'

const call = JSON.stringify({ from: 'Tbilisi', to: 'Stepantsminda', date: '2026-10-30', seats: 3 }, null, 2)

const steps: GlassTraceStep[] = [
  { id: 'think', kind: 'think', title: 'Thought about who drives', duration: 2100, detail: 'Three people and skis: the small car will not do. A van from the station, or a jeep with a driver.' },
  { id: 'vans', kind: 'tool', title: 'find_vans', status: 'failed', duration: 5000, detail: 'The timetable did not answer within 5 seconds.' },
  { id: 'jeeps', kind: 'tool', title: 'find_jeeps', duration: 840, detail: <GlassCodeBlock size="sm" lang="json" code={call} /> },
  { id: 'compare', title: 'Compared 4 offers', duration: 3300 },
]

// What an assistant ran, after the fact, with `defaultOpen`: nothing folds by itself. Press a step for what is
// in it: a thought, or what a tool was given. The one that failed says why without being asked.
export default function Demo() {
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white">
      <GlassTrace defaultOpen steps={steps} duration={11240} />
      <p>Nino has a jeep with room for three and the skis: 180 ₾ there and back.</p>
    </div>
  )
}
```

This example also uses Code Block:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/code-block.json
```

`detail` takes anything: here a Code Block. A step that failed says so in words, and its reason is open. With `defaultOpen` the list of steps does not fold by itself; the detail of a step that was running still does, once that step is done.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassTrace steps` | `GlassTraceStep[]` | — | What was done, in order. |
| `GlassTrace running` | `boolean` | — | It is still at work. Default: while one of the steps is. |
| `GlassTrace duration` | `number` | — | How long all of it took, in ms. Left out, it is counted while it runs on the page. |
| `GlassTrace open / onOpenChange` | `boolean / (open) => void` | — | Whether the steps show, when that is yours to keep; and each change, by hand or by itself. |
| `GlassTrace defaultOpen` | `boolean` | — | Whether they show at first; it then stays so until it is pressed. Default: open while it works. |
| `GlassTrace locale` | `string` | — | The language of the time. Default: the page's. |
| `GlassTrace labels` | `Partial<GlassTraceLabels>` | — | Its words, in the page's language: `working`, `worked(time)`, `steps(count)`, `failed`. |
| `step title` | `ReactNode` | — | What it did, or is doing. |
| `step kind / icon` | `'think' \| 'search' \| 'read' \| 'tool' / ReactNode` | — | Its mark, or one of yours. Default a dot. |
| `step status` | `'running' \| 'done' \| 'failed'` | `'done'` | How it stands. |
| `step duration` | `number` | — | How long it took, in ms. Left out, it is counted while it runs. |
| `step detail` | `ReactNode` | — | More of it, folded under its line. |
| `step sources` | `GlassSource[]` | — | The pages it found, as chips under its line. |
| `GlassCitations sources` | `GlassSource[]` | — | The pages behind an answer: `title`, `url` and, if you have them, `site`, `icon`, `excerpt`. The first is number 1. |
| `GlassCitation n` | `number` | — | Which of them, from 1. Before its page has come it is a number alone. |
| `GlassCitation label` | `string` | `'Source'` | What a screen reader says before the number. |
| `GlassTraceSources sources` | `GlassSource[]` | — | The pages. Default: those of the GlassCitations around it. |
| `GlassTraceSources max / moreLabel` | `number / (count) => string` | `6` | How many show before the rest is asked for, and what the button for the rest says. |
| `GlassTraceSources label` | `string` | `'Sources'` | What a screen reader calls the list. |

## Accessibility

- Each line that opens is a button that says whether it is open. The steps are an ordered list, and one that failed says so in a word, not by its colour alone.
- A screen reader is told what the assistant is at, step by step, and not the seconds.
- A citation is a link named "Source 2: …". Its card opens for the keyboard too; on a touch screen the link just works, and the list under the answer has the same pages.
- With reduced motion no light runs, and what opens is there at once.

Source: https://liquidglasskit.vercel.app/docs/trace
