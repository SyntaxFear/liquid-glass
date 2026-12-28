---
slug: shortcut-recorder
title: Shortcut Recorder
name: GlassShortcutRecorder
file: glass-shortcut-recorder.tsx
kind: forms
after: calculator
sdk: Shortcuts
---
## decided
A field whose value is a shortcut. Kbd shows one and `useShortcut` binds one; this is where somebody chooses it.

| Piece | Part |
| --- | --- |
| the field, its sizes, its cross | `GlassInputGroup` with `droplet`, as Input |
| the keys | `GlassKbd`, 20 px in the small field and 24 in the others |
| the line round it while it listens | the kit's focus ring |
| the shake at a key it does not take | `INPUT_SHAKE` |
| how keys are written, and whether they are heard again | UI SDK's `ariaKeyshortcuts` and `matchesShortcut` |
| late and refusing parents | `useAnswers` |

Every shortcut is held against UI SDK's `matchesShortcut` before it is taken: what stands in the field is what `useShortcut` will hear. So Option K on a Mac, which writes `˚`, is `alt+k`, a Georgian keyboard's `კ` is `k`, and a `+`, which has no way to be written, is refused with a word. `mod` is written for ⌘ on a Mac and Ctrl elsewhere, and the other of the two as `ctrl` or `meta`. While it listens it hears every key before the page does (capture, on the window), and until the last one is let go of: otherwise Ctrl S would save the page as it is recorded, and Space press the field again. Escape, Tab, Backspace and Delete alone are the ways out and are not recorded, with `bare` neither. A letter alone is refused, for it would run while somebody writes. Nothing is cut in a narrow field: `⌘ ⇧` and `⌘ ⇧ K` would look alike. The caps get smaller; words keep their size and end in dots.
## page
```ts
{
    slug: 'shortcut-recorder',
    group: 'components',
    title: 'Shortcut Recorder',
    name: 'GlassShortcutRecorder',
    description: 'A field that takes a keyboard shortcut by hearing it pressed. While it listens no key reaches the page, and what it holds can be bound as it is.',
    verb: 'Bind',
    signature: 'Press the field, then the keys.',
    hero: 'glass-shortcut-recorder-basic',
    blocks: [
      {
        type: 'when',
        use: ['Settings where people choose their own shortcuts.', 'A player, an editor or a game with keys to assign.'],
        avoid: [
          'Showing a shortcut that is fixed: use Kbd.',
          'A page for phones alone: there is no key to press.',
          'A text of any kind: use Input.',
        ],
      },
      { type: 'install', item: 'shortcut-recorder' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

const [keys, setKeys] = useState('mod+k')
useShortcut(keys, openSearch)

<GlassShortcutRecorder aria-label="Open search" value={keys} onValueChange={setKeys} />`,
      },
      {
        type: 'p',
        text: 'The value is a text such as `mod+shift+k`, as `useShortcut`, GlassKbd and GlassTooltip take it. `mod` is ⌘ on a Mac and Ctrl elsewhere, so one that was recorded on one machine is right on the other. Empty is none.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-shortcut-recorder-settings', title: 'A page of shortcuts' },
      {
        type: 'p',
        text: '`refuse` is asked before a shortcut is taken. Return why it cannot be had, and the field says so and goes on listening. Some keys no page ever hears of, such as ⌘ Q or Ctrl W: they belong to the browser or the system.',
      },
      { type: 'demo', id: 'glass-shortcut-recorder-bare', title: 'Single keys' },
      {
        type: 'p',
        text: 'A letter alone would run while somebody writes, so it is not taken, except F1 to F24. `bare` allows it.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value / defaultValue', type: 'string', description: 'The shortcut, when it is yours to keep, or at first: `mod+shift+k`. Empty: none.' },
          { name: 'onValueChange', type: '(keys: string) => void', description: 'Runs as another one was recorded, and with an empty text as it was cleared.' },
          { name: 'refuse', type: '(keys: string) => string | null', description: 'Why a shortcut cannot be had, or nothing where it can.' },
          { name: 'bare', type: 'boolean', default: 'false', description: 'Takes a key without a modifier too.' },
          { name: 'onRecordingChange', type: '(recording: boolean) => void', description: 'Runs as it begins and ends to listen.' },
          { name: 'placeholder', type: 'string', default: "'Record a shortcut'", description: 'What stands in it while it is empty.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall, as Input.' },
          { name: 'name, form, required', type: 'string, string, boolean', description: 'In a form it is a control of its own. A GlassField brings its name, label and errors.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Nothing can be recorded, and nothing is sent.' },
          { name: 'labels', type: '{ press, modifier, cannot, clear }', description: 'Its words: while it listens, to a letter alone, to a key that no shortcut can have, and the name of the cross.' },
          { name: 'className', type: 'string', description: 'On the glass: its width (18rem by default; from 12rem five keys can still be read), its corners.' },
          { name: 'ref', type: 'Ref<HTMLButtonElement>', description: 'The button in it, to give it the focus.' },
          { name: '…', type: 'GlassInputGroup props', description: 'Its glass (`material`, `surface`), its `shake`, and every other native prop.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a button by its label and by what it holds: "Open search, Command K". Enter and Space begin to listen.',
          'While it listens Escape leaves it as it was, Tab goes on to the next field, Backspace empties it. A press elsewhere ends it too.',
          'That it listens, what it took and why it did not are read out.',
          'A shortcut never is the only way: whoever cannot press several keys at once needs a button for the same thing.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'shortcut-recorder', title: 'GlassShortcutRecorder', description: 'Bind: a field that takes a keyboard shortcut by hearing it pressed, for settings where people choose their own.', entries: [liquid('glass-shortcut-recorder.tsx')], dependencies: ['@ui-sdk/core', '@ui-sdk/react'] },
```
## change
```ts
{ kind: 'new', page: 'shortcut-recorder', text: 'Shortcut Recorder: a field that takes a shortcut by hearing it pressed. No key reaches the page while it listens.' },
```
## task
Add a settings page where people record their own shortcut for search, and refuse one that another action has.
## also
hotkey|keybinding|key binding|key recorder|hotkey input|keyboard shortcut input|rebind
## skill
| Bind | A shortcut somebody chooses | `GlassShortcutRecorder` | `shortcut-recorder` |
## imports
| `GlassShortcutRecorder` | `glass-shortcut-recorder` | `value` / `defaultValue` / `onValueChange` (`mod+k`), `refuse`, `bare`, `size` |
## agents
- `glass-shortcut-recorder.tsx` (bind): `hear` is every key while it listens, before the page has it, and `swallow` what comes after the last one until it is let go of. Take nothing that `matchesShortcut` does not hear again. The input in it is what a form reads and where a Field's label leads; the button over the whole glass is what is pressed.
## index
export { GlassShortcutRecorder, type GlassShortcutRecorderLabels, type GlassShortcutRecorderProps } from './glass-shortcut-recorder'
## shared
None.
## edges
- The value: refused by the parent, 80 ms late, `null`, empty, set from outside; the same one again is not told.
- Data: fifteen shortcuts of a PC keyboard, ten of a Mac's; Option's own signs, dead keys, Georgian, French and German keys, a letter that is still being composed, `+`.
- In a form: required, sent, reset without a callback, `input` and `change`, its label, off and on again; Ctrl Enter does not send it.
- Pointer and finger: pressed again, a press elsewhere, the cross.
- Keyboard: Enter, Space, Escape, Tab, Backspace, Delete; a key held down, and let go of after ⌘; the page's own shortcuts while it listens and afterwards.
- Open and close: in a dialog, whose Escape waits its turn; taken away while it listens.
- Where it stands: by machine; 160 px wide with five keys in it, your width and corners.
- Glass and theme: light, dark, on a panel.
- Motion: the shake, none with reduced motion.
- React and the server: by machine. A server shows the right keys to a Mac by GlassKbd's own way.
## results
- `scenes.cjs main shortcut-recorder`: ALL PASS. `edges.cjs main shortcut-recorder`: ALL PASS. `shoot.cjs` with the three demos: ALL PASS, 12 of 12, looked at light and dark.
- `check.cjs`: CHECK PASS. `consistent.cjs main shortcut-recorder`: CONSISTENT, with one `kit-ok` for the button over the field. `hooks.sh main`: HOOKS PASS. `tsc`: the 2 known errors only.
- The test itself: five faults put in on purpose (the page hears the keys too, a key that is still down, the letter on the key not asked for, a cut field, `mod` for the wrong key on a Mac) were each found.
- Repaired after the first judging (95 and 96): the words shrank with the caps; the settings example lay on a card and did not line up on a phone.
- Not tried here: Safari, Firefox, a real Mac (its keys were imitated), a screen reader.
