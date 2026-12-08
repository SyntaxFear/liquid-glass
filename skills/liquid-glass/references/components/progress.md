<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# Progress

> A progress bar inside a clear glass tube. Its fill springs to each new value, and while there is none yet a stretch of colour runs through the tube.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Progress } from '@/components/liquid-glass/controls/Progress'

// Press Upload: how long it will take is not known at first, so a stretch of colour runs through
// the tube; then the parts arrive, each one as late as it likes, and the fill springs after them.
export default function Demo() {
  const [sent, setSent] = useState<number | null>(64)
  useEffect(() => {
    if (sent === 100 || sent === 64) return
    const id = setTimeout(() => setSent(sent === null ? 12 : Math.min(100, sent + 11 + Math.round(Math.random() * 22))), sent === null ? 2200 : 520)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-7">
      <Progress label={sent === null ? 'Preparing' : sent === 100 ? 'Uploaded' : 'Uploading'} value={sent ?? 0} indeterminate={sent === null} size="lg" />
      <GlassButton onClick={() => setSent(null)}>{sent === 100 ? 'Upload again' : 'Upload'}</GlassButton>
    </div>
  )
}
```

**Use it for**

- Work that takes a few seconds or more, and says how far it has come: an upload, an export.
- The same work before it knows: `indeterminate`.

**Not for**

- A value someone sets: use Slider.
- A button that is busy for a moment: use Action Button.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/progress.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json
```

## Usage

```tsx
import { Progress } from '@/components/liquid-glass/controls/Progress'

<Progress label="Uploading" value={sent} max={total} />
<Progress label="Preparing" indeterminate />
```

Needs UI SDK (`@ui-sdk/core` and `@ui-sdk/react`), like Slider; the install command adds it at the exact version this was built on.

## Examples

### Sizes and colours

```tsx
import { Progress } from '@/components/liquid-glass/controls/Progress'

// Three sizes, each in a colour of its own. Without `color` the fill is the kit's blue.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress label="Photos" size="sm" value={82} />
      <Progress label="Music" size="md" value={46} color="#ff2d55" />
      <Progress label="Backup" size="lg" value={24} color="#34c759" />
    </div>
  )
}
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` | How far the work has come, from 0 to `max`. |
| `max` | `number` | `100` | The value when it is done. |
| `indeterminate` | `boolean` | `false` | Under way, but how far is unknown: a stretch of colour runs through the tube. |
| `label` | `string` | — | Names the bar, over its start. Without one, name the bar with `ariaLabel`. |
| `ariaLabel` | `string` | — | The bar's name for a screen reader where there is no `label`. |
| `showValue` | `boolean` | `true` | The percentage over its end, on drums that roll to it. |
| `locale` | `string` | — | The language of the percentage. By default the page's. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Track height 6, 10 or 16 px. It is as wide as its container, up to 448 px. |
| `color` | `string` | `'#3291FF'` | The filled part: a hex, `rgb()` or named colour, not a CSS variable. |
| `tube` | `boolean` | `true` | The glass tube around the track; `false` leaves the track alone. |
| `fillBounce` | `number` | `0.15` | How far the fill runs past its value before it settles (0 = not at all). |
| `theme` | `'light' \| 'dark'` | — | Overrides the page's theme for this one. |

## Accessibility

- A `progressbar` named by its label, that reads its percentage; indeterminate, it says it has none.
- With reduced motion the fill takes its value at once and the running stretch stands still in the middle.
- Without WebGL2 it is the same track and fill in plain CSS.

Source: https://liquidglass.onemorethink.dev/docs/progress
