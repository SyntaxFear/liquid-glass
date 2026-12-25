<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassOnboardingChecklist

> The first things to do in an app, in any order: how many are done, and one of them open with what it is good for and a button that goes there.

```tsx
'use client'

import { useState } from 'react'

import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

// One step is open, with a button that goes there. Here the button does it at once: the step is ticked,
// and the next one opens. A step can be ticked by hand as well.
export default function Demo() {
  const [done, setDone] = useState(['account'])
  const finish = (step: string) => setDone((was) => [...was, step])
  return (
    <GlassOnboardingChecklist
      title="Get ready to travel"
      doneTitle="You are ready to travel"
      value={done}
      onValueChange={setDone}
      steps={[
        { value: 'account', label: 'Make an account', description: 'Your trips are kept there.' },
        { value: 'home', label: 'Say where you start', description: 'So that we know your station.', action: <GlassSoftButton onClick={() => finish('home')}>Choose a station</GlassSoftButton> },
        { value: 'friends', label: 'Bring your friends', description: 'They see the plan and can add to it.', action: <GlassSoftButton onClick={() => finish('friends')}>Invite</GlassSoftButton> },
        { value: 'trip', label: 'Plan your first trip', description: 'Two days are enough to begin with.', action: <GlassSoftButton onClick={() => finish('trip')}>New trip</GlassSoftButton> },
      ]}
    />
  )
}
```

**Use it for**

- The first days in an app: an account, a photo, the first friend.
- A few things to set up, that can be done today or next week.

**Not for**

- Steps that need the one before: use Stepper.
- Showing where things are on the page: use Tour.
- Questions and answers that fold: use Accordion.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/onboarding-checklist.json
```

## Usage

```tsx
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

<GlassOnboardingChecklist
  title="Get ready to travel"
  value={account.steps}
  onValueChange={saveSteps}
  steps={[
    { value: 'home', label: 'Say where you start', description: 'So that we know your station.' },
    {
      value: 'friends',
      label: 'Bring your friends',
      description: 'They see the plan and can add to it.',
      action: <GlassSoftButton onClick={invite}>Invite</GlassSoftButton>,
    },
  ]}
/>
```

`value` holds the steps that are done, in any order. Add one when your app sees that it is, and the next step opens. If the focus was on the button of the one that is done, it goes along. Keep `value` with the account and not in the browser, or the list begins anew on the phone.

> What folds is UI SDK's underneath, so Onboarding Checklist needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Examples

### Over the page

```tsx
'use client'

import { useState } from 'react'

import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

// Of glass, over the page, folded to its title until one wants it. With `readOnly` only the app says what
// is done, and `onDismiss` gives it a button that takes it away: here it comes back with the one below.
export default function Demo() {
  const [shown, setShown] = useState(true)
  return (
    <div className="relative isolate flex min-h-96 w-full max-w-xl items-end justify-center py-6">
      <span aria-hidden className="absolute top-0 left-[8%] -z-10 size-52 rounded-full bg-[#0a84ff]" />
      <span aria-hidden className="absolute right-[8%] bottom-0 -z-10 size-60 rounded-full bg-[#ff9f0a]" />
      {shown ? (
        <GlassOnboardingChecklist
          readOnly
          variant="glass"
          title="Set up your shop"
          value={['name', 'photo']}
          onDismiss={() => setShown(false)}
          steps={[
            { value: 'name', label: 'Give it a name' },
            { value: 'photo', label: 'Add a photo' },
            {
              value: 'bank',
              label: 'Say where the money goes',
              description: 'It is there two days after each sale.',
              action: (
                <GlassSoftButton asChild>
                  <a href="#bank">Add an account</a>
                </GlassSoftButton>
              ),
            },
            { value: 'open', label: 'Open the doors', description: 'From then on everybody can buy.', action: <GlassSoftButton>Open the shop</GlassSoftButton> },
          ]}
        />
      ) : (
        <GlassSoftButton onClick={() => setShown(true)}>Show the first steps</GlassSoftButton>
      )}
    </div>
  )
}
```

`variant="glass"` floats over a page or a picture. With `readOnly` nothing is ticked by hand, and the marks are round and no checkboxes. `onDismiss` gives it a button for those who have seen enough: take it away there, and leave a way back.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `GlassOnboardingStep[]` | — | `{ value, label, description?, action?, disabled? }`. What `description` and `action` hold is seen while the step is open; a step without them does not fold. |
| `title` | `ReactNode` | — | What it is, in a few words. |
| `doneTitle` | `ReactNode` | — | What it says in place of that once all are done. |
| `value` | `string[]` | — | Which steps are done. |
| `defaultValue` | `string[]` | `[]` | Which are done at first, when it keeps that itself. |
| `onValueChange` | `(value: string[]) => void` | — | Runs when one is ticked, or not any more. |
| `readOnly` | `boolean` | `false` | Nothing is ticked by hand: your app knows what is done. |
| `open` | `boolean` | — | Whether the steps are seen: yours to keep, with `onOpenChange`. |
| `defaultOpen` | `boolean` | `true` | Whether they are seen at first. |
| `onOpenChange` | `(open: boolean) => void` | — | Runs when it folds to its title, or opens again. |
| `onDismiss` | `() => void` | — | Gives it a button that takes it away. That is yours to do. |
| `dismissLabel` | `string` | `'Dismiss'` | What a screen reader says for that button. |
| `progressLabel` | `(done: number, total: number) => string` | — | How many are done, in words: "2 of 4 done". |
| `doneLabel` | `string` | `'Done'` | What a screen reader hears after the name of a step that is done, with `readOnly`. |
| `variant` | `'plain' \| 'glass' \| 'bare'` | `'plain'` | `plain` is a panel in the page, `glass` a card of glass over it, `bare` neither, for a card of yours. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` | What the title is on the page, `h1` to `h6`. Its size stays. |
| `className` | `string` | — | On the whole of it: its width, its place. |

## Accessibility

- The title is a heading with a button in it, and the steps are a list. Each has a real checkbox and a button that says whether it is open.
- How many are done is said as it changes, once.
- Tab goes past what is folded away, and find in page opens it.
- Under reduced motion nothing unfolds: it is there at once, or fades.

Source: https://liquidglasskit.vercel.app/docs/onboarding-checklist
