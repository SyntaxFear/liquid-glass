<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDynamicIsland

> What is going on right now (a timer, a call, a delivery), in a pill at the top of a window that opens into its whole story.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, MusicNote03Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const COLS = 13
const ROWS = 4

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a button under the island: the second thing that goes on buds off the pill's end, and melts
// back in when it is over. Press the pill or the droplet, and it opens into its whole story.
// Behind it, the Press demo's fine grid on the page's own colour, centred on the island: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [timer, setTimer] = useState(true)
  const [song, setSong] = useState(false)
  const [minutes, setMinutes] = useState(8)
  const activities: GlassActivity[] = []
  if (timer)
    activities.push({
      id: 'timer',
      label: 'Pasta timer',
      leading: <HugeiconsIcon icon={Clock01Icon} />,
      trailing: `${minutes} min`,
      content: (
        <>
          <GlassPopoverTitle>Pasta</GlassPopoverTitle>
          <GlassPopoverDescription>{`Ready in ${minutes} minutes. The water boils already.`}</GlassPopoverDescription>
          <div className="grid grid-cols-2 gap-2">
            <GlassSoftButton size="lg" onClick={() => setMinutes(minutes + 5)}>
              5 minutes more
            </GlassSoftButton>
            <GlassSoftButton size="lg" onClick={() => setTimer(false)}>
              Stop
            </GlassSoftButton>
          </div>
        </>
      ),
    })
  if (song)
    activities.push({
      id: 'song',
      label: 'Now playing',
      leading: <HugeiconsIcon icon={MusicNote03Icon} />,
      trailing: 'Side B',
      content: (
        <>
          <GlassPopoverTitle>Side B, third song</GlassPopoverTitle>
          <GlassPopoverDescription>In the kitchen, quietly.</GlassPopoverDescription>
          <GlassSoftButton size="lg" onClick={() => setSong(false)}>
            Stop
          </GlassSoftButton>
        </>
      ),
    })
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl flex-col items-center justify-between pt-6">
      <div aria-hidden className="absolute inset-x-0 top-11 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <GlassDynamicIsland activities={activities} />
      <div className="flex gap-3">
        <GlassButton size="sm" onClick={() => setTimer(!timer)}>
          {timer ? 'Stop the timer' : 'Start a timer'}
        </GlassButton>
        <GlassButton size="sm" onClick={() => setSong(!song)}>
          {song ? 'Stop the song' : 'Play a song'}
        </GlassButton>
      </div>
    </div>
  )
}
```

**Use it for**

- Something that goes on for a while and is good to see at a glance: a timer, a call, an upload, a ride on its way
- It matters on every page, and there is one short thing to say about it

**Not for**

- Something that has just happened: GlassToast
- News that everyone must read: GlassBanner
- A control that is always there: GlassPopover

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dynamic-island.json
```

The code on this page also uses Button and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> An activity opens as a Popover, whose behaviour comes from UI SDK, so Dynamic Island needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'

<GlassDynamicIsland
  className="fixed inset-x-0 top-4 z-40"
  activities={[
    { id: 'timer', label: 'Pasta timer', leading: <ClockIcon />, trailing: '4:32', content: <Timer /> },
    { id: 'song', label: 'Now playing', leading: <MusicIcon />, content: <Player /> },
  ]}
/>
```

## Behaviour

The first activity is the pill and the second the droplet beside it. Put the one that matters most first; any after these two wait, and are read out once they are shown. An activity comes when it is in the list and goes when it is not, and with none there is no island. While one is open it keeps its place, whatever comes before it in the list.

Press the pill or the droplet and it opens into its `content`, right where it is. For news that cannot wait, open it yourself with `expanded`: the focus then stays where it was, so nobody loses the word they are typing.

The island takes the whole width of its place, stands in the middle of it and lets presses beside it through. Its `trailing` can change every second: the pill follows its width.

## Examples

### A call that opens by itself

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, CallEnd01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

// Press the button: the call opens the island by itself (`expanded`), and the focus stays where it was.
// Answer, and it folds into the pill with the time running; press the pill to hang up.
// The screen behind is flat colour: the glass takes it up.
export default function Demo() {
  const [call, setCall] = useState<'none' | 'rings' | 'runs'>('none')
  const [seconds, setSeconds] = useState(0)
  const [expanded, setExpanded] = useState<string | null>(null)
  useEffect(() => {
    if (call !== 'runs') return
    const tick = setInterval(() => setSeconds((was) => was + 1), 1000)
    return () => clearInterval(tick)
  }, [call])
  const ring = () => {
    setSeconds(0)
    setCall('rings')
    setExpanded('call')
  }
  const answer = () => {
    setCall('runs')
    setExpanded(null)
  }
  const end = () => {
    setCall('none')
    setExpanded(null)
  }
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-sm flex-col items-center justify-between overflow-clip rounded-[28px] bg-[#bfe3d0] p-4 dark:bg-[#173a2c]">
      <div aria-hidden className="absolute -bottom-20 -left-20 -z-10 size-64 rounded-full bg-[#4fa97f]" />
      <div aria-hidden className="absolute -top-16 -right-12 -z-10 size-56 rounded-full bg-[#f3c969] dark:bg-[#9a7420]" />
      <GlassDynamicIsland
        size="lg"
        expanded={expanded}
        onExpandedChange={setExpanded}
        activities={
          call === 'none'
            ? []
            : [
                {
                  id: 'call',
                  label: call === 'rings' ? 'Mina Okafor is calling' : 'Call with Mina Okafor',
                  leading: <HugeiconsIcon icon={Call02Icon} />,
                  trailing: call === 'rings' ? 'Mina' : clock(seconds),
                  content: (
                    <div className="flex items-center gap-3">
                      <GlassAvatar name="Mina Okafor" size="lg" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">Mina Okafor</p>
                        <p className="text-sm tabular-nums opacity-70">{call === 'rings' ? 'Calling from work' : clock(seconds)}</p>
                      </div>
                      <GlassSoftButton iconOnly size="lg" variant="destructive" aria-label={call === 'rings' ? 'Decline' : 'Hang up'} onClick={end}>
                        <HugeiconsIcon icon={CallEnd01Icon} />
                      </GlassSoftButton>
                      {call === 'rings' && (
                        <GlassSoftButton iconOnly size="lg" variant="solid" aria-label="Answer" onClick={answer}>
                          <HugeiconsIcon icon={Call02Icon} />
                        </GlassSoftButton>
                      )}
                    </div>
                  ),
                },
              ]
        }
      />
      <GlassButton onClick={ring}>Let Mina call</GlassButton>
    </div>
  )
}
```

This example also uses Avatar:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

While it rings the call is open. Once it is answered it folds into the pill, where the time runs.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activities` | `readonly GlassActivity[]` | — | What is going on, the most important first. |
| `expanded` | `string \| null` | — | The `id` of the one that is open; `null` for none. |
| `defaultExpanded` | `string \| null` | `null` | The one that is open at first. |
| `onExpandedChange` | `(id: string \| null) => void` | — | Runs when one opens or shuts, also when the open one is no longer in the list. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | How tall it is: 32, 40 or 48 px. |
| `aria-label` | `string` | `'Live activities'` | Its name, for a screen reader. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | What the glass is made of. Default: the nearest GlassSurfaceProvider's. |
| `tempo` | `'default' \| 'quick'` | `'default'` | How fast it opens and shuts. |
| `className` | `string` | — | Its place in your page. Other attributes go to the same element. |
| `contentClassName` | `string` | `'w-80'` | For the pane an activity opens into: its width, its padding. |
| `GlassActivity id` | `string` | — | Its own, for as long as it goes on. |
| `GlassActivity label` | `string` | — | What it is, in a few words: read out as it comes, and the name of its button. |
| `GlassActivity leading` | `ReactNode` | — | An icon at the start of the pill. |
| `GlassActivity trailing` | `ReactNode` | — | The one thing worth knowing at a glance, at the end of the pill. |
| `GlassActivity minimal` | `ReactNode` | ``leading`` | What the droplet shows. |
| `GlassActivity content` | `ReactNode` | — | The whole story: what it opens into. |

## Accessibility

- A new activity is read out politely by its `label` as it is shown. What changes in it is not.
- Pill and droplet are buttons that open a dialog with the same name. Escape and a press outside shut it, and the focus goes back.
- When the droplet goes while it has the focus, the focus goes to the pill.
- With reduced motion, and without WebGL2, everything is at its place at once and only fades.

Source: https://liquidglasskit.vercel.app/docs/dynamic-island
