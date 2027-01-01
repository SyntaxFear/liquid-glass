<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCodeEditor

> A field to write code in. It is coloured as one types, keeps the indent, closes brackets, and marks the lines that have something wrong in them.

```tsx
'use client'

import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'

const code = `import { useState } from 'react'

/** The boats that still leave today. */
export function Ferries({ pier = 2 }: { pier?: number }) {
  const [open, setOpen] = useState(false)
  const next = useNextFerry(pier, { every: 20 })

  if (!next) return <p>The last one has gone.</p>
  return <Departure at={next.time} open={open} />
}`

// Write in it. Enter keeps the indent, a bracket brings its other half, and the caret beside one marks both.
// Mark some lines and press Tab, or ⌘ or Ctrl with /. Alt and an arrow key move a line. Escape, then Tab, leaves.
export default function Demo() {
  return <GlassCodeEditor title="ferries.tsx" lang="tsx" defaultValue={code} className="max-w-2xl" />
}
```

**Use it for**

- A setting in JSON, a query, a style, a template: some lines that someone changes in the page.
- An example that one can change and see what happens.
- A field of a form whose value is code.

**Not for**

- Code that is only read or copied: use Code Block.
- Prose, also with bold words and lists: use Textarea or Rich Text Editor.
- Whole files of many thousand lines, or suggestions as one types: that is a program of its own.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/code-editor.json
```

> The Field around it is UI SDK's, so Code Editor needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. No editor library is used.

## Usage

```tsx
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'

const [text, setText] = useState('{ "radius": 12 }')

<GlassCodeEditor
  title="theme.json"
  lang="json"
  value={text}
  onValueChange={setText}
/>

// In a form it is a field as every other.
<GlassCodeEditor name="query" lang="sql" rows={6} required />
```

Tab moves the marked lines a step in, Shift with Tab a step back. Enter keeps the indent and opens a block between two brackets. A bracket or a quote brings its other half, goes around what is marked, and is stepped over when one types it again. ⌘ or Ctrl with / makes the lines a comment and back. Alt with the up or down arrow moves them, and with Shift it copies them. All of it is taken back with ⌘Z or Ctrl+Z, as a letter is.

## Examples

### With what is wrong

```tsx
'use client'

import { useMemo, useState } from 'react'

import { GlassCodeEditor, type GlassCodeProblem } from '@/components/liquid-glass/glass-code-editor'

const start = `{
  "name": "Pier 4",
  "color": "#0088ff",
  "radius": 28
}`

type Sign = { name: string; color: string; radius: number }

/** What the text says, or what is wrong with it. */
function read(text: string): { sign?: Sign; problems: GlassCodeProblem[] } {
  const lineOf = (key: string) => text.split('\n').findIndex((line) => line.includes(`"${key}"`)) + 1 || 1
  let all: Partial<Sign>
  try {
    all = JSON.parse(text)
  } catch (error) {
    // (Some browsers say the place, some the line, some only show a piece of the text; and where it ends too soon they say nothing.)
    const said = String(error)
    const near = /"([^]+)"(?:\.\.\.)? is not/.exec(said)?.[1]
    const place = /position (\d+)/.exec(said)?.[1] ?? (near ? text.indexOf(near) + (said.includes(', ...') ? 10 : 0) : text.length)
    const line = Number(/line (\d+)/.exec(said)?.[1] ?? text.slice(0, Number(place)).split('\n').length)
    return { problems: [{ line, message: 'This is not JSON: a comma, a quote or a bracket is missing here or just before.' }] }
  }
  const problems: GlassCodeProblem[] = []
  if (typeof all?.name !== 'string') problems.push({ line: lineOf('name'), message: 'The sign needs a name.' })
  if (!/^#[\da-f]{6}$/i.test(String(all?.color))) problems.push({ line: lineOf('color'), message: 'A color has six digits: #0088ff.' })
  if (typeof all?.radius !== 'number' || all.radius < 0 || all.radius > 48) problems.push({ line: lineOf('radius'), message: 'The radius goes from 0 to 48.' })
  return problems.length ? { problems } : { sign: all as Sign, problems }
}

// Change the color or the radius: the sign over it follows. Take a comma away, or write 200, and the line is marked
// and says why; the sign stays as it was. Press what it says to go to the line.
export default function Demo() {
  const [text, setText] = useState(start)
  const { sign, problems } = useMemo(() => read(text), [text])
  const [last, setLast] = useState(sign!)
  if (sign && sign.name + sign.color + sign.radius !== last.name + last.color + last.radius) setLast(sign)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <div className="grid h-24 w-48 max-w-full place-items-center overflow-hidden px-4 text-center text-xl font-semibold text-white transition-[border-radius,background-color] duration-150" style={{ background: last.color, borderRadius: last.radius }}>
        <span className="max-w-full truncate rounded-full bg-black/45 px-3 py-0.5">{last.name}</span>
      </div>
      <GlassCodeEditor title="sign.json" lang="json" value={text} onValueChange={setText} problems={problems} />
    </div>
  )
}
```

Give it `problems`: each has a line, from 1, and a message for people. The line is marked, and the messages stand under the code; press one and the caret goes there. What is wrong is for you to say. Read the text on every change, and keep the last good value while it cannot be read.

### In a form, in a language of yours

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeEditor, type GlassCodeToken } from '@/components/liquid-glass/glass-code-editor'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'

const WORDS = /('[^'\n]*'?)|(--.*)|\b(select|from|where|and|or|order by|group by|limit|join|on|as|desc|asc|insert|into|values|update|set|delete)\b|(\b\d+(?:\.\d+)?\b)/gi

/** A language the kit does not know: a few lines that say what each word is. */
const sql = (code: string): GlassCodeToken[][] =>
  code.split('\n').map((line) => {
    const tokens: GlassCodeToken[] = []
    let at = 0
    for (const found of line.matchAll(WORDS)) {
      if (found.index > at) tokens.push({ text: line.slice(at, found.index) })
      tokens.push({ text: found[0], kind: found[1] ? 'string' : found[2] ? 'comment' : found[3] ? 'keyword' : 'number' })
      at = found.index + found[0].length
    }
    if (at < line.length) tokens.push({ text: line.slice(at) })
    return tokens
  })

// In a form it is a field as every other. Send it empty: it shakes and says what is missing. The colours are from a
// reader of the page's own, for SQL.
export default function Demo() {
  const [sent, setSent] = useState(0)
  return (
    <form
      className="flex w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(String(new FormData(event.currentTarget).get('query')).split('\n').length)
      }}
    >
      <GlassField name="query">
        <GlassFieldLabel>Query</GlassFieldLabel>
        <GlassCodeEditor required lang="sql" highlight={sql} rows={6} defaultValue={"select name, seats\nfrom boats\nwhere pier = 4 and seats > 30\norder by name -- the large ones"} />
        <GlassFieldHint>Reads only. Nothing is changed.</GlassFieldHint>
        <GlassInputError match="valueMissing">Write a query first.</GlassInputError>
      </GlassField>
      <div className="flex items-center justify-between gap-4">
        <span role="status" className="min-w-0 text-sm text-neutral-600 dark:text-neutral-400">
          {sent ? `Sent: ${sent} lines` : 'Not sent yet'}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Run
        </GlassButton>
      </div>
    </form>
  )
}
```

This example also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

It reads TypeScript, JavaScript, JSON, CSS, HTML and shell by itself, as Code Block does. For another language give it `highlight`: a function that gets the code and returns its lines, each a list of pieces with a `kind`. Keep that function outside the component. In a Field it has a label, a hint and errors, and it shakes when it is sent empty and is `required`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `string` | `''` | The text. You are told on every change; its line breaks are always `\n`. |
| `lang` | `'tsx' \| 'ts' \| 'js' \| 'json' \| 'css' \| 'html' \| 'bash' \| 'text' \| string` | `'text'` | What it is coloured as. It also decides the sign of a comment. Another name goes to `highlight`. |
| `highlight` | `(code, lang) => GlassCodeToken[][]` | — | Reads the code in place of the kit's own. Each piece is `{ text, kind?, className?, style? }`. Keep the function the same between renders. |
| `problems` | `{ line, message }[]` | `[]` | Lines with something wrong in them. They are marked, and listed under the code. |
| `title` | `ReactNode` | — | Over the code: the name of the file. It names the field, too. |
| `lineNumbers` | `boolean` | `true` | Numbers before the lines. |
| `wrap` | `boolean` | `false` | Long lines break, and do not scroll to the side. |
| `indent` | `number \| 'tab'` | `2` | One step in: so many spaces, or a tab. |
| `closeBrackets` | `boolean` | `true` | A bracket or a quote brings its other half. |
| `rows / maxRows` | `number` | `5 / 20` | The lines it has room for while empty, and those it grows to. Past them it scrolls. |
| `copy` | `boolean` | `true` | A button that copies the code. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Letters of 12, 13 or 14 px. On a phone they are 16, or the page would zoom in. |
| `shake` | `boolean` | `true` | Whether it shakes when its value is refused. |
| `labels` | `Partial<GlassCodeEditorLabels>` | — | Its own words in your language: `editor`, `keys`, `copy`, `line`. |
| `className` | `string` | — | On the panel: its width (as wide as its place), its corners (`rounded-*`) and its height (`h-*`). |
| `...rest` | `TextareaHTMLAttributes` | — | What a text area takes: `name`, `form`, `required`, `disabled`, `readOnly`, `placeholder`, `maxLength`, `autoFocus`, `id`, `aria-*`. The `ref` is the text area, too. |

## Accessibility

- It is a real text area. A screen reader reads it line by line, and finding, marking and the clipboard are the browser's.
- Tab writes, so Escape comes first to leave: Escape, then Tab. A screen reader hears that with the field. Where it is `readOnly`, Tab goes on at once.
- The colours, the numbers and the marks are hidden from a screen reader. The problems are read with the field, each with its line.
- Give it a name: a `title`, a Field's label or an `aria-label`. Without one it is called Code.

Source: https://liquidglasskit.vercel.app/docs/code-editor
