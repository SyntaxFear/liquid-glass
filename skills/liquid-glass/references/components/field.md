<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassField

> The words around one control: its name, a hint, and the message when its check fails, tied to it for a press and for a screen reader.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Continue with the fields empty: each one that is wrong shakes and says so under itself, and
// what is below makes room. Put it right and the message goes. The label, the hint and the message
// are tied to the input: a press on the label puts the caret in it.
// Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every cell
// draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [saved, setSaved] = useState(false)
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <form
        className="flex w-full max-w-lg flex-col gap-5"
        onInput={() => setSaved(false)}
        onSubmit={(event) => {
          event.preventDefault()
          setSaved(true)
        }}
      >
        <GlassFieldRow>
          <GlassField name="first">
            <GlassFieldLabel>First name</GlassFieldLabel>
            <GlassInput required autoComplete="given-name" clearable={false} className="w-full" />
            <GlassFieldError match="valueMissing">Enter your first name.</GlassFieldError>
          </GlassField>
          <GlassField name="middle">
            <GlassFieldLabel optional="Optional">Middle name</GlassFieldLabel>
            <GlassInput autoComplete="additional-name" clearable={false} className="w-full" />
          </GlassField>
        </GlassFieldRow>
        <GlassField name="email">
          <GlassFieldLabel>Email</GlassFieldLabel>
          <GlassInput type="email" required autoComplete="email" placeholder="you@example.com" className="w-full" clearLabel="Clear email" />
          <GlassFieldHint>The boarding pass goes here.</GlassFieldHint>
          <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
          <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" material="tinted" className="self-end bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {saved ? 'Saved' : 'Continue'}
        </GlassButton>
      </form>
    </div>
  )
}
```

**Use it for**

- A label, a hint or an error for any control of the kit, or for an input of your own.
- A row of settings: the words at the start, a Switch or a Select at the end.
- Several fields under one name (`GlassFieldset`), or two side by side (`GlassFieldRow`).

**Not for**

- Sending the values, waiting for the answer and showing what the server said: put the fields in a Form.
- A few words about a button: use Tooltip.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/field.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json
```

> The behaviour (which control the field is for, the ids, the ARIA, the browser's own checks and when a message shows) comes from UI SDK's Field, so Field needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'

<GlassField name="email">
  <GlassFieldLabel>Email</GlassFieldLabel>
  <GlassInput type="email" required className="w-full" />
  <GlassFieldHint>The boarding pass goes here.</GlassFieldHint>
  <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
  <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
</GlassField>
```

The field finds the control in it by itself: Input, Textarea, Input Group, Number Input, Select, Date Reel, Switch, Checkbox, Radio Group, Slider or a plain `<input>`. Over a field of glass the words line up with the text in it; over a control with no body they begin where it does. The message is `GlassInputError`'s pill, with its motion, but here it stays until the value is right, and what is below moves down for it, so in a long form every message can be read.

With a form library the verdict and the words are yours: hand both over, leave `match` out, and put `noValidate` on the form. Other words while the message shows come in as another message. An empty value is `''` for a text, `[]` for a list and `null` for a choice; a `null` from your server empties a text or a list too, while `undefined` leaves the value to the control.

```tsx
<form noValidate onSubmit={handleSubmit(save)}>
  <GlassField invalid={!!errors.tax}>
    <GlassFieldLabel>Tax number</GlassFieldLabel>
    <GlassInput {...register('tax', { required: 'This is needed.' })} className="w-full" />
    <GlassFieldError>{errors.tax?.message}</GlassFieldError>
  </GlassField>
</form>
```

react-hook-form takes the focus to a wrong field through its `ref`, which a Radio Group, a Select or a Date Picker has none of for it. In a long form say it yourself, with this as the second argument of `handleSubmit`. GlassForm does it by itself.

```tsx
const toFirstWrong = (_: unknown, event?: React.BaseSyntheticEvent) => {
  const form = event?.target as HTMLFormElement | undefined
  const control = ':is(input, textarea, select, button, [tabindex="0"]):not([type=hidden], [aria-hidden=true], [tabindex="-1"])'
  setTimeout(() => form?.querySelector<HTMLElement>('[data-slot=field][data-invalid] ' + control)?.focus())
}

<form noValidate onSubmit={handleSubmit(save, toFirstWrong)}>{/* your fields */}</form>
```

## Examples

### Rows of settings

```tsx
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'

const people = [
  { value: 'everyone', label: 'Everyone' },
  { value: 'admins', label: 'Admins' },
  { value: 'nobody', label: 'Nobody' },
]

// Rows of settings: the words at the start, the control at the end. A press on a label flips its
// switch or goes to its list. The rows lie on one GlassPanel, with a hairline between them.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md px-5">
      <div className="divide-y divide-current/15">
        <GlassField orientation="horizontal" name="summary" className="py-4">
          <GlassFieldLabel>Weekly summary</GlassFieldLabel>
          <GlassFieldHint>Every Monday, at nine</GlassFieldHint>
          <Switch label="" checked />
        </GlassField>
        <GlassField orientation="horizontal" name="mentions" className="py-4">
          <GlassFieldLabel>Mentions</GlassFieldLabel>
          <GlassFieldHint>When someone writes your name</GlassFieldHint>
          <Switch label="" checked={false} />
        </GlassField>
        <GlassField orientation="horizontal" name="invite" className="py-4">
          <GlassFieldLabel>Who can invite</GlassFieldLabel>
          <GlassSelect label="Who can invite" options={people} defaultValue="admins" className="w-36" />
        </GlassField>
        <GlassField orientation="horizontal" name="digest" disabled className="py-4">
          <GlassFieldLabel>Digest by post</GlassFieldLabel>
          <GlassFieldHint>Not where you live yet</GlassFieldHint>
          <Switch label="" checked={false} disabled />
        </GlassField>
      </div>
    </GlassPanel>
  )
}
```

This example also uses Card, Select and Switch:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json https://liquidglass.onemorethink.dev/r/select.json https://liquidglass.onemorethink.dev/r/switch.json
```

`orientation="horizontal"` puts the label and the hint at the start and the control at the end, level with each other.

### A group under one name

```tsx
import { GlassField, GlassFieldHint, GlassFieldLabel, GlassFieldset, GlassFieldsetLegend } from '@/components/liquid-glass/glass-field'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const speeds = [
  { value: 'day', label: 'Tomorrow, before noon' },
  { value: 'week', label: 'This week' },
]

// One group under one name, with a hint of its own. The kit's controls bring their labels
// themselves; in a field they leave the name to it (`label={null}`, `label=""`).
export default function Demo() {
  return (
    <GlassFieldset className="max-w-sm">
      <GlassFieldsetLegend>Delivery</GlassFieldsetLegend>
      <GlassFieldHint>To 14 Rua da Prata, Lisbon</GlassFieldHint>
      <GlassField name="speed">
        <GlassFieldLabel>Speed</GlassFieldLabel>
        <RadioGroup label={null} direction="horizontal" options={speeds} />
      </GlassField>
      <GlassField name="tip">
        <GlassFieldLabel optional="Optional">Tip for the driver, in euros</GlassFieldLabel>
        <RangeSlider label={null} value={2} max={10} />
      </GlassField>
      <GlassField name="neighbour">
        <Checkbox label="Leave it with a neighbour" checked={false} />
        <GlassFieldHint>Or we come back the next day.</GlassFieldHint>
      </GlassField>
    </GlassFieldset>
  )
}
```

This example also uses Radio Group and Slider:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/radio-group.json https://liquidglass.onemorethink.dev/r/slider.json
```

A control that brings a label of its own leaves the name to the field: `label=""` on a Switch or a Checkbox, `label={null}` on a Radio Group or a Slider. A Select keeps its `label`, which only a screen reader meets here. A Checkbox may as well keep its own words beside it, and take only a hint and an error from the field.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassField name` | `string` | — | The name the control submits under, and the one a Form's messages find the field by. |
| `GlassField orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | The label over the control, or the words at the start and the control at the end. |
| `GlassField invalid` | `boolean` | — | Your own verdict: `true` shows the errors now, `false` shows none. Without it the browser's checks show once a submit has failed. |
| `GlassField disabled` | `boolean` | `false` | Turns the control off and dims the words. |
| `GlassFieldLabel optional` | `ReactNode` | — | A quiet word after the label, for a field that may be left empty. Write it in the page's language. |
| `GlassFieldError match` | `ValidityKey \| boolean` | — | When this message shows: a validity flag (`'valueMissing'`, `'typeMismatch'`…), `true` for an error of your own, which then shows for as long as there are words in it, whatever `invalid` says, or left out for any problem. |
| `GlassFieldError hideAfter` | `number` | `0` | How long the message stays (ms); `0` keeps it while the value is wrong. |
| `GlassFieldError onShownChange` | `(shown: boolean) => void` | — | Called as the message comes in and as it starts to go. |
| `GlassFieldset disabled` | `boolean` | `false` | Turns off every control in the group. |
| `GlassFieldHint` | `p props` | — | Describes its field; right in a `GlassFieldset`, the group. |
| `GlassFieldsetLegend` | `legend props` | — | The group's name. |
| `GlassFieldRow` | `div props` | — | Fields side by side; two of them stand one under the other where the row is under 480 px. |
| `className` | `string` | — | On any of the parts. A `w-*` of yours replaces the full width of the field, the fieldset and the row. |

## Accessibility

- The label names the control and a press on it goes there; the hint and the message describe it.
- A failed check marks the control `aria-invalid` and moves the focus to the first one that is wrong. The pill is a picture of the message, hidden from screen readers; the message itself stays while the value is wrong.
- A group is a native `<fieldset>` named by its legend.
- With reduced motion the message fades in where it stands, its room is there at once and nothing shakes.

Source: https://liquidglass.onemorethink.dev/docs/field
