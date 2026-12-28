---
slug: like-button
title: Like Button
name: GlassLikeButton
file: glass-like-button.tsx
kind: buttons
after: toggle
sdk: Toggle
---
## decided
A press that is one of many: the icon fills from its middle, swells, and the number of all who pressed turns by one. Toggle floods the whole button for a setting of one's own; Rating is a score from one to five. Neither counts, and neither takes a press back when it could not be saved.

| Piece | Part |
| --- | --- |
| the state, the keys, ARIA | UI SDK's Toggle |
| the button | GlassButton, or GlassSoftButton with `variant="soft"` |
| the number | GlassCounter |
| the colours, the swell | `FULL` and `SWELL`, GlassRating's own, now in `glass-parts.tsx` |
| the press that is taken back | `glass-pressed.ts`, new, for Follow Button too; its shake is the fields' `INPUT_SHAKE` |

Left open and decided: `count` includes the visitor's own press, as servers send it, and a new `count` is taken as it comes. The name does not change with the state, since `aria-pressed` says it. A promise from `onPressedChange` that fails takes the press back; answers out of order leave the last one standing. The heart swells for a press alone, not for a value from outside. Room is kept for the number before and after a press, so nothing beside it moves. A count that is no number is left out, below nought it is 0. Loading is not a state: leave `count` out until it is known.
## page
```ts
{
    slug: 'like-button',
    group: 'components',
    title: 'Like Button',
    name: 'GlassLikeButton',
    description: 'A heart and how many have pressed it. A press fills the heart from its middle, and the number turns to one more, at once; if it cannot be saved, both go back.',
    verb: 'Like',
    signature: 'Press it: the heart fills from its middle and swells, and the number turns by one.',
    hero: 'glass-like-button-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Liking a post, a picture or a comment, with the number of everybody who did.',
          'Saving, starring or marking something as helpful, with an icon and a colour of your own.',
          'Lists of comments and cards, with `variant="soft"`.',
        ],
        avoid: [
          'A score from one to five: use Rating.',
          'A setting that is on or off, such as Bold or Mute: use Toggle, or Switch in a form.',
          'Following a person: use Follow Button, which says so in words.',
        ],
      },
      { type: 'install', item: 'like-button' },
      {
        type: 'note',
        text: 'Its behaviour is UI SDK\'s Toggle, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'

<GlassLikeButton
  count={post.likes}
  defaultPressed={post.liked}
  onPressedChange={(liked) => saveLike(post.id, liked)}
/>`,
      },
      {
        type: 'p',
        text: '`count` is everybody, the visitor among them if they have pressed it. A press adds one or takes it away until you give a new `count`. It is shown at once: return a promise from `onPressedChange`, and if it fails the heart and the number go back and the button shakes.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-like-button-comments', title: 'In a list' },
      {
        type: 'p',
        text: 'On a panel or a card, and in long lists, use `variant="soft"`: it has no glass of its own. Give each one a `label` that says what is liked. The last comment here cannot be saved, so its press is taken back.',
      },
      { type: 'demo', id: 'glass-like-button-icons', title: 'Icons and tones' },
      {
        type: 'p',
        text: '`icon` takes any outline drawn in the text\'s colour, and `tone` is what it fills with. `showLabel` writes the label, and `countLabel` names the number for a screen reader.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'count', type: 'number | null', description: 'How many there are, the visitor\'s own among them. Without it the button is a square for its icon.' },
          { name: 'pressed / defaultPressed', type: 'boolean', default: 'false', description: 'Whether it is pressed. With `pressed` that is yours to keep.' },
          { name: 'onPressedChange', type: '(pressed: boolean, details) => void | Promise<unknown>', description: 'Runs with the new state. `details.cancel()` leaves it as it was. A promise that fails takes the press back.' },
          { name: 'onPressError', type: '(error: unknown) => void', description: 'Runs with the reason when that promise fails.' },
          { name: 'label', type: 'string', default: "'Like'", description: 'What it does, for a screen reader. It stays the same when it is pressed.' },
          { name: 'showLabel', type: 'boolean', default: 'false', description: 'Writes the label between the icon and the number.' },
          { name: 'countLabel', type: '(count: number) => string', description: 'What the number is called. Without it, `1,283 likes`.' },
          { name: 'errorLabel', type: 'string', default: "'Not saved'", description: 'What a screen reader hears when a press is taken back.' },
          { name: 'icon', type: 'ReactNode', description: 'An outline of your own in place of the heart.' },
          { name: 'tone', type: "'neutral' | 'blue' | 'green' | 'orange' | 'red' | 'yellow'", default: "'red'", description: 'The colour it fills with.' },
          { name: 'variant', type: "'glass' | 'soft'", default: "'glass'", description: '`soft` stands on a panel or in a list and has no glass of its own.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall; `soft` is 28, 32 or 40.' },
          { name: 'format / locale', type: 'Intl.NumberFormatOptions / string', description: 'How the number is written. From a thousand on it is short, 1.2K, in the page\'s language.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed, and it keeps its state.' },
          { name: 'controller', type: 'ToggleController', description: 'Presses it from anywhere. Made with `createToggleController()`.' },
          { name: 'surface / tint / pull', type: 'GlassSurfaceOptions / string / boolean', description: 'Button\'s own, for the `glass` variant.' },
          { name: 'className', type: 'string', description: 'On the button.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a button with `aria-pressed`: its name stays the same, and a screen reader says whether it is pressed.',
          'The whole number is read, 1,283 likes, also where it is written short.',
          'Enter and Space press it. A press that is taken back is said aloud, and shaken.',
          'With reduced motion the colour fades in; nothing swells, turns or shakes.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'like-button',
    title: 'GlassLikeButton',
    description: 'Like: a heart that fills from its middle when it is pressed, and the number of everybody who did, which turns by one at once and goes back if it cannot be saved. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-like-button.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'like-button', text: 'Like Button: a heart that fills when it is pressed, with the number of everybody who did. A press that cannot be saved is taken back.' },
```
## task
Let people like a post and see how many others did, and undo it if saving fails.
## also
heart button|favorite button|favourite|upvote|star button|bookmark button|helpful button|reaction count
## skill
| Like | A press that joins everybody else's: like, star, save, helpful, with the number | `GlassLikeButton` | `like-button` |
## imports
| `GlassLikeButton` | `glass-like-button` | `count`, `pressed` / `defaultPressed` / `onPressedChange` (a failed promise takes it back), `label`, `showLabel`, `countLabel`, `icon`, `tone`, `variant`, `size` |
## agents
- `glass-like-button.tsx` (like): UI SDK's Toggle on GlassButton or GlassSoftButton, with GlassCounter. `count` holds the visitor's own press; `useCount` remembers how it stood when the count came, so a new count is never counted twice. The fill is `scale` 0 to 1 in 250 ms, the swell `SWELL` of `glass-parts.tsx`, for a press alone. The face gets what it shows by context: GlassButton builds its content anew when it is given something else, and the fill would start over. `glass-pressed.ts` shows a press at once and takes it back when its promise fails; Follow Button stands on it too.
## index
export { GlassLikeButton, type GlassLikeButtonProps, type GlassLikeButtonSize } from './glass-like-button'
## shared
Done on this branch, in a commit of its own that changes no look: `FULL` (the tones of a filled icon) and `SWELL` moved from `glass-rating.tsx` to `glass-parts.tsx`, exported; Rating imports them.
## edges
- The value: on and off, yours, yours that is refused, one 80 ms behind five quick presses, called off, a promise that fails, answers out of order.
- Data: no count, 0, -4, 2.9, not a number, 999 to 1K, nine digits, a German page, a new count while it is pressed.
- In a form: it sends nothing and is none of its fields; Enter in a field still sends.
- Pointer and finger: a press, a tap, seven quick ones, let go outside, off.
- Keyboard: Enter, Space, held down; the focus stays, also when a press is taken back.
- Open and close: nothing opens; in a Dialog, Escape goes to the Dialog.
- Where it stands: by machine in nine places; 320 px; a width of your own.
- Glass and theme: glass and soft, light and dark, with and without WebGL2; sixty in a list with no canvas of their own.
- Motion: caught half way it goes back from where it is; nothing swells for a value from outside; reduced motion fades.
- React and the server: by machine; an icon made in a render that runs 25 times a second moves nothing.
## results
check: PASS. consistent: CONSISTENT. tsc: the known error only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS; five parts broken in turn, each failed its own cases (twelve lines).
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: the number is in the text's colour also when it is pressed; coloured too, it was harder to read on glass.
