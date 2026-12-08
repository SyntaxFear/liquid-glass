<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassVoiceInput

> Say it instead of typing it: a round button of glass that swells into a pill while it listens, shows how loud you are, and sends from the place that began it.

```tsx
'use client'

import { useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

type Note = { id: number; url: string; duration: number }

// Press the microphone and say something: the button swells over the whole row and shows how loud you are. The
// same place sends it, the cross or Escape throws it away. What you send stands over the field as a player.
// Nothing leaves this page.
export default function Demo() {
  const [notes, setNotes] = useState<Note[]>([])
  const [speaking, setSpeaking] = useState(false)
  return (
    <div className="flex min-h-[15rem] w-88 max-w-full flex-col justify-end gap-2">
      <GlassMessage>Which way is it from the station?</GlassMessage>
      {notes.map(({ id, url, duration }) => (
        <GlassAudioPlayer key={id} src={url} duration={duration} label="Your voice message" tone="current" className="w-72 self-end rounded-[28px] rounded-ee-[6px] bg-[#1e6ef4] text-white" />
      ))}
      <div className="mt-2 flex items-center justify-end gap-2">
        {!speaking && <GlassInput aria-label="Message" placeholder="Message" className="min-w-0 flex-1" />}
        <GlassVoiceInput
          className="w-full"
          onOpenChange={setSpeaking}
          onSend={({ blob, duration }) => setNotes((before) => [...before.slice(-1), { id: Date.now(), url: URL.createObjectURL(blob), duration }])}
        />
      </div>
    </div>
  )
}
```

**Use it for**

- A voice message beside the field of a chat.
- Speaking into a field instead of typing, where the browser hears words (`transcribe`).

**Not for**

- Playing what was recorded: use Audio Player.
- A sound file that is there already: use File Upload.
- The only way to say something: keep a field beside it, for whoever cannot speak now.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/voice-input.json
```

The code on this page also uses Audio Player, Input and Message:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/audio-player.json https://liquidglass.onemorethink.dev/r/input.json https://liquidglass.onemorethink.dev/r/message.json
```

> The recording is the browser's own and needs no library, but its glass shares Button's file, so Voice Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

<GlassVoiceInput
  maxDuration={120}
  onSend={({ blob, duration }) => upload(blob, duration)}
/>
```

The microphone is asked for at the press, never before, and is off again as soon as the recording is sent or thrown away. The recording is a `Blob` in the format of the browser (`audio/webm` in Chrome, `audio/ogg` in Firefox, `audio/mp4` in Safari): send its `type` along with it. It takes its room from what stands beside it: `className` gives the width it opens to, and `onOpenChange` tells you to make way. The page has to be served over https.

## Examples

### Held, and let go to send

```tsx
'use client'

import { useState } from 'react'

import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

// Hold the button and speak, and let go to send. Slide along the pill, to where it began, and let go there:
// nothing is sent. A tap leaves it open, with a cross and a button to send, and so do Enter and the space bar.
export default function Demo() {
  const [said, setSaid] = useState('Hold to talk')
  return (
    <div className="flex h-44 w-72 max-w-full flex-col items-center justify-center gap-5">
      <GlassVoiceInput mode="hold" size="lg" maxDuration={60} onSend={({ duration }) => setSaid(`Sent, ${Math.max(1, Math.round(duration))} s`)} onCancel={() => setSaid('Thrown away')} />
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{said}</p>
    </div>
  )
}
```

With `mode="hold"` it listens for as long as it is held. Slide away along the pill and let go there, and nothing is sent. A tap leaves it open with its buttons, and so does the keyboard: nobody has to hold anything.

### Words, while they are said

```tsx
'use client'

import { useRef, useState } from 'react'

import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

// Press it and say something in English: the words are written into the field while you speak, after what is
// there already, and stay when you send. Thrown away, the field is as it was. Firefox cannot hear words: there
// the field stays empty, and you have the sound alone.
export default function Demo() {
  const [text, setText] = useState('')
  const before = useRef('')
  const add = (words: string) => setText([before.current, words].filter(Boolean).join(' '))
  return (
    <div className="flex w-88 max-w-full flex-col items-end gap-3">
      <GlassTextarea rows={3} maxRows={6} value={text} onValueChange={setText} aria-label="Note" placeholder="Write a note, or say it" className="w-full" />
      <GlassVoiceInput
        transcribe
        lang="en-GB"
        labels={{ record: 'Dictate', send: 'Done' }}
        onOpenChange={(open) => open && (before.current = text)}
        onTranscript={add}
        onSend={(recording) => recording.text && add(recording.text)}
        onCancel={() => setText(before.current)}
      />
    </div>
  )
}
```

This example also uses Textarea:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/textarea.json
```

`transcribe` hears the words too: `onTranscript` has all of them so far, and `onSend` the last of them as `text`. It is the browser's own speech recognition. Chrome and Safari have it, and may send the sound to a service of theirs for it: say so where that matters. Firefox has none; there `text` is empty and the sound is all you have. For words you can rely on, send the recording to a service of your own.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSend` | `(recording: { blob, duration, text }) => void` | — | Runs with what was recorded: the sound, its length in seconds, and with `transcribe` its words. |
| `mode` | `'press' \| 'hold'` | `'press'` | A press begins and a second one sends; or it listens while it is held. |
| `transcribe` | `boolean` | `false` | Hears the words too, where the browser can. |
| `onTranscript` | `(text: string, final: boolean) => void` | — | With `transcribe`: all that was heard so far, each time there is more; `final` once the browser is sure of it. |
| `lang` | `string` | — | With `transcribe`: the language that is spoken, like `en-GB`. Default: the page's. |
| `maxDuration` | `number` | — | It stops listening after so many seconds, and waits to be sent. |
| `onOpenChange` | `(open: boolean) => void` | — | Runs as it opens and as it closes: to make way for it. |
| `onCancel` | `() => void` | — | Runs when a recording is thrown away. |
| `onProblem` | `(problem: 'denied' \| 'missing' \| 'unsupported') => void` | — | Runs when it cannot listen. The pill says so in words, too. |
| `constraints` | `MediaTrackConstraints` | — | What to ask of the microphone, as `getUserMedia` takes it: a device, no noise suppression. |
| `mimeType` | `string` | — | The format to record in, where the browser can; otherwise its own. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | `soft` has no glass of its own: for inside something that is glass already, as in Prompt Input. |
| `sendIcon` | `ReactNode` | — | What the button shows while it listens, instead of the arrow that sends. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px, as Button and Input. |
| `disabled` | `boolean` | `false` | It cannot be used, and is dimmed. Turned off while it listens, it throws that away. |
| `labels` | `Partial<GlassVoiceInputLabels>` | — | Its words, in the page's language: `record`, `send`, `cancel`, `recording`, `slide`, `letGo`, `denied`, `missing`, `unsupported`. |
| `className` | `string` | — | On the glass: its width while it is open (`w-72` by default, `w-full`), and its place. |

## Accessibility

- Enter or the space bar begins, and the same button, which keeps the focus, sends. Escape throws it away. The cross does too, and hands the focus back to the button.
- A screen reader is told that it is recording, and why it cannot. The bars are for the eye only; the time is there as text.
- Holding and sliding are never the only way: a tap, a key and the two buttons do all of it.
- With reduced motion it is open at once, and the level is shown by how many of the bars are lit. Without WebGL2 it is a frosted pill.

Source: https://liquidglass.onemorethink.dev/docs/voice-input
