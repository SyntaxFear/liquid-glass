<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMessageScroller

> The box a conversation lives in. It keeps up with the newest while you are at the end, and holds what you read in its place when you are not.

```tsx
'use client'

import { Fragment, useEffect, useRef, useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassTextarea, createInputController } from '@/components/liquid-glass/glass-textarea'

type Message = { id: number; day: string; time: string; text: string; name?: string }

const nino = 'Nino Beridze'
const kwame = 'Kwame Mensah'
const days: { day: string; said: [time: string, text: string, name?: string][] }[] = [
  { day: 'Monday', said: [['8:02', 'Who is in for Svaneti, from Friday to Sunday?', nino], ['8:10', 'Me, if I can leave work at noon.', kwame], ['8:31', 'In. I have a tent for three.'], ['8:33', 'No tent. My aunt has a house in Mestia', nino], ['8:33', 'With a stove', nino], ['8:40', 'Then I bring wood, not a tent.']] },
  { day: 'Tuesday', said: [['12:15', 'The pass is open. I called the ranger.', kwame], ['12:16', 'Snow above 2,700 m, so boots.', kwame], ['12:40', 'Boots it is.'], ['19:05', 'There are four seats in the minibus on Friday. Shall I take them?', nino], ['19:06', 'Yes, please.'], ['19:20', 'Take them', kwame]] },
  { day: 'Today', said: [['9:41', 'We have the seats. It leaves at seven, from platform 3.', nino], ['9:41', 'By the bakery', nino], ['9:43', 'I will be there at half past six.'], ['9:44', 'Then I bring the bread.', kwame]] },
]
const all: Message[] = days.flatMap(({ day, said }) => said.map(([time, text, name]) => ({ day, time, text, name }))).map((one, id) => ({ ...one, id }))
const answers = ['Did anybody ask about the dog?', 'She can come. My aunt likes dogs.', 'Has everybody got a torch?', 'I have two.']

// Write something: it lands at the end, and an answer comes. Then scroll up. What you read stays where it is,
// the day stays at the top, older messages are loaded as you get there, and once an answer has come a
// button says so and takes you back.
export default function Demo() {
  const [field] = useState(createInputController)
  const [from, setFrom] = useState(9)
  const [more, setMore] = useState<Message[]>([])
  const [typing, setTyping] = useState(false)
  const messages = [...all.slice(from), ...more]
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const say = (text: string, name?: string) => setMore((before) => [...before, { id: all.length + before.length, day: 'Today', time: '9:45', text, name }])
  const send = (text: string) => {
    if (!text.trim()) return
    say(text.trim())
    field.clear()
    const answer = answers[timers.current.length % 8 >> 1]
    timers.current.push(
      window.setTimeout(setTyping, 700, true),
      window.setTimeout(() => {
        setTyping(false)
        say(answer, nino)
      }, 2400),
    )
  }
  const load = () => new Promise<void>((done) => setTimeout(() => (setFrom((before) => Math.max(0, before - 5)), done()), 700))
  const avatar = (name: string) => <GlassAvatar name={name} aria-hidden />
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {/* A page, with a button of glass over it: flat, and no panel (grey, or their white bubbles would be lines alone) */}
      <GlassMessageScroller aria-label="Trip to Svaneti" onReachStart={from ? load : undefined} className="h-96 sm:h-91 rounded-[20px] border border-black/10 bg-neutral-100 dark:border-white/12 dark:bg-[#1c1d20]">
        {messages.map(({ id, day, ...message }, i) => (
          <Fragment key={id}>
            {day !== messages[i - 1]?.day && <GlassMarker sticky>{day}</GlassMarker>}
            <GlassMessage from={message.name ? 'them' : 'me'} name={message.name} time={message.time} avatar={message.name && avatar(message.name)}>
              {message.text}
            </GlassMessage>
          </Fragment>
        ))}
        {typing && <GlassMessage key="typing" streaming name={nino} avatar={avatar(nino)} />}
      </GlassMessageScroller>
      <GlassTextarea controller={field} rows={1} maxRows={4} submitShortcut="enter" onSubmit={send} aria-label="Message" placeholder="Message" className="w-full" />
    </div>
  )
}
```

**Use it for**

- A chat between people, with older messages to load and new ones that come at any time.
- An assistant's conversation, where an answer grows line by line.
- A log or a feed that is read from its newest end.

**Not for**

- A list that is read from its start: use Scroll Area.
- A conversation that is the page itself, with no box: leave its scrolling to the browser.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message-scroller.json
```

The code on this page also uses Avatar, Message and Textarea:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/message.json https://liquidglasskit.vercel.app/r/textarea.json
```

> The scrolling is Scroll Area's and the button is a GlassButton, so Message Scroller needs `@ui-sdk/core` and `@ui-sdk/react`; holding the place, the count, the days and the keys are the kit's own. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'

<GlassMessageScroller aria-label="Trip to Svaneti" className="h-96" onReachStart={older ? loadOlder : undefined}>
  {messages.map((message) => (
    <Fragment key={message.id}>
      {message.newDay && <GlassMarker sticky>{message.day}</GlassMarker>}
      <GlassMessage from={message.mine ? 'me' : 'them'} name={message.author} time={message.time}>
        {message.text}
      </GlassMessage>
    </Fragment>
  ))}
</GlassMessageScroller>
```

Give it a height, and the messages, the oldest first. It looks at what is in the page and not at your data, so there is nothing to tell it: what comes after the last one is new, what comes before the first is older. Your own message (`from="me"`) always goes to the end. Under a finger, or while a text is being marked, it waits.

`onReachStart` runs as the oldest come near. Return a promise, and a spinner turns until it settles; it is not asked twice for the same ones, unless the promise fails: then it is asked again at the next scroll. Leave the prop out once there are no more. The first message in sight stands where it stood, to the pixel, whatever is loaded above it, in older Safari too, which has no scroll anchoring of its own.

- Give each message one `key` for good. A message of yours whose key changes when the server answers is a new one to it: it lands again, and takes you to the end.
- Where one box shows several conversations, give the scroller the conversation's own key (`key={chat.id}`), so that each opens at its end.
- To go to a message from your own code (a search result, a quote), call `scrollIntoView({ block: 'center' })` on its element, without `behavior: 'smooth'`: a smooth way ends early if something above it changes its height meanwhile.

## Examples

### An answer that grows

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'

const questions = [
  { asked: 'Which bread for a three-day walk?', answer: 'Take shotis puri for the first day only: it is hard by the evening.\n\nFor the days after, a dense rye keeps, and does not mind being sat on. Cut it before you leave. A loaf of 800 g is enough for two people, with cheese and walnuts beside it.\n\nWrap it in cloth and not in plastic, or the crust goes soft and the inside goes damp.' },
  { asked: 'And water, up on the pass?', answer: 'There are two springs on the way up, the last one an hour under the pass. After that there is none until the river on the other side, about four hours on.\n\nFill three litres each at the second spring. The river comes from the glacier and is grey with stone: let it stand for ten minutes, then filter it.\n\nIn a dry September the first spring may be gone. Ask at the last house in the village; they know that day by day.' },
]

// Ask: the question goes up, and the answer is kept in view as it is written, line by line, without a jump.
// Scroll up while it writes, and it writes on under you: nothing you read moves, and the button takes you
// back to the end.
export default function Demo() {
  const [asked, setAsked] = useState(1)
  const [length, setLength] = useState(Infinity)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const writes = length < questions[(asked - 1) % 2].answer.length
  const ask = () => {
    const { answer } = questions[asked % 2]
    setAsked(asked + 1)
    setLength(0)
    let at = 0
    const write = () => {
      at += 4 + Math.round(Math.random() * 8)
      setLength(at)
      if (at < answer.length) timer.current = window.setTimeout(write, 40)
    }
    timer.current = window.setTimeout(write, 1000)
  }
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      {/* A page, with a button of glass over it: flat, and no panel */}
      <GlassMessageScroller aria-label="Packing" className="h-96 w-full rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
        {Array.from({ length: asked }, (_, i) => {
          const { asked: question, answer } = questions[i % 2]
          const last = i === asked - 1
          return [
            <GlassMessage key={`${i}-asked`} from="me">
              {question}
            </GlassMessage>,
            <GlassMessage key={`${i}-answer`} variant="plain" name="Guide" streaming={last && writes}>
              {last ? answer.slice(0, length) : answer}
            </GlassMessage>,
          ]
        })}
      </GlassMessageScroller>
      <GlassButton size="sm" onClick={ask} disabled={writes}>
        Ask the next one
      </GlassButton>
    </div>
  )
}
```

Each new line moves the rest up smoothly while you are at the end. A turn of the wheel upwards lets go at once; back at the end it follows again. An answer is counted as new, and read out, when it is whole.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The conversation, the oldest first: `GlassMessage`, `GlassMarker`, and anything of yours between them. |
| `aria-label / aria-labelledby` | `string` | — | Names the conversation for a screen reader. |
| `onReachStart` | `() => void \| Promise<unknown>` | — | Runs when the start comes near, to load what is older. A promise keeps the spinner turning. |
| `newLabel` | `(count: number) => string` | `'3 new messages'` | What the button says once something new has come. |
| `jumpLabel` | `string` | `'Go to the newest'` | The button's accessible name while nothing is new. |
| `loadingLabel` | `string` | `'Loading older messages'` | What a screen reader hears while older ones are loaded. |
| `edges` | `'fade' \| 'blur' \| 'line' \| 'none'` | `'fade'` | How a side with more to show looks, as on Scroll Area. With sticky days the upper one is clear, so that they do not fade. |
| `className` | `string` | — | On the box: its size (`h-96`) and its corners. |
| `contentClassName` | `string` | `'p-4'` | On the conversation: its room. |

## Accessibility

- It is a `log`. Each message is read out politely and once, with its author, when it is whole: never an answer word by word, and never your own.
- Tab reaches the newest message, ↑ and ↓ go from one to the next, Home and End to the oldest and the newest. Tab again goes to what can be done with that message, and then out of the box. A message longer than the box is scrolled by the arrows first.
- The button takes no focus from the field one is writing in; pressed with a key, it hands the focus to the newest message.
- With reduced motion it is at the end at once and a new message only fades in. Without WebGL2 the button is a plain frosted one.

Source: https://liquidglasskit.vercel.app/docs/message-scroller
