<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMessage

> One turn of a conversation: a friend's, yours, or an assistant's long answer. Messages by one person join into a run, and an answer that is on its way comes in word by word.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowTurnBackwardIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassMessage, GlassMessageAction, type GlassMessageReaction } from '@/components/liquid-glass/glass-message'

const trip = [
  { id: 1, name: 'Nino Beridze', time: '9:41', text: 'The minibus leaves at seven, from platform 3.' },
  { id: 2, name: 'Nino Beridze', time: '9:41', text: 'By the bakery' },
  { id: 3, from: 'me', time: '9:43', text: 'I have the tickets.' },
  { id: 4, from: 'me', time: '9:43', text: 'And coffee for all of us' },
  { id: 5, name: 'Kwame Mensah', time: '9:44', text: 'Then I bring the bread.' },
] as const

const answers: Record<number, GlassMessageReaction[]> = { 2: [{ emoji: '🥐', count: 2, label: 'Kwame and Mei' }], 4: [{ emoji: '❤️', label: 'Nino' }] }

// Messages by one person join by themselves: one name, one picture, one time. Rest the pointer on one, or
// go to it with Tab, for what can be done with it; on a phone, tap it. The smile opens a bar of glass to
// answer with, and an answer that is there already is given or taken back with a press.
export default function Demo() {
  const [reactions, setReactions] = useState(answers)
  const react = (id: number, emoji: string) =>
    setReactions((all) => {
      const those = all[id] ?? []
      const one = those.find((other) => other.emoji === emoji)
      const count = (one?.count ?? (one ? 1 : 0)) + (one?.mine ? -1 : 1)
      const next = { ...one, emoji, count, mine: !one?.mine }
      return { ...all, [id]: (one ? those.map((other) => (other === one ? next : other)) : [...those, next]).filter((other) => other.count !== 0) }
    })
  return (
    <div className="w-full max-w-md">
      {trip.map(({ id, text, ...message }) => (
        <GlassMessage
          key={id}
          {...message}
          avatar={'name' in message && <GlassAvatar name={message.name} aria-hidden />}
          status={id === 4 ? 'read' : undefined}
          reactions={reactions[id]}
          onReact={(emoji) => react(id, emoji)}
          actions={
            <>
              <GlassMessageAction asChild label="Copy">
                <GlassCopyButton variant="soft" size="sm" iconOnly value={text} />
              </GlassMessageAction>
              <GlassMessageAction label="Reply">
                <HugeiconsIcon icon={ArrowTurnBackwardIcon} />
              </GlassMessageAction>
            </>
          }
        >
          {text}
        </GlassMessage>
      ))}
      <GlassMessage streaming joined={false} name="Mei Chen" avatar={<GlassAvatar name="Mei Chen" aria-hidden />} />
    </div>
  )
}
```

**Use it for**

- A chat between people, with pictures, times, reactions and what became of a message.
- An assistant's answers, as they are being written (`variant="plain"`, `streaming`).
- A comment or a reply under something.

**Not for**

- The box they scroll in, that keeps up with the newest: put them in a Message Scroller.
- A day, or somebody who joined: use Marker.
- News from the app that goes by itself: use Toast.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

The code on this page also uses Avatar, Copy Button and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/copy-button.json
```

> The bar of reactions opens in UI SDK's Popover, so Message needs `@ui-sdk/core` and `@ui-sdk/react`; UI SDK has no message, and the rest is the kit's own. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'

<GlassMessage
  name="Ana Beridze"
  avatar={<GlassAvatar name="Ana Beridze" aria-hidden />}
  time="14:02"
  reactions={[{ emoji: '👍', count: 2, mine: true }]}
  onReact={(emoji) => react(emoji)}
  actions={<GlassMessageAction label="Reply" onClick={reply}><ReplyIcon /></GlassMessageAction>}
>
  Are you at the gate?
</GlassMessage>
<GlassMessage from="me" time="14:03" status="read">Two minutes.</GlassMessage>

<GlassMessage variant="plain" streaming={writing}>
  <Markdown>{answer}</Markdown>
</GlassMessage>
```

Give every message its `name`, `avatar` and `time`. Those that stand right after one another as siblings and are by the same author join by themselves: the name is over the first, the picture and the time are at the last, and the corners between them are small. `joined` says it for you: `false` begins a new run after an hour, and where the server writes the page and more than two people talk, it has the first paint right.

`streaming` is for a message on its way. With nothing in it yet it is three dots, for a person who types and for an assistant that thinks. Then its words fade in as they arrive, with a caret after the last one. They have their place at once, so no line that is written moves again. Nothing is wrapped round them, so rendered Markdown may come in as well as a string. In a long conversation wrap your row in React's `memo`: then only the message that grows is rendered again.

## Examples

### An answer being written

```tsx
'use client'

import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ThumbsDownIcon, ThumbsUpIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'

const answer = `## Two days in Kakheti

Stay in Sighnaghi and leave the car there. The wall is best before nine, when the buses have not come yet.

- Saturday: the wall, then lunch at the market in Bodbe
- Sunday: Gremi, and the cellar at Napareuli

Book the cellar today. It takes twelve people, and it was full on both of the last weekends.`

/** A few lines of Markdown, set as they come. (Yours is a library: react-markdown, marked…) */
function Markdown({ children }: { children: string }) {
  return children.split('\n\n').map((block, i) =>
    block.startsWith('## ') ? (
      <h2 key={i}>{block.slice(3)}</h2>
    ) : block.startsWith('-') ? (
      <ul key={i}>
        {block
          .split('\n')
          .map((line) => line.replace(/^- ?/, ''))
          .map((line, n) => line && <li key={n}>{line}</li>)}
      </ul>
    ) : (
      block && <p key={i}>{block}</p>
    ),
  )
}

// Ask again: three dots while it thinks, then the words come in out of nothing with a caret after the
// last. A line that is written never moves again. The buttons under it have their room from the start, and
// come once it is whole.
export default function Demo() {
  const [length, setLength] = useState(0)
  const [turn, setTurn] = useState(0)
  useEffect(() => {
    let at = 0
    let timer = setTimeout(function write() {
      at = Math.min(answer.length, at + 3 + Math.round(Math.random() * 9))
      setLength(at)
      if (at < answer.length) timer = setTimeout(write, 30 + Math.random() * 50)
    }, 1200)
    return () => clearTimeout(timer)
  }, [turn])
  const again = () => {
    setLength(0)
    setTurn((before) => before + 1)
  }
  return (
    <div className="flex min-h-[31rem] w-full max-w-lg flex-col">
      <GlassMessage from="me">Two days in Kakheti, with a car. What would you do?</GlassMessage>
      <GlassMessage
        variant="plain"
        streaming={length < answer.length}
        actions={
          <>
            <GlassMessageAction asChild label="Copy">
              <GlassCopyButton variant="soft" size="sm" iconOnly value={answer} />
            </GlassMessageAction>
            <GlassMessageAction label="Good answer">
              <HugeiconsIcon icon={ThumbsUpIcon} />
            </GlassMessageAction>
            <GlassMessageAction label="Bad answer">
              <HugeiconsIcon icon={ThumbsDownIcon} />
            </GlassMessageAction>
          </>
        }
      >
        {length > 0 && <Markdown>{answer.slice(0, length)}</Markdown>}
      </GlassMessage>
      <GlassButton size="sm" className="mt-auto self-center" onClick={again}>
        Ask again
      </GlassButton>
    </div>
  )
}
```

`variant="plain"` has no bubble: the answer takes the whole width and is set as `GlassProse`. Its `actions` stand under it, and their room is kept while it is written, so nothing jumps at the end.

### Sending, sent, read

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassMessage, type GlassMessageProps } from '@/components/liquid-glass/glass-message'

const sent: { id: number; text: string; status: GlassMessageProps['status']; time?: string }[] = [
  { id: 1, text: 'Landed. The bags took an hour.', status: 'read', time: '18:20' },
  { id: 2, text: 'I am in the taxi now', status: 'sent', time: '18:34' },
  { id: 3, text: 'Is the key still under the blue pot?', status: 'failed' },
]

// The last one was not sent: try again, and the word under it goes from Sending to Sent to Read. What
// failed keeps its word wherever it stands in the run; the others are said once, under the last.
export default function Demo() {
  const [messages, setMessages] = useState(sent)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const send = (id: number) => {
    const set = (status: GlassMessageProps['status'], time?: string) => setMessages((all) => all.map((one) => (one.id === id ? { ...one, status, time } : one)))
    set('sending')
    timers.current = [window.setTimeout(set, 1200, 'sent', '18:41'), window.setTimeout(set, 2800, 'read', '18:42')]
  }
  return (
    <div className="w-full max-w-sm">
      {messages.map(({ id, text, ...message }) => (
        <GlassMessage key={id} from="me" {...message} onRetry={() => send(id)}>
          {text}
        </GlassMessage>
      ))}
    </div>
  )
}
```

`status` is one word under the last message of a run, and it changes letter by letter. `failed` stays with the message it is about, with a button when there is an `onRetry`. All words are in `labels`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | What is said: text, or anything. A line break in a string is kept. |
| `from` | `'me' \| 'them'` | `'them'` | Whose it is: yours at the end in blue, theirs at the start on a thin white plate. |
| `variant` | `'bubble' \| 'plain'` | `'bubble'` | A bubble, or an answer with no bubble, as wide as its place. |
| `name` | `string` | — | Who says it: over the first of a run, and read out with each. |
| `avatar` | `ReactNode` | — | Their picture, a `GlassAvatar`: beside the last of a run. |
| `time` | `ReactNode` | — | When, written as you want it: under the last of a run, beside the others under the pointer. |
| `status` | `'sending' \| 'sent' \| 'read' \| 'failed'` | — | What became of yours. |
| `onRetry` | `() => void` | — | Sends a failed one again; with it there is a button. |
| `streaming` | `boolean` | `false` | It is on its way: three dots while it is empty, then its words fade in as they come. |
| `attachments` | `ReactNode` | — | Files and pictures over the bubble: a `GlassAttachmentGroup`. Without `children` they are the message, and its actions stand beside them. |
| `reactions` | `{ emoji, count?, mine?, label? }[]` | — | The emoji it was answered with, on the bubble's edge. `label` says who. |
| `onReact` | `(emoji: string) => void` | — | Runs with the emoji that was pressed, to give it or take it back. With it there is a button that opens the bar. |
| `actions` | `ReactNode` | — | What can be done with it, beside the bubble while the pointer or the focus is on it, or after a tap, and always under a plain answer: two or three `GlassMessageAction`, one of them (`asChild`) round a `GlassCopyButton` with `variant="soft" size="sm" iconOnly`. |
| `joined` | `boolean` | — | Whether it goes on from the one above. Default: when that is by the same author. |
| `labels` | `Partial<GlassMessageLabels>` | — | The words it brings itself: `me`, `sending`, `sent`, `read`, `failed`, `retry`, `typing`, `react`. Default: English. |
| `bubbleClassName` | `string` | — | On the bubble, or the text of a plain one: its colours (`bg-*`, `text-*`), its corners. |
| `className` | `string` | — | On the whole row: its margins. |
| `GlassMessageAction label` | `string` | — | What the button does: its accessible name, and shown in a tooltip when the pointer rests on it. |
| `GlassMessageAction asChild` | `boolean` | `false` | Renders it on its single child, a button of its own such as a `GlassCopyButton`, which then has its name in the same tooltip. |

## Accessibility

- Each is an `article` named by its author. Tab reaches one that something can be done with, and Tab again its buttons; a tap does the same on a touch screen.
- While it is on its way it is `aria-busy`. In a Message Scroller it is read out once, when it is whole.
- White on its blue is 4.6:1. A status is a word, never a colour alone.
- With reduced motion the dots only fade, the bubble does not open and nothing travels. In a browser without the CSS Custom Highlight API the words are there at once.

Source: https://liquidglasskit.vercel.app/docs/message
