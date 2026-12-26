---
slug: tree-table
title: Tree Table
name: GlassTreeTable
file: glass-tree-table.tsx
kind: lists
after: data-table
sdk: none
---
## decided
Rows that hold rows, with figures in columns. Tree View has names alone; Data Table has rows that are all alike.

| Piece | Part |
| --- | --- |
| the table, its pane, header, bar | `GlassTable` and its parts |
| the boxes | `CheckboxPlain`, as in Data Table |
| the chevron | the kit's `Glyph`, turning as Tree View's |
| a wait | `GlassSpinner size="xs"` in the chevron's place |
| none | `GlassEmptyState size="sm"` |
| rows that slide, the pane's height | Data Table's way: `SLIDE`, `slideHeight`, `followGlass` |

Left open and decided: a press on the name opens; a figure is only read and can be marked. The row has the focus, not the cell. No sorting, filter or pages: those are Data Table's. No cards on a phone: a tree loses its shape there, so it scrolls sideways and the names may stay (`stickyColumn`). The names of the props are Data Table's for the columns, the data and what is chosen, and Tree View's for what is open. Reduced motion: rows are at their places at once. No WebGL2: a frosted pane.
## page
```ts
{
    slug: 'tree-table',
    group: 'components',
    title: 'Tree Table',
    name: 'GlassTreeTable',
    description: 'A table whose rows hold rows: a budget and what it is made of, folders and their sizes. A press opens a row, and the figures keep their columns.',
    verb: 'Nest',
    signature: 'Rows in rows, and every figure still in its column.',
    hero: 'glass-tree-table-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Totals and what they are made of: a budget, hours, stock.',
          'Folders or parts with a size, a date, a state beside each.',
        ],
        avoid: [
          'Names alone: use Tree View, where they can be moved and renamed too.',
          'Rows that are all alike, to sort and to filter: use Data Table.',
          'A few rows that open on a text: use Accordion.',
          'More than a few hundred rows open at once: let them come with `loadChildren`, or use the pages of Data Table.',
        ],
      },
      { type: 'install', item: 'tree-table' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

const columns: GlassTreeTableColumn<Post>[] = [
  { accessor: 'name', header: 'Name' },
  { accessor: 'spent', header: 'Spent', align: 'end', cell: (post) => money(post.spent) },
]

<GlassTreeTable
  aria-label="Budget"
  columns={columns}
  data={[{ id: 'travel', name: 'Travel', spent: 1080, children: [{ id: 'trains', name: 'Trains', spent: 284 }] }]}
  defaultExpanded={['travel']}
/>`,
      },
      {
        type: 'p',
        text: 'What is in a row is its `children`; yours are called something else: say so with `childRows`. A row is known by its `id`, or by what `rowId` gives. The first column holds the names and has the room that the others leave; give the others a `width`, and they stay as wide when longer figures come out.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-tree-table-files', title: 'Files that are fetched, and boxes to tick' },
      {
        type: 'p',
        text: 'With `loadChildren` an empty list is asked for the first time it opens. With `selectable` a row that holds others stands for all of them: `selected` lists the ticked rows that hold no others.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'columns', type: 'GlassTreeTableColumn<Row>[]', required: true, description: '`accessor` and `header`, and if you like `cell`, `align`, `width` (at least, in px) and `id`. The first holds the names. Keep the array the same between renders.' },
          { name: 'data', type: 'Row[]', required: true, description: 'The rows, each with what is in it.' },
          { name: 'childRows', type: '(row) => Row[] | undefined', description: 'What is in a row. A list makes it one that opens. By default its `children`.' },
          { name: 'rowId', type: '(row) => string', description: 'What tells a row from all the others. By default its `id`, else its place.' },
          { name: 'icon', type: '(row, open) => ReactNode', description: 'An icon before the name.' },
          { name: 'expanded / defaultExpanded', type: 'string[]', description: 'The rows that are open.' },
          { name: 'onExpandedChange', type: '(expanded: string[]) => void', description: 'Runs with the rows that are open.' },
          { name: 'loadChildren', type: '(row, { signal }) => Promise<Row[] | void>', description: 'Fetches what is in an empty row, the first time it opens. If it fails the row shuts, and the next press tries again.' },
          { name: 'selectable', type: 'boolean', default: 'false', description: 'A box to tick before each row, and one in the header for all.' },
          { name: 'selected / defaultSelected', type: 'string[]', description: 'The ticked rows that hold no others.' },
          { name: 'onSelectedChange', type: '(selected: string[]) => void', description: 'Runs with them.' },
          { name: 'density', type: '\'compact\' | \'default\' | \'relaxed\'', default: '\'default\'', description: 'Rows of 36, 44 or 52 px.' },
          { name: 'stickyHeader / stickyColumn', type: 'boolean', default: 'false', description: 'The header, or the names, stay while the rest goes by under them. For the header give it a height.' },
          { name: 'variant', type: '\'panel\' | \'bare\'', default: '\'panel\'', description: '`bare` has nothing under it, for a card or a panel of your own.' },
          { name: 'empty', type: 'ReactNode', default: '\'Nothing here\'', description: 'In an open row with nothing in it, and in a table with no rows.' },
          { name: 'selectLabel / selectAllLabel', type: 'string', default: '\'Select\' / \'Select all\'', description: 'The accessible names of the boxes.' },
          { name: 'loadingLabel / errorLabel', type: 'string', default: '\'Loading\' / \'Not loaded\'', description: 'What is read out while a row\'s own are fetched, and what stands beside one where that failed.' },
          { name: 'className', type: 'string', description: 'On the whole: its width (that of its place by default) and its height, in which the rows scroll.' },
          { name: '…', type: 'table props', description: 'Every other native prop goes to the table: `aria-label`, `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a tree of rows (`treegrid`): each says its level, its place among its own, and whether it is open.',
          'It is one stop of the Tab key. Up and down go from row to row, right opens and goes in, left goes out and shuts, Home and End go to the ends, letters to a name. Right to left the two change places.',
          'Enter opens and shuts, and so does Space; with `selectable`, Space ticks.',
          'Shut a row with the focus in it, or take that row away, and the one around it has the focus.',
          'With reduced motion rows are at their places at once. Without WebGL2 the pane is a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'tree-table',
    title: 'GlassTreeTable',
    description: 'Nest: a table whose rows hold rows, with their figures in columns, boxes that stand for all that is in a row, and rows fetched as one opens, on one pane of glass.',
    entries: [liquid('glass-tree-table.tsx')],
    dependencies: [],
  },
```
## change
```ts
{ kind: 'new', page: 'tree-table', text: 'Tree Table: rows that hold rows, with their figures in columns.' },
```
## task
Show our budget as a table where I can open each department and see what its total is made of.
## also
treegrid|tree grid|nested table|expandable rows|hierarchical table|outline table
## skill
| Nest | Rows that hold rows, with figures in columns | `GlassTreeTable` | `tree-table` |
## imports
| `GlassTreeTable` | `glass-tree-table` | `columns`, `data`, `childRows`, `rowId`, `expanded`, `loadChildren`, `selectable`, `selected`, `icon` |
## agents
- `glass-tree-table.tsx` (nest): GlassTable's parts with `role="treegrid"`; the rows are a flat list made from the tree, and slide as Data Table's do (`Moves`, asked just before React changes the page). The row has the focus and its ring is drawn round the name, since a column that stays would cover one round the row. `selected` holds only rows with none in them; an id that was ticked before its own came stands for all of them (`tickedOf`).
## index
export { GlassTreeTable, type GlassTreeTableColumn, type GlassTreeTableProps } from './glass-tree-table'
## shared
none
## edges
- The value: what is open and what is ticked with a parent that refuses and one that is late; ids that are not in the data stay in the value.
- Data: none, 1240 rows, five levels, long words, Arabic; a row taken away with the focus in it, the last one, all, and back; fetched rows that come, fail, come late or never.
- In a form: the boxes send nothing; a field of yours in a cell keeps its keys, and Enter in it sends the form.
- Pointer and finger: a press on a name, on a figure, five quick ones; Shift from box to box marks no words; a tap.
- Keyboard: every key, right to left too; the ring with the keys and not after a press.
- Open and close: five quick presses in the middle of the slide end at rest, end to end.
- Where it stands: by machine in nine places; bare on a card, `w-80 rounded-2xl`, 390 px.
- Glass and theme: by machine; one pane.
- Motion: sampled frame by frame; reduced has none.
- React and the server: by machine; unmounted while it fetches: called off.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
