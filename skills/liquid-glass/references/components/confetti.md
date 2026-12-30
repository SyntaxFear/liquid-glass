<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassConfetti

> A handful of bright paper, thrown out of whatever went well. It flutters down over everything, is in nobody's way, and is gone.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

// Put money aside until the goal is reached: as the ring closes, `active` turns true and it is thrown out of it.
// The words under the ring say it too, for whoever does not see the paper.
export default function Demo() {
  const [saved, setSaved] = useState(60)
  const reached = saved === 100
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassConfetti active={reached}>
        <GlassProgressCircle size="lg" celebrate value={saved} label={<span role="status">{reached ? 'Goal reached' : 'For the bicycle'}</span>} />
      </GlassConfetti>
      <GlassButton onClick={() => setSaved(reached ? 0 : saved + 20)}>{reached ? 'Start over' : 'Put 20 aside'}</GlassButton>
    </div>
  )
}
```

**Use it for**

- What is rare and good: a goal reached, a first sale, the last step of a long one.
- A win in a game or a quiz.

**Not for**

- What happens every day, such as saving: use Toast.
- Telling that something is done, by itself: say it in words too.
- Work that is not over yet: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/confetti.json
```

The code on this page also uses Button and Progress Circle:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/progress-circle.json
```

## Usage

```tsx
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

<GlassConfetti active={reached}>
  <GlassProgressCircle value={saved} label="For the bicycle" />
</GlassConfetti>
```

It is thrown once each time `active` turns true, out of the first element in it. With nothing in it, it comes from both lower corners of the window.

## Examples

### From your own code

```tsx
'use client'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { throwConfetti } from '@/components/liquid-glass/glass-confetti'

// From your own code, with no element for it: out of the button that was pressed, out of it in two colours of
// yours and in a narrow stream, or from both lower corners of the window. (`void`: a button waits for a promise that
// its onClick gives back, and this one takes as long as the paper is in the air.)
export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <GlassButton onClick={(event) => void throwConfetti(event.currentTarget)}>Out of here</GlassButton>
      <GlassButton onClick={(event) => void throwConfetti(event.currentTarget, { count: 40, spread: 20, colors: ['#ffb300', '#ffe08a'] })}>A narrow stream</GlassButton>
      <GlassButton onClick={() => void throwConfetti()}>From the corners</GlassButton>
    </div>
  )
}
```

`throwConfetti(from, { count, spread, colors })` takes an element or a point of the window, `{ x, y }`; without either it comes from the corners. It returns a promise that settles when the last piece is gone. In the `onClick` of a button put `void` before it, or the button waits for it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | — | Throws once each time it turns true. True from the start, it throws as it comes. |
| `count` | `number` | `80` | How many pieces, up to 300. |
| `spread` | `number` | `70` | How wide they are thrown, in degrees: 0 is one stream upwards, 180 goes to both sides. |
| `colors` | `string[]` | — | Their colours, in any CSS colour but a variable. By default six of the kit. |
| `onEnd` | `() => void` | — | Runs when the last piece is gone. |
| `children` | `ReactNode` | — | What they fly out of. |
| `className` | `string` | — | On the box around `children`: its place, its width. |
| `…` | `span props` | — | Every other native prop goes to that box: `id`, `data-*`… |

## Accessibility

- A screen reader hears nothing of it: say in words what went well.
- It takes no press and no focus, over a dialog too.
- With reduced motion a few pieces are there around it, do not move, and fade.

Source: https://liquidglasskit.vercel.app/docs/confetti
