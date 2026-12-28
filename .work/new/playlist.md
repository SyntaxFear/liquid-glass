---
slug: playlist
title: Playlist
name: GlassPlaylist
file: glass-playlist.tsx
kind: media
after: audio-player
sdk: none
---
## decided
Audio Player plays one song and tells when it wants another. This one knows the songs: which is on, which comes next, and shows them all.

| Piece | Part |
| --- | --- |
| the pane | one GlassPanel |
| the song that is on | GlassAudioPlayer, `card`, with nothing under it |
| the songs | GlassItemGroup, `bare`, and GlassItem: the ground that slides, the menu, the swipe |
| shuffle, repeat | GlassSoftButton; on, they have the fill of the player's button |
| what scrolls | `NO_BARS`, GlassScrollBar |
| nothing there | GlassEmptyState, `sm` |

Left open and decided. `value` is `null` until something has played; the first song stands ready meanwhile. With `value` a song begins only once the parent has agreed, or one it refuses would be heard for a moment. Next goes from the last to the first; the end of the last song does so only with `repeat="all"`. Previous stops at the first (it begins again), unless all are repeated. Next while it is quiet stays quiet, a press on a song always plays. A song taken off the list plays on: a queue is changed while one listens. The list follows the song, but not under a hand or a focus that is in it, and never moves the page.
## page
```ts
{
    slug: 'playlist',
    group: 'components',
    title: 'Playlist',
    name: 'GlassPlaylist',
    description: 'Songs one after another: the player of the one that is on, and under it the list of them all. With shuffle, repeat, and what you like to do with a song.',
    verb: 'Queue',
    signature: 'Press a song in the list: the ground slides to it, and the player above is that song’s.',
    hero: 'glass-playlist-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'An album, a mix, the parts of a talk: what is heard one after another.',
          'A queue people change while they listen.',
          'A course or a podcast with its parts under the player.',
        ],
        avoid: [
          'One recording: use Audio Player.',
          'Voice notes in a chat: use Audio Player in its compact form, one in each message.',
          'Films: use Video Player.',
        ],
      },
      { type: 'install', item: 'playlist' },
      {
        type: 'note',
        text: 'The player and the menus inside are built on UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'album.tsx',
        code: `import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'

const tracks = [
  { id: 'tram', title: 'Night Tram', artist: 'Loma & Co', src: '/tram.mp3', cover: <img src="/tram.jpg" alt="" />, duration: 214 },
  { id: 'rain', title: 'Rain on Rustaveli', artist: 'Loma & Co', src: '/rain.mp3', duration: 187 },
]

<GlassPlaylist tracks={tracks} title="Harbour Evenings" />`,
      },
      {
        type: 'p',
        text: 'It keeps which song is on by itself. With `value` and `onValueChange` that is yours, and a song begins once you have agreed. `ref` is the `<audio>` element.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-playlist-queue', title: 'A queue one can change' },
      {
        type: 'p',
        text: 'A song whose file does not come when its turn does is passed over. One that is pressed stays, and says that it cannot be played.',
      },
      {
        type: 'p',
        text: '`trackActions` says what can be done with a song. The song that is on plays to its end, also when it is taken off the list; then comes the one that stands in its place.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'tracks', type: 'GlassPlaylistTrack[]', description: 'The songs, in order: `id`, `title`, `src`, and if you like `artist`, `cover`, `duration`, `peaks` and `disabled`.' },
          { name: 'value', type: 'string | null', description: 'The `id` of the song that is on, when that is yours to keep. `null` for none yet.' },
          { name: 'defaultValue', type: 'string | null', default: 'null', description: 'The song that is on at first. With none the first one stands ready.' },
          { name: 'onValueChange', type: '(id: string) => void', description: 'Runs with the song that comes on.' },
          { name: 'shuffle / defaultShuffle', type: 'boolean', default: 'false', description: 'Any order: each song once before one comes twice.' },
          { name: 'onShuffleChange', type: '(shuffle: boolean) => void', description: 'Runs when that is turned on or off.' },
          { name: 'repeat / defaultRepeat', type: "'off' | 'all' | 'one'", default: "'off'", description: 'What comes after the end.' },
          { name: 'onRepeatChange', type: '(repeat) => void', description: 'Runs when that changes.' },
          { name: 'title', type: 'ReactNode', default: "'Songs'", description: 'Over the list, and its name.' },
          { name: 'trackActions', type: '(track) => GlassItemSwipeAction[]', description: "What one can do with a song: a menu at the row's end, buttons under a swipe on a phone." },
          { name: 'moreLabel', type: 'string', default: "'More'", description: "What a screen reader says for that menu's button, before the song." },
          { name: 'speeds', type: 'number[]', default: '[]', description: 'What the button of the speed goes round. Without any there is no such button.' },
          { name: 'tone', type: "'blue' | 'green' | 'orange' | 'red' | 'neutral'", default: "'blue'", description: 'Colour of what has been played, and of the buttons.' },
          { name: 'labels', type: 'Partial<GlassPlaylistLabels>', description: 'Its words: those of Audio Player, and `shuffle`, `repeat`, `repeatOne`, `empty`, `untitled`.' },
          { name: 'locale', type: 'string', description: "The language the times are written in. Default: the page's." },
          { name: 'ref', type: 'Ref<HTMLAudioElement>', description: 'The `<audio>` itself.' },
          { name: 'className', type: 'string', description: 'On the panel: its width, its corners, or a height, in which the list scrolls.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Each song is a button with its title as its name; the one that is on is pressed. Enter and Space play it and stop it.',
          'The bars are a slider: the arrow keys go a second on or back, and k plays and stops, as in Audio Player.',
          'Shuffle and Repeat say whether they are on, and Repeat when it is one song.',
          'The list follows the song by itself, but not while your focus is in it.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'playlist',
    title: 'GlassPlaylist',
    description: 'Queue: songs one after another, with the player of the one that is on and the list of them all, shuffle, repeat and what can be done with a song. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-playlist.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'playlist', text: 'Playlist: songs one after another, with the player of the one that is on, shuffle and repeat.' },
```
## task
Add an album player to my site: the songs in a list, and the one that is playing on top.
## also
music player|album|queue|track list|tracklist|songs|up next|podcast episodes
## skill
| Queue | Songs or recordings one after another | `GlassPlaylist` | `playlist` |
## imports
| `GlassPlaylist` | `glass-playlist` | `tracks`, `value`, `shuffle`, `repeat`, `title`, `trackActions`, `speeds`, `tone`, `labels`, `locale` |
## agents
- `glass-playlist.tsx` (queue): GlassAudioPlayer on the panel without a pane of its own, and GlassItems under it. With `value` a song begins only when the parent has agreed (`wanted`), or a refused one would be heard. `useAsked` is what a press goes on from while a late parent has not answered. A song the list has lost is kept (`last`) and plays on; the next is the one in its place. The order of a shuffle is made on a press and never while rendering, or the server's HTML would be another.
## index
export { GlassPlaylist, type GlassPlaylistLabels, type GlassPlaylistProps, type GlassPlaylistRepeat, type GlassPlaylistTrack } from './glass-playlist'
## shared
none
## edges
- The value: a parent that refuses (nothing is heard), one 80 ms late with three quick presses, one that puts a song on from outside, `null`, a song that is not there.
- Data: none, one, a thousand; the same file twice; the one that is on taken off, the list emptied and filled; no title, German, Arabic and Georgian words; a file that does not come: pressed it says so, in its turn it is passed over, once round at most when none comes.
- In a form: sends nothing and has no field.
- Pointer and finger: press, tap, the menu; the swipe is GlassItem's.
- Keyboard: Enter, Space, the menu, taking a row off keeps the focus in the list; what is read out.
- Open and close: in a Dialog Escape closes the menu alone; gone from the page it is quiet.
- Where it stands: by machine in nine places; a height of yours; 320 and 500 px.
- Glass and theme: by machine, light and dark, with and without WebGL2.
- Motion: the list follows its song, and jumps with reduced motion.
- React and the server: by machine; a parent that draws itself again 25 times a second.
## results
check: CHECK PASS. consistent: CONSISTENT. tsc: the known error only. hooks: HOOKS PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS; four parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone, a screen reader; files over a slow line; that songs are really heard (tests are silent).
Unsure: on an iPhone a song may refuse to begin by itself while the screen is locked.
