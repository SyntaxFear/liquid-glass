---
slug: code-editor
title: Code Editor
name: GlassCodeEditor
file: glass-code-editor.tsx
kind: forms
after: textarea
sdk: Field
---
## decided
A field for a short piece of code: a setting in JSON, a query, a style. Not a program to write programs in. No package: an editor library was looked at and brings its own field, marks and menus, which would not look or behave as the kit's.

| Piece | Part |
| --- | --- |
| the panel, the head, the letters, the colours | `GlassCodeBlock`'s, by the same `GlassPanel`, `tokensOf` and `KIND` |
| the field | the browser's own text area with clear letters, over the same letters in colour |
| what the keys do | `glass-code-keys.ts`, new, no React |
| copy, the bar, the fade at the side | `GlassCopyButton`, `GlassScrollBar`, `useSideFade` |
| the problems | rows as a menu's (`ROW_CORNERS`, `FOCUS_INSIDE`), with the sign and the red of `GlassInputError` |
| label, hint, errors | `useFieldControl`, `useInputShake` |
| late and refusing parents | `useAnswers` |

- It is a text area and not an editable `div`: typing, the clipboard, undo, spelling, a phone's keyboard and a screen reader stay the browser's. Every key of ours writes through the browser, so that ⌘Z takes it back like a letter.
- Tab indents, as in every editor, so there has to be a way out: Escape, then Tab. A screen reader hears it with the field. In a dialog the first Escape does that and the second closes.
- Letters are 16 px on a phone, where iOS else zooms in; 12, 13 or 14 px elsewhere, as Code Block's.
- The kit does not say itself what is wrong: `problems` come from the page. A line that is no longer there is not marked, and its row leads to the last one.
- It draws every line, so it is for a thousand of them and not for fifty thousand.
## page
```ts
{
    slug: 'code-editor',
    group: 'components',
    title: 'Code Editor',
    name: 'GlassCodeEditor',
    description: 'A field to write code in. It is coloured as one types, keeps the indent, closes brackets, and marks the lines that have something wrong in them.',
    verb: 'Code',
    signature: 'The letters take their colours as they are typed, and the two brackets that belong together show it.',
    hero: 'glass-code-editor-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A setting in JSON, a query, a style, a template: some lines that someone changes in the page.',
          'An example that one can change and see what happens.',
          'A field of a form whose value is code.',
        ],
        avoid: [
          'Code that is only read or copied: use Code Block.',
          'Prose, also with bold words and lists: use Textarea or Rich Text Editor.',
          'Whole files of many thousand lines, or suggestions as one types: that is a program of its own.',
        ],
      },
      { type: 'install', item: 'code-editor' },
      {
        type: 'note',
        text: 'The Field around it is UI SDK\'s, so Code Editor needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. No editor library is used.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'

const [text, setText] = useState('{ "radius": 12 }')

<GlassCodeEditor
  title="theme.json"
  lang="json"
  value={text}
  onValueChange={setText}
/>

// In a form it is a field as every other.
<GlassCodeEditor name="query" lang="sql" rows={6} required />`,
      },
      {
        type: 'p',
        text: 'Tab moves the marked lines a step in, Shift with Tab a step back. Enter keeps the indent and opens a block between two brackets. A bracket or a quote brings its other half, goes around what is marked, and is stepped over when one types it again. ⌘ or Ctrl with / makes the lines a comment and back. Alt with the up or down arrow moves them, and with Shift it copies them. All of it is taken back with ⌘Z or Ctrl+Z, as a letter is.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-code-editor-json', title: 'With what is wrong' },
      {
        type: 'p',
        text: 'Give it `problems`: each has a line, from 1, and a message for people. The line is marked, and the messages stand under the code; press one and the caret goes there. What is wrong is for you to say. Read the text on every change, and keep the last good value while it cannot be read.',
      },
      { type: 'demo', id: 'glass-code-editor-form', title: 'In a form, in a language of yours' },
      {
        type: 'p',
        text: 'It reads TypeScript, JavaScript, JSON, CSS, HTML and shell by itself, as Code Block does. For another language give it `highlight`: a function that gets the code and returns its lines, each a list of pieces with a `kind`. Keep that function outside the component. In a Field it has a label, a hint and errors, and it shakes when it is sent empty and is `required`.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value / defaultValue / onValueChange', type: 'string', default: "''", description: 'The text. You are told on every change; its line breaks are always `\\n`.' },
          { name: 'lang', type: "'tsx' | 'ts' | 'js' | 'json' | 'css' | 'html' | 'bash' | 'text' | string", default: "'text'", description: 'What it is coloured as. It also decides the sign of a comment. Another name goes to `highlight`.' },
          { name: 'highlight', type: '(code, lang) => GlassCodeToken[][]', description: 'Reads the code in place of the kit\'s own. Each piece is `{ text, kind?, className?, style? }`. Keep the function the same between renders.' },
          { name: 'problems', type: '{ line, message }[]', default: '[]', description: 'Lines with something wrong in them. They are marked, and listed under the code.' },
          { name: 'title', type: 'ReactNode', description: 'Over the code: the name of the file. It names the field, too.' },
          { name: 'lineNumbers', type: 'boolean', default: 'true', description: 'Numbers before the lines.' },
          { name: 'wrap', type: 'boolean', default: 'false', description: 'Long lines break, and do not scroll to the side.' },
          { name: 'indent', type: "number | 'tab'", default: '2', description: 'One step in: so many spaces, or a tab.' },
          { name: 'closeBrackets', type: 'boolean', default: 'true', description: 'A bracket or a quote brings its other half.' },
          { name: 'rows / maxRows', type: 'number', default: '5 / 20', description: 'The lines it has room for while empty, and those it grows to. Past them it scrolls.' },
          { name: 'copy', type: 'boolean', default: 'true', description: 'A button that copies the code.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Letters of 12, 13 or 14 px. On a phone they are 16, or the page would zoom in.' },
          { name: 'shake', type: 'boolean', default: 'true', description: 'Whether it shakes when its value is refused.' },
          { name: 'labels', type: 'Partial<GlassCodeEditorLabels>', description: 'Its own words in your language: `editor`, `keys`, `copy`, `line`.' },
          { name: 'className', type: 'string', description: 'On the panel: its width (as wide as its place), its corners (`rounded-*`) and its height (`h-*`).' },
          { name: '...rest', type: 'TextareaHTMLAttributes', description: 'What a text area takes: `name`, `form`, `required`, `disabled`, `readOnly`, `placeholder`, `maxLength`, `autoFocus`, `id`, `aria-*`. The `ref` is the text area, too.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a real text area. A screen reader reads it line by line, and finding, marking and the clipboard are the browser\'s.',
          'Tab writes, so Escape comes first to leave: Escape, then Tab. A screen reader hears that with the field. Where it is `readOnly`, Tab goes on at once.',
          'The colours, the numbers and the marks are hidden from a screen reader. The problems are read with the field, each with its line.',
          'Give it a name: a `title`, a Field\'s label or an `aria-label`. Without one it is called Code.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'code-editor', title: 'GlassCodeEditor', description: 'Code: a field that colours what is typed, keeps the indent, and marks the lines with something wrong.', entries: [liquid('glass-code-editor.tsx')], dependencies: ['@ui-sdk/core', '@ui-sdk/react'] },
```
## change
```ts
{ kind: 'new', page: 'code-editor', text: 'Code Editor: a field to write code in, coloured as one types. It keeps the indent, closes brackets, moves lines, and marks those with something wrong in them.' },
```
## task
Let people change their theme as JSON in the settings, with a preview, and show which line is wrong.
## also
editor|syntax highlighting|json editor|sql editor|code input|code field|source|ide|monospace input
## skill
| Code | A setting, a query or a style, written in the page | `GlassCodeEditor` | `code-editor` |
## imports
| `GlassCodeEditor` | `glass-code-editor` | `value` / `defaultValue` / `onValueChange`, `lang`, `highlight`, `problems`, `title`, `wrap`, `indent`, `rows` / `maxRows` |
## agents
- `glass-code-editor.tsx` (code): GlassCodeBlock's look with a real text area over it, whose letters are clear. Both must be written with the same letters to a hair (`SAME`, `SIZE`): a class on one belongs on the other, or the caret stands beside its letter; the scenes measure it. `innerRoom` asks the browser for the room some phones put inside a text area. Every edit of ours goes through `document.execCommand('insertText')`, old as it is: nothing else keeps the browser's own undo. Escape is answered once, to let Tab leave.
- `glass-code-keys.ts` (not a component): what Tab, Enter, a bracket, Backspace, a comment and a moved line do to a text and its marks. They return an edit or `null`, and `null` leaves the key to the browser.
## index
export { GlassCodeEditor, type GlassCodeEditorLabels, type GlassCodeEditorProps, type GlassCodeProblem } from './glass-code-editor'
## shared
`glass-code-block.tsx`: `const KIND` → `export const KIND`, the colours of the words. A commit of its own.
## edges
- The value: refused, 80 ms late while one types on, `null`, breaks of another system, a text from outside.
- The keys: 63 cases of `glass-code-keys.ts` by themselves, in JavaScript, Python, CSS, HTML and JSON; a text of 200,000 brackets; all of it taken back and forward by the browser's undo.
- Data: none, a thousand lines, a line far too long, German, Hebrew, Arabic and an emoji of a family, a name of a file that is too long, a reader that leaves lines out, a problem in a line that is not there.
- The clear letters over the coloured ones: the same style, place, width and height, with and without breaking lines, on a phone, in a page from right to left.
- The caret in sight: the end of a thousand lines, the end of a long line and back to its number.
- In a form: under a Field's name, required and missing, reset without a word to the page, off with its fieldset, Enter does not send.
- Pointer and finger: a press under the last line, a press on a problem.
- Keyboard: above; Escape and Tab out, `readOnly`, Escape in a dialog.
- Open and close: nothing opens.
- Where it stands, glass and theme, React and the server: by machine; light, dark, phone and no WebGL2 looked at.
- Motion: none of its own but the shake, which reduced motion leaves out.
## results
- `scenes.cjs main code-editor`: ALL PASS. `edges.cjs main code-editor`: ALL PASS. `shoot.cjs` with the three demos: ALL PASS, 12 of 12, looked at.
- `check.cjs`: CHECK PASS. `consistent.cjs main code-editor code-keys`: CONSISTENT. `hooks.sh main`: HOOKS PASS. `tsc`: the 2 known errors only.
- The test itself: ten faults put in on purpose, nine found. The tenth, a guard for letters that are being composed, is not needed where this was tried: such letters come under another name there.
- Not tried here: Safari, Firefox, a real phone (the 3 px of iOS are asked of the browser and could not be seen), a screen reader.
