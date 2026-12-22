<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTour

> A walk through a new screen. The page dims except for a window over the one thing being shown, and a card of glass beside it says what it is. Next, and both travel to the next thing.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CompassIcon, PlusSignIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTour, type GlassTourStep } from '@/components/liquid-glass/glass-tour'

const trips = [
  { id: 'kazbek', name: 'Kazbek on foot', guide: 'Ana Beridze', when: '9 Jun' },
  { id: 'kakheti', name: 'Wine in Kakheti', guide: 'Mateo Silva', when: '12 Jun' },
  { id: 'batumi', name: 'Tbilisi to Batumi', guide: 'Yuki Tanaka', when: '20 Jun' },
  { id: 'svaneti', name: 'Svaneti towers', guide: 'Kwame Mensah', when: '1 Jul' },
  { id: 'gudauri', name: 'Ski in Gudauri', guide: 'Ingrid Dahl', when: '14 Dec' },
]

const steps: GlassTourStep[] = [
  { title: 'This is your season', content: 'Every trip you lead, in one place. Four things are worth knowing.' },
  { target: '#tour-filters', title: 'Narrow it down', content: 'Press one or more, and only those trips stay in the list.' },
  { target: '#tour-gudauri', title: 'The far ones are below', content: 'The list is in the order of the days. It goes on for as long as you have trips.', side: 'top', padding: 0 },
  { target: '#tour-new', title: 'Plan another', content: 'A name and a day are enough to begin with. The rest can wait.', align: 'end' },
]

// Press "Show me around": the page dims, a card of glass says hello in the middle, and the dim closes
// in. Next, and a window opens over the filters; it travels from thing to thing with the card beside
// it, and scrolls the list on the way to the last trip. ← and → go back and on, Escape ends it.
export default function Demo() {
  const [touring, setTouring] = useState(false)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <GlassPanel className="w-full p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="ps-1 text-[17px] leading-6 font-semibold">Trips</h3>
          <GlassSoftButton id="tour-new">
            <HugeiconsIcon icon={PlusSignIcon} />
            New trip
          </GlassSoftButton>
        </div>
        <GlassChipGroup id="tour-filters" aria-label="Filters" className="mt-3 w-fit">
          <GlassChip defaultPressed>Mine</GlassChip>
          <GlassChip defaultPressed={false}>On foot</GlassChip>
          <GlassChip defaultPressed={false}>Full</GlassChip>
        </GlassChipGroup>
        <GlassScrollArea aria-label="Trips" className="-mx-3 mt-3 h-44">
          <GlassItemGroup variant="bare" aria-label="Trips">
            {trips.map(({ id, name, guide, when }) => (
              <GlassItem key={id} id={`tour-${id}`} size="sm" className="rounded-[14px]" media={<GlassAvatar aria-hidden name={guide} />} title={name} description={guide} meta={when} />
            ))}
          </GlassItemGroup>
        </GlassScrollArea>
      </GlassPanel>
      <GlassButton size="lg" icon={<HugeiconsIcon icon={CompassIcon} />} iconPosition="start" onClick={() => setTouring(true)}>
        Show me around
      </GlassButton>
      <GlassTour steps={steps} open={touring} onOpenChange={setTouring} />
    </div>
  )
}
```

**Use it for**

- The first visit to a screen with three to five things that are not plain to see.
- "Show me around" in a help menu, or what has moved after a redesign.

**Not for**

- One thing to point out: use Popover.
- A form or a purchase in parts: use Stepper.
- Explaining what a clearer label would say by itself: change the label.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tour.json
```

The code on this page also uses Avatar, Chip, Item, Scroll Area and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json https://liquidglass.onemorethink.dev/r/chip.json https://liquidglass.onemorethink.dev/r/item.json https://liquidglass.onemorethink.dev/r/scroll-area.json
```

> The card's behaviour (the top layer, the focus, Escape and the ARIA) comes from UI SDK's Dialog, so Tour needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTour } from '@/components/liquid-glass/glass-tour'

<GlassTour
  storageKey="tour-2026"
  steps={[
    { title: 'Welcome aboard', content: 'Three things, half a minute.' },
    { target: '#search', title: 'Find a trip', content: 'By place, guide or date.' },
    { target: '#filters', title: 'Narrow it down', side: 'right' },
    { target: '#new-trip', title: 'Your turn', content: 'Press it.', interactive: true },
  ]}
/>
```

A `target` is a selector, a ref or a function; a step without one stands in the middle of the screen. The window takes the target's own corners, a little larger, and what is out of sight is scrolled into view on the way, in the page and in whatever box it lies in. A target that is not on the page, or is hidden on this screen, is passed over and not counted. The card stands under the target or on the `side` you name, goes to another side where there is no room, and stays with its target through a scroll or a new size of the window.

With `storageKey` the tour opens by itself the first time and never again in that browser once it was finished or skipped; a new name shows a new tour. One that found none of its targets does not count as seen: render it once they are on the page. Without it, open it yourself with `open` and `onOpenChange`.

## Examples

### Going on when the thing is pressed

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CompassIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { QUIET } from '@/components/liquid-glass/glass-parts'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTour, type GlassTourStep } from '@/components/liquid-glass/glass-tour'

const steps: GlassTourStep[] = [
  { target: '#tour-day', title: 'Choose a day', content: 'Press one: it works while it is shown.', interactive: true },
  { target: '#tour-seats', title: 'Seats on that day', content: 'They came with the day. Before it was chosen there was nothing here to show.' },
]
const days = [
  { id: 'fri', name: 'Fri', date: 9, seats: 6 },
  { id: 'sat', name: 'Sat', date: 10, seats: 2 },
  { id: 'sun', name: 'Sun', date: 11, seats: 9 },
]

// The step is kept here (`step`), so the tour can wait for the thing itself: with `interactive` the days
// can be pressed through the window, or reached with Tab, and a press on one goes on to its seats. They
// are not on the page until then, and a step about something that is not there is not counted: before a
// day is chosen the tour is one step long.
export default function Demo() {
  const [touring, setTouring] = useState(false)
  const [step, setStep] = useState(0)
  const [day, setDay] = useState<string | null>(null)
  const seats = days.find(({ id }) => id === day)?.seats
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8 pb-20">
      <GlassPanel className="flex h-44 w-full flex-col items-start gap-4 p-4">
        <h3 className="ps-1 text-[17px] leading-6 font-semibold">Wine in Kakheti</h3>
        <GlassToggleGroup
          id="tour-day"
          aria-label="Day"
          deselectable={false}
          value={day}
          onValueChange={(next) => {
            setDay(next)
            if (touring && step === 0) setStep(1)
          }}
        >
          {days.map(({ id, name, date }) => (
            <GlassToggleGroupItem key={id} value={id}>
              {`${name} ${date}`}
            </GlassToggleGroupItem>
          ))}
        </GlassToggleGroup>
        {seats && (
          <p id="tour-seats" className={`rounded-full px-1 text-sm ${QUIET}`}>
            {seats} seats left, $140 each
          </p>
        )}
      </GlassPanel>
      <GlassButton
        size="lg"
        icon={<HugeiconsIcon icon={CompassIcon} />}
        iconPosition="start"
        onClick={() => {
          setDay(null)
          setTouring(true)
        }}
      >
        How do I book?
      </GlassButton>
      <GlassTour steps={steps} open={touring} onOpenChange={setTouring} step={step} onStepChange={setStep} />
    </div>
  )
}
```

This example also uses Toggle Group:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/toggle-group.json
```

With `interactive` the target works while it is shown, under the pointer and with Tab, and nothing else does. Keep `step` yourself and the tour goes on when the thing itself was pressed. What only then comes onto the page is a step from then on.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `GlassTourStep[]` | — | The steps, in order. |
| `GlassTourStep target` | `string \| RefObject \| () => Element` | — | What the step is about. Left out, the card stands in the middle of the screen. |
| `GlassTourStep title` | `ReactNode` | — | What it is, in a few words. |
| `GlassTourStep content` | `ReactNode` | — | What it is good for, in a sentence or two. |
| `GlassTourStep side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | The side of the target the card stands on. Where there is no room it goes to another. |
| `GlassTourStep align` | `'start' \| 'center' \| 'end'` | `'center'` | How the card lines up with the target along that side. |
| `GlassTourStep interactive` | `boolean` | `false` | The target can be used while it is shown. |
| `GlassTourStep padding` | `number` | `8` | The room between the target and the edge of the window, in px. |
| `open / defaultOpen / onOpenChange` | `boolean / (open) => void` | — | Whether it runs, when that is yours to keep, or once the page is there; and the change. |
| `step / defaultStep / onStepChange` | `number / (step) => void` | `0` | Which step it is at, from 0, or the one it begins with; and the change. |
| `storageKey` | `string` | — | Opens it by itself the first time, and remembers under this name, in this browser, that it was seen. |
| `onFinish` | `() => void` | — | Runs when the last step is done, and not when the tour is skipped. |
| `dim` | `number` | `0.4` | How dark the page goes around the window, 0–1. On a dark page 0.6. |
| `nextLabel / previousLabel / skipLabel / doneLabel` | `string` | `'Next' / 'Back' / 'Skip' / 'Done'` | What the buttons say. Write them in the page's language. |
| `countLabel` | `(step, steps) => string` | `'2 of 5'` | What a screen reader says for the dots; past five steps it is written in their place. |
| `className` | `string` | — | On the card: its width (22rem by default) and its corners. |

## Accessibility

- A modal dialog named by its title. The focus goes to Next and stays there from step to step, while each new step is said; at the end it is back where it was.
- → and ← go on and back (turned round where the text runs right to left), Escape skips the tour. In a field inside the card the arrows move the caret.
- On an `interactive` step Tab goes from the card into the target and back.
- With reduced motion, and without WebGL2, nothing travels: each step is there at once, scrolled into view.

Source: https://liquidglass.onemorethink.dev/docs/tour
