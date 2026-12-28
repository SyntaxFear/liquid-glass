---
slug: lyrics
title: Lyrics
name: GlassLyrics
file: glass-lyrics.tsx
kind: media
after: playlist
sdk: ScrollArea
---
## decided
Words that go with a clock. Transcript of a voice note or a talk is the same thing: `media` is any `<audio>` or `<video>`.

| Piece | Part |
| --- | --- |
| the pane | GlassPanel, or nothing (`bare`) |
| what scrolls and fades | GlassScrollArea |
| the clock | `useGlassMediaTime` of Audio Player |
| a line | a plain button in GlassItem's greys and corners |

Left open and decided. The line that is sung stands at 40% of the height: one reads ahead more than back. Lit is full colour, the others 60%, which is still 4.5:1, and a hair smaller (0.97). A wheel, a finger, the bar or the arrows leave the box alone for four seconds. A press goes there and leaves quiet what is quiet. A line without words is three dots, lit by thirds of the way to the next. `parseLyrics` reads .lrc files, since that is how one gets such lines. Nothing is said aloud by a screen reader as the lines change: one is listening.
## page
```ts
{
    slug: 'lyrics',
    group: 'components',
    title: 'Lyrics',
    name: 'GlassLyrics',
    description: 'The words of a song, line by line with the music. The line that is sung is lit and stays in sight, and a press on a line takes the music there.',
    verb: 'Sing along',
    signature: 'Play the song: line after line lights up and the words go by. Press a later line, and the music is there.',
    hero: 'glass-lyrics-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Lyrics beside a player.',
          'The transcript of a talk, a podcast or a film, to follow and to find a place in.',
          'A song in another language, with what it means under each line.',
        ],
        avoid: [
          'Subtitles over a film: use Video Player and its tracks.',
          'Steps with their times that are not heard: use Timeline.',
          'A long text to read: plain paragraphs, in a Scroll Area if need be.',
        ],
      },
      { type: 'install', item: 'lyrics' },
      {
        type: 'note',
        text: 'It scrolls in Scroll Area, which is built on UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'song.tsx',
        code: `import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'

const audio = useRef<HTMLAudioElement>(null)

<GlassAudioPlayer ref={audio} variant="card" src="/tram.mp3" title="Night Tram" />
<GlassLyrics
  media={audio}
  lines={[
    { time: 0.5, text: 'The last tram leaves at two' },
    { time: 4.2, text: 'With nobody but you' },
  ]}
/>`,
      },
      {
        type: 'p',
        text: '`media` is the `ref` of what is heard: Audio Player, Playlist, Video Player, or an `<audio>` or `<video>` of yours. For any other clock give `value`, in seconds, and hear a press with `onValueChange`.',
      },
      {
        type: 'code',
        title: 'From an .lrc file',
        code: `import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'

<GlassLyrics media={audio} lines={parseLyrics(text)} />`,
      },
      h('Examples'),
      { type: 'demo', id: 'glass-lyrics-translation', title: 'From a file, with a translation' },
      {
        type: 'p',
        text: 'A line without words is a stretch of music: three dots that light up one by one. Lines without any `time` are a text to read, all of it lit.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'lines', type: 'GlassLyricsLine[]', description: 'The lines, in order: `text`, `time` in seconds, and a `translation` if you like.' },
          { name: 'media', type: 'RefObject<HTMLMediaElement | null>', description: 'What is heard. It may come to the page later than the words.' },
          { name: 'value', type: 'number', description: 'Where the music is, in seconds, when there is no `media`.' },
          { name: 'onValueChange', type: '(time: number) => void', description: 'Runs with the time of a line that is pressed. With neither this nor `media` the lines are only read.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Lines of 15, 20 or 28 px.' },
          { name: 'variant', type: "'panel' | 'bare'", default: "'panel'", description: 'On a pane of glass, or with nothing under it.' },
          { name: 'label', type: 'string', default: "'Lyrics'", description: 'What a screen reader calls it.' },
          { name: 'pauseLabel', type: 'string', default: "'Music'", description: 'What it says for a line without words.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width and its height, `h-80` by default.' },
          { name: 'parseLyrics', type: '(text: string) => GlassLyricsLine[]', description: 'The lines of an .lrc file, in the order of their times.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The lines are one tab stop, at the one that is sung. The arrow keys, Home and End go along them, and Enter goes there.',
          'The line that is sung is the current one to a screen reader. It is not read aloud by itself: the song is.',
          'Scrolled by hand or with the keys it stays where it is for four seconds, and goes on with the music then.',
          'With reduced motion the lines jump into place and are only lit.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'lyrics',
    title: 'GlassLyrics',
    description: 'Sing along: the words of a song or a talk, line by line with the music. The line that is heard is lit and stays in sight, and a press goes there. Reads .lrc files. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-lyrics.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'lyrics', text: 'Lyrics: the words of a song, line by line with the music. A press on a line goes there.' },
```
## task
Show the lyrics next to my music player, and light up the line that is being sung.
## also
karaoke|synced lyrics|transcript|lrc|song text|captions list|follow along
## skill
| Sing along | Words that follow a song, a talk or a film | `GlassLyrics` | `lyrics` |
## imports
| `GlassLyrics`, `parseLyrics` | `glass-lyrics` | `lines`, `media`, `value`, `onValueChange`, `size`, `variant` |
## agents
- `glass-lyrics.tsx` (sing along): the clock is `useGlassMediaTime`, read to 0.05 s, so the list renders often and its lines are memoised by what they say (`Line`). The box is left alone for `HANDS_OFF` after a wheel, a finger, the bar or an arrow key, never after a scroll event, which its own way would send too. `media` may be filled after mount (`useElement` looks after each render, and when a player on the page speaks: its events pass the document).
## index
export { GlassLyrics, parseLyrics, type GlassLyricsLine, type GlassLyricsProps } from './glass-lyrics'
## shared
none
## edges
- The value: before the first line, a hair before and at its time, long after the end, NaN, less than nothing; a parent that refuses.
- Data: none, a thousand, out of order, two at once, no words, no times; a very long word, Georgian, Arabic, emoji; .lrc files with offsets, several times, times of words.
- In a form: sends nothing and has no field.
- Pointer and finger: press, tap, wheel, the bar.
- Keyboard: one tab stop; arrows, Home, End, Enter; a text that cannot be pressed is scrolled with the keys.
- Open and close: in a Dialog Escape is the dialog's; the player comes later.
- Where it stands: by machine in nine places; its own size; 320 and 500 px.
- Glass and theme: by machine, light and dark, with and without WebGL2.
- Motion: goes to the line and stands at 40%; reduced motion jumps.
- React and the server: by machine; a parent that draws itself again 25 times a second.
- A player that comes by itself, with no render of the words; a box made lower while a line is sung; a translation of the other direction.
## results
check: CHECK PASS. consistent: CONSISTENT. tsc: the known error only. hooks: HOOKS PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS; three parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone, a screen reader; the bar held for long.
Unsure: a line may light up some hundredths of a second late, as finely as the clock is read.
