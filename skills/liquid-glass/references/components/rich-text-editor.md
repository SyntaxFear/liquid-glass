<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassRichTextEditor

> A text with form: headings, lists, quotes, links and words that stand out, written in Textarea's glass or straight on the page. Select some words, and the tools for them come up over them.

```tsx
'use client'

import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

const plan = `<h2>Three days in Lisbon</h2>
<p>We land on <strong>Friday at 18:40</strong>. Ines has the keys, and the door code is <code>4821</code>.</p>
<ul>
  <li>Alfama on foot, before the heat</li>
  <li>The <em>late</em> ferry to Cacilhas</li>
  <li>Dinner at <a href="https://example.com/taberna">Taberna da Rua</a>, a table for six</li>
</ul>
<blockquote><p>Bring good shoes: it is all hills.</p></blockquote>`

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Select a few words: the tools for them come up over them. Write `- ` or `## ` at the start of a line, or
// **two stars** round a word, and it takes shape; undo gives the marks back. Behind it, only the Press demo's
// fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[28rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassRichTextEditor aria-label="Plan for Lisbon" defaultValue={plan} placeholder="Where to, and with whom?" />
    </div>
  )
}
```

**Use it for**

- A text with parts: a post, a report, a plan, the description of a product.
- A comment where a word may be bold and an address a link (`toolbar` with a few tools).
- Text that comes in by paste, from a document or a page, and has to come in clean.

**Not for**

- Plain words, a note or a message: use Textarea.
- What is asked of an assistant: use Prompt Input.
- Pictures, tables or several people writing at once: take a full editor such as Tiptap.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/rich-text-editor.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/field.json
```

> UI SDK has no editor of this kind, so the writing itself is the kit's own (`glass-editor.ts`, installed with it). The tools around it (the toolbar, the bubble, the tooltip, the shortcuts, the undo stack, the Field) come from UI SDK, so Rich Text Editor needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassRichText, GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

const [html, setHtml] = useState('')

<GlassField name="post">
  <GlassFieldLabel>What happened</GlassFieldLabel>
  <GlassRichTextEditor required value={html} onValueChange={setHtml} maxLength={2000} />
  <GlassFieldError match="valueMissing">Write something first.</GlassFieldError>
</GlassField>

// Where it is read:
<GlassRichText html={post.html} />
```

The value is HTML, and an empty string while nothing is written: paragraphs, `h1` to `h3`, lists in lists, quotes, bold, italic, underlined, struck out, code and links. Whatever else comes in, by `value` or by paste, comes in as its words, and a link to `javascript:` as no link. Lists stay lists, out of Word and Google Docs too. `GlassRichText` shows such HTML on a page and cleans it the same way, whoever wrote it.

Markdown takes shape as it is typed: `# `, `## `, `- `, `1. ` and `> ` at the start of a line, `**bold**`, `_italic_`, `~~struck out~~`, a word in backticks and `[words](address)`. Undo gives the marks back as they were written. An address pasted over some words makes them a link.

## Examples

### On the page itself

```tsx
'use client'

import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const report = `<h1>What we heard in spring</h1>
<p>We spoke with <strong>24 people</strong> who run small kitchens, in Oslo, Accra and Osaka. Most of them plan the week on paper, and lose the paper by Wednesday.</p>
<h2>What they asked for</h2>
<ol>
  <li>One list for the whole team
    <ul>
      <li>on the wall, and on every phone</li>
      <li>that still opens with no signal in the cold room</li>
    </ul>
  </li>
  <li>Orders that repeat, with the one line that changes</li>
  <li>A way to say <em>we are out of it</em> in one press</li>
</ol>
<blockquote><p>I do not need another app. I need Tuesday to be over.</p><p>Kwame, Accra</p></blockquote>
<h2>What we do next</h2>
<p>Yuki draws the shared list first. Nothing else starts before <a href="https://example.com/kitchens">the three kitchens</a> have used it for a week.</p>
<h3>Not now</h3>
<p>Prices, suppliers and <code>CSV</code> files. They came up twice, both times from us.</p>`

// Scroll the page: the tools stay at its top, and the text goes by under their glass. The text itself has no
// glass: it is there to be read. Press a tool, or write `1. ` or `> ` at the start of a line.
export default function Demo() {
  return (
    <>
      {/* A page, with glass over it. */}
      <div className={`h-[28rem] w-full max-w-2xl overflow-y-auto rounded-[20px] border border-black/10 bg-white px-5 pt-3 pb-10 sm:px-12 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
        <GlassRichTextEditor variant="plain" size="lg" aria-label="Report" defaultValue={report} placeholder="Start with what you found out" />
      </div>
      <GlassScrollBar />
    </>
  )
}
```

With `variant="plain"` the text lies on the page, as long as it gets, and the tools stay at the top while it goes by under their glass. Give the page around it its own ground and margins.

### Your own tools

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { SmileIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassRichText, GlassRichTextEditor, GlassRichTextEditorTool, useGlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

/** A tool of your own: it writes at the caret, wherever that was. */
function Emoji() {
  const { insertText } = useGlassRichTextEditor()
  return (
    <GlassEmojiPicker asChild aria-label="Add an emoji" finalFocus="#comment" onEmojiSelect={insertText}>
      <GlassButtonGroupItem aria-label="Add an emoji" className="w-8 px-0!">
        <HugeiconsIcon icon={SmileIcon} />
      </GlassButtonGroupItem>
    </GlassEmojiPicker>
  )
}

// Four tools and one of your own in place of the kit's row, and a limit. Post it: what was written is shown
// by GlassRichText, which needs no editor.
export default function Demo() {
  const [text, setText] = useState('')
  const [posts, setPosts] = useState(['<p>The <strong>new map</strong> is up. Tell me what is missing:</p><ul><li>the back gate</li><li>where the bikes go</li></ul>'])
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      {posts.map((post, i) => (
        <div key={i} className="flex gap-3 text-neutral-900 dark:text-white">
          <GlassAvatar name={i ? 'Noor Haddad' : 'Mateus Lima'} size="md" aria-hidden />
          <div className="min-w-0 flex-1 text-sm leading-5">
            <p className="font-semibold">{i ? 'Noor Haddad' : 'Mateus Lima'}</p>
            <GlassRichText html={post} />
          </div>
        </div>
      ))}
      <GlassRichTextEditor
        id="comment"
        aria-label="Comment"
        placeholder="Write a comment"
        value={text}
        onValueChange={setText}
        maxLength={280}
        rows={2}
        toolbar={
          <div className="flex items-center justify-between gap-2">
            <GlassButtonGroup aria-label="Comment tools">
              <GlassRichTextEditorTool tool="bold" />
              <GlassRichTextEditorTool tool="italic" />
              <GlassRichTextEditorTool tool="bullets" />
              <GlassRichTextEditorTool tool="link" />
              <Emoji />
            </GlassButtonGroup>
            <GlassButton
              disabled={!text}
              onClick={() => {
                setPosts([...posts.slice(-1), text])
                setText('')
              }}
            >
              Post
            </GlassButton>
          </div>
        }
      />
    </div>
  )
}
```

This example also uses Avatar, Emoji Picker and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json https://liquidglass.onemorethink.dev/r/emoji-picker.json
```

`toolbar` takes your own row: `GlassRichTextEditorTool` is one of the kit's tools, and `useGlassRichTextEditor` lets a button of yours write at the caret or run a tool. `toolbar={false}` leaves only the bubble and the shortcuts.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The text as HTML (controlled). `''`: nothing is written. |
| `defaultValue` | `string` | `''` | The text at first, when the editor keeps it itself; a form's reset goes back to it. |
| `onValueChange` | `(value: string) => void` | — | Called with the new HTML on every change. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | In Textarea's glass, or on the page itself with the tools staying at the top. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The text and its room, as Textarea's. |
| `rows` | `number` | `5` | The lines it has room for while empty. |
| `maxRows` | `number` | `14` | The lines it grows to; past them the text scrolls. On a `plain` page there is no end unless you give one. |
| `toolbar` | `ReactNode \| false` | — | Your own row of tools in place of the kit's, or none. |
| `bubble` | `boolean` | `true` | The tools for some words come up over them when they are selected; on a phone under them. |
| `maxLength` | `number` | — | The most letters it takes, a new line counted as one; how many there are is written under the text. |
| `placeholder` | `string` | — | What it says while it is empty. |
| `name / form` | `string` | — | Submits the HTML with the form under this name; a GlassField's `name` does it too. |
| `required` | `boolean` | `false` | The form is not sent while nothing is written. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive, with its tools. |
| `readOnly` | `boolean` | `false` | It can be read, selected and copied, and not changed: no tools. To show a text on a page, use GlassRichText. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass is under the text, as on Textarea. |
| `labels` | `Partial<GlassRichTextEditorLabels>` | — | Every word it brings itself (names of the tools, the link's field, the count), for a page in another language. |
| `className` | `string` | — | On the whole of it: its width and its place. |
| `…` | `div props` | — | Everything else goes to the element that is written in: `id`, `aria-label`, `onKeyDown`, `onBlur`, `spellCheck`, `ref`… |
| `GlassRichTextEditorTool tool` | `GlassEditorTool` | — | `bold`, `italic`, `underline`, `strike`, `code`, `h1`, `h2`, `h3`, `bullets`, `numbers`, `quote`, `indent`, `outdent`, `link`, `undo` or `redo`. In a GlassButtonGroup in `toolbar`; its children take the place of the icon. |
| `useGlassRichTextEditor()` | `{ run, isOn, can, insertText, focus, length }` | — | For a button of your own in `toolbar`: does what a tool does, says whether one is on or possible, writes at the caret. |
| `GlassRichText html` | `string` | — | Shows such HTML on a page: only what the editor knows, whoever wrote it. |

## Accessibility

- The text is a multi-line `textbox` of real headings, lists and quotes. Name it with a GlassField's label or `aria-label`.
- The tools are one toolbar with one tab stop: arrow keys move along it, each says whether it is pressed and which keys do the same, and Escape goes back to the words. Alt+F10 goes from the text to the tools.
- Tab leaves the text, as in any field. ⌘] and ⌘[ (Ctrl on Windows) move an item one list in or out; Backspace at the start of a line takes off its list, its quote or its heading.
- ⌘K asks for the address of a link: Enter takes it, Escape leaves it as it was, and the focus returns to the text. What is no address shakes the field.
- The count is read out as the focus comes, and once more when there is no room left.
- With reduced motion the bubble only fades and the glass takes its new height at once. Without WebGL2 everything is plain and frosted.

Source: https://liquidglass.onemorethink.dev/docs/rich-text-editor
