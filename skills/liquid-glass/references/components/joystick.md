<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassJoystick

> A stick that is pushed in any direction and springs back when it is let go. Held, it turns from white to clear glass, and the ring takes colour on the side it leans to.

```tsx
'use client'

import { useRef } from 'react'

import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'

const SPEED = 180

// Push the stick and the boat sails that way, faster the further it is out; let go and both stand still.
// With the keyboard hold an arrow key, two for a slant, and Shift for half the speed.
// `onHold` runs on every frame while the stick is out of the middle, so the boat goes on under a still hand.
export default function Demo() {
  const lake = useRef<HTMLDivElement>(null)
  const boat = useRef<HTMLSpanElement>(null)
  const at = useRef({ x: 0, y: 0 })
  return (
    <div className="flex w-full max-w-xl flex-wrap items-center justify-center gap-x-10 gap-y-6">
      <div ref={lake} className="relative grid h-52 w-72 max-w-full place-items-center overflow-hidden rounded-[20px] bg-[#7cc7e8] dark:bg-[#1f5f7d]">
        <span className="absolute top-6 left-7 h-12 w-16 rounded-full bg-[#8fcf8a] dark:bg-[#3f7d4a]" />
        <span className="absolute right-8 bottom-7 h-9 w-20 rounded-full bg-[#8fcf8a] dark:bg-[#3f7d4a]" />
        <span ref={boat} className="relative h-4 w-9 rounded-[5px_8px_8px_5px] bg-[#f5f5f7]" />
      </div>
      <GlassJoystick
        size="lg"
        aria-label="Steer the boat"
        onHold={({ x, y }, seconds) => {
          if (!lake.current || !boat.current) return
          const { clientWidth, clientHeight } = lake.current
          const within = (n: number, most: number) => Math.min(most, Math.max(-most, n))
          at.current = { x: within(at.current.x + x * SPEED * seconds, clientWidth / 2 - 24), y: within(at.current.y - y * SPEED * seconds, clientHeight / 2 - 16) }
          boat.current.style.translate = `${at.current.x}px ${at.current.y}px`
          boat.current.style.rotate = `${Math.atan2(-y, x)}rad`
        }}
      />
    </div>
  )
}
```

**Use it for**

- Something that moves for as long as it is held: a camera, a crane, a figure in a game.
- Speed and direction in one move, under a thumb.
- Two hands at once: two sticks work side by side on a touch screen.

**Not for**

- Two values that stay where they are put: use XY Pad.
- One value that stays: use Slider or Knob.
- A single step to one side: use a Button Group with arrows.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/joystick.json
```

> Joystick is drawn by the renderer of Slider, Switch and Checkbox, in plain WebGL2. Its label comes from UI SDK's Field, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'

<GlassJoystick
  label="Camera"
  onHold={({ x, y }, seconds) => camera.move(x * 200 * seconds, y * 200 * seconds)}
/>
```

`x` and `y` go from −1 to 1. Right and up are more, and a slant is never longer than 1. `onHold` runs on every frame while the stick is out of the middle, with the seconds since the last one: multiply by them and the speed is the same on every screen. `onValueChange` runs only when the stick moves, and with 0 and 0 as it is let go.

## Examples

### Two thumbs

```tsx
'use client'

import { useState } from 'react'

import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const percent = (n: number) => `${Math.round(n * 100)}%`

// Two sticks for two thumbs, as on a drone's remote control. The left one goes up and down alone (`axis="y"`), the
// right one any way. `onValueChange` tells where each is, and says 0 the moment it is let go.
export default function Demo() {
  const [height, setHeight] = useState(0)
  const [move, setMove] = useState({ x: 0, y: 0 })
  return (
    <GlassPanel className="flex w-full max-w-md flex-col gap-5 p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-around gap-x-3 gap-y-6">
        <GlassJoystick label="Height" axis="y" onValueChange={({ y }) => setHeight(y)} />
        <GlassJoystick label="Move" onValueChange={setMove} />
      </div>
      <dl className="grid grid-cols-3 text-center text-[13px] leading-5 tabular-nums">
        {[
          ['Climb', height],
          ['Forward', move.y],
          ['Sideways', move.x],
        ].map(([name, value]) => (
          <div key={name} className="flex flex-col">
            <dt className="opacity-70">{name}</dt>
            <dd className="font-medium">{percent(+value)}</dd>
          </div>
        ))}
      </dl>
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

Each stick has a finger of its own. With `axis="y"` one goes up and down alone, with `axis="x"` left and right.

### Four directions

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'

const COLS = 7
const ROWS = 5

// With `directions={4}` it leans up, down, left or right and nowhere between: here each push goes one field on, and
// goes on for as long as it is held. The small one, 96 px across.
export default function Demo() {
  const [at, setAt] = useState({ col: 3, row: 2 })
  const [way, setWay] = useState({ x: 0, y: 0 })
  const x = Math.sign(way.x)
  const y = Math.sign(way.y)
  useEffect(() => {
    if (!x && !y) return
    const go = () => setAt(({ col, row }) => ({ col: Math.min(COLS - 1, Math.max(0, col + x)), row: Math.min(ROWS - 1, Math.max(0, row - y)) }))
    go()
    const timer = setInterval(go, 250)
    return () => clearInterval(timer)
  }, [x, y])
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
      <div role="img" aria-label={`Column ${at.col + 1}, row ${at.row + 1}`} className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className={`size-7 rounded-full transition-colors duration-150 ${i === at.row * COLS + at.col ? 'bg-[#0088ff] dark:bg-[#0091ff]' : 'bg-black/10 dark:bg-white/10'}`} />
        ))}
      </div>
      <GlassJoystick size="sm" label="Walk" directions={4} deadZone={0.4} onValueChange={setWay} />
    </div>
  )
}
```

`directions` lets it lean only 4 or 8 ways. `deadZone` is how far out it still counts as the middle; from its edge on the value begins at 0, so nothing starts with a jump.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onValueChange` | `(value: { x, y }) => void` | — | Called when the stick leans another way or further, and with `{ x: 0, y: 0 }` as it is let go. |
| `onHold` | `(value: { x, y }, seconds: number) => void` | — | Called on every frame while it is out of the middle, with the seconds since the last one. |
| `axis` | `'both' \| 'x' \| 'y'` | `'both'` | Which ways it goes. |
| `directions` | `4 \| 8` | — | It leans only that many ways. By default any. |
| `deadZone` | `number` | `0.1` | How far out, from 0 to 1, it still counts as the middle. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 96, 132 or 176 px across, with a stick of 40, 56 or 80. |
| `label` | `ReactNode` | — | Its name, under it. Without one, name it with an `aria-label` or a GlassField. |
| `format` | `(value: { x, y }) => string` | — | How a screen reader says where it is. By default both as a percentage. |
| `locale` | `string` | — | The language of those figures. By default the page's. |
| `color` | `string` | `'#3291FF'` | The ring where it leans: a hex, `rgb()` or named colour, not a CSS variable. |
| `disabled` | `boolean` | `false` | It cannot be pushed, and is dimmed. A disabled Field or fieldset does the same. Turned off while it is held, it lets go. |
| `className` | `string` | — | On the whole of it: its place. |
| `…` | `div props` | — | Every other native prop goes to the whole of it: `id`, `ref`, `title`, `data-*`… |

## Accessibility

- With the keyboard an arrow key pushes it all the way for as long as it is held, two arrows push it at a slant, and Shift makes it half the way. Escape lets go, and closes nothing around it.
- It lets go by itself when the focus or the window is left, when it is turned off and when it is taken away: nothing runs on that nobody holds.
- It is a slider for a screen reader, whose value is how far out it is and whose words say where to. A push needs a held key or finger, so give whatever it steers buttons as well where someone has to be able to do it without.
- On a touch screen the page does not scroll under a finger that pushes it.
- With reduced motion it follows at once and is back at once. Without WebGL2 it is a plain white disc in the same ring.

Source: https://liquidglasskit.vercel.app/docs/joystick
