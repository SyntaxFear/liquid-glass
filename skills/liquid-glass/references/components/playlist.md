<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPlaylist

> Songs one after another: the player of the one that is on, and under it the list of them all. With shuffle, repeat, and what you like to do with a song.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'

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
  { id: 'tram', title: 'Night Tram', artist: 'Loma & Co', colours: ['#24304f', '#f7c873', '#c8402f'], beat: 0.24, notes: [69, 0, 76, 74, 72, 0, 69, 0, 67, 0, 72, 71, 69, 0, 0, 0, 69, 0, 76, 74, 77, 0, 76, 0, 72, 71, 69, 67, 69, 0, 0, 0] },
  { id: 'rain', title: 'Rain on Rustaveli', artist: 'Loma & Co', colours: ['#2f6f8f', '#8cc3d1', '#fdf6ea'], beat: 0.26, notes: [64, 67, 71, 67, 64, 67, 71, 74, 62, 66, 69, 66, 62, 66, 69, 72, 60, 64, 67, 64, 60, 64, 67, 71, 59, 62, 66, 69, 64, 0, 0, 0] },
  { id: 'river', title: 'The Long Way Home Along the River', artist: 'Loma & Co', colours: ['#8f5f7d', '#f6b38b', '#fff1c9'], beat: 0.22, notes: [72, 0, 0, 71, 69, 0, 67, 0, 65, 0, 0, 67, 69, 0, 0, 0, 72, 0, 0, 74, 76, 0, 72, 0, 71, 0, 69, 0, 67, 0, 0, 0] },
  { id: 'lamps', title: 'Lamps Go On', artist: 'The Harbour Clerks', colours: ['#3c2f55', '#ffcf5c', '#7a4f8f'], beat: 0.2, notes: [60, 67, 72, 67, 60, 67, 72, 0, 62, 69, 74, 69, 62, 69, 74, 0, 64, 71, 76, 71, 64, 71, 76, 0, 65, 72, 77, 72, 67, 0, 0, 0] },
  { id: 'salt', title: 'Salt', artist: 'The Harbour Clerks', colours: ['#dfe9e6', '#e4572e', '#2e5c6e'], beat: 0.28, notes: [57, 0, 64, 0, 69, 0, 64, 0, 55, 0, 62, 0, 67, 0, 62, 0, 53, 0, 60, 0, 65, 0, 60, 0, 57, 64, 69, 64, 57, 0, 0, 0] },
]

/** The sleeve: flat shapes in the colours of the song. */
const Cover = ({ colours: [ground, one, two] }: { colours: string[] }) => (
  <svg viewBox="0 0 64 64" aria-hidden>
    <path fill={ground} d="M0 0h64v64H0z" />
    <circle cx="42" cy="22" r="11" fill={one} />
    <path fill={two} d="M0 44q8-5 16 0t16 0 16 0 16 0v20H0z" />
  </svg>
)

/** The files, written once the page is there. */
function useFiles() {
  const [files, setFiles] = useState<string[]>([])
  useEffect(() => {
    const all = songs.map(({ notes, beat }) => tune(notes, beat))
    setFiles(all)
    return () => all.forEach((url) => URL.revokeObjectURL(url))
  }, [])
  return songs.map(({ id, title, artist, colours, notes, beat }, i) => ({ id, title, artist, src: files[i] ?? '', cover: <Cover colours={colours} />, duration: notes.length * beat + 1.2 }))
}

// Press a song and it plays; press it again and it stops. At the end of one the next begins.
export default function Demo() {
  return <GlassPlaylist tracks={useFiles()} title="Harbour Evenings" className="w-[min(22rem,100%)]" />
}
```

**Use it for**

- An album, a mix, the parts of a talk: what is heard one after another.
- A queue people change while they listen.
- A course or a podcast with its parts under the player.

**Not for**

- One recording: use Audio Player.
- Voice notes in a chat: use Audio Player in its compact form, one in each message.
- Films: use Video Player.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/playlist.json
```

> The player and the menus inside are built on UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'

const tracks = [
  { id: 'tram', title: 'Night Tram', artist: 'Loma & Co', src: '/tram.mp3', cover: <img src="/tram.jpg" alt="" />, duration: 214 },
  { id: 'rain', title: 'Rain on Rustaveli', artist: 'Loma & Co', src: '/rain.mp3', duration: 187 },
]

<GlassPlaylist tracks={tracks} title="Harbour Evenings" />
```

It keeps which song is on by itself. With `value` and `onValueChange` that is yours, and a song begins once you have agreed. `ref` is the `<audio>` element.

## Examples

### A queue one can change

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { Glyph } from '@/components/liquid-glass/glass-parts'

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
  { id: 'tram', title: 'Night Tram', artist: 'Loma & Co', colours: ['#24304f', '#f7c873', '#c8402f'], beat: 0.24, notes: [69, 0, 76, 74, 72, 0, 69, 0, 67, 0, 72, 71, 69, 0, 0, 0, 69, 0, 76, 74, 77, 0, 76, 0, 72, 71, 69, 67, 69, 0, 0, 0] },
  { id: 'rain', title: 'Rain on Rustaveli', artist: 'Loma & Co', colours: ['#2f6f8f', '#8cc3d1', '#fdf6ea'], beat: 0.26, notes: [64, 67, 71, 67, 64, 67, 71, 74, 62, 66, 69, 66, 62, 66, 69, 72, 60, 64, 67, 64, 60, 64, 67, 71, 59, 62, 66, 69, 64, 0, 0, 0] },
  { id: 'river', title: 'The Long Way Home Along the River', artist: 'Loma & Co', colours: ['#8f5f7d', '#f6b38b', '#fff1c9'], beat: 0.22, notes: [72, 0, 0, 71, 69, 0, 67, 0, 65, 0, 0, 67, 69, 0, 0, 0, 72, 0, 0, 74, 76, 0, 72, 0, 71, 0, 69, 0, 67, 0, 0, 0] },
  { id: 'lamps', title: 'Lamps Go On', artist: 'The Harbour Clerks', colours: ['#3c2f55', '#ffcf5c', '#7a4f8f'], beat: 0.2, notes: [60, 67, 72, 67, 60, 67, 72, 0, 62, 69, 74, 69, 62, 69, 74, 0, 64, 71, 76, 71, 64, 71, 76, 0, 65, 72, 77, 72, 67, 0, 0, 0] },
  { id: 'salt', title: 'Salt', artist: 'The Harbour Clerks', colours: ['#dfe9e6', '#e4572e', '#2e5c6e'], beat: 0.28, notes: [57, 0, 64, 0, 69, 0, 64, 0, 55, 0, 62, 0, 67, 0, 62, 0, 53, 0, 60, 0, 65, 0, 60, 0, 57, 64, 69, 64, 57, 0, 0, 0] },
]

/** The sleeve: flat shapes in the colours of the song. */
const Cover = ({ colours: [ground, one, two] }: { colours: string[] }) => (
  <svg viewBox="0 0 64 64" aria-hidden>
    <path fill={ground} d="M0 0h64v64H0z" />
    <circle cx="42" cy="22" r="11" fill={one} />
    <path fill={two} d="M0 44q8-5 16 0t16 0 16 0 16 0v20H0z" />
  </svg>
)

/** The files, written once the page is there. */
function useFiles() {
  const [files, setFiles] = useState<string[]>([])
  useEffect(() => {
    const all = songs.map(({ notes, beat }) => tune(notes, beat))
    setFiles(all)
    return () => all.forEach((url) => URL.revokeObjectURL(url))
  }, [])
  return songs.map(({ id, title, artist, colours, notes, beat }, i) => ({ id, title, artist, src: files[i] ?? '', cover: <Cover colours={colours} />, duration: notes.length * beat + 1.2 }))
}

// A queue one can change. The three dots move a song up or take it off; on a phone the row is drawn aside.
// The song that is on plays to its end, also when it is taken off the list.
export default function Demo() {
  const tracks = useFiles()
  const [ids, setIds] = useState(songs.map((song) => song.id))
  const [song, setSong] = useState<string | null>('rain')
  const without = (id: string) => ids.filter((one) => one !== id)
  const next = (id: string) => {
    const rest = without(id)
    rest.splice(rest.indexOf(song ?? '') + 1, 0, id)
    setIds(rest)
  }
  return (
    <GlassPlaylist
      tracks={ids.flatMap((id) => tracks.find((track) => track.id === id) ?? [])}
      value={song}
      onValueChange={setSong}
      defaultRepeat="all"
      title="Up next"
      trackActions={({ id }) => [
        { label: 'Remove', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => setIds(without(id)) },
        { label: 'Play next', icon: <Glyph name="arrow-up" />, disabled: id === song, onSelect: () => next(id) },
      ]}
      className="w-[min(22rem,100%)]"
    />
  )
}
```

A song whose file does not come when its turn does is passed over. One that is pressed stays, and says that it cannot be played.

`trackActions` says what can be done with a song. The song that is on plays to its end, also when it is taken off the list; then comes the one that stands in its place.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tracks` | `GlassPlaylistTrack[]` | — | The songs, in order: `id`, `title`, `src`, and if you like `artist`, `cover`, `duration`, `peaks` and `disabled`. |
| `value` | `string \| null` | — | The `id` of the song that is on, when that is yours to keep. `null` for none yet. |
| `defaultValue` | `string \| null` | `null` | The song that is on at first. With none the first one stands ready. |
| `onValueChange` | `(id: string) => void` | — | Runs with the song that comes on. |
| `shuffle / defaultShuffle` | `boolean` | `false` | Any order: each song once before one comes twice. |
| `onShuffleChange` | `(shuffle: boolean) => void` | — | Runs when that is turned on or off. |
| `repeat / defaultRepeat` | `'off' \| 'all' \| 'one'` | `'off'` | What comes after the end. |
| `onRepeatChange` | `(repeat) => void` | — | Runs when that changes. |
| `title` | `ReactNode` | `'Songs'` | Over the list, and its name. |
| `trackActions` | `(track) => GlassItemSwipeAction[]` | — | What one can do with a song: a menu at the row's end, buttons under a swipe on a phone. |
| `moreLabel` | `string` | `'More'` | What a screen reader says for that menu's button, before the song. |
| `speeds` | `number[]` | `[]` | What the button of the speed goes round. Without any there is no such button. |
| `tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral'` | `'blue'` | Colour of what has been played, and of the buttons. |
| `labels` | `Partial<GlassPlaylistLabels>` | — | Its words: those of Audio Player, and `shuffle`, `repeat`, `repeatOne`, `empty`, `untitled`. |
| `locale` | `string` | — | The language the times are written in. Default: the page's. |
| `ref` | `Ref<HTMLAudioElement>` | — | The `<audio>` itself. |
| `className` | `string` | — | On the panel: its width, its corners, or a height, in which the list scrolls. |

## Accessibility

- Each song is a button with its title as its name; the one that is on is pressed. Enter and Space play it and stop it.
- The bars are a slider: the arrow keys go a second on or back, five in a song over a minute, and k plays and stops, as in Audio Player.
- Shuffle and Repeat say whether they are on, and Repeat when it is one song.
- The list follows the song by itself, but not while your focus is in it.

Source: https://liquidglasskit.vercel.app/docs/playlist
