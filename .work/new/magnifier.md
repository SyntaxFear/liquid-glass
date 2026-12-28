---
slug: magnifier
title: Magnifier
name: GlassMagnifier
file: glass-magnifier.tsx
kind: content
after: compare-slider
sdk: none
---
## decided
Compare Slider's lens, let off its line: it shows what is under it larger. It lies in the same frame, and stands in the same kind.

| Piece | Part |
| --- | --- |
| the frame, and how a picture fills it | Compare Slider's |
| the lens | a view of the engine, Compare Slider's glass, shadow, colours and line of light; flat in the middle, so that small print stays straight, and bent at the rim |
| what is in it | `drawDom`, painted at the larger size, so a large file is sharp |
| the springs | the engine's `press` to come and go, `drag` after the keys, `slide` back to where it rests |
| without WebGL2 | the kit's `data-glass-fallback`: a round window on a copy of what is under it |

Glass: the lens alone. Reduced motion: its opacity, and it is where it goes at once.
Open, and decided: a mouse has only to point, for nothing is lost by it. A finger covers what it points at, so the lens stands above it, and beside it at the top. A finger that goes up or down at once is the page's; one that rests 0.2 s, or goes to the side, has the lens and may then go anywhere. A tap and Enter put it down, so that it can be used with one press and by the keys. Escape first takes a lens that was put there and then closes the dialog; one that only follows a mouse keeps no dialog open. The pointer is not drawn while the lens is on it: its middle is the place. It holds no value and sends nothing in a form.
## page
```ts
{
    slug: 'magnifier',
    group: 'components',
    title: 'Magnifier',
    name: 'GlassMagnifier',
    description: 'A round lens of clear glass over a picture, that shows what is under it larger.',
    verb: 'Magnify',
    signature: 'The glass comes down clear and magnifies as it lands.',
    hero: 'glass-magnifier-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A picture with more in it than its place can show: a map, a fabric, a painting.',
          'Small print that has to stay small.',
          'When the whole has to stay in sight while a part is looked at.',
        ],
        avoid: [
          'One picture, as large as the window: use Lightbox.',
          'Two versions of one picture: use Compare Slider.',
          'Text that everybody has to read: make it larger.',
        ],
      },
      { type: 'install', item: 'magnifier' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'

<GlassMagnifier className="aspect-[3/2]">
  <img src="/map.jpg" alt="The old town, seen from above" />
</GlassMagnifier>`,
      },
      {
        type: 'p',
        text: 'Point at it and the lens is there. A finger that rests on it, or goes to the side, brings the lens above itself. A tap puts it down, and another takes it away. The lens draws the picture from its file, so a file larger than its place is sharp in it. If you want to keep the page light, give the larger one as `detail`: it is fetched when the lens first comes.',
      },
      {
        type: 'note',
        text: 'A picture from another address has to allow that it is read (CORS) to be seen through glass. One that does not is shown larger in a plain round window. A `detail` from another address has to allow it too, or the lens shows the first picture.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-magnifier-print', title: 'Small print' },
      {
        type: 'p',
        text: 'What is in it can be text, a table or a drawing, as long as it is only looked at: links and buttons in it take no press. `rest` is where the lens lies while nobody uses it.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'ReactNode', required: true, description: 'A picture, or anything else that is only looked at.' },
          { name: 'zoom', type: 'number', default: '2', description: 'How many times larger, from 1 to 8.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The lens: 96, 144 or 200 px across, and never more than most of the picture.' },
          { name: 'rest', type: '{ x: number; y: number }', description: 'Where the lens lies while nobody uses it, in hundredths from the left and from the top. Without it there is no lens until it is wanted.' },
          { name: 'detail', type: 'string', description: 'The address of a larger picture of the same shape, for the lens alone.' },
          { name: 'live', type: 'boolean', default: 'false', description: 'What moves under the lens moves in it too: for a video. It is then drawn on every frame.' },
          { name: 'label', type: 'string', default: "'Magnify'", description: 'What a screen reader calls the button that brings the lens.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'No lens comes. A disabled fieldset does the same.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its shape (`aspect-video`, `h-80`) and its corners (`rounded-3xl` by default).' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the whole of it: `id`, `ref`, `style`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The picture keeps its `alt`. Over it is one button, `aria-pressed` while the lens is put down.',
          'With the keyboard Enter or Space puts the lens down, the arrows move it, with Shift four times as far, and Escape takes it away.',
          'A finger up or down scrolls the page. Held first, it moves the lens every way.',
          'With reduced motion the lens fades in and out and does not glide. Without WebGL2 it is a round window with a plain rim.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'magnifier', title: 'GlassMagnifier', description: 'Magnify: a round lens of clear glass over a picture or small print, that shows what is under it larger.', entries: [liquid('glass-magnifier.tsx')] },
```
## change
```ts
{ kind: 'new', page: 'magnifier', text: 'Magnifier: a round lens of clear glass over a picture or small print, that shows what is under it larger. For a mouse, a finger and the keys.' },
```
## task
Let people look closer at a photo of fabric without leaving the page.
## also
magnifying glass|loupe|image zoom|zoom lens|product zoom|hover zoom
## skill
| Magnify | a part of a picture, larger, under a lens | `GlassMagnifier` | `magnifier` |
## imports
| `GlassMagnifier` | `glass-magnifier` | `children`, `zoom`, `size`, `rest`, `detail`, `live`, `label`, `disabled` |
## agents
- `glass-magnifier.tsx` (magnify): hand-written; one button over the whole picture, and the lens is a view of the engine that paints with `drawDom` at the larger scale (never the shader's `zoom`, which would pull a small picture up). `place()` parts where the lens is from what it shows: the same for a mouse and the keys, apart for a finger (`standOff`). `caught` is when it has come up with the hand and is on it with no spring. `use` says who has it: `over` (a pointer), `finger`, `put` (a tap or a key). A finger has it after `HOLD` or by going sideways, and only then is `touchmove` stopped. Over a picture that may not be read (CORS), and without WebGL2, `mirror()` shows a copy of the DOM in `data-glass-fallback`, inert and without ids.
## index
export { GlassMagnifier, type GlassMagnifierProps } from './glass-magnifier'
## shared
none.
## edges
- The value: it has none. A zoom of 0, NaN, 100, 0.2 and -3; a `rest` of NaN and 900; both changed while the lens is there.
- Data: nothing in it, words alone, a picture that does not come, another picture while the lens is there, a `detail` that does not come, a picture from another address that may be read and one that may not.
- In a form: does not apply, it sends nothing. A fieldset turns it off.
- Pointer and finger: a click changes nothing, into the corner, out and back; a rest, sideways, a swipe that scrolls, a second finger, up to the top, let go, a tap, a tap again, a tap beside it.
- Keyboard: Enter, Space, arrows, Shift, Control left alone, the edge, Escape, Tab on; a ring for keys only.
- Open and close: in a Dialog Escape is first for a lens that was put there.
- Where it stands: the nine places and eight looks of `edges.cjs`; a picture smaller than the lens; the page made narrower.
- Glass and theme: light, dark, plain, on cards over four colours.
- Right to left: a picture is not turned round, right is right.
- Motion: reduced motion at once.
- React and the server: twenty times on and off, server against browser, ref, id, style, class, data and handlers of the user's.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for the two known. scenes: ALL PASS. edges: ALL PASS (Basic, Many, Empty). shoot: ALL PASS for the two demos, pictures looked at in both themes, on a phone and on cards over four colours.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, a video under the lens, smoothness on a real screen.
