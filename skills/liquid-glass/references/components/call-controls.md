<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCallControls

> The buttons of a call: microphone, camera, screen, and the red one that ends it. Round discs of glass over the picture, with the time of the call above them.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

/** Who one is talking to: flat shapes where your video would be. */
const Picture = () => (
  <svg aria-hidden viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
    <path fill="#dfe6df" d="M0 0h640v400H0z" />
    <path fill="#a9c3c9" d="M60 40h170v150H60z" />
    <path fill="#f4d9a0" d="M60 132q40-22 84 0t86-8v66H60z" />
    <path fill="#8d6b4f" d="M470 70h130v12H470zM470 160h130v12H470z" />
    <path fill="#c8402f" d="M484 32h16v38h-16zM504 26h12v44h-12zM546 118h20v42h-20z" />
    <path fill="#2e5c6e" d="M520 34h18v36h-18zM484 112h14v48h-14zM502 122h16v38h-16z" />
    <path fill="#3d4f7c" d="M176 400c6-96 62-134 144-134s138 38 144 134z" />
    <path fill="#e2a57f" d="M288 220h64v60q-32 28-64 0z" />
    <ellipse cx="320" cy="176" rx="62" ry="74" fill="#eab28d" />
    <path fill="#3a2622" d="M250 190c-14-86 24-122 74-120 54 2 80 44 66 120-8-40-22-58-40-66-32 14-70 10-84 6-8 14-14 32-16 60z" />
  </svg>
)

/** How loud a voice is as it says a sentence. (Nothing listens here: give it what your call measures.) */
const VOICE = [0, 0.4, 0.8, 0.5, 0.9, 0.6, 0.2, 0.7, 1, 0.6, 0.3, 0.8, 0.5, 0.7, 0.2, 0]

// Mute and the camera turn red when they are off. While you speak a green ring stands round the microphone.
// The red button ends the call.
export default function Demo() {
  const [began, setBegan] = useState<number | null>(null)
  const [muted, setMuted] = useState(false)
  const [word, setWord] = useState(0)
  useEffect(() => setBegan(Date.now() - 724_000), [])
  useEffect(() => {
    if (muted) return setWord(0)
    if (word >= VOICE.length - 1) return
    const timer = setTimeout(() => setWord(word + 1), 160)
    return () => clearTimeout(timer)
  }, [muted, word])
  return (
    <div className="relative isolate h-[25rem] w-full max-w-2xl overflow-hidden rounded-[28px]">
      <Picture />
      {began ? (
        <GlassCallControls startedAt={began} className="absolute inset-x-0 bottom-5 px-4">
          <GlassCallControl kind="microphone" shortcut="mod+d" pressed={muted} onPressedChange={setMuted} level={VOICE[word]} />
          <GlassCallControl kind="camera" shortcut="mod+e" />
          <GlassCallControl kind="screen" />
          <GlassCallControl kind="hand" />
          <GlassCallAction kind="leave" onAction={() => setBegan(null)} />
        </GlassCallControls>
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-neutral-100 dark:bg-[#1c1d20]">
          <GlassEmptyState kind="done" title="The call has ended" actions={<GlassEmptyStateAction onClick={() => setBegan(Date.now())}>Call again</GlassEmptyStateAction>} />
        </div>
      )}
    </div>
  )
}
```

**Use it for**

- A video or voice call, over the picture of who is there.
- A call that comes in: Answer and Decline.
- A room to listen in, a live lesson, a recording with people in it.

**Not for**

- Recording a voice note: use Voice Input.
- Playing a film or a song: use Video Player or Audio Player.
- The tools of an editor: use Toolbar, which folds.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/call-controls.json
```

The code on this page also uses Empty State:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/empty-state.json
```

> Its buttons and tooltips are built on UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'

<GlassCallControls startedAt={call.startedAt} className="absolute inset-x-0 bottom-6">
  <GlassCallControl kind="microphone" pressed={muted} onPressedChange={setMuted} />
  <GlassCallControl kind="camera" pressed={hidden} onPressedChange={setHidden} />
  <GlassCallControl kind="screen" pressed={shares} onPressedChange={setShares} />
  <GlassCallAction kind="leave" onAction={hangUp} />
</GlassCallControls>
```

It draws the buttons and tells you of a press. The call, the microphone and the camera are yours: nothing here listens or looks. `level` takes how loud the voice is, from 0 to 1, as your call measures it.

## Examples

### A call that comes in

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'

// Somebody calls. Answer waits for the line, then the buttons are those of the call. With `showLabels` the
// names stand under the discs.
export default function Demo() {
  const [call, setCall] = useState<{ began: number } | 'rings' | 'over'>('rings')
  const connect = () => new Promise<void>((done) => setTimeout(() => (setCall({ began: Date.now() }), done()), 1200))
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-8 py-4">
      <div className="flex flex-col items-center gap-3 text-center">
        <GlassAvatar name="Nino Kapanadze" size="2xl" aria-hidden />
        <p className="text-[22px] leading-7 font-semibold">Nino Kapanadze</p>
      </div>
      {typeof call === 'object' ? (
        <GlassCallControls key="call" showLabels size="xl" startedAt={call.began}>
          {/* (The button that was pressed has gone: the focus goes on from here.) */}
          <GlassCallControl kind="microphone" autoFocus />
          <GlassCallControl kind="speaker" />
          <GlassCallAction kind="leave" onAction={() => setCall('over')} />
        </GlassCallControls>
      ) : (
        <GlassCallControls key="rings" showLabels size="xl" status={call === 'rings' ? 'Is calling…' : 'Call ended'}>
          {call === 'rings' && <GlassCallAction kind="decline" onAction={() => setCall('over')} />}
          <GlassCallAction key={String(call)} autoFocus={call === 'over'} kind="answer" label={call === 'rings' ? 'Answer' : 'Call back'} onAction={connect} />
        </GlassCallControls>
      )}
    </div>
  )
}
```

This example also uses Avatar:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

Return a Promise from `onAction` and the button waits until it settles. `status` puts words where the time is, and `showLabels` writes the names under the discs.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | GlassCallControls and GlassCallActions, in order. |
| `startedAt` | `Date \| number \| null` | — | When the call began: over the buttons stands how long it has been. |
| `status` | `ReactNode` | — | Words in place of that time. |
| `size` | `'md' \| 'lg' \| 'xl'` | `'lg'` | Discs of 40, 48 or 64 px. |
| `showLabels` | `boolean` | `false` | The names stand under the discs, not in a tooltip. |
| `locale` | `string` | — | The language the time is written in. Default: the page's. |
| `className` | `string` | — | On the whole of it: its place, its width. |
| `GlassCallControl kind` | `'microphone' \| 'camera' \| 'speaker' \| 'screen' \| 'hand' \| 'captions'` | — | What it turns on and off: it brings the icon, the name and the colour. |
| `GlassCallControl label` | `string` | — | Its name. Default: that of the `kind`, in English. |
| `GlassCallControl icon / pressedIcon` | `ReactNode` | — | Icons of your own. |
| `GlassCallControl pressed` | `boolean` | `false` | Whether it is pressed (muted, stopped, shared), when that is yours to keep; else `defaultPressed`. |
| `GlassCallControl onPressedChange` | `(pressed, details) => void` | — | Runs with the new state. |
| `GlassCallControl level` | `number` | — | How loud the voice is, 0 to 1: a ring round the disc. |
| `GlassCallControl shortcut` | `string` | — | The keys that do the same (`mod+d`), written in the tooltip. Bind them yourself. |
| `GlassCallControl tone` | `'red' \| 'blue' \| 'green' \| 'orange' \| 'neutral'` | — | The colour while it is pressed. |
| `GlassCallAction kind` | `'leave' \| 'decline' \| 'answer'` | `'leave'` | Red, red or green. |
| `GlassCallAction label` | `string` | — | Its name. Default: `Leave`, `Decline` or `Answer`. |
| `GlassCallAction onAction` | `() => unknown` | — | Runs when it is pressed. Return a Promise and it waits until that settles. |
| `GlassCallAction onActionError` | `(error) => void` | — | Runs when that fails: it can be pressed again. |

## Accessibility

- The row is a toolbar: one tab stop, the arrow keys, Home and End.
- Each button has a name that stays the same, and says whether it is pressed. The line through the icon says it too, besides the colour.
- `status` is read out when it changes. The time is not.
- With reduced motion the ring of the voice gets brighter and does not grow.

Source: https://liquidglasskit.vercel.app/docs/call-controls
