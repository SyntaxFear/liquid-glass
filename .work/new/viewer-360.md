---
slug: viewer-360
title: 360 Viewer
name: GlassViewer360
file: glass-viewer-360.tsx
kind: content
after: compare-slider
sdk: none
---
## decided
One thing, from all sides, turned by hand. Lightbox shows many pictures one after the other, Compare Slider two of the same; here many are one thing that turns.

| Piece | Part |
| --- | --- |
| the frame, the wait for the first photo, what is said when it does not come | `GlassAspectRatio` with `GlassImage` |
| the photos | a canvas over that image, so that the next one is there with no gap |
| the ring | the slider's `track`, 6 px, as Equalizer's bands and Slider's `sm` |
| the drop: 20 px white at rest, 40 px clear glass held | Equalizer's and XY Pad's drop, RangeSlider's lens, on the `controls/` renderer |
| the button that turns it | `GlassSoftButton` with Glyph's play and pause; `GlassSpinner` while photos are fetched, as Audio Player |
| going after the value | the springs of `controls/` |
| late and refusing parents | `useAnswers` |

Glass: the drop alone. Reduced motion: every photo at once, no running on, and it turns by itself only when told to. No WebGL2 and forced colours: the ring in CSS.
Open, and decided: the value is an angle and not the number of a photo, so that it stays true with more photos; it always is that of a photo. Half round for a hand across the whole picture: what is under the finger stays about there. A value from outside turns the thing there over what lies between, the shorter way round. A hand or a key stops the turning by itself for good. A finger up or down is the page's. A thing turns as it turns in right to left too. It is not in a form: nobody sends an angle of looking. The slug begins with a letter, for it is an `id` and a file's name.
## page
```ts
{
    slug: 'viewer-360',
    group: 'components',
    title: '360 Viewer',
    name: 'GlassViewer360',
    description: 'A thing seen from every side: photos taken all round it, turned by hand. Let go in the middle of a turn and it runs on a little.',
    verb: 'Rotate',
    signature: 'The ring is the floor it stands on, and the drop on it is where the front looks.',
    hero: 'glass-viewer-360-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A shoe, a chair, a car: what people walk round before they buy it.',
          'An object in a museum or a collection.',
          'When the back matters as much as the front.',
        ],
        avoid: [
          'Pictures of different things: use Lightbox or Carousel.',
          'Two versions of one thing: use Compare Slider.',
          'A video that is only watched: use Video Player.',
        ],
      },
      { type: 'install', item: 'viewer-360' },
      {
        type: 'note',
        text: 'The kit owns the turning: UI SDK\'s slider has two ends, and a turn has none. The frame says when a photo does not come with an Empty State, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

const photos = Array.from({ length: 36 }, (_, i) => \`/chair/\${i + 1}.jpg\`)

<GlassViewer360 alt="A chair of oak" images={photos} />`,
      },
      {
        type: 'p',
        text: '`images` are the photos in the order they were taken, once round, the front first. 24 make it turn, 36 to 72 make it smooth. Taken the other way round they need `reverse`. The first is in the page from the start; the others are fetched when it comes near the window, a few from all round first.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-viewer-360-sides', title: 'Turning by itself, and to a side' },
      {
        type: 'p',
        text: 'With `autoPlay` it turns until somebody takes it, one turn in `duration` seconds. The value is an angle: 0 is the first photo, 90 has the front to the right. Set it, and it turns there the shorter way round.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'images', type: 'string[]', required: true, description: 'The addresses of the photos, once round, the front first.' },
          { name: 'alt', type: 'string', required: true, description: 'What it is, for who does not see it.' },
          { name: 'value', type: 'number', description: 'The side that is seen, in degrees from 0 to 360, when it is yours to keep.' },
          { name: 'defaultValue', type: 'number', default: '0', description: 'The side that is seen at first.' },
          { name: 'onValueChange', type: '(value: number) => void', description: 'Called with the new angle, photo by photo, whoever turns it.' },
          { name: 'onValueCommit', type: '(value: number) => void', description: 'Called once it has come to rest after a hand or a key.' },
          { name: 'reverse', type: 'boolean', default: 'false', description: 'The photos were taken the other way round: the front goes to the left from one to the next.' },
          { name: 'autoPlay', type: 'boolean', default: 'false', description: 'It turns by itself until somebody takes it, and not under reduced motion.' },
          { name: 'duration', type: 'number', default: '8', description: 'How long a turn by itself takes, in seconds.' },
          { name: 'ring', type: 'boolean', default: 'true', description: 'The ring under it, with the button that turns it. Keep it with `autoPlay`: what moves by itself needs a way to stop it.' },
          { name: 'ratio', type: 'number | string', default: '1', description: 'The shape of the picture, width over height.' },
          { name: 'fit', type: "'contain' | 'cover'", default: "'contain'", description: 'Whether a photo of another shape is shown whole or fills the frame.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'It cannot be turned. A disabled fieldset does the same.' },
          { name: 'label', type: 'string', default: "'Turn'", description: 'What a screen reader calls the turning of it.' },
          { name: 'playLabel, pauseLabel', type: 'string', default: "'Turn by itself', 'Stop turning'", description: 'The names of the button.' },
          { name: 'locale', type: 'string', description: 'The language of the angle, for a screen reader. By default the page\'s.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width and place. With a height of its own the picture takes what the ring leaves.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the whole of it: `id`, `ref`, `style`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'With the keyboard ← and → turn it photo by photo, Page Up and Page Down, or Shift with an arrow, by 45 degrees. Home is the front.',
          'For a screen reader the picture has its `alt`, and the turning is a slider that says the angle: “90 degrees”.',
          'What turns by itself has a button that stops it, and stops for a hand or a key.',
          'A finger to the side turns it, up or down scrolls the page. Escape while it is held puts it back.',
          'With reduced motion it does not run on and does not begin to turn by itself. Without WebGL2 the ring is drawn in plain CSS.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'viewer-360', title: 'GlassViewer360', description: 'Rotate: a thing seen from every side, from photos taken all round it, turned by hand, by its ring or by itself.', entries: [liquid('glass-viewer-360.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'viewer-360', text: '360 Viewer: photos taken all round a thing, turned by hand. A ring under it shows where the front looks, and a button turns it by itself.' },
```
## task
Show the shoe from every side, turned by hand, on its product page.
## also
360 degree viewer|product spin|spin viewer|turntable|3d viewer|rotate product|360 image
## skill
| Rotate | a thing from every side, from photos all round | `GlassViewer360` | `viewer-360` |
## imports
| `GlassViewer360` | `glass-viewer-360` | `images`, `alt`, `value`, `defaultValue`, `onValueChange`, `onValueCommit`, `reverse`, `autoPlay`, `duration`, `ring`, `ratio`, `fit` |
## agents
- `glass-viewer-360.tsx` (rotate): hand-written, for UI SDK's slider has two ends and a turn has none. `turn.at` runs on without an end and in parts of a photo (370 after 360); the value is the angle of the photo it comes to, and what is seen (`seen`, and the ring's own spring) goes after that value the shorter way round, never after the hand, so a parent that refuses is obeyed. One clock (`tick`) for running on, turning by itself and following; it stands out of sight. The photos are drawn on a canvas over `GlassImage`, which keeps the first one for who has no script and says when none comes. They are fetched near the window, every 8th first (`byTurns`), and the nearest stands in for one that is missing. A half turn for a hand across the picture (`ACROSS`) keeps what is under the finger about there. The ink of the ring on glass comes from `glass-ink.ts`.
## index
export { GlassViewer360, type GlassViewer360Props } from './glass-viewer-360'
## shared
none. (`glass-ink.ts` is the helper that comes with XY Pad, the same file.)
## edges
- The value: late, in a transition, refusing (by hand and by itself), rounding, taken away, moved from the outside; negative, past a turn, 360, NaN, Infinity.
- Data: no photos, one, 72, one that does not come, none that comes, other photos while it is there.
- In a form: does not apply, it sends nothing. A fieldset turns it off.
- Pointer and finger: other button, a press alone, a flick, caught while it runs on, a second finger, up and down scrolls the page, called off, Escape in the middle, off in the middle; the ring by its drop, beside it and round past the front.
- Keyboard: every key, held (one commit), Control left alone, the button after it, a ring for keys only.
- Open and close: does not apply. In a Dialog Escape is first for the hand.
- Where it stands: the nine places and eight looks of `edges.cjs`; far down the page (nothing is fetched), out of sight (nothing turns), a height of its own.
- Glass and theme: light, dark, plain, on cards over four colours; the drop white at rest and clear while held.
- Right to left: a thing turns as it turns.
- Motion: reduced motion at once, no running on, no beginning by itself.
- React and the server: twenty times on and off, server against browser, ref, id, style, class, data and handlers of the user's.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for the two known. scenes: ALL PASS. edges: ALL PASS (Basic, Many, Empty). shoot: ALL PASS for the two demos, pictures looked at in both themes, on a phone, held, and on cards over four colours.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, photos over a slow line, smoothness on a real screen.
