---
slug: back-to-top
title: Back to Top
name: GlassBackToTop
file: glass-back-to-top.tsx
kind: buttons
after: floating-action-button
sdk: Button
---
## decided
Floating Action Button is always there and does what the page is for. This one comes only when it is of use, and knows by itself what scrolls.

| Piece | Part |
| --- | --- |
| the button | GlassButton, with `slack` for a page that goes by under it |
| its place | GlassFloatingActionButton's (`floats`), so `position` and `className` mean the same |
| the ring | GlassProgressCircle, `sm` |
| how it comes and goes | the way to the newest in Message Scroller: up from 92% on Dialog's spring |

Left open and decided: it is 48 px, smaller than the page's main action. It comes at 400 px, about half a window. The way up is the browser's own, so a wheel or a finger stops it. The focus goes to the top with it, or it would be lost with the button. `onClick` with `preventDefault()` leaves the way to you (a list that draws only what is seen). It takes the outermost thing that goes by under it, so a table that scrolls by itself is not taken for the page. While it is not there it is not in the page, but for an empty place. The demos stand on a flat page, not in a panel: it is glass, and would lie on glass there.
## page
```ts
{
    slug: 'back-to-top',
    group: 'components',
    title: 'Back to Top',
    name: 'GlassBackToTop',
    description: 'A round button of glass that comes up once you are some way down a long page, and takes you back to its top. With a ring round the arrow it says how much has been read.',
    verb: 'Return',
    signature: 'Scroll down: the button comes up out of the corner. Press it, and the page glides back to its beginning.',
    hero: 'glass-back-to-top-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Long pages one reads down: an article, a log, a list of results.',
          'Pages on a phone whose bar does not stay in sight.',
          'Where it helps to see how much is left, with `showProgress`.',
        ],
        avoid: [
          'The main action of a page, such as Write: use Floating Action Button.',
          'A long page with parts one goes to: use Table of Contents.',
          'Pages of two windows or less: there is nothing to save.',
        ],
      },
      { type: 'install', item: 'back-to-top' },
      {
        type: 'note',
        text: 'It is Button inside, which is built on UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'layout.tsx',
        code: `import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'

<main>…</main>
<GlassBackToTop />`,
      },
      {
        type: 'p',
        text: 'Put it once, anywhere on the page. It finds what scrolls by itself: the page, or the box it lies over. In a frame of your own that is `relative`, beside the box that scrolls, give it `className="absolute"`. Beside a Floating Action Button, lift it with `bottom-24`.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-back-to-top-progress', title: 'With progress and words' },
      {
        type: 'p',
        text: '`showProgress` puts a ring round the arrow that fills on the way down. `extended` writes the label beside it, and `position` puts it in the middle or at the other side.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'label', type: 'string', default: "'Back to top'", description: 'Its name, and what it shows when `extended`.' },
          { name: 'extended', type: 'boolean', default: 'false', description: 'Shows the label beside the icon.' },
          { name: 'after', type: 'number', default: '400', description: 'How far down one is before it comes, in px.' },
          { name: 'showProgress', type: 'boolean', default: 'false', description: 'A ring round the icon that fills on the way down.' },
          { name: 'icon', type: 'ReactNode', description: 'An icon in place of the arrow.' },
          { name: 'size', type: "'md' | 'lg'", default: "'lg'", description: '40 or 48 px.' },
          { name: 'position', type: "'bottom-start' | 'bottom-center' | 'bottom-end'", default: "'bottom-end'", description: 'Where it stands along the bottom edge.' },
          { name: 'onClick', type: '(event) => void', description: 'Runs on a press. `event.preventDefault()` leaves the way up to you.' },
          { name: 'surface / tint / pull', type: 'GlassSurfaceOptions / number / boolean', description: 'As on Button.' },
          { name: 'className', type: 'string', description: 'On its place: `bottom-24`, `absolute`, `z-50`.' },
          { name: 'buttonClassName', type: 'string', description: 'On the glass: with Button\'s `material="tinted"`, its colour.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a button with a name, also when it shows an arrow alone. The ring is not read.',
          'The focus goes to the top with the page, so Tab begins at the first link there.',
          'While it is not of use it is not in the page, and Tab does not stop at it.',
          'With reduced motion the page jumps to its top and the button only fades.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'back-to-top',
    title: 'GlassBackToTop',
    description: 'Return: a round button of glass that comes up once you are some way down a long page and takes you back to its top, with a ring that says how much has been read. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-back-to-top.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'back-to-top', text: 'Back to Top: a button that comes up once you are down a long page, with a ring for how much has been read.' },
```
## task
Add a button that appears when someone scrolls down my article and takes them back to the top.
## also
scroll to top|go to top|jump to top|return to top|up button
## skill
| Return | The way back up a long page | `GlassBackToTop` | `back-to-top` |
## imports
| `GlassBackToTop` | `glass-back-to-top` | `after`, `showProgress`, `extended`, `label`, `position`, `size`, `className` (its place), `buttonClassName` |
## agents
- `glass-back-to-top.tsx` (return): GlassButton in GlassFloatingActionButton's place. It hears every scroll of the page and takes the outermost box that goes by under it (`boxOf`); do not have it told by a prop. The root is always there, empty, since its place is what is compared. The focus goes to what was scrolled, by a tab index that goes again with the focus. The way up is the browser's `scrollTo`.
## index
export { GlassBackToTop, type GlassBackToTopProps } from './glass-back-to-top'
## shared
Done on this branch, in a commit of its own that changes no look: `glass-floating-action-button.tsx` exports `floats` (its classes for the place, moved out of the component as they were) and `SLACK`.
## edges
- The value: 400 px and one more; `after` 0 on a page that does not scroll; there from the start on a page that is down already; turned round as it goes.
- Data: a page that becomes short and long again; Georgian and German words.
- In a form: it is `type="button"`.
- Pointer and finger: a press, a tap, a wheel that stops the way up, called off.
- Keyboard: Enter and Space; Tab goes on from the top; nothing is left on the page.
- Open and close: gone with its page.
- Where it stands: the page, an app whose page is a box, a frame, a list on the page under the button, a sidebar beside it; lifted; three positions, also right to left; 320 px; by machine in nine places.
- Glass and theme: clear and tinted, light and dark, with and without WebGL2.
- Motion: it glides one way; reduced motion jumps and fades.
- React and the server: by machine; a parent that draws itself again 25 times a second.
## results
check: CHECK PASS. consistent: CONSISTENT. tsc: the known error only. hooks: HOOKS PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS; three parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: a box that is scrolled by a script before the button is on the page is looked for once, in the frame the button stands in; elsewhere the button comes with the first scroll.
