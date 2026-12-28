---
slug: drawing-canvas
title: Drawing Canvas
name: GlassDrawingCanvas
file: glass-drawing-canvas.tsx
kind: forms
after: signature-pad
sdk: Toolbar
---
## decided
Signature Pad takes one name on one line, in one ink. This one is for a sketch and for marks on a picture: three tools, colours, a rubber, steps back and forward, something of the user's under the ink.

| Piece | Part |
| --- | --- |
| the sheet | Input's glass (`INPUT_GLASS`), as Signature Pad and Rich Text Editor |
| the tools | `GlassToolbar` over the sheet, as Rich Text Editor has its own; what does not fit folds |
| colour, thickness | `GlassToolbarMenu` with `GlassMenuRadioGroup` |
| the line | `createPen` and `inkPath` of `glass-signature-ink.ts` |
| the strokes, the rubber, the pictures | `glass-drawing-ink.ts`, new, no React |
| late and refusing parents | `useAnswers` |

- The strokes are paths of an SVG and not a canvas: they are in the server's HTML, sharp at any zoom, printed, and `currentColor` follows the theme by itself. A thousand of them were tried.
- The rubber takes points out of the lines and leaves pieces. Painting over with nothing would keep every line in the data, call an empty sheet full, and need masks in the SVG.
- A drawing keeps the size of the sheet it was begun on, and is shown as large or smaller, never larger, as a signature is. Over something of the user's it goes with that, larger too. The CSS of the `svg` says the same as `zoomOn`, so it is right before a script runs.
- With the keyboard one can really draw, so there is no "Type instead".
- Undo does not run the ink backwards as Signature Pad's does: here it is pressed ten times in a row.
- A second finger, and a hand that rests while a pen draws, make no line.
## page
```ts
{
    slug: 'drawing-canvas',
    group: 'components',
    title: 'Drawing Canvas',
    name: 'GlassDrawingCanvas',
    description: 'A sheet of glass to draw on, with a pen, a marker and a rubber. Put a photograph or a plan under the ink, and one can mark a place on it.',
    verb: 'Draw',
    signature: 'The rubber cuts a line where it touches it, and leaves the rest.',
    hero: 'glass-drawing-canvas-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A sketch that goes with something: a note, an order, a report.',
          'A mark on a picture: where the scratch is, which door, where it drips.',
          'Showing a drawing that was made before, at any size (`readOnly`).',
        ],
        avoid: [
          'A name written by hand: use Signature Pad, which has a line to sign on and a way to type.',
          'Cutting a picture: use Image Cropper.',
          'Boxes, arrows and text that can be moved afterwards: it has lines only.',
        ],
      },
      { type: 'install', item: 'drawing-canvas' },
      {
        type: 'note',
        text: 'The bar of tools, its menus and the Field around it are UI SDK\'s, so Drawing Canvas needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. The ink is Signature Pad\'s: no drawing library is used.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassDrawingCanvas, drawingToPng, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'

// In a form: a PNG in a data URL, under this name.
<GlassDrawingCanvas name="sketch" aria-label="Sketch" />

// Or yours to keep, and to make into a picture when you need one.
const [drawing, setDrawing] = useState<GlassDrawing | null>(null)

<GlassDrawingCanvas value={drawing} onValueChange={setDrawing} />
<button onClick={() => send(drawingToPng(drawing))}>Send</button>`,
      },
      {
        type: 'p',
        text: 'Draw with a finger, a pen or a mouse. The line is Signature Pad\'s: thick where the hand is slow and thin where it is quick, and a pen that knows its pressure adds that. The marker is broad and even, and what lies under it shows through. Undo takes one step back at a time, also from Clear. ⌘ or Ctrl with Z does the same, and with Shift it goes forward again.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-drawing-canvas-over', title: 'Over a plan, in a form' },
      {
        type: 'p',
        text: 'What stands in it lies under the ink and gives the sheet its height: a photograph, a plan, a map. The ink goes with it when the window changes, and has the same colours on a light page and on a dark one, for the picture is the same too. In a Field it has a label and errors, as every field has. The form gets the ink alone, on nothing: lay it over your picture, both have the same shape. With one colour there is no menu for it.',
      },
      { type: 'demo', id: 'glass-drawing-canvas-kept', title: 'Kept, and shown again' },
      {
        type: 'p',
        text: 'The value is plain data: the size of the sheet it was drawn on, and the strokes with their points and colours. A sheet of another size shows all of it, smaller where it has to be. `drawingToSvg` stays sharp at any size and works on a server too, `drawingToPng` is made in the browser. What was drawn in the page\'s ink, `currentColor`, is black in both, unless you give another `ink`.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value / defaultValue / onValueChange', type: 'GlassDrawing | null', default: 'null', description: 'The drawing: `{ width, height, strokes }`. You are told after each line, each time the rubber is lifted, and after Undo, Redo and Clear. Another drawing from you begins with no steps back.' },
          { name: 'brush / defaultBrush / onBrushChange', type: '{ tool, color, thickness }', default: 'a pen of 4 px', description: 'What one draws with: `pen`, `marker` or `eraser`, any CSS colour, and how wide the pen is in px. The marker is four times as wide, the rubber five. Give all of it or a part.' },
          { name: 'colors', type: '(string | { value, label })[]', default: 'ink, red, orange, green, blue', description: 'The colours there are; over something of yours the default is red, orange, green, blue, black and white. A name makes it something a screen reader can say. `currentColor` is the page\'s own ink, dark on a light page and light on a dark one, and black over something of yours.' },
          { name: 'children', type: 'ReactNode', description: 'What lies under the ink. It is not in the pictures, and cannot be pressed.' },
          { name: 'toolbar', type: 'boolean', default: 'true', description: 'Whether the tools stand over the sheet. Without them, choose with `brush`.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The tools\' size: 32, 40 or 48 px.' },
          { name: 'name', type: 'string', description: 'The form gets it under this name, as a PNG in a data URL. By default the name of the Field around it.' },
          { name: 'form', type: 'string', description: 'The id of a form elsewhere on the page.' },
          { name: 'required', type: 'boolean', default: 'false', description: 'The form is not sent without a drawing.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Nothing can be done with it, and it is not sent.' },
          { name: 'readOnly', type: 'boolean', default: 'false', description: 'It is shown and not changed: no tools.' },
          { name: 'locale', type: 'string', description: 'The language of its numbers. Without it, the page\'s.' },
          { name: 'surface', type: '\'hybrid\' | \'liquid\' | \'frosted\'', default: '\'hybrid\'', description: 'Which glass the sheet and the tools are.' },
          { name: 'labels', type: 'Partial<GlassDrawingCanvasLabels>', description: 'Its own words in your language: `canvas`, `sheet`, `keys`, `hint`, `empty`, `lines`, `down`, `up`, `tools`, `pen`, `marker`, `eraser`, `color`, `thickness`, `fine`, `medium`, `broad`, `undo`, `redo`, `clear`, `more`.' },
          { name: 'className', type: 'string', description: 'On all of it: its width (as wide as its place), its height with the tools (`h-*`; the sheet alone is 18rem).' },
          { name: 'drawingToPng', type: '(drawing, { scale, ink, background }?) => string', default: '2, #000000, —', description: 'A PNG in a data URL, as large as the sheet times `scale`; an empty text without a drawing. In the browser only.' },
          { name: 'drawingToSvg', type: '(drawing, { ink, background }?) => string', default: '#000000, —', description: 'The same as an SVG. On a server too.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The sheet is one stop for Tab. The arrow keys move the pen by 8 px, with Shift by 40, and a ring shows where it is. Space or Enter puts it down and lifts it, Escape takes the line back.',
          'A screen reader hears how to do that, whether the pen is down, and how many lines there are.',
          'The bar of tools is one stop too; its arrow keys go from tool to tool, and the names of the colours and the thicknesses are said.',
          'What was drawn cannot be read out. Where it matters, ask for a word or two beside it.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'drawing-canvas', title: 'GlassDrawingCanvas', description: 'Draw: a sheet with a pen, a marker and a rubber, also over a picture of yours.', entries: [liquid('glass-drawing-canvas.tsx')], dependencies: ['@ui-sdk/core', '@ui-sdk/react'] },
```
## change
```ts
{ kind: 'new', page: 'drawing-canvas', text: 'Drawing Canvas: a sheet with a pen, a marker and a rubber that cuts what it touches. Put a photograph or a plan under the ink to mark a place on it.' },
```
## task
Let people mark the damage on a photo of their car, and send the marks with the claim form.
## also
sketch|sketchpad|paint|whiteboard|annotate|annotation|freehand|draw on image|doodle|ink
## skill
| Draw | A sketch, or marks on a picture | `GlassDrawingCanvas` | `drawing-canvas` |
## imports
| `GlassDrawingCanvas` | `glass-drawing-canvas` | `value` / `defaultValue` / `onValueChange`, `brush`, `colors`, `children`, `toolbar`; `drawingToPng`, `drawingToSvg` |
## agents
- `glass-drawing-canvas.tsx` (draw): Input's glass with Signature Pad's line, under a GlassToolbar. The strokes are paths of an SVG, so that they are in the server's HTML and `currentColor` follows the glass; the line under the hand is one path more, written past React. A drawing keeps the size it was begun on: `zoomOn` and the `max-width` and `max-height` of the `svg` must say the same, and `release` lets it grow only as far as the ink. `useAnswers` lets lines be drawn before a late parent has answered; whether a parent gave back what it was told is `sameDrawing`, so one that copies keeps its steps back. What a form reads is an input out of sight, as Signature Pad's text area.
- `glass-drawing-ink.ts` (not a component): the strokes, `rub` and the pictures. A stroke that was not touched must come out as the same object: its path is kept by it. `fine` keeps a line from being measured again at every step of the rubber, which would smooth it away.
## index
export { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing, type GlassDrawingBrush, type GlassDrawingCanvasLabels, type GlassDrawingCanvasProps, type GlassDrawingColor, type GlassDrawingExport, type GlassDrawingStroke, type GlassDrawingTool } from './glass-drawing-canvas'
## shared
`glass-signature-ink.ts`: `function along(` → `export function along(`, for the rubber, which looks for a line along its curve. A commit of its own.
## edges
- The value: refused, 80 ms late with four lines and three steps back in a row, a parent that gives back copies, `null`, `undefined`, another drawing from outside; told once a line. A drawing with a hostile text for a colour does no harm in the SVG.
- Data: none, a thousand lines, long German words, one colour and none, a colour and a thickness that are in no list.
- In a form: under a Field's name, required and missing, reset without a word to the page, off with its fieldset, Enter does not send, the label leads to the sheet, what the form hears.
- Pointer and finger: let go outside, a dot, the right button, two fingers, a cancelled one, a pen over a resting hand, the far end of a pen, Escape, `disabled` in the middle.
- Keyboard: a line drawn, taken back, left; the edges of the sheet; Escape in a dialog; Ctrl+Z on the bar and on the sheet, Ctrl+Shift+Z, Ctrl+Y.
- Open and close: its menus are GlassToolbar's.
- Where it stands: by machine; shown smaller, larger, grown with what lies under it; a height of the user's.
- Glass and theme: light, dark, no WebGL2, by machine and looked at.
- Motion: none of its own but the hint that fades.
- React and the server: by machine; the strokes are in the server's HTML.
## results
- `scenes.cjs main drawing-canvas`: ALL PASS. `edges.cjs main drawing-canvas`: ALL PASS. `shoot.cjs` with the three demos: ALL PASS, 12 of 12, looked at.
- `check.cjs`: CHECK PASS. `consistent.cjs main drawing`: CONSISTENT. `hooks.sh main`: HOOKS PASS. `tsc`: the 2 known errors only.
- The test itself: twelve faults put in on purpose were each found.
- Repaired after the first judging (93): over a plan the ink was white on a dark page and black in the picture.
- Not tried here: Safari, Firefox, a real phone, a real pen, a screen reader.
