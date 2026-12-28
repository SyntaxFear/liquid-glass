<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassOrgChart

> Who works with whom: people on small plates, each under the one they report to. Clear glass lies over the one you choose, and the line up to the top turns blue.

```tsx
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'

const house: GlassOrgItem[] = [
  {
    value: 'ana',
    label: 'Ana Beridze',
    description: 'Owner',
    children: [
      {
        value: 'mateo',
        label: 'Mateo Silva',
        description: 'Kitchen',
        children: [
          { value: 'yuki', label: 'Yuki Tanaka', description: 'Bread' },
          { value: 'omar', label: 'Omar Haddad', description: 'Wine' },
        ],
      },
      {
        value: 'lena',
        label: 'Lena Vogt',
        description: 'Rooms',
        children: [
          { value: 'ines', label: 'Ines Duarte', description: 'Upper floor' },
          { value: 'paul', label: 'Paul Meyer', description: 'Garden house' },
          { value: 'nia', label: 'Nia Okoye', description: 'Linen' },
        ],
      },
      { value: 'tom', label: 'Tom Lindqvist', description: 'Garden' },
    ],
  },
]

// Press somebody: clear glass lies over them, and the line up to the top turns blue. The disc under a plate
// folds in who stands below it. With the keys it goes as in any tree.
export default function Demo() {
  return <GlassOrgChart aria-label="The house" items={house} defaultValue="ines" />
}
```

**Use it for**

- A house, a firm, a club: who leads whom.
- Up to a hundred people or so, with teams folded in at first where there are more.

**Not for**

- Files, chapters, things inside things: use Tree View.
- Steps and questions: use Flow Diagram.
- People with several bosses: this is a tree, and each has one place in it.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/org-chart.json
```

## Usage

```tsx
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'

<GlassOrgChart
  aria-label="The house"
  items={[{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
    { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen' },
    { value: 'lena', label: 'Lena Vogt', description: 'Garden' },
  ] }]}
/>
```

It fits its place: as many levels stand side by side as there is width for, and the rest under each other. On a phone all of it is an outline, and nothing scrolls sideways. Keys and roles come from UI SDK's Tree. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### Teams folded in

```tsx
'use client'

import { useState } from 'react'

import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const team = (value: string, label: string, names: string[]): GlassOrgItem => ({
  value,
  label,
  description: 'Team',
  icon: <Glyph name="file" />,
  children: names.map((name) => ({ value: name, label: name })),
})

const items: GlassOrgItem[] = [
  {
    value: 'sofia',
    label: 'Sofia Marques',
    description: 'Editor in chief',
    children: [
      team('words', 'Words', ['Jonas Weber', 'Amara Diallo', 'Felix Braun']),
      team('pictures', 'Pictures', ['Mina Park', 'Leo Rossi']),
      { value: 'free', label: 'Open position', description: 'From May on', icon: <Glyph name="plus" /> },
    ],
  },
]

// Which teams are open is kept outside. Folded in, a team says how many it is.
export default function Demo() {
  const [open, setOpen] = useState(['sofia', 'pictures'])
  return <GlassOrgChart aria-label="The magazine" items={items} expanded={open} onExpandedChange={setOpen} />
}
```

The disc under a plate folds in who stands below it, and says how many they are. `defaultExpanded` says who is open at first, `expanded` keeps it outside. With an `icon` an item is a team, or a post that is free.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `GlassOrgItem[]` | — | The people: `value` (their own in the whole chart), `label`, `description`, `src` for a picture, `icon` for what is no person, `children` who report to them, `disabled`. |
| `value` | `string \| null` | — | Who is chosen. `defaultValue` for the first one, `onValueChange` to know. |
| `expanded` | `string[]` | — | Whose people are in sight. `defaultExpanded` at first (everybody's by default), `onExpandedChange` to know. |
| `disabled` | `boolean` | `false` | Nobody can be chosen, and no team folded. |
| `empty` | `ReactNode` | `'Nobody here'` | What is said when there is nobody. |
| `locale` | `string` | `<html lang>` | The language of the numbers on the discs. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It is a tree for screen readers: each person with their level, their place among their own, and whether their team is open. Give it an `aria-label`.
- It is one stop for Tab. The up and down arrow keys go from one to the next in sight, right opens a team and goes into it, left folds it in and goes up, and a letter goes to a name.
- On a page that is read from right to left it is turned round, with the left and right keys.
- With reduced motion nobody travels: who comes into sight fades in where they stand. Without WebGL2 the glass is a plain ring.

Source: https://liquidglasskit.vercel.app/docs/org-chart
