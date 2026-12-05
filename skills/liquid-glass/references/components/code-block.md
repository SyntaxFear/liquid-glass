<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCodeBlock

> Code to read and to copy: coloured, numbered, with the lines that matter marked, a tab for each file, and a change shown line by line.

```tsx
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

const code = `
import { useState } from 'react'

/** The boats that still leave today. */
export function Ferries({ pier = 2 }: { pier?: number }) {
  const [open, setOpen] = useState(false)
  const next = useNextFerry(pier, { every: 20 })

  if (!next) return <p>The last one has gone.</p>
  return <Departure at={next.time} open={open} onOpenChange={setOpen} />
}
`

// The copy button has all of it, without the numbers. Two lines are marked. On a phone the long ones
// scroll, and fade out at the side where there is more.
export default function Demo() {
  return <GlassCodeBlock title="ferries.tsx" lang="tsx" code={code} lineNumbers marks="6,8" className="max-w-2xl" />
}
```

**Use it for**

- Code in docs, in a post, in an answer: a file, a command, a change.
- The same thing for npm, pnpm and yarn, one tab each.

**Not for**

- A word of code in a sentence: use `GlassInlineCode`, from the same file.
- One value to copy, a key or an address: use Copy Button.
- Code to be written: use Textarea, or an editor made for it.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/code-block.json
```

> The tabs are GlassTabs and the button that copies is GlassCopyButton, so Code Block needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'

<GlassCodeBlock title="app.tsx" lang="tsx" code={code} lineNumbers marks="2,5-7" />

<GlassCodeBlock
  lang="bash"
  files={[
    { name: 'npm', code: '$ npm install tide' },
    { name: 'pnpm', code: '$ pnpm add tide' },
  ]}
/>

<GlassCodeBlock title="book.ts" lang="ts" diff code={change} />

<p>Call <GlassInlineCode>open()</GlassInlineCode> first.</p>
```

The colours come from a small reader of the kit's own, for `tsx`, `ts`, `js`, `json`, `css`, `html` and `bash`: no package, and the code is coloured in the page your server sends. For another language or a theme give `highlight`, which gets the code and the language and returns the lines, each its runs of letters: `highlight={(code, lang) => shiki.codeToTokensBase(code, { lang, theme }).map((line) => line.map((t) => ({ text: t.content, style: { color: t.color } })))}`, with that function kept the same between renders.

A line that is too long scrolls and fades out at the side where there is more; `wrap` lets it break. With `maxLines` the rest is folded away under a button that says how many lines there are, and is copied all the same.

## Examples

### Tabs, and a terminal

```tsx
import { useState } from 'react'

import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'
import { GlassText } from '@/components/liquid-glass/glass-typography'

const add = { npm: 'npm install', pnpm: 'pnpm add', yarn: 'yarn add' }
const run = { npm: 'npm run', pnpm: 'pnpm', yarn: 'yarn' }
const files = (of: typeof add, rest: string, said = '') => Object.entries(of).map(([name, start]) => ({ name, code: `$ ${start} ${rest}${said}` }))

// One choice for both blocks: press a tab in either. A line that begins with $ is a command: the sign is
// not copied, and neither is what the command said, the quiet lines under it.
export default function Demo() {
  const [tool, setTool] = useState('pnpm')
  return (
    <div className="flex w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white">
      <GlassText>
        Add the package, then start the tides. They listen on <GlassInlineCode>localhost:4100</GlassInlineCode>.
      </GlassText>
      <GlassCodeBlock lang="bash" files={files(add, '@tide/core @tide/react')} value={tool} onValueChange={setTool} />
      <GlassCodeBlock lang="bash" files={files(run, 'tides --port 4100', '\nready in 212 ms\nhigh water at 14:20')} value={tool} onValueChange={setTool} />
    </div>
  )
}
```

In a shell a line that begins with `$ ` is a command. The sign is drawn, not written: it can be neither marked nor copied. Lines without one are what the command said, quiet, and the button leaves them out. Keep `value` yourself to have one choice for all the blocks of a page.

### A change

```tsx
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

const change = `
 export async function book(seat: Seat) {
-  const res = await fetch('/api/book?seat=' + seat.id)
+  const res = await fetch('/api/book', {
+    method: 'POST',
+    body: JSON.stringify({ seat: seat.id }),
+  })
   if (!res.ok) throw new Error('Not booked')
   return res.json()
 }
`

// A change, in its own language: the sign before a line says what became of it, and the ground repeats it.
// The button copies the code as it is after the change.
export default function Demo() {
  return <GlassCodeBlock title="book.ts" lang="ts" diff code={change} className="max-w-xl" />
}
```

`diff` reads the first letter of every line: `+`, `-` or a space. The rest is coloured in its own language, and the button copies the code as it is after the change. `lang="diff"` is a patch as such, and is copied whole.

### Folded

```tsx
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

const code = `
{
  "name": "tide",
  "version": "4.2.0",
  "description": "High and low water for every harbour that has a gauge, and a good guess for the ones that do not",
  "type": "module",
  "scripts": {
    "dev": "vite dev --port 4100",
    "build": "vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "@tide/core": "4.2.0",
    "@tide/react": "4.2.0",
    "react": "^19.2.0"
  },
  "harbours": [
    { "name": "Lisbon", "gauge": true, "mean": 2.08 },
    { "name": "Batumi", "gauge": false, "mean": null }
  ]
}
`

// More than eight lines are folded away: the last of them fade out, and the button brings the rest. The
// long line breaks (`wrap`) in place of scrolling.
export default function Demo() {
  return (
    <div className="flex min-h-[20rem] w-full max-w-md items-start">
      <GlassCodeBlock title="package.json" lang="json" code={code} maxLines={8} wrap />
    </div>
  )
}
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | — | The code. An empty line at its start and what is empty at its end are left out. |
| `lang` | `string` | `'text'` | The language: `tsx`, `ts`, `js`, `json`, `css`, `html`, `bash`, `diff`, or any that `highlight` knows. |
| `title` | `ReactNode` | — | Over the code: the file's name. |
| `files` | `{ name, code, lang? }[]` | — | Several pieces with a tab each, in place of `code`. |
| `value` | `string` | — | The name of the file that is shown, when it is yours to keep. |
| `defaultValue` | `string` | — | The one shown at first. Default: the first. |
| `onValueChange` | `(name: string) => void` | — | Runs with the name of the file whose tab is pressed. |
| `lineNumbers` | `boolean \| number` | `false` | Numbers before the lines, or the number of the first. |
| `marks` | `string \| number[]` | — | The lines to look at: `"2,5-7"`. They count as `lineNumbers` does. |
| `diff` | `boolean` | `false` | Each line begins with `+`, `-` or a space. |
| `wrap` | `boolean` | `false` | Long lines break, and do not scroll. |
| `maxLines` | `number` | — | More lines than this are folded away under a button. |
| `copy` | `boolean` | `true` | A button that copies the code. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Letters of 12, 13 or 14 px. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | On a plain panel of its own, or with nothing under it, for a card or a panel of yours. |
| `highlight` | `(code, lang) => GlassCodeToken[][]` | — | Reads the code in place of the kit's own: lines of `{ text, kind?, className?, style? }`. |
| `label` | `string` | `'Code'` | What a screen reader calls code that scrolls and has no title. |
| `filesLabel` | `string` | `'File'` | What it calls the row of tabs. |
| `copyLabel` | `string` | `'Copy code'` | What the button that copies is called. |
| `moreLabel` | `(lines: number) => string` | — | What the button under a folded block says. Default: `Show all 48 lines`. |
| `lessLabel` | `string` | `'Show less'` | What it says once it is open. |
| `className` | `string` | — | On the block: its width, its corners, a height it scrolls in (`max-h-*`). |
| `GlassInlineCode` | `code props` | — | A word of code in a sentence, as the prose has it. |
| `…` | `div props` | — | Every other native prop goes to the block. |

## Accessibility

- Code that scrolls is a stop for Tab, moves with the arrow keys and has a name: its title, the name of its file, or `label`.
- Added and removed lines are `<ins>` and `<del>`, and have a sign besides their ground; a marked line has a bar at its start.
- Every colour is 4.5:1 on the panel and on a marked, an added and a removed line, on either page.
- Code runs from left to right on a page that runs the other way too.
- With reduced motion it unfolds at once; without WebGL2 only the tabs look another way.

Source: https://liquidglass.onemorethink.dev/docs/code-block
