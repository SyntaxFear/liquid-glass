---
slug: poll
title: Poll
name: GlassPoll
file: glass-poll.tsx
kind: controls
after: rating
sdk: Radio Group, Checkbox Group
---
## decided
One question to many people, and what they answered.

| Piece | Part |
| --- | --- |
| what it rests on | `GlassPanel` |
| the wells | `RadioWell` and `CheckWell` of Choice Card, 22 px |
| a row | 44 px, corners of 14, the quiet grey of a fill; the share under the words, blue for the own vote |
| the percent | `GlassCounter follow` |
| the tick of the own answer once it has ended | `Glyph check` |

Glass: the panel and the wells, which are what is pressed.
Open, and decided: `votes` are those of the others, and the own one is added here. So a poll that keeps its value itself is right at once, and an app does not have to count it in. In a radio group the arrows choose; here each answer on the way would be a vote that is sent, so they only move and Space votes (the ARIA pattern allows it, as in a toolbar). The shares show after the vote, by default. What somebody chose is never 0% and what not all of them did is never 100%; the figures are otherwise rounded one by one and may add up to 99 or 101. Motion: the bars grow by width in the kit's curve; under reduced motion they are there. In a high contrast theme the share is a line at the foot of the row, so that no word lies on it. No WebGL2: plain wells, a frosted panel.
## page
```ts
{
    slug: 'poll',
    group: 'components',
    title: 'Poll',
    name: 'GlassPoll',
    description: 'One question to many people: choose an answer, and each fills up to its share of the votes.',
    verb: 'Vote',
    signature: 'With the vote the bars grow out from the start and the percentages count up, and no word moves.',
    hero: 'glass-poll-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A question to a team, a class or the readers of a page, where all may see how it stands.',
          'Finding a day that suits most: several answers, with `multiple`.',
          'Showing how a vote ended.',
        ],
        avoid: [
          'A choice whose shares nobody needs: use Radio Group or Choice Card.',
          'Several questions, one after another: use Questionnaire.',
          'A score in stars: use Rating.',
        ],
      },
      { type: 'install', item: 'poll' },
      {
        type: 'note',
        text: 'The answers stand on UI SDK\'s Radio Group and Checkbox Group, so Poll needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassPoll } from '@/components/liquid-glass/glass-poll'

<GlassPoll
  question="Where shall we meet?"
  options={[
    { value: 'lake', label: 'At the lake', votes: 20 },
    { value: 'park', label: 'In the park', votes: 13 },
  ]}
  onValueChange={(value) => sendVote(value)}
/>`,
      },
      {
        type: 'p',
        text: '`votes` are those of the others. The visitor\'s own is added here, so leave it out of the numbers you send. The shares show once they have voted; `results="always"` shows them before, and `results="ended"` only when it is over.',
      },
      {
        type: 'p',
        text: 'With `value` the vote is yours to keep: one your server refuses is not shown.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-poll-multiple', title: 'Several answers, and one that has ended' },
      {
        type: 'p',
        text: 'With `multiple` one person has several votes. Say how many people have voted with `voters`, and the shares are of them: 15 of 19 can come on Wednesday.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'question', type: 'ReactNode', required: true, description: 'What is asked.' },
          { name: 'options', type: 'GlassPollOption[]', required: true, description: 'The answers: `{ value, label, votes, icon?, disabled? }`, with the votes of the others.' },
          { name: 'multiple', type: 'boolean', default: 'false', description: 'Several can be chosen: the value is then an array.' },
          { name: 'value', type: 'string | null | string[]', description: 'What the visitor has chosen, when it is yours to keep.' },
          { name: 'defaultValue', type: 'string | null | string[]', description: 'What they had chosen before, when the poll keeps it itself.' },
          { name: 'onValueChange', type: '(value) => void', description: 'Runs with each vote.' },
          { name: 'results', type: "'voted' | 'always' | 'ended'", default: "'voted'", description: 'When the shares show.' },
          { name: 'ended', type: 'boolean', default: 'false', description: 'It is over: the shares show and nothing can be chosen.' },
          { name: 'voters', type: 'number', description: 'With `multiple`: how many others have voted. The shares are then of the people.' },
          { name: 'note', type: 'ReactNode', description: 'After the number of votes: "2 days left".' },
          { name: 'votesLabel', type: '(votes) => string', description: 'How the number of votes is written. By default "33 votes", with `voters` "33 people".' },
          { name: 'ownLabel', type: 'string', default: "'Your vote'", description: 'What a screen reader hears after the own answer once it has ended.' },
          { name: 'resultsLabel', type: 'string', default: "'Results'", description: 'What it hears before the shares as they come.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Nothing can be chosen, and it is pale.' },
          { name: 'required', type: 'boolean', default: 'false', description: 'The form around it is not sent without a vote.' },
          { name: 'name', type: 'string', description: 'The vote is sent with the form under this name.' },
          { name: 'locale', type: 'string', description: 'The language of the numbers. By default that of the page.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width, by default all of its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the root: `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The answers are a radio group, or with `multiple` a group of checkboxes, named by the question.',
          'The arrow keys go from answer to answer and do not vote. Space does.',
          'As the shares come they are read out once, and each answer has its own in its description.',
          'The own answer is marked by its well, or by a tick once it has ended, and not by colour alone.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'poll', title: 'GlassPoll', description: 'Vote: one question to many people, where each answer fills up to its share of the votes.', entries: [liquid('glass-poll.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'poll', text: 'Poll: one question to many people, where each answer fills up to its share of the votes.' },
```
## task
Ask the team where the summer party shall be, and show the shares once somebody has voted.
## also
vote|voting|survey|ballot
## skill
| Vote | one question to many people | `GlassPoll` | `poll` |
## imports
| `GlassPoll` | `glass-poll` | `question`, `options`, `multiple`, `value`, `onValueChange`, `results`, `ended`, `voters`, `note` |
## agents
- `glass-poll.tsx` (vote): UI SDK's Radio Group or Checkbox Group on a GlassPanel, with the wells of Choice Card. `votes` are without the visitor's own, which is added in the component: never count it in twice. The arrow keys are stopped before UI SDK hears them, for there they choose, and here that would send a vote.
## index
export { GlassPoll, type GlassPollProps, type GlassPollOption } from './glass-poll'
## shared
Nothing changed.
## edges
- The value: none, one no answer has, yours, refused, late, taken back; votes of 0, `NaN`, negative, `Infinity`, trillions.
- Data: no answers, forty, words that are too long, one that is off, others after a vote.
- In a form: name, required, reset, the form hears of a vote.
- Pointer, keyboard: the words and the edge of a row; arrows, Space, Tab, right to left, past one that is off.
- Open and close: does not apply.
- Where it stands: by machine in nine places; two in a row, 320 px.
- Glass and theme: light, dark, high contrast; inside other glass the panel is a quiet fill.
- Motion: the bars and the figures; reduced, they are there.
- React and the server: by machine; `ref`, `id`, `data-*`, `style`.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
