---
slug: number-keypad
title: Number Keypad
name: GlassNumberKeypad
file: glass-number-keypad.tsx
kind: forms
after: otp-input
sdk: Field
---
## decided
Ten digits as keys for a thumb: a PIN, an amount, a telephone number. Number Input is a field one types in, OTP Input a row of cells; this one brings the keys themselves, and shows nothing of what is written: that stands where the page has it.

| Piece | Part |
| --- | --- |
| the pane | `GlassPanel` |
| a key | `softButton`: `quiet` for what writes, `bare` for the point, the plus and delete |
| its height | GlassButton's 40, 48, 64 |
| its figures at 64 px | GlassOtpInput's large ones, 26 px |
| delete | `Glyph name="backspace"` (new, see shared) |
| one tab stop | `useRoving` |
| late and refusing parents | `useAnswers` |
| how keys are pressed | `glass-keys.tsx`, new: for Virtual Keyboard and Calculator too |

One pane and no glass on the keys: a list has one host. The pane's corners run round those of the keys. Keys answer as the finger is lifted and each finger by itself, because two thumbs overlap and the browser sends no click then. Delete runs while it is held, 400 ms and then every 60, as UI SDK's repeat does. What a key cannot do now is faint and keeps the focus: at `maxLength` that is every digit. The digits stand from the left in every language, are written as the page's language writes them, and what one gets is 0 to 9 and a point. An amount is told as it is written (`12.`), and sent without a last point. No voice says what is written: in a PIN that would be wrong. Show an amount in an `<output>`, which is read out.
## page
```ts
{
    slug: 'number-keypad',
    group: 'components',
    title: 'Number Keypad',
    name: 'GlassNumberKeypad',
    description: 'The ten digits as keys for a thumb: a PIN, an amount, a telephone number. Two thumbs may overlap and no digit is lost, held delete runs back, and a real keyboard writes too.',
    verb: 'Tap',
    signature: 'Large keys, one pane. What is written stands where you put it.',
    hero: 'glass-number-keypad-basic',
    blocks: [
      {
        type: 'when',
        use: ['A PIN, an amount or a number on a phone, a till or a terminal, where the keys are the page.', 'A place where the phone\'s own keyboard should not come up and cover half of it.'],
        avoid: [
          'A number in a form among other fields: use Number Input, which brings the phone\'s own digits.',
          'A code out of a message: use OTP Input alone, which the phone fills in by itself.',
          'Sums: use Calculator.',
        ],
      },
      { type: 'install', item: 'number-keypad' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const [pin, setPin] = useState('')

<GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} />
<GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} />`,
      },
      {
        type: 'p',
        text: 'The pad writes a text and shows none of it. Share the text with an OTP Input, or write it large in an `<output>`, which a screen reader reads out as it changes.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-number-keypad-amount', title: 'An amount' },
      {
        type: 'p',
        text: '`type="decimal"` has a key for the decimal point, written as the page\'s language writes it, and takes `places` digits after it. `maxLength` is then how many go before it. You are told the text as it stands, so `12.` is possible while somebody writes; `Number(value)` reads it, and a form gets `12`.',
      },
      { type: 'demo', id: 'glass-number-keypad-phone', title: 'A telephone number' },
      {
        type: 'p',
        text: '`type="phone"` has a plus, which only goes in front, and `letters` writes the letters of a telephone under the digits. A pad for digits alone has an empty place at the bottom left: `corner` puts something of yours there, a way out or a sign-in without the PIN.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value / defaultValue', type: 'string', description: 'What is written, when it is yours to keep, or at first: 0 to 9, a point, a plus.' },
          { name: 'onValueChange', type: '(value: string) => void', description: 'Runs with every key that wrote or deleted something.' },
          { name: 'type', type: "'digits' | 'decimal' | 'phone'", default: "'digits'", description: 'Digits alone, where a zero in front stays; an amount with a point; a number with a plus in front.' },
          { name: 'maxLength', type: 'number', description: 'So many digits may be written; in an amount, before the point. The digits are faint once they are.' },
          { name: 'places', type: 'number', default: '2', description: 'In an amount: so many after the point. With 0 there is no key for it.' },
          { name: 'onComplete', type: '(value: string) => void', description: 'Runs as the last of `maxLength` digits is pressed. Not for an amount.' },
          { name: 'letters', type: 'boolean', default: 'false', description: 'The letters of a telephone under the digits.' },
          { name: 'corner', type: 'ReactNode', description: 'Something of yours at the bottom left of a pad for digits, such as a bare GlassSoftButton.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Keys of 40, 48 or 64 px. With a height of yours (`h-96`) they share it: let each row have 40 px at least, 64 with `letters` at `lg`.' },
          { name: 'locale', type: 'string', description: 'The language of the digits and the point. Without it, the page\'s.' },
          { name: 'name, form, required', type: 'string, string, boolean', description: 'In a form it is a control of its own. A GlassField brings its name, label and errors.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Nothing can be pressed, and nothing is sent. Afterwards the focus is where it was.' },
          { name: 'labels', type: '{ pad, delete, decimal, plus }', description: 'The pad\'s own words, for a screen reader.' },
          { name: 'className', type: 'string', description: 'On the pane: its width (`w-full`), its height, its corners.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the pane.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A group of buttons with one tab stop. The arrow keys go from key to key, Enter and Space press one, Home and End go to the first and the last.',
          'With the focus on it a real keyboard writes: digits, the point or the comma, the plus, Backspace. Whoever is writing in a field beside it stays in that field as they press the keys.',
          'The pad does not say what is written, which would be wrong for a PIN. An `<output>` with the amount does.',
          'A key that can do nothing now says so and keeps the focus.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'number-keypad', title: 'GlassNumberKeypad', description: 'Tap: the ten digits as large keys for a PIN, an amount or a telephone number, for two thumbs and a real keyboard.', entries: [liquid('glass-number-keypad.tsx')], dependencies: ['@ui-sdk/core', '@ui-sdk/react'] },
```
## change
```ts
{ kind: 'new', page: 'number-keypad', text: 'Number Keypad: large keys for a PIN, an amount or a telephone number. Two thumbs may overlap, and held delete runs back.' },
```
## task
Add a screen that asks for an amount with large number keys and a Send button.
## also
pin pad|numpad|numeric keypad|dial pad|dialer|passcode|keypad|pin entry|amount entry
## skill
| Tap | A PIN, an amount or a number on large keys | `GlassNumberKeypad` | `number-keypad` |
## imports
| `GlassNumberKeypad` | `glass-number-keypad` | `value` / `defaultValue` / `onValueChange`, `type`, `maxLength`, `places`, `onComplete`, `letters`, `corner`, `size` |
## agents
- `glass-keys.tsx` (not a component): `PadKey`, a soft button of 40, 48 or 64 px, and `usePad`, how a pad of them is pressed. A key answers on `pointerup`, each finger by itself, and a click only counts where no finger was: two thumbs overlap, and of two such touches a browser sends no click. Do not turn it into `onClick`. `keepsTap` is there because the last digit may take the pad away. 400 and 60 ms are UI SDK's repeat.
- `glass-number-keypad.tsx` (tap): one GlassPanel, `write()` is every rule about what may follow what. `latest` is ahead of the render on purpose. What cannot be written is `aria-disabled` and not `disabled`, or the focus would be lost with the last digit. The input in it is what a form reads and where a Field's label and a missing value lead.
## index
export { GlassNumberKeypad, type GlassNumberKeypadLabels, type GlassNumberKeypadProps, type GlassNumberKeypadSize, type GlassNumberKeypadType } from './glass-number-keypad'
## shared
`glass-parts.tsx`, `GLYPHS`: one more, `backspace`, before `retry` (a commit of its own). For Number Keypad, Virtual Keyboard and Calculator.
## edges
- The value: refused, 80 ms late (pressed, typed, held), `null`, a number, zeros in front, a second point, too long, a plus in the middle.
- Data: digits and point of Arabic and German; no `maxLength`.
- In a form: required, sent once and without a last point, reset without a callback, off with its Field, its label, `input` and `change`.
- Pointer and finger: overlapping thumbs, slid off, let go on another key, the right button, held and held over the edge, what lies under a pad that goes with its last digit.
- Keyboard: digits, both points, a shortcut left alone, arrows in two directions, Home, End, Enter, Space, a screen reader's press; the focus after it was off, and in a field beside it.
- Open and close: does not apply.
- Where it stands: by machine; a width, a height and corners of your own; 320 px.
- Glass and theme: light and dark, in a panel.
- Motion: only the soft button's press, none with reduced motion.
- React and the server: by machine.
## results
- `scenes.cjs main number-keypad`: ALL PASS. `edges.cjs main number-keypad`: ALL PASS. `shoot.cjs` with the three demos: ALL PASS, 12 of 12, looked at light and dark beside OTP Input and GlassButton.
- `check.cjs`: CHECK PASS. `consistent.cjs main number-keypad glass-keys`: CONSISTENT, with one `kit-ok` for the key's `<button>`. `hooks.sh`: HOOKS PASS. `tsc`: the 2 known errors only.
- The test itself: six faults put in on purpose (keys that wait for the click, the click after the pad has gone, no waiting for a parent, the focus after it was off, the focus taken from a field, delete that runs on off its key) were each found.
- Repaired after the first judging (93): a pull on a sheet under the pad wrote the digit it began on, and held delete ran on under a finger that had left it.
- After the second judging (97 and 98): a telephone number that is only a plus counts as nothing in a form, and held delete does not go on by itself after the pad was off. Each with a case that failed before.
- Not tried here: Safari, Firefox, real thumbs on a real phone, a screen reader.
