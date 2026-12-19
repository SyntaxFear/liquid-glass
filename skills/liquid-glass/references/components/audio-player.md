<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassAudioPlayer

> A voice note or a song: a button, and the sound itself drawn as a row of bars. A drop marks the place, and swells into a lens while it is dragged along them.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'

/** Where you would have a recording: a murmur with no words in it, as loud as the digits say, written into a WAV file. */
function murmur(syllables: string) {
  const rate = 8000
  const each = 0.21
  const size = Math.floor(syllables.length * each * rate)
  const wav = new DataView(new ArrayBuffer(44 + size))
  const head = [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size]
  head.forEach((word, i) => wav.setUint32(i * 4, word, word < 0x50000000))
  let turn = 0
  for (let i = 0; i < size; i++) {
    const at = i / rate / each
    const loud = Number(syllables[Math.floor(at)]) / 9
    turn += (2 * Math.PI * (150 + 45 * loud - 12 * (at % 1))) / rate
    wav.setUint8(44 + i, 128 + 90 * loud * Math.sin(Math.PI * (at % 1)) ** 0.7 * (0.7 * Math.sin(turn) + 0.3 * Math.sin(2 * turn)))
  }
  return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))
}

// Play one, and then the other: the first one stops. Press on the bars or drag along them: the drop swells
// into a lens, and the sound goes on from where it is let go. The bars are read from the files. The answer lies
// on a blue of its own, so it takes `tone="current"`.
export default function Demo() {
  const [notes, setNotes] = useState({ hers: '', yours: '' })
  useEffect(() => {
    const made = { hers: murmur('0587026430796302574200386740296850037420'), yours: murmur('0476305820694037200') }
    setNotes(made)
    return () => Object.values(made).forEach((url) => URL.revokeObjectURL(url))
  }, [])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p className="ps-4 text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">Amara, 9:12</p>
      <GlassAudioPlayer src={notes.hers} label="Voice note from Amara" className="rounded-[28px] rounded-es-[6px]" />
      <GlassAudioPlayer src={notes.yours} label="Your answer" tone="current" className="w-72 self-end rounded-[28px] rounded-ee-[6px] bg-[#1e6ef4] text-white" />
    </div>
  )
}
```

**Use it for**

- A voice message in a chat, a recording in a list (`compact`).
- A song or an episode with its cover and its name, alone or one of several (`card`).

**Not for**

- Recording one: use Voice Input.
- Something to be seen as well: use Video Player.
- A volume or any other value: use Slider or Knob.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/audio-player.json
```

> The keys and the ARIA of the bars come from UI SDK's Slider, so Audio Player needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'

<GlassAudioPlayer src="/note.m4a" label="Voice note from Amara" />

<GlassAudioPlayer
  variant="card"
  src={song.src}
  title={song.title}
  artist={song.artist}
  cover={<img src={song.cover} alt="" />}
  onPrevious={previous}
  onNext={next}
  onEnded={next}
/>
```

Press anywhere on the bars or drag along them. The sound plays on under the hand and goes to where it is let go. The bars are read from the file once it is in sight, which fetches all of it; for a long file (over twenty minutes none are read), or one from an address that does not allow it (CORS), give them yourself with `peaks`. On a page one player is heard at a time.

`tone="current"` is for a bubble that has a colour of its own: the bars take the colour of its text, and the button is a soft fill of it.

## Examples

### Songs, one after another

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'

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

const songs = [
  { title: 'Night Tram', colours: ['#24304f', '#f7c873', '#c8402f'], beat: 0.24, notes: [69, 0, 76, 74, 72, 0, 69, 0, 67, 0, 72, 71, 69, 0, 0, 0, 69, 0, 76, 74, 77, 0, 76, 0, 72, 71, 69, 67, 69, 0, 0, 0] },
  { title: 'Rain on Rustaveli', colours: ['#2f6f8f', '#8cc3d1', '#fdf6ea'], beat: 0.26, notes: [64, 67, 71, 67, 64, 67, 71, 74, 62, 66, 69, 66, 62, 66, 69, 72, 60, 64, 67, 64, 60, 64, 67, 71, 59, 62, 66, 69, 64, 0, 0, 0] },
  { title: 'The Long Way Home Along the River', colours: ['#8f5f7d', '#f6b38b', '#fff1c9'], beat: 0.22, notes: [72, 0, 0, 71, 69, 0, 67, 0, 65, 0, 0, 67, 69, 0, 0, 0, 72, 0, 0, 74, 76, 0, 72, 0, 71, 0, 69, 0, 67, 0, 0, 0] },
]

/** The sleeve: flat shapes in the colours of the song. */
const Cover = ({ colours: [ground, one, two] }: { colours: string[] }) => (
  <svg viewBox="0 0 64 64" aria-hidden>
    <path fill={ground} d="M0 0h64v64H0z" />
    <circle cx="42" cy="22" r="11" fill={one} />
    <path fill={two} d="M0 44q8-5 16 0t16 0 16 0 16 0v20H0z" />
  </svg>
)

// Three songs. Next while one plays, and the next one plays on; at the end of a song it goes on by itself.
// Previous goes back to the beginning of the song first, once it is three seconds in. The speed is one tap.
export default function Demo() {
  const [at, setAt] = useState(0)
  const [src, setSrc] = useState('')
  useEffect(() => {
    const url = tune(songs[at].notes, songs[at].beat)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [at])
  const go = (by: number) => setAt((at + by + songs.length) % songs.length)
  const { title, colours } = songs[at]
  return <GlassAudioPlayer variant="card" src={src} title={title} artist="Loma & Co" cover={<Cover colours={colours} />} onPrevious={() => go(-1)} onNext={() => go(1)} onEnded={() => go(1)} />
}
```

The list is yours: `onNext` and `onPrevious` change the `src`, and a new one goes on playing if the one before it did. Later than three seconds in, Previous goes back to the beginning of the song first.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'compact' \| 'card'` | `'compact'` | One row, for a chat or a list; or a song with its cover and its name. |
| `src` | `string` | — | The address of the file. For more than one kind of file leave it out and give `<source>` elements as `children`. |
| `label` | `string` | — | What a screen reader calls it. Default: `title`, where that is plain text. |
| `title / artist` | `ReactNode` | — | `card`: its name, and whose it is. |
| `cover` | `ReactNode` | — | `card`: a picture, cut to a square. |
| `onPrevious / onNext` | `() => void` | — | `card`: each shows its button. |
| `peaks` | `number[]` | — | How loud it is along the way, from 0 to 1, evenly spaced, as many as you like. Default: read from the file. |
| `duration` | `number` | — | How long it is, in seconds, shown before the file says so itself. |
| `speeds` | `number[]` | `[1, 1.5, 2]` | What the button of the speed goes round; an empty list takes it out. |
| `tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral' \| 'current'` | `'blue'` | Colour of what has been played, and of the button. |
| `labels` | `Partial<GlassAudioPlayerLabels>` | — | Its words, in the page's language: `play`, `pause`, `timeline`, `speed`, `previous`, `next`, `error`. |
| `locale` | `string` | — | The language the times are written in. Default: the page's. |
| `className` | `string` | — | On the whole of it: its width (20rem by default), its corners, and a ground and a text colour of your own. |
| `…` | `audio props` | — | Every native audio prop goes to the audio: `preload` (`metadata` by default; with `none` nothing is fetched and the bars lie flat until it is played, unless you give `peaks` and `duration`), `loop`, `crossOrigin`, `onPlay`, `onEnded`, `ref`… |

## Accessibility

- The bars are a slider that says its time in words. The arrow keys go one second, and Page Up, Page Down and Shift with an arrow five; in a file over a minute five and thirty. Home and End go to the ends.
- The space bar plays and pauses from the bars, and k from every control. Every button has a name, and the one of the speed says the speed.
- A file that does not come says so in words. For a recording of speech, give its text beside it.
- On a touch screen the page still scrolls under a finger that goes up or down. Time runs from the left in every language.
- With reduced motion the drop is where it is put at once. Without WebGL2 it is a plain dot, and the song's panel a frosted one.

Source: https://liquidglasskit.vercel.app/docs/audio-player
