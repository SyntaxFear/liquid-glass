<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSpinner

> Work of unknown length, small: eight strokes that fade round in the colour of the text beside them. For the one large wait of a page, a droplet of glass that runs round a ring.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Glyph, TONE } from '@/components/liquid-glass/glass-parts'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

const files = ['Contract, signed.pdf', 'Kazbegi, day 3.jpg', 'Budget 2027.numbers']

// Eight strokes that fade round beside each file on its way, in the colour of the text; a check takes
// its place. Press the button to send them again.
export default function Demo() {
  const [sent, setSent] = useState(0)
  useEffect(() => {
    if (sent === files.length) return
    const id = setTimeout(() => setSent(sent + 1), sent ? 1400 : 2600)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-7">
      <GlassPanel className="w-full px-4 text-sm font-medium">
        <ul>
          {files.map((name, i) => (
            <li key={name} className="flex h-11 items-center justify-between gap-4 border-b border-current/15 last:border-0">
              <span className="truncate">{name}</span>
              {i < sent ? (
                <span className={TONE.green.text}>
                  <Glyph name="check" className="size-5" />
                  <span className="sr-only">Sent</span>
                </span>
              ) : (
                <GlassSpinner label={`Sending ${name}`} className="opacity-70" />
              )}
            </li>
          ))}
        </ul>
      </GlassPanel>
      <GlassButton size="sm" onClick={() => setSent(0)}>Send again</GlassButton>
    </div>
  )
}
```

**Use it for**

- A second or more of work that cannot say how far it has come: a search, a save, a row on its way.
- A whole page or board that is opening: `variant="drop"`, once on the page.

**Not for**

- Work that knows how far it has come, or a long wait across a form: use Progress.
- A button that is busy: use Action Button.
- Work that is over in a moment: show nothing, or give it a `delay`.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/spinner.json
```

The code on this page also uses Button and Card:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json https://liquidglass.onemorethink.dev/r/card.json
```

## Usage

```tsx
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

<GlassSpinner />
<GlassSpinner size="sm" label="Looking for flights" showLabel />
<GlassSpinner delay={400} />
<GlassSpinner variant="drop" label="Opening the board" showLabel />
```

The strokes are CSS alone and take the colour of the text around them, so a text colour class colours them. They turn on a layer of their own and keep turning while the page is busy. With a `delay` nothing shows, and nothing is said, for work that is quicker than that; the room is kept, so nothing moves when it does.

## Examples

### Sizes, colours and words

```tsx
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

// 12 to 32 px, in the colour of the text around it, and beside its words (`showLabel`).
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-10 text-neutral-900 dark:text-white">
      <div className="flex items-center gap-8">
        {sizes.map((size) => (
          <GlassSpinner key={size} size={size} />
        ))}
      </div>
      <GlassSpinner size="sm" label="Looking for flights to Tbilisi" showLabel className="text-sm text-neutral-600 dark:text-neutral-400" />
      <GlassSpinner size="sm" label="Taking the payment" showLabel className="text-sm font-medium text-blue-700 dark:text-blue-400" />
    </div>
  )
}
```

### A droplet

```tsx
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

// For the one large wait of a page: a droplet of glass runs round the ring, gathers at the top and is
// drawn out as it falls. It bends the ring as it goes.
export default function Demo() {
  return <GlassSpinner variant="drop" size="xl" label="Opening the board" showLabel className="text-sm font-medium text-neutral-900 dark:text-white" />
}
```

The droplet is the kit's glass: it bends the ring and the page under it, slows down and gathers at the top, and stretches with its own speed on the way round. It is drawn on every frame while it is on screen, so a page has one.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'strokes' \| 'drop'` | `'strokes'` | Eight strokes, for a line of text, a field or a row; or a droplet of glass on a ring, for one large wait. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Strokes of 12, 16, 20, 24 or 32 px; the droplet's ring is 32, 48, 64, 80 or 96 px. |
| `label` | `string` | `'Loading'` | What a screen reader says. An empty string leaves it out, where the words are on the page already. |
| `showLabel` | `boolean` | `false` | Shows the label: beside the strokes, under the ring. |
| `delay` | `number` | `0` | How long it waits before it shows, in ms. |
| `className` | `string` | — | On the whole of it: a text colour, a text size for the label. |

## Accessibility

- A `status` that says its label once it shows. Say what is being waited for: "Looking for flights" tells more than "Loading".
- With reduced motion nothing turns or runs: the strokes and the droplet stand still and breathe in opacity.
- Without WebGL2 the droplet is a plain frosted one on the same ring.

Source: https://liquidglass.onemorethink.dev/docs/spinner
