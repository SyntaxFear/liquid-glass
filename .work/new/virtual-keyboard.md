---
slug: virtual-keyboard
title: Virtual Keyboard
name: GlassVirtualKeyboard
file: glass-virtual-keyboard.tsx
kind: forms
after: number-keypad
sdk: none
---
## decided
Letters, signs and digits on the page, for a machine that has no keyboard. It has no value of its own: it writes into the field that is written in, as a real keyboard does, so it goes with every field there is.

| Piece | Part |
| --- | --- |
| the pane | `GlassPanel` |
| a key | `PadKey` of `glass-keys.tsx`: `quiet` for what writes, `bare` for Shift, Delete and the pages |
| how it is pressed | `usePad`, as Number Keypad |
| Shift, Caps lock, Delete | `Glyph` (`shift`, `caps-lock` are new, see shared) |
| capitals | the page's language (`usePageLocale`) |
| a press beside an open list, popover or dialog | UI SDK's `bindPersistentLayer`: a press on the keys is none outside of it |

A key is `keydown` at the field first, which may refuse it, then the browser's own `insertText` or `delete`: that is heard as `beforeinput` and `input`, keeps the caret and `maxLength`, and can be undone. Whoever goes over the keys with Tab and arrows keeps the focus on the key, and there the text is set and told by hand (`writeAside`). Return ends a line in a text of several, and in a field presses the form's first button that sends. Shift answers as the finger comes down, so it can be held: once is one capital, twice within 350 ms all of them. Every key is two columns of one grid, so rows of any length stand in the middle and the arrows go up and down by place. A finger on the keys does not pull the sheet they lie in. No letters under a long press: an alphabet of your own is `rows` and `shifted`. The browser's own auto-capitals and corrections are not imitated.
## page
```ts
{
    slug: 'virtual-keyboard',
    group: 'components',
    title: 'Virtual Keyboard',
    name: 'GlassVirtualKeyboard',
    description: 'A keyboard on the screen for a till, a wall or a television. It writes where the caret is, in any field, and to the field it is a real one: it can refuse a key, count its characters and undo.',
    verb: 'Spell',
    signature: 'Put it on the page. It writes in the field that has the focus.',
    hero: 'glass-virtual-keyboard-basic',
    blocks: [
      {
        type: 'when',
        use: ['A screen without a keyboard: a till, a check-in, a sign in a museum, a television.', 'An alphabet that the machine\'s own keyboard does not have.'],
        avoid: [
          'A page for phones and tablets: their own keyboard knows the language, corrects and swipes.',
          'Digits alone: use Number Keypad.',
          'Showing somebody a shortcut: use Kbd.',
        ],
      },
      { type: 'install', item: 'virtual-keyboard' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

<GlassInput aria-label="Name" inputMode="none" />
<GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" />`,
      },
      {
        type: 'p',
        text: 'There is nothing to connect. It writes in the field that has the focus, or had it last: an input, a text of several lines, an editor. A list that has opened under the field, or a popover it stands in, stays open while the keys are pressed. A list opens downwards, over what is there: leave it room above the keyboard, or put the keyboard beside the fields. For a field in a dialog, put the keyboard into the dialog too: what lies under it cannot be pressed. `target` names one field instead. `inputMode="none"` on the field keeps the machine\'s own keyboard away on a touch screen.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-virtual-keyboard-email', title: 'An address' },
      {
        type: 'p',
        text: '`extra` puts keys of yours beside the space bar, each with the text it writes. In a form the last key sends, as Return does; say so on it with `labels`. Five keys have room; more are not shown.',
      },
      { type: 'demo', id: 'glass-virtual-keyboard-alphabet', title: 'Other alphabets' },
      {
        type: 'p',
        text: '`qwerty`, `azerty` (with a row of accents) and `qwertz` (with ä, ö, ü and ß) are known by name. Any other is `rows` of letters, one text for each row, three or more; Shift has their capitals in the page\'s language, or what `shifted` says.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'target', type: 'RefObject<HTMLElement>', description: 'The field it writes in. Without it, the one that has the focus or had it last.' },
          { name: 'layout', type: "'qwerty' | 'azerty' | 'qwertz' | { rows, shifted }", default: "'qwerty'", description: 'Its letters, by name or as rows of your own.' },
          { name: 'extra', type: 'string[]', description: 'Keys beside the space bar, each with the text it writes: `[\'@\', \'.com\']`. Five have room, of four letters each at the most.' },
          { name: 'listen', type: 'boolean', default: 'false', description: 'A key goes down as its real one does, while somebody types in a field.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Keys of 40, 48 or 64 px. With a height of yours (`h-80`) they share it.' },
          { name: 'locale', type: 'string', description: 'Whose capitals the letters have. Without it, the page\'s language.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'No key can be pressed.' },
          { name: 'labels', type: '{ keyboard, shift, capsLock, delete, space, enter, more }', description: 'Its own words. `space` and `enter` are seen, the others are for a screen reader.' },
          { name: 'className', type: 'string', description: 'On the pane: its width (40rem by default, never more than its place or the window), its height, its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the pane.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A press never takes the focus out of the field, so a screen reader reads the text as it is written.',
          'It is a group with one tab stop. The arrow keys go from key to key, Enter and Space press one, and the focus stays on it.',
          'Shift says whether it is pressed, and is Caps lock by name once it is locked.',
          'Down to a width of 288 px every key is 24 px wide or more and 48 px tall. A narrower place is too small for ten keys in a row.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'virtual-keyboard', title: 'GlassVirtualKeyboard', description: 'Spell: a keyboard on the screen that writes in whichever field has the focus, with Shift, signs and alphabets of your own.', entries: [liquid('glass-virtual-keyboard.tsx')], dependencies: ['@ui-sdk/core', '@ui-sdk/react'] },
```
## change
```ts
{ kind: 'new', page: 'virtual-keyboard', text: 'Virtual Keyboard: a keyboard on the screen, for a till or a wall. It writes in any field that has the focus.' },
```
## task
Add an on-screen keyboard to the check-in page, with an @ key, that writes in the field that has the focus.
## also
on-screen keyboard|onscreen keyboard|osk|soft keyboard|touch keyboard|kiosk keyboard
## skill
| Spell | A keyboard on a screen that has none | `GlassVirtualKeyboard` | `virtual-keyboard` |
## imports
| `GlassVirtualKeyboard` | `glass-virtual-keyboard` | `target`, `layout`, `extra`, `listen`, `size`, `labels` |
## agents
- `glass-virtual-keyboard.tsx` (spell): it has no value. `strike()` is one key into a field: `keydown`, which may refuse it, then `execCommand`, which is the only way that is undone and trusted as an edit; without the focus `writeAside()`. Keep the order. Shift answers on `pointerdown` (`early`), everything else as it is lifted. `leavesFocus`: a press never moves the focus. `bindPersistentLayer`: without it every key is a press outside, and a Combobox empties itself between two letters. `drafts` is for a native number: `1.` is no number yet, and the browser would empty the field.
## index
export { GlassVirtualKeyboard, type GlassVirtualKeyboardLabels, type GlassVirtualKeyboardLayout, type GlassVirtualKeyboardProps, type GlassVirtualKeyboardSize } from './glass-virtual-keyboard'
## shared
`glass-parts.tsx`, `GLYPHS`: two more, `shift` and `caps-lock`, before `retry` (a commit of its own).
## edges
- The value: it has none. In a field whose parent refuses, or answers 80 ms late (Masked Input, which keeps its own text; GlassInput loses letters of a real keyboard there too).
- Data: Georgian with its own Shift, Turkish capitals, French accents, ß and its capital, one to seven keys of your own, an emoji deleted as one, `"` and `\` as keys, `maxLength`.
- In a form: return sends once and through the button, is held back by what is missing; a field that refuses a key or listens for return (tags); read-only, off.
- Pointer and finger: overlapping thumbs, a finger on Shift while another writes, held Delete; the focus and the caret stay.
- Keyboard: Tab, arrows by place, Enter and Space with the focus left on the key, a real keyboard over it, `listen`.
- Open and close: does not apply.
- Where it stands: by machine; 320 px, right to left, a height and corners of your own, the page's own usage line at 320, 390 and 1000 px. Beside a Combobox, a Multi Select and a field in a Popover, by mouse and finger.
- Glass and theme: light and dark; the press seen under the pointer.
- Motion: only the soft button's press.
- React and the server: by machine.
## results
- `scenes.cjs main virtual-keyboard`: ALL PASS. `edges.cjs main virtual-keyboard`: ALL PASS. `shoot.cjs` with the three demos: ALL PASS, 12 of 12, looked at light, dark and on a phone.
- `check.cjs`: CHECK PASS. `consistent.cjs main virtual-keyboard glass-keys`: CONSISTENT. `hooks.sh`: HOOKS PASS. `tsc`: the 2 known errors only.
- The test itself: five faults put in on purpose (a press that takes the focus, a key the field refused, Shift that lets go too early, `maxLength` without the focus, writing that moves the focus) were each found.
- Repaired after the first judging (90 and 88): it could not write in a field with a list, the usage line ran out of a phone, three keys of your own took the space bar, French and German letters were missing, a native number was emptied from the keys, an editor took the focus, `#+=` had no name. Each has a case; four of these repairs taken out again were each found.
- After the second judging (97): the words about a dialog.
- Not tried here: Safari and Firefox (both know `insertText`; where one says no, the text is set by hand), a real touch screen, a screen reader.
