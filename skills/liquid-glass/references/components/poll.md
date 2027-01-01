<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPoll

> One question to many people: choose an answer, and each fills up to its share of the votes.

```tsx
import { GlassPoll } from '@/components/liquid-glass/glass-poll'

// Vote, and each answer fills up to its share, with your vote among them. Change your mind and the bars move
// along. With the keyboard, the arrows go from answer to answer and Space votes.
export default function Demo() {
  return (
    <GlassPoll
      className="w-full max-w-sm"
      question="Where shall the summer party be?"
      options={[
        { value: 'lake', label: 'At the lake', votes: 41 },
        { value: 'roof', label: 'On the roof', votes: 28 },
        { value: 'garden', label: 'In the botanical garden', votes: 17 },
        { value: 'office', label: 'At the office', votes: 3 },
      ]}
      note="2 days left"
    />
  )
}
```

**Use it for**

- A question to a team, a class or the readers of a page, where all may see how it stands.
- Finding a day that suits most: several answers, with `multiple`.
- Showing how a vote ended.

**Not for**

- A choice whose shares nobody needs: use Radio Group or Choice Card.
- Several questions, one after another: use Questionnaire.
- A score in stars: use Rating.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/poll.json
```

> The answers stand on UI SDK's Radio Group and Checkbox Group, so Poll needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassPoll } from '@/components/liquid-glass/glass-poll'

<GlassPoll
  question="Where shall we meet?"
  options={[
    { value: 'lake', label: 'At the lake', votes: 20 },
    { value: 'park', label: 'In the park', votes: 13 },
  ]}
  onValueChange={(value) => sendVote(value)}
/>
```

`votes` are those of the others. The visitor's own is added here, so leave it out of the numbers you send. The shares show once they have voted; `results="always"` shows them before, and `results="ended"` only when it is over.

With `value` the vote is yours to keep: one your server refuses is not shown.

## Examples

### Several answers, and one that has ended

```tsx
import { GlassPoll } from '@/components/liquid-glass/glass-poll'

// Several answers for one person: with `voters` the shares are of the people. And one that has ended, where the
// own answer has a tick.
export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] items-start gap-4">
      <GlassPoll
        multiple
        question="Which evenings suit you?"
        options={[
          { value: 'tue', label: 'Tuesday', votes: 9 },
          { value: 'wed', label: 'Wednesday', votes: 14 },
          { value: 'thu', label: 'Thursday', votes: 6 },
        ]}
        defaultValue={['wed']}
        voters={18}
        note="Choose as many as you like"
      />
      <GlassPoll
        ended
        question="What shall we read next?"
        options={[
          { value: 'sea', label: 'The one about the sea', votes: 12 },
          { value: 'trains', label: 'The one about trains', votes: 19 },
          { value: 'letters', label: 'The letters', votes: 5 },
        ]}
        defaultValue="trains"
        note="Ended yesterday"
      />
    </div>
  )
}
```

With `multiple` one person has several votes. Say how many people have voted with `voters`, and the shares are of them: 15 of 19 can come on Wednesday.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `question` | `ReactNode` | — | What is asked. |
| `options` | `GlassPollOption[]` | — | The answers: `{ value, label, votes, icon?, disabled? }`, with the votes of the others. |
| `multiple` | `boolean` | `false` | Several can be chosen: the value is then an array. |
| `value` | `string \| null \| string[]` | — | What the visitor has chosen, when it is yours to keep. |
| `defaultValue` | `string \| null \| string[]` | — | What they had chosen before, when the poll keeps it itself. |
| `onValueChange` | `(value) => void` | — | Runs with each vote. |
| `results` | `'voted' \| 'always' \| 'ended'` | `'voted'` | When the shares show. |
| `ended` | `boolean` | `false` | It is over: the shares show and nothing can be chosen. |
| `voters` | `number` | — | With `multiple`: how many others have voted. The shares are then of the people. |
| `note` | `ReactNode` | — | After the number of votes: "2 days left". |
| `votesLabel` | `(votes) => string` | — | How the number of votes is written. By default "33 votes", with `voters` "33 people". |
| `ownLabel` | `string` | `'Your vote'` | What a screen reader hears after the own answer once it has ended. |
| `resultsLabel` | `string` | `'Results'` | What it hears before the shares as they come. |
| `disabled` | `boolean` | `false` | Nothing can be chosen, and it is pale. |
| `required` | `boolean` | `false` | The form around it is not sent without a vote. |
| `name` | `string` | — | The vote is sent with the form under this name. |
| `locale` | `string` | — | The language of the numbers. By default that of the page. |
| `className` | `string` | — | On the whole of it: its width, by default all of its place. |
| `…` | `div props` | — | Every other native prop goes to the root: `id`, `data-*`… |

## Accessibility

- The answers are a radio group, or with `multiple` a group of checkboxes, named by the question.
- The arrow keys go from answer to answer and do not vote. Space does. With `multiple`, Tab goes from box to box.
- As the shares come they are read out once, and each answer has its own in its description.
- The own answer is marked by its well, or by a tick once it has ended, and not by colour alone.

Source: https://liquidglasskit.vercel.app/docs/poll
