---
slug: cascader
title: Cascader
name: GlassCascader
file: glass-cascader.tsx
kind: choosing
after: transfer-list
sdk: Popover, Listbox
---
## decided
One choice that lies in lists in lists. Select has one list; Tree View shows all branches at once and stays on the page; here one way is open at a time, in a field.

| Piece | Part |
| --- | --- |
| the field and its cross | `GlassInputGroup` with its `droplet`, as Combobox's |
| what opens | `GlassPopupSurface` out of the field; UI SDK's Popover |
| each list | UI SDK's Listbox, rows of 40 px in Select's look; the row whose list is open has the ground of a chosen one |
| the search | Select's: a field and a hairline over the lists |
| a list that is fetched | Combobox's words: Loading, Could not load, Retry |

Left open and decided: the value is the way, since the same name can stand in two lists; a form gets one entry for each step. A press opens, not the pointer resting on a row: it is the same for a finger. Arrow keys only move; right or Enter goes in, left goes out. With `anyLevel` a press chooses, and the chosen one pressed again shuts. Where there is no room in the field, the way there gives way to the last name. The pane goes to its new width in 250 ms and a new list fades in; reduced motion: it is there. Phone: two lists side by side, more scroll sideways to the last, and the side with more to show fades. No WebGL2: a frosted field and a frosted pane.
## page
```ts
{
    slug: 'cascader',
    group: 'components',
    title: 'Cascader',
    name: 'GlassCascader',
    description: 'One choice out of lists in lists: a country, then its region, then its city. Each press opens the next list beside the last.',
    verb: 'Descend',
    signature: 'Each list opens the next one beside it, and the pane grows with them.',
    hero: 'glass-cascader-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Choices that lie in one another, two to four deep: a place, a category, a folder.',
          'A form that would ask for a country, a region and a city one after the other.',
        ],
        avoid: [
          'One list: use Select, or Combobox where it is long.',
          'Something to look through and work in, always in view: use Tree View.',
          'Commands: use Dropdown Menu, with its submenus.',
        ],
      },
      { type: 'install', item: 'cascader' },
      {
        type: 'note',
        text: 'What opens and the lists come from UI SDK, so Cascader needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCascader } from '@/components/liquid-glass/glass-cascader'

const places = [
  { value: 'europe', label: 'Europe', children: [
    { value: 'portugal', label: 'Portugal', children: [
      { value: 'lisbon', label: 'Lisbon' },
      { value: 'porto', label: 'Porto' },
    ] },
  ] },
]

<GlassCascader aria-label="Place" options={places} value={place} onValueChange={setPlace} />`,
      },
      {
        type: 'p',
        text: '`value` is the way to the choice from the first list on, `[\'europe\', \'portugal\', \'lisbon\']`, or `null`. `onValueChange` also gets the options on the way, for their names. A form gets one entry for each step: `data.getAll(\'place\')`.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-cascader-folders', title: 'Every step, fetched as it opens' },
      {
        type: 'p',
        text: 'With `anyLevel` every option can be chosen, not only the last. An option whose `children` are an empty list is asked for with `loadChildren` as it is opened; if that fails the list says so and has a button to try again. `search` finds a choice by any words of its way, among the options that are here.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'options', type: 'GlassCascaderOption[]', required: true, description: 'The first list: `value`, `label`, and if you like `icon`, `disabled` and `children`, the options in it.' },
          { name: 'value / defaultValue', type: 'string[] | null', description: 'The way to what is chosen.' },
          { name: 'onValueChange', type: '(value, options) => void', description: 'Runs with the new way and the options on it; `null` when it is cleared.' },
          { name: 'anyLevel', type: 'boolean', default: 'false', description: 'Every step can be chosen, and the lists stay open as you go.' },
          { name: 'loadChildren', type: '(option, { signal }) => Promise<GlassCascaderOption[] | void>', description: 'Fetches what is in an option whose `children` are an empty list, once, as it is opened. Left meanwhile, `signal` aborts it.' },
          { name: 'search', type: 'string', description: 'A field over the lists: this is its placeholder and its name.' },
          { name: 'placeholder', type: 'string', default: '\'Choose\'', description: 'What the field says while nothing is chosen.' },
          { name: 'size', type: '\'sm\' | \'md\' | \'lg\'', default: '\'md\'', description: 'A field of 32, 40 or 48 px.' },
          { name: 'name / form / required', type: 'string / string / boolean', description: 'For a form, as on any field. By default the name of the Field around it.' },
          { name: 'disabled / readOnly', type: 'boolean', default: 'false', description: 'Turned off, or only to be read.' },
          { name: 'clearable / clearLabel', type: 'boolean / string', default: 'true / \'Clear\'', description: 'The cross at the field\'s end, and its accessible name.' },
          { name: 'empty / noMatchLabel', type: 'ReactNode', default: '\'Nothing here\' / \'No results\'', description: 'In a list with nothing in it, and where the search finds nothing.' },
          { name: 'loadingLabel / errorLabel / retryLabel', type: 'string', default: '\'Loading\' / \'Could not load\' / \'Retry\'', description: 'The words of a list that is fetched.' },
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open: boolean) => void', description: 'Whether the lists are open.' },
          { name: 'surface / tempo', type: 'GlassSurface / GlassTempo', description: 'The glass of the field, and how fast it opens, as on Select.' },
          { name: 'className', type: 'string', description: 'Its width (`w-full`; 18rem by default) and its place.' },
          { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'The whole.' },
          { name: '…', type: 'div props', description: '`id` and the `aria-*` names go to the button in the field, every other native prop to the whole.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The field is a button that says its label and the whole way. What opens is a dialog with a named list for each step.',
          'In a list the arrow keys, Home, End and a letter move. The arrow to the end or Enter goes into the next list, the other arrow back out; right to left they are turned round.',
          'It opens with the focus on what is chosen, or in the search. Escape shuts it and leaves the choice as it was.',
          'While a list is fetched the focus waits on its row, and goes in once it is there.',
          'With reduced motion the lists are simply there. Without WebGL2 field and pane are frosted.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'cascader',
    title: 'GlassCascader',
    description: 'Descend: one choice out of lists in lists, a country, its region, its city, each list beside the last, with a search, lists that are fetched and one form entry for each step. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-cascader.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'cascader', text: 'Cascader: one choice out of lists in lists, each beside the last, in one field.' },
```
## task
In the form for a new product, let the seller choose its category, three levels deep, with a search over all of them.
## also
cascading select|nested select|dependent dropdowns|category picker|location picker|miller columns|multi-level select
## skill
| Descend | One choice that lies in lists in lists: a place, a category, a folder | `GlassCascader` | `cascader` |
## imports
| `GlassCascader` | `glass-cascader` | `options`, `value`, `onValueChange`, `anyLevel`, `loadChildren`, `search`, `placeholder`, `size` |
## agents
- `glass-cascader.tsx` (descend): the value is a way (`string[]`), never one name. `Lists` is on the page only while it is open, so it begins at the choice each time; what was fetched is kept in the field, by way. The lists are Listboxes with `deselectable`, so that a press on the open row is told too. The pane's size as it is seen comes from a ResizeObserver: the slide begins there, also in the middle of another.
## index
export { GlassCascader, type GlassCascaderOption, type GlassCascaderProps } from './glass-cascader'
## shared
none
## edges
- The value: a parent that refuses, one 80 ms late, one that changes it while it is open; a way that is not known; the same name in two lists.
- Data: none, 60 by 60, long words, Arabic; the open option taken away; options that are off; an option with nothing in it.
- Lists that are fetched: left or shut meanwhile, failing, tried again, two deep by the keys, not asked twice.
- In a form: `required`, the Field's label and name, reset, one `change` for a choice and none for looking around or typing; no id twice.
- Pointer and finger: five quick presses, a press beside it, taps at 390 px.
- Keyboard: the whole job, right to left too; the focus on opening, on shutting, while a list comes.
- Open and close: `open` of yours; turned off while it is open.
- Where it stands: by machine in nine places; 390 and 320 px.
- Glass and theme: by machine; field, pane, dark, no WebGL2.
- Motion: sampled frame by frame; reduced has none.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
