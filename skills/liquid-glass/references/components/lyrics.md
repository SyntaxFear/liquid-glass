<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassLyrics

> The words of a song, line by line with the music. The line that is sung is lit and stays in sight, and a press on a line takes the music there.

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'

/** Where you would have an album: a tune for a music box, a note (or a rest) for every beat, written into a WAV file. */
function tune(notes: number[], beat: number) {
  const rate = 11025
  const size = Math.floor((notes.length * beat + 1.2) * rate)
  const wav = new DataView(new ArrayBuffer(44 + size))
  const head = [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size]
  head.forEach((word, i) => wav.setUint32(i * 4, word, word < 0x50000000))
  const sound = new Float32Array(size)
  notes.forEach((note, n) => {
    const from = Math.floor(n * beat * rate)
    const turn = (2 * Math.PI * 440 * 2 ** ((note - 69) / 12)) / rate
    for (let i = 0; note && from + i < size && i < rate * 1.2; i++) sound[from + i] += Math.sin(turn * i) * Math.exp((-4.5 * i) / rate) * Math.min(1, i / 60) * (n % 4 ? 0.22 : 0.34)
  })
  sound.forEach((value, i) => wav.setUint8(44 + i, 128 + 127 * Math.max(-1, Math.min(1, value))))
  return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))
}

const NOTES = [69, 0, 76, 74, 72, 0, 69, 0, 67, 0, 72, 71, 69, 0, 0, 0, 69, 0, 76, 74, 77, 0, 76, 0, 72, 71, 69, 67, 69, 0, 0, 0]
const BEAT = 0.3

const LINES = [
  { time: 0, text: 'The last tram leaves at two' },
  { time: 4.8, text: 'With nobody but you' },
  { time: 9.6, text: '' },
  { time: 14.4, text: 'Rain writes on every pane' },
  { time: 19.2, text: 'The street, and then again the street' },
  { time: 24, text: 'And I am on the hill' },
  { time: 28.8, text: 'With one lamp burning still' },
  { time: 33.6, text: 'Ring once when you go by' },
]

// Press play: the line that is sung is lit, and the others go by. Press a line, and the song goes there.
export default function Demo() {
  const audio = useRef<HTMLAudioElement>(null)
  const [src, setSrc] = useState('')
  useEffect(() => {
    const url = tune([...NOTES, ...NOTES, ...NOTES, ...NOTES], BEAT)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [])
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <GlassLyrics media={audio} lines={LINES} className="h-72" />
      <GlassAudioPlayer ref={audio} src={src} label="Night Tram" className="w-full" />
    </div>
  )
}
```

**Use it for**

- Lyrics beside a player.
- The transcript of a talk, a podcast or a film, to follow and to find a place in.
- A song in another language, with what it means under each line.

**Not for**

- Subtitles over a film: use Video Player and its tracks.
- Steps with their times that are not heard: use Timeline.
- A long text to read: plain paragraphs, in a Scroll Area if need be.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/lyrics.json
```

The code on this page also uses Audio Player:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/audio-player.json
```

> It scrolls in Scroll Area, which is built on UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'

const audio = useRef<HTMLAudioElement>(null)

<GlassAudioPlayer ref={audio} variant="card" src="/tram.mp3" title="Night Tram" />
<GlassLyrics
  media={audio}
  lines={[
    { time: 0.5, text: 'The last tram leaves at two' },
    { time: 4.2, text: 'With nobody but you' },
  ]}
/>
```

`media` is the `ref` of what is heard: Audio Player, Playlist, Video Player, or an `<audio>` or `<video>` of yours. For any other clock give `value`, in seconds, and hear a press with `onValueChange`.

```tsx
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'

<GlassLyrics media={audio} lines={parseLyrics(text)} />
```

## Examples

### From a file, with a translation

```tsx
'use client'

import { useState } from 'react'

import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'

/** As it stands in an .lrc file. */
const SONG = `[ti:Lullaby for a boat]
[00:01.00]Schlaf, kleines Boot
[00:05.00]Der Hafen hält die Lampe hoch
[00:10.00]Die Netze träumen schon
[00:15.00]
[00:19.00]Schlaf, kleines Boot
[00:24.00]Der Morgen kennt den Weg`

const MEANS = ['Sleep, little boat', 'The harbour holds the lamp up high', 'The nets are dreaming now', undefined, 'Sleep, little boat', 'The morning knows the way']

// The lines come out of an .lrc file, and each has what it means under it. Here the clock is the demo's own
// (`value`): press a line, and it is the one that is sung.
export default function Demo() {
  const [time, setTime] = useState(5)
  return <GlassLyrics value={time} onValueChange={setTime} lines={parseLyrics(SONG).map((line, i) => ({ ...line, translation: MEANS[i] }))} className="h-80 max-w-sm" />
}
```

A line without words is a stretch of music: three dots that light up one by one. Lines without any `time` are a text to read, all of it lit.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines` | `GlassLyricsLine[]` | — | The lines, in order: `text`, `time` in seconds, and a `translation` if you like. |
| `media` | `RefObject<HTMLMediaElement \| null>` | — | What is heard. It may come to the page later than the words. |
| `value` | `number` | — | Where the music is, in seconds, when there is no `media`. |
| `onValueChange` | `(time: number) => void` | — | Runs with the time of a line that is pressed. With neither this nor `media` the lines are only read. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Lines of 15, 20 or 28 px. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | On a pane of glass, or with nothing under it. |
| `label` | `string` | `'Lyrics'` | What a screen reader calls it. |
| `pauseLabel` | `string` | `'Music'` | What it says for a line without words. |
| `className` | `string` | — | On the whole of it: its width and its height, `h-80` by default. |
| `parseLyrics` | `(text: string) => GlassLyricsLine[]` | — | The lines of an .lrc file, in the order of their times. |

## Accessibility

- The lines are one tab stop, at the one that is sung. The arrow keys, Home and End go along them, and Enter goes there.
- The line that is sung is the current one to a screen reader. It is not read aloud by itself: the song is.
- Scrolled by hand or with the keys it stays where it is for four seconds, and goes on with the music then.
- With reduced motion the lines jump into place and are only lit.

Source: https://liquidglasskit.vercel.app/docs/lyrics
