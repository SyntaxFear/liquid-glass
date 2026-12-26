<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassStepper

> The steps of a longer task, and where in it you are. Go on, and a check draws itself in the step you leave while a tube fills up to the next one.

```tsx
'use client'

import { useState } from 'react'

import { GlassStepper, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const names = ['Address', 'Delivery', 'Payment', 'Review']

// Press Next: the check draws itself, the tube fills, and the next step lights as the fill gets there.
// Press a step that is done to go back to it. On the last one Next places the order, which finishes
// it too (`done`). On a phone only the current step has its name.
export default function Demo() {
  const [step, setStep] = useState('Delivery')
  const [placed, setPlaced] = useState(false)
  const last = step === 'Review'
  return (
    <GlassStepper
      aria-label="Checkout"
      steps={names.map((name) => ({ value: name, label: name, done: placed || undefined }))}
      value={step}
      onValueChange={(next) => {
        setStep(next)
        setPlaced(false)
      }}
      className="max-w-xl"
    >
      <div className="mt-10 flex justify-center gap-3">
        <GlassStepperPrevious />
        <GlassStepperNext onClick={last ? () => setPlaced(true) : undefined}>{placed ? 'Order placed' : last ? 'Place order' : 'Next'}</GlassStepperNext>
      </div>
    </GlassStepper>
  )
}
```

**Use it for**

- A task in three to six parts, done in order: a checkout, a setup, a long form.
- Something that moves on by itself through known stages: an order on its way.

**Not for**

- Work that is measured, not counted in parts: use Progress.
- Views that can be looked at in any order: use Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/stepper.json
```

## Usage

```tsx
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const steps = [
  { value: 'address', label: 'Address' },
  { value: 'payment', label: 'Payment', description: 'Card or cash' },
  { value: 'review', label: 'Review' },
]

<GlassStepper steps={steps} value={step} onValueChange={setStep} aria-label="Checkout">
  <GlassStepperPanel value="address">…</GlassStepperPanel>
  <GlassStepperPanel value="payment">…</GlassStepperPanel>
  <GlassStepperPanel value="review">…</GlassStepperPanel>
  <GlassStepperPrevious />
  <GlassStepperNext onClick={() => form.validate(step)} />
</GlassStepper>
```

Every step before the current one is done, and a done step can be pressed to go back to it; those ahead are reached with Next, unless `linear={false}`. Where it is not so simple, a step says so itself with `done`, `error` or `disabled`. The `onClick` of `GlassStepperNext` runs first: return `false`, or a Promise of it, and the step stays. On the last step it runs alone, so that is the place to finish. Next and Back are GlassButtons, which need UI SDK (`@ui-sdk/core` and `@ui-sdk/react`); the install command adds it at the exact version this was built on.

## Examples

### Vertical, with content under each step

```tsx
'use client'

import { useState } from 'react'

import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const steps = [
  { value: 'name', label: 'Name the team', description: 'It can be changed later' },
  { value: 'people', label: 'Invite people', description: 'They get an email' },
  { value: 'start', label: 'First project' },
]

// Each panel opens under its own step, and the tube beside it grows with it. Next waits for a name:
// its `onClick` returns `false` while there is none.
export default function Demo() {
  const [name, setName] = useState('')
  const [missing, setMissing] = useState(false)
  return (
    <div className="flex min-h-[23rem] w-full max-w-sm flex-col">
      <GlassStepper aria-label="New team" orientation="vertical" steps={steps.map((step) => ({ ...step, error: step.value === 'name' && missing }))}>
        <GlassStepperPanel value="name" className="flex flex-col items-start gap-4">
          <GlassInput
            aria-label="Team name"
            placeholder="Studio Amara"
            className="w-full"
            value={name}
            onValueChange={(next) => {
              setName(next)
              setMissing(false)
            }}
          />
          <GlassStepperNext
            size="sm"
            onClick={() => {
              setMissing(!name.trim())
              return !!name.trim()
            }}
          />
        </GlassStepperPanel>
        <GlassStepperPanel value="people" className="flex flex-col items-start gap-4">
          <GlassInput aria-label="Email" type="email" placeholder="yuki@example.com" className="w-full" />
          <div className="flex gap-2">
            <GlassStepperPrevious size="sm" />
            <GlassStepperNext size="sm">Invite</GlassStepperNext>
          </div>
        </GlassStepperPanel>
        <GlassStepperPanel value="start" className="flex flex-col items-start gap-4">
          <p className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">{name.trim() || 'The team'} is ready. Start with an empty project, or bring one along.</p>
          <GlassStepperPrevious size="sm" />
        </GlassStepperPanel>
      </GlassStepper>
    </div>
  )
}
```

This example also uses Input:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/input.json
```

With `orientation="vertical"` each `GlassStepperPanel`, a direct child of the stepper, opens under its own step, and the tube beside it grows with it. The panels stay in the page while they are shut, so what was written in them is still there; `keepMounted={false}` takes them out.

### Only to read

```tsx
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'

// Nothing to press: with a `value` and no `onValueChange` it only shows how far a thing has come. A
// step with an `error` asks to be looked at again.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-12">
      <GlassStepper
        aria-label="Order 4118"
        value="way"
        color="#34a853"
        steps={[
          { value: 'packed', label: 'Packed', description: 'Mon 9:12' },
          { value: 'way', label: 'On its way', description: 'With Kwame' },
          { value: 'home', label: 'At the door', description: 'Today by 6' },
        ]}
      />
      <GlassStepper
        aria-label="Order 4121"
        size="sm"
        value="customs"
        steps={[
          { value: 'packed', label: 'Packed' },
          { value: 'customs', label: 'Customs', description: 'A form is missing', error: true },
          { value: 'way', label: 'On its way' },
          { value: 'home', label: 'At the door' },
        ]}
      />
    </div>
  )
}
```

With a `value` and no `onValueChange` nothing can be pressed: it shows how far an order has come. An `error` turns the step's well red.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `{ value, label, description?, done?, error?, disabled? }[]` | — | The steps, in order. `done` overrules "every step before the current one", `error` asks to look at it again, and a `disabled` step is passed over. |
| `value / defaultValue` | `string` | — | The current step, or the one it starts on (the first by default). |
| `onValueChange` | `(value) => void` | — | Called with the step that was pressed, or gone to with Next and Back. With a `value` and without it, nothing can be pressed. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side, or under each other with each step's panel under it. |
| `linear` | `boolean` | `true` | The steps ahead cannot be pressed: they are reached with Next. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Wells of 24, 28 or 36 px. |
| `color` | `string` | `'#1e6ef4'` | The wells and the fill: a hex, `rgb()` or named colour, not a CSS variable. |
| `doneLabel` | `string` | `'Completed'` | Read out after the name of a done step. |
| `errorLabel` | `string` | `'Needs attention'` | Read out after the name of a step with an `error`. |
| `GlassStepperPanel value` | `string` | — | The step it belongs to: it shows while that one is current. Side by side, it begins 24 px under the steps (a `pt-*` of yours replaces it). |
| `GlassStepperPanel keepMounted` | `boolean` | `true` | Keeps it in the page while another step is current, with what was written in it. |
| `GlassStepperNext` | `GlassButton props` | — | On to the next step. Its `onClick` can keep the step (`false`), or take its time (a Promise). While a Promise runs, a spinner stands in the place of its words. On the last step `type="submit"` sends the form; with neither that nor an `onClick` it is disabled there. Apple's blue, unless you give it a `bg-*` of your own or `material="clear"`. Says Next unless you write something else in it. |
| `GlassStepperPrevious` | `GlassButton props` | — | Back to the step before. Says Back unless you write something else in it. |

## Accessibility

- An ordered list, named with `aria-label`; the current step is marked `aria-current="step"`, and a done one says so after its name.
- A step that can be pressed is a button in the Tab order; the others are not stops. The new step's name is read out when it changes, Next and Back keep the focus at their ends, and inside a panel they hand it to the panel that opens.
- In a container under 480 px a horizontal stepper shows only the current name; a screen reader still reads them all.
- With reduced motion the check, the fill and the panels are there at once. Without WebGL2 the wells and the tube are plain CSS.

Source: https://liquidglasskit.vercel.app/docs/stepper
