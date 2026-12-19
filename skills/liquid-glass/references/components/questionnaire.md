<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassQuestionnaire

> A few questions, one at a time, on one card of glass. Press an answer or its number, and the next question slides in while the glass takes its size.

```tsx
'use client'

import { GlassQuestionnaire, type GlassQuestion } from '@/components/liquid-glass/glass-questionnaire'

const questions: GlassQuestion[] = [
  {
    id: 'who',
    title: 'Who is coming along?',
    required: true,
    options: [
      { value: 'one', label: 'Just me' },
      { value: 'two', label: 'Two of us' },
      { value: 'family', label: 'A family', description: 'Rooms next to each other, dinner at seven' },
    ],
    other: true,
  },
  {
    id: 'likes',
    type: 'multiple',
    title: 'What should there be time for?',
    description: 'As many as you like.',
    options: [
      { value: 'walks', label: 'Long walks' },
      { value: 'food', label: 'Good food' },
      { value: 'old', label: 'Old towns' },
      { value: 'nothing', label: 'Nothing at all' },
    ],
  },
  { id: 'pace', type: 'scale', title: 'How full should a day be?', minLabel: 'One thing', maxLabel: 'Every hour' },
  { id: 'more', type: 'text', title: 'Anything we should know?', placeholder: 'A knee, a birthday, a fear of boats' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** Sends the answers. Yours asks a server. */
const send = () => new Promise((done) => setTimeout(done, 1200))

// Press an answer, or its number once you have pressed the card: the question slides away, and the glass
// takes the size of the next one. Where several can be chosen, Next or Enter goes on. At the end all the
// answers stand on the card; press one to change it, and Next brings you back. Behind it, only the Press
// demo's fine grid on the page's own colour: plain DOM, every cell draws its own top and left line,
// fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-start justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassQuestionnaire aria-label="About your trip" questions={questions} onComplete={send} />
    </div>
  )
}
```

**Use it for**

- An assistant that has to know something before it goes on.
- Three to six questions on somebody's first day: what they came for, how they like it.

**Not for**

- What people fill in from papers, or go back and forth in: use Form.
- The steps of a longer task, with fields of your own in them: use Stepper.
- One yes or no: use Popconfirm, or Dialog.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/questionnaire.json
```

> The behaviour of the choices and the field (one tab stop and the arrow keys, the boxes, the ARIA) comes from UI SDK's Radio Group, Checkbox Group and Textarea, so Questionnaire needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'

<GlassQuestionnaire
  aria-label="About your trip"
  questions={[
    { id: 'who', title: 'Who is coming?', required: true, other: true, options: [{ value: 'one', label: 'Just me' }, { value: 'two', label: 'Two of us' }] },
    { id: 'likes', type: 'multiple', title: 'What do you like?', options: [{ value: 'walks', label: 'Long walks' }, { value: 'food', label: 'Good food' }] },
    { id: 'pace', type: 'scale', title: 'How full should a day be?', minLabel: 'Slow', maxLabel: 'Full' },
    { id: 'more', type: 'text', title: 'Anything else?' },
  ]}
  onComplete={(answers) => plan(answers)} // { who: 'two', likes: ['food'], pace: 3, more: null }
/>
```

The answers are an object with one entry for each question, by its `id`: the option's value or the words written beside Other, an array for `multiple`, a number for `scale`, and `null` for one that was skipped. Where only one answer can be chosen, a press on it goes on by itself, once it has been seen to be chosen; `autoAdvance={false}` leaves that to Next. Sending is always a press of its own. Return a Promise from `onComplete` and the button is busy until it settles; afterwards the card stays, as a record of what was said. To ask anew, give it another `key`.

## Examples

### One question in a conversation

```tsx
'use client'

import { useState } from 'react'

import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassQuestionnaire, type GlassAnswers, type GlassQuestion } from '@/components/liquid-glass/glass-questionnaire'

const question: GlassQuestion = {
  id: 'when',
  title: 'Which weekend do you mean?',
  description: 'The jeep is free on two of them.',
  options: [
    { value: 'the 10th', label: '10 and 11 April' },
    { value: 'the 24th', label: '24 and 25 April', description: 'Snow is likely above 2,000 m' },
  ],
  other: true,
}

// An assistant that needs to know one thing before it goes on. With one question there is no progress and
// no list of answers at the end: choose, and Done sends it. Skip is an answer too (`null`). The card stays
// as a record of what was said, and the assistant goes on under it.
export default function Demo() {
  const [answers, setAnswers] = useState<GlassAnswers>()
  return (
    <div className="flex min-h-[28rem] w-full max-w-[28rem] flex-col gap-4 text-[15px] leading-5.5 text-neutral-900 dark:text-white">
      <GlassMessage from="me">Book the jeep for the weekend in April</GlassMessage>
      <GlassQuestionnaire aria-label="One question" questions={[question]} labels={{ summary: 'You said', skipped: 'Either is fine' }} onComplete={setAnswers} />
      {answers && <p className="px-2 transition-opacity duration-200 starting:opacity-0">{answers.when ? `Booked for ${answers.when}. Ana drives, and leaves at six.` : 'I took the 10th: the road is dry by then.'}</p>}
    </div>
  )
}
```

This example also uses Message:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

With one question there is no progress, and no list of answers before it is sent. `labels` has all the words of the card; the ones you leave out are English.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `questions` | `GlassQuestion[]` | — | The questions, in order. Each has an `id`, a `title`, and what its `type` needs. |
| `onComplete` | `(answers) => unknown` | — | Runs with every answer, by the `id` of its question. A Promise keeps the button busy; if it fails, it can be pressed again. |
| `defaultAnswers` | `GlassAnswers` | — | The answers it starts with. |
| `onAnswersChange` | `(answers) => void` | — | Runs with all the answers so far each time one changes: to save them half-way. |
| `autoAdvance` | `boolean` | `true` | A press on an answer, or its number, goes on where only one can be chosen. |
| `summary` | `boolean` | — | All the answers after the last question, before they are sent; a press on one goes back to it. Default: where there is more than one question. |
| `disabled` | `boolean` | `false` | It cannot be answered any more, and is dimmed. |
| `labels` | `Partial<GlassQuestionnaireLabels>` | — | Its words, in the page's language: `next`, `back`, `skip`, `done`, `other`, `progress`, `summary`, `change`, `skipped`, `busy`, `failed`. |
| `className` | `string` | — | On the card: its width (28rem at most), its corners (`rounded-*`). |
| `question type` | `'single' \| 'multiple' \| 'text' \| 'scale'` | `'single'` | One of the options, any number of them, a text, or a number on a scale. |
| `question title / description` | `ReactNode` | — | The question, and why it is asked. |
| `question required` | `boolean` | `false` | It cannot be skipped. |
| `question options` | `GlassQuestionOption[]` | — | `single` and `multiple`: each with a `value`, a `label` and, if need be, a `description` or `disabled`. |
| `question other` | `boolean` | `false` | One more choice, with a field in it for an answer of one's own. |
| `question placeholder` | `string` | — | `text`: what stands in the empty field. |
| `question min / max` | `number` | `1 / 5` | `scale`: the first and the last number, eleven of them at most. |
| `question minLabel / maxLabel` | `string` | — | `scale`: what the ends of it mean. |

## Accessibility

- While the focus is in the card, 1 to 9 choose (on a scale 0 is its 0, or its 10 where it has none), and Enter goes on. In a text, Enter goes on and Shift+Enter begins a line.
- The arrow keys, and a press from a screen reader, choose and stay: nothing goes on that was not asked to. On Other, one can write at once: the first letter goes into its field.
- The focus goes along to the next question, whose choices are named by it and described by where one is: "2 of 4".
- With reduced motion the questions fade and nothing slides; without WebGL2 it is a plain frosted card.

Source: https://liquidglasskit.vercel.app/docs/questionnaire
