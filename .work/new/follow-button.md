---
slug: follow-button
title: Follow Button
name: GlassFollowButton
file: glass-follow-button.tsx
kind: buttons
after: like-button
sdk: Toggle
---
## decided
A press that is asked for in blue and is quiet once it is done, the other way round from Toggle, whose blue says that something is on. It says in words what is and, to whoever comes back to it, what a press does now.

| Piece | Part |
| --- | --- |
| the state, the keys, ARIA | UI SDK's Toggle |
| the button | GlassButton, or GlassSoftButton with `variant="soft"` |
| the blue and how it runs out | GlassToggle's flood, turned round |
| the words and icons that change | GlassSwap, Glyph |
| the press that is taken back | `glass-pressed.ts`, Like Button's |

Left open and decided: its name stays `Follow` and `aria-pressed` says the rest, as Toggle's does. Unfollow shows for a mouse or the keyboard's focus that has come anew, never right after the press, and never for a finger. Requested is not a state of its own: it is `pressedLabel`. The room for the three words is there from the start. The number of followers is not in it: that stands beside it, and a number in the button is Like Button's. No question is asked before unfollowing: `details.cancel()` and an Alert Dialog of yours do that.
## page
```ts
{
    slug: 'follow-button',
    group: 'components',
    title: 'Follow Button',
    name: 'GlassFollowButton',
    description: 'Follow in blue glass. Pressed, the blue runs out and clear glass is left that says Following; come back to it, and it says Unfollow in red. It keeps its width, and goes back by itself if the press cannot be saved.',
    verb: 'Subscribe',
    signature: 'Press Follow: the blue runs out to the point of the press, and clear glass is left that says Following.',
    hero: 'glass-follow-button-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Following a person, a team or a topic.',
          'Join and Leave, Subscribe and Unsubscribe, Connect and Remove, with words of your own.',
          'Lists of people, with `variant="soft"`.',
        ],
        avoid: [
          'A like, a star or a bookmark with a number: use Like Button.',
          'A setting that is on or off: use Toggle, or Switch in a form.',
          'One press that is done and over, such as Send: use Action Button.',
        ],
      },
      { type: 'install', item: 'follow-button' },
      {
        type: 'note',
        text: 'Its behaviour is UI SDK\'s Toggle, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'

<GlassFollowButton
  aria-label={\`Follow \${person.name}\`}
  defaultPressed={person.followed}
  onPressedChange={(followed) => saveFollow(person.id, followed)}
/>`,
      },
      {
        type: 'p',
        text: 'The press is shown at once. Return a promise from `onPressedChange`, and if it fails the button goes back and shakes. Under the mouse it says Unfollow only once you have left it and come back, so a press is not answered with its opposite.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-follow-button-people', title: 'In a list' },
      {
        type: 'p',
        text: 'On a panel or a card, and in long lists, use `variant="soft"`: it has no glass of its own. Give each one an `aria-label` that says whom. For somebody who lets people in one by one, `pressedLabel` is Requested. The last one here cannot be saved, so its press is taken back.',
      },
      { type: 'demo', id: 'glass-follow-button-words', title: 'Words, icons and tones' },
      {
        type: 'p',
        text: '`label`, `pressedLabel` and `undoLabel` are the three words, and the button is as wide as the longest from the start. `icon={null}` leaves the icons out; `tone` is the glass it has before it is pressed.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'pressed / defaultPressed', type: 'boolean', default: 'false', description: 'Whether it is followed. With `pressed` that is yours to keep.' },
          { name: 'onPressedChange', type: '(pressed: boolean, details) => void | Promise<unknown>', description: 'Runs with the new state. `details.cancel()` leaves it as it was. A promise that fails takes the press back.' },
          { name: 'onPressError', type: '(error: unknown) => void', description: 'Runs with the reason when that promise fails.' },
          { name: 'label', type: 'string', default: "'Follow'", description: 'What it says before, and its name for a screen reader.' },
          { name: 'pressedLabel', type: 'string', default: "'Following'", description: 'What it says once pressed.' },
          { name: 'undoLabel', type: 'string', default: "'Unfollow'", description: 'What it says then under the mouse or the keyboard\'s focus, in red.' },
          { name: 'aria-label', type: 'string', description: 'A fuller name, such as Follow Ana Beridze. Begin it with the label.' },
          { name: 'errorLabel', type: 'string', default: "'Not saved'", description: 'What a screen reader hears when a press is taken back.' },
          { name: 'icon / pressedIcon', type: 'ReactNode', description: 'A plus and a check. `icon={null}` leaves both out.' },
          { name: 'iconOnly', type: 'boolean', default: 'false', description: 'The icon alone, in a circle.' },
          { name: 'tone', type: "'blue' | 'neutral' | 'green' | 'orange' | 'red'", default: "'blue'", description: 'The glass it is before it is pressed.' },
          { name: 'variant', type: "'glass' | 'soft'", default: "'glass'", description: '`soft` stands on a panel or in a list and has no glass of its own.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall; `soft` is 28, 32 or 40.' },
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
          'Enter and Space press it. Coming to it by key shows Unfollow, as the mouse does.',
          'A finger sees Following: there is nothing it would have to hover for.',
          'A press that is taken back is said aloud, and shaken.',
          'With reduced motion the blue fades, and nothing shakes.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'follow-button',
    title: 'GlassFollowButton',
    description: 'Subscribe: Follow in blue glass that runs out when it is pressed and leaves clear glass that says Following, and Unfollow in red to whoever comes back to it. It goes back by itself if the press cannot be saved. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-follow-button.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'follow-button', text: 'Follow Button: blue glass that runs out when it is pressed and says Following, then Unfollow when you come back to it.' },
```
## task
Add a follow button to each person in my list, and undo it if the request fails.
## also
subscribe button|join button|connect button|unfollow|following|add friend
## skill
| Subscribe | Following a person, a team or a topic; join and leave, subscribe and unsubscribe | `GlassFollowButton` | `follow-button` |
## imports
| `GlassFollowButton` | `glass-follow-button` | `pressed` / `defaultPressed` / `onPressedChange` (a failed promise takes it back), `label`, `pressedLabel`, `undoLabel`, `aria-label`, `icon`, `iconOnly`, `tone`, `variant`, `size` |
## agents
- `glass-follow-button.tsx` (subscribe): UI SDK's Toggle on GlassButton or GlassSoftButton with GlassToggle's `Flood` turned round: it is there while the button is NOT pressed. `near` is set when a mouse or the keyboard comes, and a press ends it, so Following is not covered by Unfollow at once. The word lies over unseen copies of all three: letters that come in one by one are a hair wider than the word, and must not widen the button. The press that is taken back is `glass-pressed.ts`, Like Button's too.
## index
export { GlassFollowButton, type GlassFollowButtonProps, type GlassFollowButtonSize } from './glass-follow-button'
## shared
Done on this branch, in a commit of its own that changes no look: `glass-toggle.tsx` exports `Flood` and its context `Pressed`.
## edges
- The value: on and off, yours, yours that is refused, one 80 ms behind five quick presses, called off, a promise that fails.
- Data: words of your own, long and Georgian ones, no icons, an icon alone.
- In a form: it sends nothing and is none of its fields; Enter in a field still sends.
- Pointer and finger: a press, seven quick ones, let go outside, off; a finger never sees Unfollow.
- Keyboard: Enter, Space; Following after the press, Unfollow when one comes back; the focus stays.
- Open and close: nothing opens; in a Dialog, Escape goes to the Dialog.
- Where it stands: by machine in nine places; 320 px; a width of your own.
- Glass and theme: glass and soft, five tones, light and dark, with and without WebGL2; sixty in a list with no canvas of their own.
- Motion: caught half way it goes on from where it is; what stands beside it never moves; reduced motion fades.
- React and the server: by machine; icons made in a render that runs 25 times a second move nothing; glass turned to soft while it is open.
## results
check: PASS. consistent: CONSISTENT. tsc: the known error only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS; parts broken on purpose fail their own cases.
Unfollow in red, as drawn with WebGL2: #c10007 on the light glass, #ffa2a2 on the dark, by the glass's own tone.
`edges.cjs` now lets a flood be, where the first glass under it is not shown: GlassToggle that is pressed failed there too.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: after a press the keyboard's user sees Following until they come back, though Enter would unfollow; the state is read aloud.
