---
slug: masked-input
title: Masked Input
name: GlassMaskedInput
file: glass-masked-input.tsx
kind: forms
after: phone-input
sdk: Input
---
## decided
A field for a text of a fixed shape that is yours to say (`@@-###`): what always stands in it comes by itself, and what is still to come stands there, faint. Phone Input, Credit Card Input and the date fields know one thing each; this one knows none and takes any shape.

| Piece | Part |
| --- | --- |
| the field, its glass, its shake | `GlassInputGroup` |
| the input | `GlassInputGroupInput` (UI SDK's Input) |
| before and after the text | `GlassInputGroupText` |
| what is left of the shape | the placeholder's look (`text-current/50`), plain text over the input |
| late and refusing parents | `useAnswers` |
| what a mask is and does | `glass-mask.ts`, no React |

Left open and decided: `#`, `@`, `*` for digit, letter, either. The value is what was written, without the mask's own characters; `literals` gives all of it. A character taken out of the middle leaves its place open (`_`) where moving up would lose others: "AB-12" without its A is "_B-12" and not "B". Written in the middle of a full text, a character takes the place of the next. A key that is not taken is silent, as in Phone Input. OTP Input has a `mask` that means dots; here the word is the component's name, and nobody uses the two on one element. Nothing moves in it. An input method is waited for, as in Phone Input: on an Android keyboard that composes letters, the dashes may come only as a word is finished.
## page
```ts
{
    slug: 'masked-input',
    group: 'components',
    title: 'Masked Input',
    name: 'GlassMaskedInput',
    description: 'A field for a text that always has the same shape: a number plate, a serial number, a tax number. The dashes come by themselves, what is still to come stands there faintly, and a correction in the middle loses nothing.',
    verb: 'Shape',
    signature: 'Say the shape once, `@@-###`. Whatever is written or pasted goes into it.',
    hero: 'glass-masked-input-basic',
    blocks: [
      {
        type: 'when',
        use: ['A text with a fixed shape: a plate, a serial number, a tax or customer number, a postcode.', 'A text that people copy from paper, with or without its dashes.'],
        avoid: [
          'A telephone number: use Phone Input. A payment card: Credit Card Input. A date or a time: Date Picker, Time Picker.',
          'A code that was just sent to somebody: use OTP Input, a cell for each character.',
          'A shape that has exceptions. Take any text and check it afterwards; a field that refuses a right answer is worse than none.',
        ],
      },
      { type: 'install', item: 'masked-input' },
      { type: 'note', text: 'UI SDK\'s Input is the field and brings the form and the Field around it; the kit reads the text into its shape and draws the glass.' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'

<GlassField name="plate">
  <GlassFieldLabel>Number plate</GlassFieldLabel>
  <GlassMaskedInput mask="@@-###-@@" uppercase required className="w-full" />
  <GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError>
  <GlassFieldError match="customError">A plate looks like AB-123-CD.</GlassFieldError>
</GlassField>`,
      },
      {
        type: 'p',
        text: 'In a mask `#` is a digit, `@` a letter and `*` either. Every other character stands there by itself and nobody has to write it. After a backslash one of the three is itself, too. Whoever types what the mask begins with means that: in `20##` the keys `2`, `0` are the mask\'s own, and two more are to come. For 2020 write all four. What you get is what was written, `AB123CD`; with `literals` it is `AB-123-CD`. To show a kept value somewhere else, `maskText(\'@@-###-@@\', plate)` writes it out the same way, also on a server.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-masked-input-kinds', title: 'Four shapes' },
      {
        type: 'p',
        text: 'With several masks the first one that the text fits in is taken, so a short and a long form are one field. Masks that begin differently (`+1 …`, `+44 …`) want `literals`: without it the value does not say which of them was meant. `tokens` adds characters of your own to the mask. A `placeholder` as long as the mask stays behind the text as one writes; without one the open places are shown.',
      },
      { type: 'demo', id: 'glass-masked-input-form', title: 'In a form' },
      {
        type: 'p',
        text: 'A text that has been begun and is not whole holds the form back. An empty one is right unless the field is `required`.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'mask', type: 'string | string[]', description: 'The shape: `#` a digit, `@` a letter, `*` either, everything else as it is. Several, from short to long, where the text may have more than one.' },
          { name: 'tokens', type: '{ [character]: RegExp }', description: 'Characters of your own in the mask, each with what may stand in its place: `{ h: /[0-9a-f]/i }`. A `_` cannot be written: it is a place left open.' },
          { name: 'uppercase', type: 'boolean', default: 'false', description: 'Letters are written as capitals.' },
          { name: 'literals', type: 'boolean', default: 'false', description: '`value`, what you are told and what a form sends have the mask\'s own characters in them.' },
          { name: 'value / defaultValue', type: 'string', description: 'The text, when it is yours to keep, or what the field begins with. It is put into the mask, with or without the mask\'s own characters.' },
          { name: 'onValueChange', type: '(value, { text, complete }) => void', description: 'Called with every change, with the text as it is seen and whether every place is filled. A place left open in the middle is a `_`.' },
          { name: 'placeholder', type: 'string', description: 'What stands in it while it is empty. Default an example of the mask, `AA-000`.' },
          { name: 'incompleteLabel', type: 'string', default: "'This is not complete.'", description: 'What is said of a text that is not whole, where a GlassFieldError has no words of its own.' },
          { name: 'start / end', type: 'ReactNode', description: 'Inside the glass, before and after the text: an icon, a word. Not part of the value.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall, as Input.' },
          { name: 'disabled / readOnly / required', type: 'boolean', default: 'false', description: 'As on a native input.' },
          { name: 'name / form', type: 'string', description: 'The value is sent under this name. A GlassField\'s `name` does it too.' },
          { name: 'shake', type: 'boolean', default: 'true', description: 'Shake from side to side when it fails its check, as Input does.' },
          { name: 'surface / material', type: 'as Input Group', description: 'Which glass the field is made of.' },
          { name: 'className / inputClassName', type: 'string', description: 'On the glass: its width (18rem by default) and its corners. On the native input.' },
          { name: '…', type: 'input props', description: 'Every other native prop goes to the input: `autoComplete`, `aria-label`, `onBlur`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'One native input. A mask of digits alone brings the keyboard of digits on a phone; set `autoComplete` where the browser may know the text (`postal-code`).',
          'The caret stays where you write. Backspace after a dash takes the character before it, Delete before one the character after it.',
          'What is left of the shape is only seen: say the shape in the label or a GlassFieldHint if somebody has to know it before they write.',
          'It reads from the left in every language, and stands at the field\'s start. On a page that runs right to left, and where `inputClassName` moves the text to the middle or the end, what is left of the shape is not shown.',
          'An input method is waited for. A phone\'s keyboard that puts letters together first, as many on Android do, gets the dashes and the capitals once the word is finished; one for digits gets them at once.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'masked-input',
    title: 'GlassMaskedInput',
    description: 'Shape: a field for a text of a fixed shape, a plate or a serial number: dashes that come by themselves, the rest of the shape faint behind the text, several shapes in one field, and corrections in the middle that lose nothing. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-masked-input.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'masked-input', text: 'Masked Input: a field for a text of a fixed shape. The dashes come by themselves, and a correction in the middle loses nothing.' },
```
## task
Add a field for a number plate that writes the dashes by itself and does not send one that is not whole.
## also
mask|input mask|pattern input|formatted input|plate|serial number|tax number|zip code|postcode|iban
## skill
| Shape | A text of a fixed shape: a plate, a serial number, a postcode | `GlassMaskedInput` | `masked-input` |
## imports
| `GlassMaskedInput`, `maskText` | `glass-masked-input` | `mask`, `tokens`, `uppercase`, `literals`, `value` / `defaultValue` / `onValueChange(value, { text, complete })` |
## agents
- `glass-masked-input.tsx` (shape): one GlassInputGroupInput that keeps its own text, as Phone Input's. What the browser changed is found by comparing with the text that was there and with where the caret was before (`stood`, the browser's own `beforeinput`: React's is another event); without it the text is taken for a whole new one, as a browser fills it in. What is left of the shape lies over the input, whose own words are unseen in it: the input is one line tall for that. A place left open is `_` everywhere, in the value too, or a parent that gives the value back would close it.
- `keys` holds what was typed since the field was empty: whoever types `+1 (555`, or `2031` into `20##`, means the mask's own front and not its first places (`readKeys`). Any other edit forgets it.
- `glass-mask.ts`: what a mask is, without React. `takeOut` and `putIn` never lose a character that was not meant; keep that.
## index
export { GlassMaskedInput, maskText, type GlassMaskDetails, type GlassMaskTokens, type GlassMaskedInputProps } from './glass-masked-input'
## shared
`glass-phone-input.tsx`, the effect that says that a number is not whole: `if (!el || el.validationMessage === wrong) return` → `if (!el) return`. The message of a field that is off is always empty, so a number that became whole meanwhile stayed wrong for good. Made in a commit of its own; its case is `WaitsPhone` in this test.
## edges
- The value: refused, 80 ms late while it is written, `null`, `undefined`, a number, untidy, too long, with and without the mask's own characters; a mask that changes and changes back.
- Data: no mask, several, digits of its own (`20##`), prefix, brackets, tokens of yours with a `g`; Arabic and full-width digits, an emoji, accents.
- In a form: required, begun, Enter, reset (no callback), off with its Field, one entry, filled in by the browser.
- Pointer and finger: nothing of its own beside Input Group's.
- Keyboard: Backspace and Delete at every kind of place, a word at once, a selection, written over, pasted into the middle, an input method.
- Open and close: does not apply.
- Where it stands: by machine in nine places and eight looks; longer than its field.
- Glass and theme: Input Group's; wrong on a light and a dark panel.
- Motion: none.
- React and the server: by machine.
## results
- `scenes.cjs main masked-input`: ALL PASS. `edges.cjs main masked-input`: ALL PASS. `shoot.cjs` with the three demos: ALL PASS, 12 of 12, looked at, also beside Phone Input and Input Group.
- `check.cjs`: CHECK PASS. `consistent.cjs main masked`: CONSISTENT. `hooks.sh`: HOOKS PASS. `tsc`: the 2 known errors only.
- The test itself: five faults put in on purpose (no open places, no waiting for a refusal, a fixed character that stops Backspace, no caret from before, no waiting for an input method) were each found, by 9, 3, 2, 1 and 1 cases.
- Repaired after the first judging (90 and 91): the mask's own front typed by hand, a field that was off while its text came, a pasted `_`, a font of one's own on the input, the caret after a refusal, open places that ran together. 23 cases that fail on 08289ef6. After the second (93 and 97): only the front typed and sent as nothing, a Backspace that changed the front, a ground on the input.
- Not tried here: Safari, Firefox, the keyboards of real phones, a screen reader.
