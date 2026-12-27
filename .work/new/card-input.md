---
slug: card-input
title: Credit Card Input
name: GlassCardInput
file: glass-card-input.tsx
kind: forms
after: phone-input
sdk: Input
---
## decided
A card's three parts in one field that reads them as a person writes them and hands the caret from one to the next.

| Piece | Part |
| --- | --- |
| the field, its glass, its shake | `GlassInputGroup` |
| the three inputs | `GlassInputGroupInput` (UI SDK's Input) |
| the card's mark, the brand's name | `GlassInputGroupText`; the name is a word, no logo of anybody's |
| the lines between | `GlassInputGroupSeparator`, `LINE` |
| a part that is wrong | `TONE.red.text`; the words are GlassFieldError's |
| late and refusing parents | `useAnswers` |
| what a number is | `glass-card-number.ts`: brands, lengths, groups, last digit, date |

Left open and decided: the number's input carries what is wrong in all three, since a GlassField looks at one control; on a failed submit the caret goes on to the part that is wrong. A GlassField's `name` does not send the card: only a `name` on the input does, so that raw card numbers are sent nowhere by accident. UnionPay's last digit is not checked (some prove nothing). It reads from the left in every language. Narrower than about 26rem (30 at `lg`) it has two lines. Reduced motion and no WebGL2: as Input Group.
## page
```ts
{
    slug: 'card-input',
    group: 'components',
    title: 'Credit Card Input',
    name: 'GlassCardInput',
    description: 'A payment card in one field of glass: number, date and security code. The number is grouped as on the card and says whose it is, each part that is whole hands the caret on, and on a phone the field has two lines.',
    verb: 'Pay',
    signature: 'Write, paste or let the browser fill it in: it is read as you mean it, and the caret goes on by itself.',
    hero: 'glass-card-input-basic',
    blocks: [
      {
        type: 'when',
        use: ['A card that your own page hands to a payment provider.', 'A checkout, or the card on file in the settings of an account.'],
        avoid: [
          'Where your provider wants its own field in the page (a frame of theirs): use that, and card numbers never touch your code.',
          'A code that was sent to a phone: use OTP Input.',
        ],
      },
      { type: 'install', item: 'card-input' },
      {
        type: 'note',
        text: 'It sends nothing anywhere. Whoever takes card numbers on a server of their own answers for them (PCI DSS): hand what `onValueChange` gives to your payment provider\'s code in the browser, and keep it out of your logs, your analytics and your storage. A form sends no part of the card unless you give this input a `name`.',
      },
      {
        type: 'note',
        text: 'It checks that a card is written right: the length and the last digit of the number, a date that is not past, the length of the code. It cannot know whether there is such a card.',
      },
      {
        type: 'note',
        text: 'Its three inputs and the Field it stands in are UI SDK\'s, so Credit Card Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

<GlassField>
  <GlassFieldLabel>Card</GlassFieldLabel>
  <GlassCardInput required className="w-full" onValueChange={(card, { complete }) => setCard(complete ? card : null)} />
  <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
  <GlassFieldError match="customError" />
</GlassField>`,
      },
      {
        type: 'p',
        text: 'Spaces and dashes may be written or not. `5` in the date can only be May; `12/2034`, `2034-12` and `1234` are the same date. What you get is plain: the digits of the number, `MM/YY`, and the digits of the code. The error without words of its own says what is wrong, in the words of `labels`.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-card-input-form', title: 'In a form, on two lines' },
      {
        type: 'p',
        text: 'Give it 250 px or more, and 280 where a number may have 19 digits (in a window under 640 px, where letters are larger, 30rem on one line): in less its end is cut until one goes there. A UnionPay number may have 16 to 19 digits: there the caret goes on at 19, or with Tab. Where it is narrower than about 26rem the date, the code and the brand stand under the number. A part that is left wrong turns red as one goes on; the words come when the form is held back. A form that is held back takes the caret to the part that is wrong, which turns red. With `brands`, any other card is not accepted.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: '{ number?, expiry?, cvc? } | null', description: 'The card as far as it is written, when it is yours to keep: digits, `MM/YY`, digits. `null` empties it.' },
          { name: 'defaultValue', type: '{ number?, expiry?, cvc? }', description: 'What it begins with, when the field keeps it itself.' },
          { name: 'onValueChange', type: '(value, { brand, complete }) => void', description: 'Called with every change, with whose card it is (`null` while its first digits do not say) and whether all three parts are written right.' },
          { name: 'brands', type: "('visa' | 'mastercard' | 'amex' | 'discover' | 'diners' | 'jcb' | 'unionpay' | 'maestro')[]", description: 'Only cards of these brands. Default all.' },
          { name: 'marks', type: '{ [brand]: ReactNode }', description: 'Your own pictures for brands, in place of their names.' },
          { name: 'labels', type: 'Partial<GlassCardLabels>', description: 'Its words, in the page\'s language: the names of the three parts, what stands in them while they are empty, and what is said when one is wrong.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px a line, as Input.' },
          { name: 'disabled / readOnly / required', type: 'boolean', default: 'false', description: 'As on a native input. With `required` a form asks for a card; without it an empty one is right, and one that is begun has to be finished.' },
          { name: 'name / form', type: 'string', description: 'With a name a form sends `name-number`, `name-expiry` and `name-cvc`. Without one it sends none of it.' },
          { name: 'shake', type: 'boolean', default: 'true', description: 'Shake from side to side when it fails its check, as Input does.' },
          { name: 'surface / material', type: 'as Input Group', description: 'Which glass the field is made of.' },
          { name: 'className', type: 'string', description: 'On the glass: its width (28rem by default) and its corners.' },
          { name: '…', type: 'input props', description: 'Every other native prop goes to the number\'s input: `aria-label`, `autoFocus`, `onBlur`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Three native inputs with names of their own, the keyboard of digits on a phone, and `autocomplete` for cards, so that the browser can fill them in.',
          'A part that is whole hands the caret on as you write, never as the browser fills it in. Backspace in an empty part goes back; so do ← at its start and → at its end.',
          'The brand is said once it is known. A part that is wrong is marked for a screen reader too, which reads why with that part.',
          'It reads from the left in every language, as a card does.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'card-input',
    title: 'GlassCardInput',
    description: 'Pay: a payment card in one field of glass, its number grouped and named by its brand, its date and code beside it or under it, checked for being written right and sent nowhere. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-card-input.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
```
## change
```ts
{ kind: 'new', page: 'card-input', text: 'Credit Card Input: number, date and security code in one field, which reads them however they are written and hands the caret on.' },
```
## task
Add a card field to my checkout that takes only Visa and Mastercard, and hands the card to my payment provider.
## also
payment|credit card|debit card|checkout|cvv|cvc|expiry
## skill
| Pay | A payment card: number, date and code in one field | `GlassCardInput` | `card-input` |
## imports
| `GlassCardInput` | `glass-card-input` | `value` / `defaultValue` / `onValueChange(value, { brand, complete })`, `brands`, `labels`, `required` |
## agents
- `glass-card-input.tsx` (pay): three inputs in one GlassInputGroup, each keeping its own text (as Phone Input's does), so that a late parent loses no digit. The number's input carries the message for all three; keep that, a GlassField looks at one control. It never sends the card by the Field's `name`, and it never logs, stores or requests anything: keep it so. Only published test numbers in demos and docs.
- `glass-card-number.ts`: what it knows of cards, without React.
## index
export { GlassCardInput, type GlassCardBrand, type GlassCardDetails, type GlassCardInputProps, type GlassCardLabels, type GlassCardValue } from './glass-card-input'
## shared
Done in the commit "Shared: an error in the control's own words has its room": `glass-input.tsx` (`onSaid`) and `glass-field.tsx`. GlassInputError's props table: `onSaid`, `(words: string) => void`, 'Called with the words it says when you wrote none.'
Done in the commit "Shared: a field's error may be left without words": `glass-input.tsx`, `GlassInputErrorProps.children` is optional. It worked so already (its own comment says it); only the type asked for words. Input's and Field's props tables may say: 'Left out: the control's own words, or the browser's.'
## edges
- The value: refused, 80 ms late while it is written, `null`, `undefined`, a part left out, untidy, from outside.
- Data: every brand's test number, 19 digits, unknown beginnings, Arabic and full-width digits, too many digits. Today is asked for in events and effects only.
- In a form: required, each part missing in turn, the message, Enter, reset (no callback), off with its Field, with and without a name, autofill of all three with `12/2034`.
- Pointer and finger: nothing of its own beside Input Group's.
- Keyboard: straight through and all the way back, the caret in the middle, Backspace and Delete at a space, arrows across, an input method, paste in twelve ways.
- Open and close: does not apply.
- Where it stands: by machine in nine places, 248 to 700 px: the whole number is seen, whichever brand; on two lines the brand stands beside the code.
- Glass and theme: Input Group's; the red measured on a light and a dark panel. The brand is a word at 60%, as every quiet text in the group.
- Motion: from one line to two the glass follows as in a Textarea (`useGrow`).
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: 8 of 8. edges: ALL PASS. scenes: 83 of 83; six repairs taken out one at a time, each failed its own case.
Not tried: Safari, Firefox, a real phone's keyboard, a browser's own card autofill (its events were played), a screen reader.
