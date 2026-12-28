---
slug: calculator
title: Calculator
name: GlassCalculator
file: glass-calculator.tsx
kind: forms
after: virtual-keyboard
sdk: none
---
## decided
The four sums, a percentage and a sign. Number Keypad brings digits into something of the page; this one shows what it does itself.

| Piece | Part |
| --- | --- |
| the pane | `GlassPanel` |
| a key | `PadKey` of `glass-keys.tsx`: `quiet` for digits and the four signs, `bare` for what changes the number, `solid` for `=` |
| how it is pressed | `usePad`, as Number Keypad |
| delete | `Glyph name="backspace"` |
| what a sum is | `glass-sum.ts`, new: a key goes in, the next state comes out, no React |
| late and refusing parents | `useAnswers` |

Times and divided by go before plus and minus, as on paper and as on a phone, and the sum stands over the result, so nobody has to guess. Nothing is run as code. Numbers are kept to 15 digits and shown to 12: 0.1 + 0.2 is 0.3, and a third three times is 1. From 1E12, and under 0.000001, a number is written with its power. A long number is made smaller and never cut: a digit that is missing would be another number. The sum over it goes down to 11 px, then its end is seen and the rest scrolls (`useSideFade`). What is pasted may come from a page of another language: `1,5` and `1.5` are one number, and what is not sure is not taken. The pane keeps its height. A percentage after plus or minus is of what stands before it (200 + 10 % is 220), after times it is a hundredth. `=` once more does the last step again. Another sign takes the place of the one before it. Clear takes the number that is written first (C), then all (AC). It is no control of a form: `onResult` hands the number to the field it is for. The keys stand from the left in every language, with that language's digits, point and thousands.
## page
```ts
{
    slug: 'calculator',
    group: 'components',
    title: 'Calculator',
    name: 'GlassCalculator',
    description: 'A calculator on one pane: the four sums, a percentage, a sign. What is written stands over the result, 0.1 + 0.2 is 0.3, and a real keyboard writes, copies and pastes.',
    verb: 'Reckon',
    signature: 'The sum stays over its result.',
    hero: 'glass-calculator-basic',
    blocks: [
      {
        type: 'when',
        use: ['A sum somebody needs on the way: a price, a share, a tip, hours by a rate.', 'Beside a number field, in a popover, so that nobody has to leave the page.'],
        avoid: [
          'A number that is only typed: use Number Input, or Number Keypad for a thumb.',
          'A sum the page knows how to do: do it, and show the result.',
          'Roots, powers and brackets: it has none.',
        ],
      },
      { type: 'install', item: 'calculator' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'

<GlassCalculator onResult={(result) => setTotal(result)} />`,
      },
      {
        type: 'p',
        text: 'Times and divided by go before plus and minus: 2 + 3 × 4 is 14. Pressing `=` once more does the last step again. 200 + 10 % is 220, for a percentage after plus or minus is of what stands before it.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-calculator-field', title: 'Beside a field' },
      {
        type: 'p',
        text: '`onResult` runs as `=` is pressed, with the number and the sum it came from. `defaultValue` is the number it begins with; the first digit begins another one, and a sign goes on with it.',
      },
      { type: 'demo', id: 'glass-calculator-tape', title: 'With a tape' },
      {
        type: 'p',
        text: 'The second word that `onResult` brings is the sum as it is written. Keep it, and you have a tape.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value / defaultValue', type: 'number | null', description: 'The number that is seen large, when it is yours to keep, or at first. Another `value` from you begins a new sum with it.' },
          { name: 'onValueChange', type: '(value: number | null) => void', description: 'Runs whenever another number is seen large, with every digit and with a result. Null: the sum cannot be done.' },
          { name: 'onResult', type: '(value: number, sum: string) => void', description: 'Runs as `=` is pressed. Not for a sum that cannot be done.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Keys of 40, 48 or 64 px, on a pane of 240, 288 or 352 px. With a height of yours (`h-120`) they share it.' },
          { name: 'locale', type: 'string', description: 'The language of the digits, the point and the thousands. Without it, the page\'s.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'No key can be pressed. Afterwards the focus is where it was.' },
          { name: 'labels', type: '{ calculator, delete, allClear, clear, percent, sign, point, divide, times, minus, plus, equals, error }', description: 'The names of its keys, for a screen reader. `error` is seen, in place of a result that there is none of.' },
          { name: 'className', type: 'string', description: 'On the pane: its width (`w-full`), its height, its corners.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the pane.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A group of buttons with one tab stop. The arrow keys go from key to key, Home and End to the first and the last.',
          'With the focus on it a real keyboard writes: digits, `+ - * /`, the point or the comma, `%`, Backspace. Delete clears, F9 changes the sign.',
          'Enter is `=` for somebody who types, and presses the key for somebody who went to it with Tab or the arrows. Space always presses the key.',
          'Copy takes the number without its thousands, paste reads one with its thousands and its currency, from a page of another language too. What is not clearly a number, such as `5%`, is left out.',
          'A result is read out, the digits on the way to it are not.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'calculator', title: 'GlassCalculator', description: 'Reckon: the four sums, a percentage and a sign on one pane, with the sum over its result.', entries: [liquid('glass-calculator.tsx')], dependencies: ['@ui-sdk/core', '@ui-sdk/react'] },
```
## change
```ts
{ kind: 'new', page: 'calculator', text: 'Calculator: the four sums, a percentage and a sign. The sum stands over its result, and a real keyboard writes, copies and pastes.' },
```
## task
Put a calculator in a popover beside the price field, and write its result into the field.
## also
calc|sum|arithmetic|math pad|adding machine|percentage calculator
## skill
| Reckon | A sum somebody does on the page | `GlassCalculator` | `calculator` |
## imports
| `GlassCalculator` | `glass-calculator` | `value` / `defaultValue` / `onValueChange`, `onResult`, `size`, `locale`, `labels` |
## agents
- `glass-calculator.tsx` (reckon): what is seen, said, copied and pasted. `fits` makes a long number smaller by its container's width (`cqw`), without measuring; do not cut one. `walks` decides what Enter is.
- `glass-sum.ts` (not a component): `pressKey(sum, key)` is all the arithmetic, and has no React. `KEPT` (15) is what is worked with and `MOST` (12) what is shown: the three between them hide what a computer rounds. A difference is rounded by the larger of its two numbers, and not by itself. Never read a sum with `eval`.
## index
export { GlassCalculator, type GlassCalculatorLabels, type GlassCalculatorProps, type GlassCalculatorSize } from './glass-calculator'
## shared
None. It needs the `backspace` glyph that Number Keypad brought.
## edges
- The value: refused, 80 ms late, `null`, 0, less than 0, 1e21; told only when the number is another one.
- Data: about 80 rows of keys with what they come to: order of the signs, rounding, percentages, signs, dividing by 0 and every key after it, `=` again, zeros in front and behind, two points, 12 digits, very large and very small, delete through a sum, both clears. German, French, Arabic from the right, Hindi digits.
- In a form: no key sends it.
- Pointer and finger: overlapping thumbs, held delete.
- Keyboard: every sign, both points, a shortcut left alone, arrows, Enter in both its ways, Escape left to a popover; copy and paste: 25 ways to write a number on an English page, 7 on a German one, 16 that are none; copied and pasted, a number is the same one in five languages.
- Open and close: in a popover, 320 px.
- Where it stands: by machine; a height and corners of your own.
- Glass and theme: light, dark, in a glass popover. Longest numbers measured: nothing is cut. A sum of twelve numbers.
- Motion: only the soft button's press.
- React and the server: by machine.
## results
- `scenes.cjs main calculator`: ALL PASS. `edges.cjs main calculator`: ALL PASS. `shoot.cjs` with the three demos: ALL PASS, 12 of 12, looked at light and dark, and in a popover.
- `check.cjs`: CHECK PASS. `consistent.cjs main calculator sum`: CONSISTENT, with one `kit-ok` for the size of the number. `hooks.sh main`: HOOKS PASS. `tsc`: the 2 known errors only.
- 200,000 sums, differences and products of random numbers with up to 6 places, held against the same in whole numbers: none differs in the 12 digits that are shown.
- The test itself: six faults put in on purpose (no order of the signs, a long number cut, Enter that always presses, no waiting for a parent, a percentage of nothing, a difference that is not rounded) were each found. The last was a real one: 1.21 - 1.20999 was 0.0000100000000001.
- Repaired after the first judging (91 and 92): `1,5` was pasted as 15 and `Rs.500` as 0.5; a long sum went under 11 px; in German a number that was copied and pasted grew ten times; a third showed 15 digits after delete.
- Not tried here: Safari, Firefox, a real phone, a screen reader.
