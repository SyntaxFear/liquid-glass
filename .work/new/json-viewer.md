---
slug: json-viewer
title: JSON Viewer
name: GlassJsonViewer
file: glass-json-viewer.tsx
kind: content
after: code-block
sdk: none
---
## decided
Data to look through. Code Block shows a text as it is written; here each value is a row that opens.

| Piece | Part |
| --- | --- |
| the rows, however many | `GlassVirtualList`, bare; its `<li>` are the rows (`rowProps`) |
| the pane | one `GlassPanel` |
| the colours | Code Block's `KIND` |
| the buttons | `GlassCopyButton variant="soft" size="sm"` |
| the search | Select's: a field and a hairline over the rows; `matched` |
| the chevron, the slide | `Glyph`, `TURNS`, `SLIDE`, as in Tree View |
| none | `GlassEmptyState size="sm"` |

Left open and decided: `data` is a value, not a text, so a wrong text is yours to catch. A row is known by its JSON Pointer. No editing. No brackets that close: how many it holds stands beside the name. Like Code Block it runs left to right on every page, and so do its arrow keys. A text past 240 letters is cut until it is pressed. It ends at 24rem and scrolls, else a big one would fill the page. Reduced motion: rows are at their places at once. No WebGL2: a frosted pane.
## page
```ts
{
    slug: 'json-viewer',
    group: 'components',
    title: 'JSON Viewer',
    name: 'GlassJsonViewer',
    description: 'Data to look through: the answer of a server, a log, a settings file. Each value is a row that opens, can be found and can be copied by itself.',
    verb: 'Inspect',
    signature: 'Open what you need, copy what you point at.',
    hero: 'glass-json-viewer-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The answer of a server, an event in a log, a file of settings, for people who work with them.',
          'Data too long to read as a text: a hundred thousand rows are as quick as ten.',
        ],
        avoid: [
          'Code, or a short piece of JSON to be copied whole: use Code Block.',
          'Facts for everybody: use Description List or Table, with names in plain words.',
          'Folders, or a menu of pages: use Tree View.',
          'To change the data: use a form.',
        ],
      },
      { type: 'install', item: 'json-viewer' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'

<GlassJsonViewer
  title="order.json"
  data={{ id: 4120, status: 'paid', items: [{ sku: 'LAMP-02', price: 48.5 }] }}
/>`,
      },
      {
        type: 'p',
        text: '`data` is a value, not a text: call `JSON.parse` first. It may hold what JSON does not know, such as a Date, a Map, a Set, a bigint or `undefined`. What holds itself is said and not followed. Keep the same `data` between renders: a new object is read again.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-json-viewer-log', title: 'Twenty thousand events, with a search' },
      {
        type: 'p',
        text: 'With `search` a field stands over the rows. It looks through names and values, in what is shut too, and leaves what matches and the way to it. Empty it, or press Escape, and all is open as it was.',
      },
      {
        type: 'p',
        text: 'A row is known by the way to it, as a JSON Pointer: `/items/0/sku`. In a name, `/` is written `~1` and `~` is written `~0`. That is what `expanded` and `defaultExpanded` take.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: 'unknown', required: true, description: 'What is shown: any value.' },
          { name: 'title', type: 'ReactNode', description: 'Over it: a file\'s name, an address. It is its accessible name too.' },
          { name: 'expanded', type: 'string[]', description: 'The rows that are open, when they are yours to keep.' },
          { name: 'defaultExpanded', type: 'number | string[]', default: '1', description: 'What is open at first: so many levels, or the rows by their pointers. `Infinity`: everything.' },
          { name: 'onExpandedChange', type: '(expanded: string[]) => void', description: 'Runs with the rows that are open. What is opened and shut while something is searched is not told.' },
          { name: 'search', type: 'string', description: 'A field over the rows that finds a name or a value. This is its placeholder and its name.' },
          { name: 'copy', type: 'boolean', default: 'true', description: 'A button that copies all of it, beside the title or the search, and one at the end of the row the pointer is on.' },
          { name: 'size', type: '\'sm\' | \'md\' | \'lg\'', default: '\'md\'', description: 'Rows of 28, 32 or 40 px, letters of 12, 13 or 14.' },
          { name: 'variant', type: '\'panel\' | \'bare\'', default: '\'panel\'', description: '`bare` has nothing under it, for a card or a panel of your own.' },
          { name: 'countLabel', type: '(count, kind) => string', default: '`3 items`, `4 keys`', description: 'What stands beside a row that holds others. `kind` is `array` or `object`.' },
          { name: 'foundLabel', type: '(count: number) => string', default: '`2 found`', description: 'Beside the search: how many rows match.' },
          { name: 'noMatchLabel', type: 'ReactNode', default: '\'No results\'', description: 'Shown when nothing matches.' },
          { name: 'circularLabel', type: 'string', default: '\'Circular\'', description: 'What stands for a value that holds itself.' },
          { name: 'copyLabel / copyRowLabel', type: 'string', default: '\'Copy all\' / \'Copy\'', description: 'The names of the two buttons.' },
          { name: 'className', type: 'string', description: 'On the pane: its width, its height (`h-80`) in place of up to 24rem, its corners.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the pane; `aria-label` names the rows.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a `tree`: each row says its level, its place among its own, and whether it is open. Give it a `title` or an `aria-label`.',
          'It is one stop of the Tab key. Up and down go from row to row, right opens and goes in, left shuts and goes out, Home and End go to the ends, `*` opens all beside a row, letters go to a name.',
          'Enter and Space open and shut. Ctrl or ⌘ and C copies the row one is on; words that are marked are copied as ever.',
          'In the search, down goes to the rows and Escape empties it. How many match is read out.',
          'With reduced motion rows are at their places at once. Without WebGL2 the pane is a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'json-viewer',
    title: 'GlassJsonViewer',
    description: 'Inspect: data as rows that open, each with its own copy button, a search through names and values, and a hundred thousand rows as quick as ten, on one pane of glass.',
    entries: [liquid('glass-json-viewer.tsx')],
    dependencies: [],
  },
```
## change
```ts
{ kind: 'new', page: 'json-viewer', text: 'JSON Viewer: data as rows that open, can be found and can be copied one by one.' },
```
## task
Show the raw answer of our server on the order page so that support can open it, search it and copy a part.
## also
json tree|object inspector|data inspector|json explorer|payload viewer|response viewer|json formatter
## skill
| Inspect | Raw data to look through: a server's answer, a log | `GlassJsonViewer` | `json-viewer` |
## imports
| `GlassJsonViewer` | `glass-json-viewer` | `data`, `title`, `expanded`, `defaultExpanded`, `search`, `copy`, `size`, `variant` |
## agents
- `glass-json-viewer.tsx` (inspect): the data as a flat list of rows on `GlassVirtualList`, whose `<li>` are the tree's rows (`rowProps`). A row is its JSON Pointer; what is open is so many levels and the rows turned the other way since (`turned`), so data that comes later opens as deep. A row far away takes the focus as it is drawn (`goal`, `Line`). It stays `dir="ltr"`, as Code Block does.
## index
export { GlassJsonViewer, type GlassJsonViewerProps } from './glass-json-viewer'
## shared
- `glass-code-block.tsx`: `KIND`, its colours, is exported. Nothing else changed.
- `glass-virtual-list.tsx` (new too): `rowProps`, native props for a row's `<li>`; an empty list with a height of its own has its words in the middle. `glass-rows.ts`: it leaves Home and End to a tree in it, as it does to a listbox.
## edges
- The value: `expanded` kept by a parent, one that refuses, data that come late or change with the focus in a row that is taken away.
- Data: an empty object, an empty list, `undefined`, a text alone, a hundred thousand rows, twelve deep, long words, Arabic, names with `/`, `~` or nothing in them; a Date, a Map, a Set, a bigint, NaN, -0, a symbol, a function, an error, bytes, one that throws as it is read, one that holds itself, the same thing twice.
- In a form: the search is no field of it.
- Pointer and finger: a press on a row, on its button, five quick ones, a double press that marks no words; a tap.
- Keyboard: every key, in a hundred thousand too, right to left; Ctrl and C.
- Open and close: rows slide and do not jump; a long text makes room.
- Where it stands: by machine in nine places; bare on a card, `h-64 w-80`, 320 px.
- Glass and theme: by machine; one pane.
- Motion: sampled frame by frame; reduced has none.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
