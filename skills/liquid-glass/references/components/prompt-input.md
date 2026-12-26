<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPromptInput

> The box one talks to an assistant from: one body of glass that grows with what is written and with the files that go with it. Its tools stand under the text, and its send button is Stop while an answer comes.

```tsx
'use client'

import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlobeIcon, Idea01Icon } from '@hugeicons/core-free-icons'

import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassPromptInput, GlassPromptModel, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'

const models = [
  { value: 'fast', label: 'Fast', description: 'For most questions' },
  { value: 'careful', label: 'Careful', description: 'Thinks longer, checks itself' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write: Enter sends, Shift+Enter begins a line, and the glass grows with the text. The answer takes three
// seconds here, and until then the button is Stop. Files can be chosen, pasted, or dropped on the box, and the
// name of the model opens the others. Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const [asked, setAsked] = useState('')
  const [answering, setAnswering] = useState(false)
  const [search, setSearch] = useState(true)
  useEffect(() => {
    if (!answering) return
    const timer = setTimeout(() => setAnswering(false), 3000)
    return () => clearTimeout(timer)
  }, [answering])
  return (
    <div className="relative isolate grid min-h-[24rem] w-full max-w-xl grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto_1fr] gap-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex flex-col justify-end">{asked && <GlassMessage from="me">{asked.length > 200 ? `${asked.slice(0, 200)}…` : asked}</GlassMessage>}</div>
      <GlassPromptInput
        placeholder="Ask about your trip"
        accept="image/*,.pdf"
        maxFiles={5}
        voice
        running={answering}
        onStop={() => setAnswering(false)}
        onSend={({ text, files }) => {
          setAsked(text || files.map(({ file }) => file.name).join(', '))
          setAnswering(true)
        }}
      >
        <GlassPromptTool icon={<HugeiconsIcon icon={GlobeIcon} />} pressed={search} onPressedChange={setSearch}>
          Search
        </GlassPromptTool>
        <GlassPromptTool icon={<HugeiconsIcon icon={Idea01Icon} />} defaultPressed={false}>
          Think
        </GlassPromptTool>
        <GlassPromptModel models={models} />
      </GlassPromptInput>
    </div>
  )
}
```

**Use it for**

- The message box of an assistant, with files, tools or a choice of models.
- A chat in which people are mentioned (`mentions`) or commands are given (`commands`).

**Not for**

- A plain message with nothing around it: use Textarea with `submitShortcut="enter"`.
- A long text in a form: use Textarea, or Rich Text Editor.
- Looking for something or running a command of the app: use Search, or Command.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/prompt-input.json
```

The code on this page also uses Message and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

> The behaviour of its parts (the field, the files that are chosen, dropped and pasted, the lists at the caret, the menu) comes from UI SDK's Textarea, File Input, Trigger Menu and Menu, so Prompt Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassPromptInput, GlassPromptModel, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'

<GlassPromptInput
  placeholder="Ask anything"
  accept="image/*,.pdf"
  upload={upload}
  voice
  running={answering}
  onStop={stop}
  onSend={({ text, files }) => ask(text, files.map((one) => one.result))}
>
  <GlassPromptTool icon={<GlobeIcon />} pressed={search} onPressedChange={setSearch}>Search</GlassPromptTool>
  <GlassPromptModel models={models} value={model} onValueChange={setModel} />
</GlassPromptInput>
```

Enter sends and Shift+Enter begins a line. A touch keyboard has no Shift+Enter, so there Enter is a line and the button sends. What is sent leaves the box at once; return a Promise from `onSend` and the box is busy until it settles, and if it fails, the text and the files come back. One can go on writing meanwhile.

`accept` lets files in: chosen with the plus, dropped on the box, or pasted into it. With `upload`, written as File Upload's, each is on its way as soon as it is there, and nothing can be sent until all have arrived: one that failed has to be tried again or taken away first. `voice` writes down what is said with the browser's own hearing, which Chrome and Safari have and Firefox does not: give it a function that turns a recording into words, and it works in all of them.

## Examples

### What one might ask

```tsx
'use client'

import { useState } from 'react'

import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'

const suggestions = [
  { label: 'Three days in Svaneti', text: 'Plan three days in Svaneti for two people who like to walk, but not all day.' },
  { label: 'What to pack for October', text: 'What should I pack for the mountains in October?' },
  { label: 'Dinner for eight', text: 'Find a place in Tbilisi with a table for eight on Friday at ' },
]

// What one might ask, over the box for as long as it is empty. A press writes the whole of it, so that it can
// still be changed, and the chips fold away; empty the box and they are back.
export default function Demo() {
  const [asked, setAsked] = useState('')
  return (
    <div className="flex min-h-[20rem] w-full max-w-xl flex-col items-start justify-center gap-5 text-neutral-900 dark:text-white">
      <p className="px-1 text-[22px] leading-7 font-semibold text-balance">{asked ? 'And after that?' : 'Good evening, Yuki. Where to?'}</p>
      <GlassPromptInput placeholder="Ask about your trip" suggestions={suggestions} onSend={({ text }) => setAsked(text)} />
    </div>
  )
}
```

`suggestions` are chips over the box while it is empty. A press writes their text into it, so that it can still be changed. `GlassPromptSuggestions` is the same row alone, for a place of its own.

### Commands and mentions

```tsx
'use client'

import { useState } from 'react'

import { GlassPromptInput, type GlassPromptCommand } from '@/components/liquid-glass/glass-prompt-input'

const people = [
  { value: 'ana', label: 'Ana Beridze', description: 'Mountain guide' },
  { value: 'kofi', label: 'Kofi Mensah', description: 'Cook' },
  { value: 'yuki', label: 'Yuki Tanaka', description: 'Photographer' },
]

// Type a slash at the start for what it can do, or an @ anywhere for who is coming: the list swells out of the
// box and narrows as you go on. The arrow keys and Enter choose, Escape leaves the letter as it is. /plan is
// written, /clear runs at once. What is sent says who was mentioned.
export default function Demo() {
  const [sent, setSent] = useState('')
  const commands: GlassPromptCommand[] = [
    { value: 'plan', label: '/plan', description: 'Make a plan, day by day' },
    { value: 'pack', label: '/pack', description: 'What to take along' },
    { value: 'clear', label: '/clear', description: 'Begin anew', onSelect: () => setSent('') },
  ]
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col justify-end gap-3">
      <p role="status" className="px-2 text-sm text-neutral-600 dark:text-neutral-400">
        {sent}
      </p>
      <GlassPromptInput placeholder="Type / or @" commands={commands} mentions={people} onSend={({ text, mentions }) => setSent(`${text}${mentions.length ? ` (to ${mentions.join(' and ')})` : ''}`)} />
    </div>
  )
}
```

A slash at the very start opens the `commands`, an @ after a space the `mentions`. A command is written into the text, or does something at once with `onSelect`. Mentions can be a function that fetches them; `onSend` has the `value` of everyone who is still in the text.

### A draft for each conversation

```tsx
'use client'

import { useState } from 'react'

import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const talks = ['Kazbek', 'Budget', 'Kofi']

// Write something and go to another conversation: each has a draft of its own, kept in this browser under its
// `storageKey`. Come back, or load the page again, and it is still there; sent, it is gone.
export default function Demo() {
  const [talk, setTalk] = useState('Kazbek')
  return (
    <div className="flex min-h-[16rem] w-full max-w-md flex-col items-center justify-end gap-6">
      <GlassTabs aria-label="Conversation" options={talks.map((name) => ({ value: name, label: name }))} value={talk} onValueChange={setTalk} />
      <GlassPromptInput placeholder={`Write in ${talk}`} storageKey={`liquid-glass-draft:${talk}`} />
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

With `storageKey` what is not sent yet is kept in this browser. Another key is another draft. Files are not kept.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSend` | `({ text, files, mentions }) => unknown` | — | Runs with what is sent; `files` are `{ file, result }`. A Promise keeps the box busy until it settles. |
| `running` | `boolean` | — | An answer is on its way: nothing is sent, and the button is Stop. Default: while a Promise from `onSend` is. |
| `onStop` | `() => void` | — | Runs when Stop is pressed. Without it the button only shows that it is busy. |
| `children` | `ReactNode` | — | What stands in the row under the text: tools, a model, a GlassInputGroupButton of yours. |
| `value / defaultValue / onValueChange` | `string / string / (text) => void` | — | The text, when it is yours to keep; the one it starts with; and each change. |
| `controller` | `InputController` | — | From `createInputController()`: reads, writes and focuses the text from anywhere. |
| `accept` | `string` | — | Which files may go with it, as on an input: `image/*,.pdf`, or `*` for any. Without it there are none. |
| `maxFiles / maxSize` | `number` | — | How many files, and how large each may be, in bytes. One that is left out is named in the box, with the reason. |
| `upload` | `(file, { signal, onProgress }) => Promise<Result>` | — | Sends one file as soon as it is there. What it returns is the file's `result`. |
| `commands` | `GlassPromptCommand[]` | — | What a slash at the start offers: options with a `value`, a `label` and, if need be, a `text` to write or an `onSelect` to run. |
| `mentions` | `GlassFieldOption[] \| (query, signal) => Promise` | — | Who or what an @ offers, or a function that fetches them. |
| `voice` | `boolean \| (recording) => string \| Promise<string>` | `false` | A microphone: the browser's own hearing, where it has one, or a service of yours. |
| `suggestions` | `(string \| { label, text, icon })[]` | — | Chips over the box while it is empty. |
| `storageKey` | `string` | — | Keeps what is not sent yet in this browser, under this name. |
| `rows / maxRows` | `number` | `1 / 8` | The lines it has room for while empty, and those it grows to. |
| `side` | `'top' \| 'bottom'` | `'top'` | Where the lists open; they go over to the other side where there is no room. |
| `disabled` | `boolean` | `false` | Nothing can be written or sent. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `labels` | `Partial<GlassPromptInputLabels>` | — | Its words, in the page's language: `message`, `attach`, `send`, `stop`, `drop`, `uploading`, `failed`, `retry`, `remove`, `rejected`, `loading`, `loadingFailed`, `suggestions` (from how many a list offers, what a screen reader hears), and Voice Input's under `voice`. |
| `className / boxClassName` | `string` | — | On the whole of it: its width, its place; and on the glass: its corners. |
| `…` | `textarea props` | — | Every other prop goes to the native textarea: `ref`, `placeholder`, `aria-label`, `autoFocus`, `maxLength`… |
| `GlassPromptTool icon` | `ReactNode` | — | Its mark. On a box under 30rem it stands alone, and the word is read out. |
| `GlassPromptTool pressed / defaultPressed / onPressedChange` | `boolean / boolean / (pressed) => void` | — | Whether it is on. Without all three it is a button for your `onClick`. |
| `GlassPromptModel models` | `{ value, label, description, disabled }[]` | — | The models to choose from. |
| `GlassPromptModel value / defaultValue / onValueChange` | `string` | — | The one that answers. By default it begins with the first. |
| `GlassPromptModel label` | `string` | `'Model'` | What a screen reader says before its name. |
| `GlassPromptModel disabled` | `boolean` | `false` | The model cannot be changed. |
| `GlassPromptSuggestions suggestions / onSelect` | `as above / (text) => void` | — | The chips alone, and what a press on one does. |
| `GlassPromptSuggestions size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | Chips of 24, 28 or 32 px. |

## Accessibility

- A native `<textarea>`, named by its `aria-label` or its placeholder. The Enter that ends a word in Japanese, Chinese or Korean belongs to the word.
- In an open list the arrow keys choose, Enter or Tab takes, and Escape shuts it and leaves what was written. With nothing that matches it shuts, and Enter sends.
- Every control in the row is reached with Tab. Send and Stop are one button, so it keeps the focus as it changes.
- A file that was left out and a list that did not come are said aloud, once.
- With reduced motion the box takes its new size at once; without WebGL2 it is a plain frosted one.

Source: https://liquidglasskit.vercel.app/docs/prompt-input
