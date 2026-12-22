---
slug: icon-picker
title: Icon Picker
name: GlassIconPicker
file: glass-icon-picker.tsx
kind: choosing
after: emoji-picker
sdk: Popover
---
## decided
Emoji Picker with icons of yours, and one of them is held: a value, a form, a mark in the grid.

| Piece | Part |
| --- | --- |
| the search, the grid, its keys, the kinds, the foot | `GlassPickerBoard`, taken out of Emoji Picker |
| the button and the pane that swells out of it | UI SDK Popover, `GlassPopupAnchor` and `GlassPopupSurface`, as Emoji Picker |
| the bin | `GlassSoftButton` |
| the form | a field out of sight, `useReset`, `tellForm`, `useFieldControl` |

Glass: the button, and the pane once it is open. Left open and decided: the kit ships no icons, so nobody's set comes with it and none is chosen for you; an icon is a `name` and an element, which any set can give. The value is the name, never the element, so it can be stored. A chosen icon is not taken out of its group when it is suggested as well: it is looked for where it belongs. The colour of an icon is the page's business. Phone: no keyboard comes up by itself. Reduced motion and no WebGL2: Emoji Picker's.
## page
```ts
{
    slug: 'icon-picker',
    tempo: true,
    group: 'components',
    title: 'Icon Picker',
    name: 'GlassIconPicker',
    description: 'A round button that shows an icon, and a pane of your own icons to take another one from: write what you look for, or scroll through their kinds.',
    verb: 'Symbolize',
    signature: 'The icons of your own set in a pane that swells out of the one that is chosen.',
    hero: 'glass-icon-picker-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The icon of a folder, a project, a category, a habit.',
          'Any set of icons, from a dozen to thousands.',
          'Choosing one in a page of settings, always open: `GlassIconPanel`.',
        ],
        avoid: [
          'Emoji: use Emoji Picker.',
          'Three or four pictures: use Radio Group or Choice Card.',
          'A picture of somebody\'s own: use File Upload.',
        ],
      },
      { type: 'install', item: 'icon-picker' },
      {
        type: 'note',
        text: 'The pane (its place, its focus, Escape, ARIA) is UI SDK\'s Popover, so Icon Picker needs `@ui-sdk/core` and `@ui-sdk/react`; the search and the grid are the kit\'s own. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. No icons come with it.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'

const ICONS = [
  { name: 'sun', icon: <SunIcon />, group: 'Weather', keywords: ['day', 'bright'] },
  { name: 'cloud-rain', icon: <CloudRainIcon />, group: 'Weather' },
]

const [icon, setIcon] = useState<string | null>('sun')

<GlassIconPicker aria-label="Icon of the folder" icons={ICONS} value={icon} onValueChange={setIcon} />`,
      },
      {
        type: 'p',
        text: 'The value is the icon\'s `name`, and that is what the form sends. An icon is found by its name in words (`cloud-rain` and `CloudRainIcon` are both “cloud rain”), its `label`, its `keywords` and its `group`. Keep `icons` outside the component, or in a `useMemo`, so that it stays the same array.',
      },
      {
        type: 'p',
        text: 'A `group` is the heading an icon stands under, and the groups come in the order in which `icons` first has them. Icons of one group alone, or of none, stand there without headings. The bin beside the search takes the icon away; with `required` or `clearable={false}` it is not there.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-icon-picker-panel', title: 'The pane alone' },
      {
        type: 'p',
        text: 'GlassIconPanel is the same pane, always open in the page, and no taller than its icons need. To put the picker on a button of your own use `asChild`.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'icons', type: '{ name; icon; label?; keywords?; group? }[]', description: 'The icons, in your order. `icon` is the element, `label` what it is called where that is not its name in words, `keywords` other words that find it, `group` its heading.' },
          { name: 'value', type: 'string | null', description: 'The name of the icon (controlled). `null`: none.' },
          { name: 'defaultValue', type: 'string | null', description: 'The icon at first, when the picker keeps it itself.' },
          { name: 'onValueChange', type: '(value: string | null) => void', description: 'Called with the name of the icon that is taken, `null` when it is taken away.' },
          { name: 'suggested', type: 'string[]', description: 'The ones that stand first under a heading of their own, by their names, in your order.' },
          { name: 'groupIcons', type: 'Record<string, ReactNode>', description: 'What stands for a group in the row at the foot, by its heading. Default its first icon.' },
          { name: 'clearable', type: 'boolean', default: 'true', description: 'The bin beside the search, which takes the icon away.' },
          { name: 'labels', type: 'Partial<GlassIconPickerLabels>', description: 'Every word it brings itself, for a page in another language.' },
          { name: 'name / form', type: 'string', description: 'Submits the icon\'s name under this name; a GlassField\'s `name` does it too. `form` is the id of a form elsewhere on the page.' },
          { name: 'required', type: 'boolean', default: 'false', description: 'The form is not sent without an icon.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed, and opens nothing.' },
          { name: 'children', type: 'ReactNode', description: 'What the button shows while no icon is chosen. Default a plus.' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Puts the picker on your own button, which then shows what you say. The pane comes in as a tooltip does.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The button: 32, 40 or 48 px.' },
          { name: 'closeOnSelect', type: 'boolean', default: 'true', description: 'Closes once an icon is taken.' },
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open) => void', description: 'Whether the pane is open: yours to control, or only at first.' },
          { name: 'side', type: "'top' | 'bottom'", default: "'bottom'", description: 'The side of the button it opens on; it takes the other one where there is no room.' },
          { name: 'finalFocus', type: 'UI SDK Popover', description: 'Where the focus goes as it closes (an element, a selector, a function). Default the button.' },
          { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'Which glass the button is made of.' },
          { name: 'tempo', type: "'default' | 'quick'", description: '`quick`: it opens in 250 ms and shuts in 200.' },
          { name: 'id / aria-label', type: 'string', description: 'On the button, yours too with `asChild`. What is chosen is said after its name; a GlassField\'s label names it too.' },
          { name: 'className', type: 'string', description: 'On the button, or on the pane of GlassIconPanel: its size, its corners, its place. The panel is always open and takes `icons`, `value`, `defaultValue`, `onValueChange`, `suggested`, `groupIcons`, `clearable`, `labels`, `name`, `form`, `required` and `disabled`, as the picker does.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The button says what is chosen: “Icon of the folder, sun”.',
          'The focus stays in the search field, a `combobox` with a grid. Down goes into the icons, to the one that is chosen first; from there the arrow keys move through them, Home and End to the ends of a row (with ⌘ or Ctrl to the first and the last), Page Up and Page Down by what is in sight, and Enter takes one.',
          'Each is read by its name, the chosen one as the current one, and how many a search has found is announced. The first Escape empties the search, the second shuts the pane and the focus returns to the button.',
          'On a touch screen the pane opens without the keyboard: press the search for it.',
          'With reduced motion nothing swells or slides. Without WebGL2 the pane is frosted.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'icon-picker',
    title: 'GlassIconPicker',
    description: 'Symbolize: a round button that shows an icon, and a pane of your own icons with a search and their kinds to take another one from, held as a value and sent with a form. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-icon-picker.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'icon-picker', text: 'Icon Picker: a pane of your own icons that swells out of the one that is chosen, with a search, their kinds and a value for your form.' },
```
## task
Let people choose an icon for each of my folders, from the icon set that my app uses.
## also
icon select|symbol picker|glyph picker|folder icon|icon chooser
## skill
| Symbolize | One icon out of your own set, held as a value | `GlassIconPicker`, `GlassIconPanel` | `icon-picker` |
## imports
| `GlassIconPicker`, `GlassIconPanel` | `glass-icon-picker` | `icons` (required), `value` / `defaultValue` / `onValueChange` (names), `suggested`, `groupIcons`, `clearable`, `name`, `size`, `asChild` |
## agents
- `glass-picker-board.tsx`: the board of a picker with many small pictures (the search that keeps the focus, rows of eight of which only those in sight are on the page, the foot, the kinds). Emoji Picker and Icon Picker are this board on a pane. It knows nothing of what it shows: `find`, `keyOf`, `nameOf` and `draw` are given, and must stay the same functions, or every row is drawn again. With `chosen` it opens there. One group alone has no heading and no row of kinds; more than nine scroll sideways.
- `glass-icon-picker.tsx` (symbolize): the board with icons of the page's. It ships none. A name is spelled in words for the eye and the search. The field a form reads is filled by the browser's own setter, or an `onChange` on the form hears nothing.
## index
export { GlassIconPanel, GlassIconPicker, type GlassIcon, type GlassIconPanelProps, type GlassIconPickerLabels, type GlassIconPickerProps } from './glass-icon-picker'
## shared
Done in commits that begin with "Shared:": Emoji Picker's board now stands in `glass-picker-board.tsx`, and it can hold one (`chosen`), go without kinds, and be lower than seven rows. Emoji Picker is as before: ninety-four states of it (light, dark from right to left, a phone) have the same elements in the same places.

For the lead: `glass-picker-board.tsx` has no entry in the index, as `glass-field-list.tsx`.
## edges
- The value: one that is not in the list, `''`, `null`, refused, 80 ms late, the same again: in the test.
- Data: none, 1200 in twelve kinds, two of one name, no groups, one group, a very long name and heading, fewer and none while it is open.
- In a form: name, required, error, focus from the error, reset, fieldset off, Enter in the search does not send, the form hears of a change once.
- Pointer and finger: a press, a tap, the bin; no keyboard comes up under a finger.
- Keyboard: arrows from the held one, Enter, Escape twice, the kinds.
- Open and close: `closeOnSelect`, Escape in a Dialog shuts the pane alone, the focus returns.
- Where it stands: by machine in nine places; 320 px.
- Glass and theme, motion, React and the server: by machine.
## results
check: PASS (on the joined files). props: PASS. consistent: CONSISTENT. tsc: the known errors of dialog-lab. hooks: PASS. shoot: 8 of 8, and Emoji Picker's 12. edges: ALL PASS (Basic, Many, Empty, Long). scenes: ALL PASS; four things taken out one at a time, each failed its own case.
Opening 1200 icons with the glass drawn by the processor: 0.19 s until the first frame.
Not tried: Safari, Firefox, a real phone, a screen reader.
Judged at b56ad983 with 97 (judge-1) and 92 (judge-2, one A: a button of yours knew nothing of its field). That and the small ones are repaired, with cases.
