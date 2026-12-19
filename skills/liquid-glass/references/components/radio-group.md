<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# RadioGroup

> One answer out of a few, all of them in view. Each option is a round well under a cap of clear glass; choose one and its dot grows in as the last one's goes.

```tsx
'use client'

import { useState } from 'react'

import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

export default function Demo() {
  const [plan, setPlan] = useState('pro')
  return (
    <RadioGroup
      label="Plan"
      value={plan}
      onChange={setPlan}
      options={[
        { value: 'free', label: 'Free', description: 'For personal projects' },
        { value: 'pro', label: 'Pro', description: 'For a small team' },
        { value: 'studio', label: 'Studio', description: 'For everyone you work with' },
      ]}
    />
  )
}
```

**Use it for**

- One answer out of two to six, each worth reading before choosing.
- A choice that is submitted with a form: a plan, a delivery, a way to pay.

**Not for**

- Any number of answers: use Checkbox.
- Switching the view beside it at once: use Tabs.
- A long list, or no room for one: use Select.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/radio-group.json
```

## Usage

```tsx
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

const [plan, setPlan] = useState('pro')

<RadioGroup
  label="Plan"
  value={plan}
  onChange={setPlan}
  options={[
    { value: 'free', label: 'Free', description: 'For personal projects' },
    { value: 'pro', label: 'Pro', description: 'For a small team' },
  ]}
/>
```

Needs UI SDK (`@ui-sdk/core` and `@ui-sdk/react`), like Checkbox; the install command adds it at the exact version this was built on.

## Examples

### In a row, in a colour

```tsx
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

// Short answers stand in a row; `color` is the chosen one's well. Without it the group is the kit's blue.
export default function Demo() {
  return (
    <div className="flex flex-col gap-7">
      <RadioGroup
        label="Repeat"
        direction="horizontal"
        color="#34c759"
        value="weekly"
        options={[
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
        ]}
      />
      <RadioGroup
        label="Delivery"
        direction="horizontal"
        color="#ff9500"
        value="standard"
        options={[
          { value: 'standard', label: 'Standard' },
          { value: 'express', label: 'Express' },
          { value: 'pickup', label: 'Pickup', disabled: true },
        ]}
      />
    </div>
  )
}
```

Short answers stand side by side with `direction="horizontal"`. `color` is the chosen one's well; the dot stays white.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value, label, description?, disabled? }[]` | — | The answers, in reading order. |
| `value` | `string` | `the first option` | The value of the chosen answer; one that no answer has (`""`) chooses none. |
| `onChange` | `(value: string) => void` | — | Called with the new value. Keep it and hand it back: what you do not take is not shown. |
| `label` | `string` | — | Names the group, over its answers. Without one the GlassField around it names the group, and its `name` and messages are the group's too; outside a field use `ariaLabel`. |
| `ariaLabel` | `string` | — | The group's name for a screen reader where there is no `label`. |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | One under the other, or side by side. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Well size 18, 22 or 28 px, as Checkbox's. |
| `color` | `string` | `'#3291FF'` | The well of the chosen answer: a hex, `rgb()` or named colour, not a CSS variable. |
| `name` | `string` | — | Submits the value with the form around it under this name. |
| `required` | `boolean` | `false` | The form is not sent until an answer is chosen; it says so and shakes. Begin with `value=""`, or the first one is. |
| `disabled` | `boolean` | `false` | Blocks every answer; an option's own `disabled` blocks that one. |
| `swell` | `number` | `1.18` | How far the cap swells while pressed. |
| `theme` | `'light' \| 'dark'` | — | Overrides the page's theme for this one. |

## Accessibility

- A `radiogroup` named by its label, with one tab stop; the arrow keys move between the answers and choose.
- Each answer is a radio named by its text and described by its second line; pressing the text chooses it too.
- With reduced motion the dot is simply there, and without WebGL2 the wells are plain CSS.

Source: https://liquidglasskit.vercel.app/docs/radio-group
