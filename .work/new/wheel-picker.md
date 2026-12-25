---
slug: wheel-picker
title: Wheel Picker
name: GlassWheelPicker
file: glass-wheel-picker.tsx
kind: choosing
after: listbox
sdk: none
---
## decided
A list of anything on the Date Reel's wheel, alone or with others under one band. Listbox shows all entries at once and Select opens; this is one entry in a band, turned.

| Piece | Part |
| --- | --- |
| the drum, its motion, its wheel, flick, stretch, way in | `glass-reels.ts`, moved out of Date Reel, unchanged |
| the band | Date Reel's flat fill (no glass: it is read, and lies on panels) |
| the words | `INK`, Date Reel's greys; on glass 70% of its own |
| a value that a parent refuses or gives late | `useAnswers` |
| the form | a field out of sight, as Signature Pad's; `useReset`, `tellForm` |
| letters | UI SDK's `createTypeahead` |
| the Field | `useFieldControl` |

Left open and decided: `options` on the picker for one wheel, `GlassWheel` children for several. With no value the first entry is the value, as a native select's; `null` is none. ArrowDown is the entry below (a list), where Date Reel's ArrowUp is one more (a number). A reset jumps, with no motion and no callback. Phone: the same; no keyboard comes up. Reduced motion: it fades in and goes to an entry at once. No WebGL2: the same, there is no glass.
## page
```ts
{
    slug: 'wheel-picker',
    group: 'components',
    title: 'Wheel Picker',
    name: 'GlassWheelPicker',
    description: 'A list of anything on a wheel that turns through a band: sizes, minutes, countries. Flick it and it glides on and lands on an entry; drag it past its end and it stretches and comes back. One wheel, or several under one band.',
    verb: 'Roll',
    signature: 'Flick a wheel of anything: it glides on and lands on an entry, and several share one band.',
    hero: 'glass-wheel-picker-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'One of a list whose order people know: sizes, minutes, amounts, years.',
          'Two or three parts of one thing side by side: hours and minutes, feet and inches.',
          'A touch screen, where turning a wheel is quicker than opening a list.',
        ],
        avoid: [
          'A date or a time of day: use Date Reel, which knows the calendar and the clock.',
          'Entries in no order that people know, or that have to be compared: use Listbox or Select, where they are seen together.',
          'Hundreds of names: use Combobox, where one types.',
        ],
      },
      { type: 'install', item: 'wheel-picker' },
      {
        type: 'note',
        text: 'The letters that go to an entry and the Field it stands in are UI SDK\'s, so Wheel Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

<GlassWheelPicker aria-label="Size" options={['Small', 'Medium', 'Large']} defaultValue="Medium" onValueChange={setSize} />

// Several wheels under one band:
<GlassWheelPicker aria-label="Cook for">
  <GlassWheel aria-label="Hours" unit="hours" options={hours} value={hour} onValueChange={setHour} />
  <GlassWheel aria-label="Minutes" unit="min" loop options={minutes} value={minute} onValueChange={setMinute} />
</GlassWheelPicker>`,
      },
      {
        type: 'p',
        text: 'An option is a word, a number, or `{ value, label, disabled }`. Like a native select, a wheel always holds something: with no value it begins at its first entry. `null` is nothing chosen yet: the entry in the band is quiet, a form gets nothing, and a turn, a tap on it or Enter takes it.',
      },
      {
        type: 'p',
        text: '`onValueChange` runs once a new entry stands in the band, not while the wheel turns by, and at once for a key. A value you set turns the wheel to it, and one your code refuses turns it back.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-wheel-picker-options', title: 'Words that go round' },
      {
        type: 'p',
        text: 'With `loop`, the first entry comes after the last. An entry that can\'t be chosen is fainter, and the wheel comes to rest beside it.',
      },
      { type: 'demo', id: 'glass-wheel-picker-form', title: 'In a form' },
      {
        type: 'p',
        text: 'With `defaultValue={null}` and `required` the form asks for a choice before it is sent. In a Field, the label names the wheel and its name is what is sent.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'GlassWheel, …', description: 'Several wheels under one band. For one wheel leave it out and give the picker all that a GlassWheel takes.' },
          { name: 'intro', type: 'boolean', default: 'true', description: 'The wheels turn in one after another the first time the picker is seen.' },
          { name: 'disabled / readOnly', type: 'boolean', default: 'false', description: 'For every wheel in it.' },
          { name: 'aria-label / aria-labelledby', type: 'string', description: 'What is chosen here, unless a Field names it.' },
          { name: 'className', type: 'string', description: 'On the picker: its width. By default it is as wide as its wheels; wider, they share the room.' },
          { name: 'GlassWheel options', type: '(string | number | { value, label?, disabled? })[]', description: 'The entries, in order.' },
          { name: 'GlassWheel value / defaultValue / onValueChange', type: 'string | number | null', description: 'The value chosen, `null` for none. Left out, the wheel begins at its first entry.' },
          { name: 'GlassWheel loop', type: 'boolean', default: 'false', description: 'The wheel goes round: after the last entry comes the first.' },
          { name: 'GlassWheel unit', type: 'string', description: 'A word that stands in the band after the entry, and is read out with it. Where there is too little room it goes and the entry stays; it is still read out.' },
          { name: 'GlassWheel name / form / required', type: 'string / string / boolean', description: 'Submits the value under `name`; with `required`, the form asks for a choice while there is none.' },
          { name: 'GlassWheel disabled / readOnly', type: 'boolean', default: 'false', description: 'Can\'t be turned; read-only, it can still be focused and read.' },
          { name: 'GlassWheel aria-label', type: 'string', description: 'What this wheel is, for a screen reader.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Each wheel is a listbox with one tab stop. The arrow keys go from entry to entry, Page Up and Page Down by five, Home and End to the first and the last, and letters to the entry that begins with them.',
          'Left and Right go to the wheel beside it, turned round in right to left.',
          'Of a long list only the entries near the band are in the page; each says which of how many it is.',
          'With reduced motion the wheel goes to its entry at once and only fades in.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'wheel-picker',
    title: 'GlassWheelPicker',
    description: 'Roll: a list of anything on a wheel that glides on when flicked and lands on an entry, one wheel or several under one band, each a listbox to the keyboard and a field to the form. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-wheel-picker.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
```
## change
```ts
{ kind: 'new', page: 'wheel-picker', text: 'Wheel Picker: a list of anything on the Date Reel\'s wheel, one wheel or several under one band.' },
```
## task
Add a cooking timer to my kitchen page: a wheel for the hours and one for the minutes, in steps of 5.
## also
wheel|spinner|drum picker|scroll picker|roller|slot
## skill
| Roll | One of a list whose order people know (sizes, minutes, amounts), on a wheel, or several wheels side by side | `GlassWheelPicker` | `wheel-picker` |
## imports
| `GlassWheelPicker`, `GlassWheel` | `glass-wheel-picker` | `options`, `value` / `defaultValue` / `onValueChange`, `loop`, `unit`, `name`; several `GlassWheel`s as children |
## agents
- `glass-wheel-picker.tsx` (roll): a list on the drum of `glass-reels.ts`, which GlassDateReel turns on too. The numbers (`DATE_REEL`) were measured: do not tune them, and change nothing in `glass-reels.ts` for one of the two alone. Each wheel is a listbox (`aria-activedescendant`), only the entries near the band are elements. What stands in the band is what is held, read out and sent, at every moment: a flick is told when its entry reaches the band, or as the focus leaves, so that a press on Save sends it. `null` hides the sharp row and leaves the drum's quiet one. A reset jumps.
- `glass-reels.ts`: where a reel's rows stand and how they move, without React and without glass; the loop is its own ("raf-ok").
## index
export { GlassWheel, GlassWheelPicker, type GlassWheelOption, type GlassWheelPickerProps, type GlassWheelProps, type GlassWheelValue } from './glass-wheel-picker'
## shared
Done in the commit "Shared: the Date Reel's drum in a file of its own": `glass-date-reel.tsx` imports `glass-reels.ts` (`DATE_REEL` is still exported from it). Its registry entry gets the file by its imports. AGENTS.md, the line of `glass-date-reel.tsx`: say that its drum is `glass-reels.ts`. Date Reel's page, `avoid`: 'A list that is no date (sizes, minutes, amounts): use Wheel Picker.' Listbox's and Select's pages could name it too.
## edges
- The value: refused, 80 ms and 2 s late, `null`, `undefined`, one that is not in the list, set from outside, equal values: in the test. No numbers are reckoned with.
- Data: none, one, 10,000, equal entries, emptied and filled, another order, its own gone, changed in the middle of a drag, very long, emoji, Arabic and Hebrew.
- In a form: name, required, reset, Field (label, name, error), fieldset off and on, a flick right before Save, Enter does not send. Autofill does not apply (`aria-hidden` field).
- Pointer and finger: drag, flick, tap, past the end, second finger, cancel, Escape, off or gone in the middle, `data-drawer-no-drag` and `data-carousel-no-drag`. A scroll that begins on it turns it and not the page, as on Date Reel.
- Keyboard: every key, quick keys, off entries stepped over, right to left, focus seen by keys only, one tab stop a wheel.
- Open and close: does not apply, it opens nothing. In a Dialog the first Escape ends the drag, the second closes.
- Where it stands: by machine in nine places; `w-80` (turned from its side), a column, three wheels in 264 px (a unit that has no room goes whole, no figure does; 304 px holds hours, minutes and seconds), 320 px.
- Glass and theme: on the page, on a panel (the red measured), light and dark, forced colours.
- Motion: turned round in the middle without a jump; reduced: at once.
- React and the server: by machine (StrictMode, server's HTML, coming and going); gone in the middle of a drag.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: 12 of 12. edges: ALL PASS. scenes: 87 of 87; six repairs taken out one at a time, each failed its own case.
Date Reel old and new: 120 moments of the way in, drag, slow release, flick, tap, wheel, key, stretch and a value set by its controller, on a clock of the test's own: the same to the last digit.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: "One tab stop for a row of controls" would ask for one stop for all wheels; each is one here, as on Date Reel, and Left and Right go between them too.
