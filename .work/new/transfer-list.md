---
slug: transfer-list
title: Transfer List
name: GlassTransferList
file: glass-transfer-list.tsx
kind: choosing
after: listbox
sdk: Listbox
---
## decided
Two lists, and what goes from one to the other. Listbox with `multiple` ticks in one list; here what was taken stands by itself, and is seen whole.

| Piece | Part |
| --- | --- |
| the lists | two `GlassListbox`, `activation="manual"`, `marks="check"` |
| the arrows | two `GlassButton` of 40 px |
| the box over each list | `CheckboxPlain` |
| the filter | `GlassInput`, matched as in Data Table |
| none, none found | `GlassEmptyState size="sm"` |
| the form | an unseen `<select multiple>`: one entry for each, `required` by the browser |

Left open and decided: both sides keep the order of `options`, so what is sent back stands where it stood; no order of the visitor's own (that is Sortable List's) and no dragging. A double press sends one alone. The arrows are never `disabled` but `aria-disabled`, or the focus would be lost with the last one. Phone: one list above the other, by the width of the place. Reduced motion: rows are at their places at once. No WebGL2: frosted panes.
## page
```ts
{
    slug: 'transfer-list',
    group: 'components',
    title: 'Transfer List',
    name: 'GlassTransferList',
    description: 'Two lists side by side: what there is, and what has been taken from it. Tick some, press the arrow, and they go over.',
    verb: 'Allocate',
    signature: 'What is taken leaves one list and stands in the other.',
    hero: 'glass-transfer-list-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Taking a good number from many, where what was taken should be seen by itself: people for a team, columns for a report.',
          'Rights, features or channels that somebody has or has not.',
        ],
        avoid: [
          'A few of a few: use Checkbox, or Listbox with `multiple`.',
          'Little room: use Multi Select.',
          'Putting things in an order: use Sortable List.',
        ],
      },
      { type: 'install', item: 'transfer-list' },
      {
        type: 'note',
        text: 'The lists come from UI SDK, so Transfer List needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

<GlassTransferList
  aria-label="Columns of the report"
  options={[
    { value: 'name', label: 'Name' },
    { value: 'city', label: 'City' },
    { value: 'total', label: 'Total' },
  ]}
  value={columns}
  onValueChange={setColumns}
/>`,
      },
      {
        type: 'p',
        text: '`value` is what is in the second list, in the order of `options`: that is the order on both sides, so what is sent back stands where it stood. An option with `disabled` stays on its side.',
      },
      {
        type: 'p',
        text: 'A press ticks a row, and the arrow takes all that are ticked over. A double press sends one alone. The box over a list ticks all that it shows.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-transfer-list-team', title: 'In a form, with a filter' },
      {
        type: 'p',
        text: 'With `filterable` each list has a field over it. What it hides stays ticked, and goes along. In a Field the whole has its label, its name and its message; a form gets one entry for each that was taken.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'options', type: 'GlassListboxOption[]', required: true, description: 'All there is, as in Listbox: `value`, `label`, and if you like `description`, `icon`, `trailing`, `group`, `disabled`.' },
          { name: 'value / defaultValue', type: 'string[]', description: 'What is in the second list.' },
          { name: 'onValueChange', type: '(value: string[]) => void', description: 'Runs with what is in it now.' },
          { name: 'fromLabel / toLabel', type: 'string', default: '\'Available\' / \'Chosen\'', description: 'The names of the two lists.' },
          { name: 'filterable', type: 'boolean', default: 'false', description: 'A field over each list: only what has every word in it is shown.' },
          { name: 'size', type: '\'sm\' | \'md\' | \'lg\'', default: '\'md\'', description: 'Rows of 32, 40 or 48 px.' },
          { name: 'name / form / required', type: 'string / string / boolean', description: 'For a form, as on any field. By default the name of the Field around it.' },
          { name: 'disabled / readOnly', type: 'boolean', default: 'false', description: 'Turned off, or only to be read.' },
          { name: 'empty', type: 'ReactNode', default: '\'Nothing here\'', description: 'Shown in a list with nothing in it.' },
          { name: 'addLabel / removeLabel', type: 'string', default: '\'Add\' / \'Remove\'', description: 'The accessible names of the arrows.' },
          { name: 'filterLabel / clearFilterLabel / selectAllLabel', type: 'string', default: '\'Filter\' / \'Clear the filter\' / \'Select all\'', description: 'The words of the fields and of the boxes.' },
          { name: 'countLabel', type: '(ticked, all) => string', description: 'Beside a list\'s name: `6`, or `2 of 6` while some are ticked.' },
          { name: 'movedLabel', type: '(count, list) => string', description: 'What a screen reader hears once some have gone over: `2 moved to Chosen`.' },
          { name: 'noMatchLabel', type: '(filter) => string', description: 'Where nothing matches the filter.' },
          { name: 'className', type: 'string', description: 'On the whole: its width (that of its place by default) and its height (`h-96`); the lists are 15rem high by default. In a Dialog give it a height: one above the other they are 516 px, more than a low window has.' },
          { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'The whole.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the whole: `aria-label`, `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a group with its name, and in it two lists with theirs. Name it with `aria-label`, or by a Field.',
          'In a list the arrow keys move and Space ticks; Tab goes on to the arrows. The arrow that was pressed keeps the focus.',
          'What has gone over is said once: 2 moved to Chosen.',
          'Send a form that asks for one at least with none, and the focus goes to the first list.',
          'With reduced motion rows are at their places at once. Without WebGL2 the panes and the arrows are frosted ones.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'transfer-list',
    title: 'GlassTransferList',
    description: 'Allocate: two lists side by side, what there is and what has been taken from it, with arrows between them, a filter over each and one form entry for each that was taken. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-transfer-list.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'transfer-list', text: 'Transfer List: what there is and what has been taken from it, in two lists side by side.' },
```
## task
Let an admin move people from everybody in the company into a project team, with a search over both lists.
## also
dual listbox|dual list|shuttle|pick list|two lists|assign|move between lists
## skill
| Allocate | Take a good number from many, and see what was taken by itself | `GlassTransferList` | `transfer-list` |
## imports
| `GlassTransferList` | `glass-transfer-list` | `options`, `value`, `onValueChange`, `fromLabel`, `toLabel`, `filterable`, `size` |
## agents
- `glass-transfer-list.tsx` (allocate): two GlassListboxes inside a Field of their own, so that a GlassField around it names the whole and not the first list. What is shown goes before the parent's answer (`useAnswers` on the value as text). The arrows are `aria-disabled` and never `disabled`: they have the focus as the last ones go over. A form reads the unseen `<select multiple>`; the ticks and the filters are no change of a form.
## index
export { GlassTransferList, type GlassTransferListProps } from './glass-transfer-list'
## shared
none
## edges
- The value: a parent that refuses, one 80 ms late with three quick presses, one whose array is new at every render; a value that is no option stays in it.
- Data: none, a thousand, long words, Arabic; one taken away while it is ticked; groups; ones that stay on their side.
- In a form: `required`, the Field's label, name and `disabled`, reset, a reset that is stopped, one `change` for each time some go over and none for a tick; no id twice.
- Pointer and finger: ticks, arrows, a double press beside other ticks; taps.
- Keyboard: the whole job; the focus stays on the arrow.
- Open and close: nothing opens.
- Where it stands: by machine in nine places; 390 and 320 px, `h-96 w-[30rem]`.
- Glass and theme: by machine; two panes and the arrows.
- Motion: sampled frame by frame; reduced has none.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
