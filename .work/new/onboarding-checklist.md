---
slug: onboarding-checklist
title: Onboarding Checklist
name: GlassOnboardingChecklist
file: glass-onboarding-checklist.tsx
kind: news
after: result-page
sdk: Collapsible
---
## decided
The first things to do in an app, in any order. Stepper is for steps that need each other and shows one page at a time; Task lists of agents show what a machine does. Here the person does it, over days, and may tick a step by hand.

| Piece | Part |
| --- | --- |
| the ground | `GlassPanel`, `GlassCard` with `SURFACE_CARD` for `glass`, nothing for `bare` |
| how many are done | `GlassProgressCircle` of 32 px, a segment for each step, `celebrate` |
| the title that folds it, and each step | `GlassCollapsible`, its trigger and content |
| a mark to tick | `CheckboxPlain`: plain DOM, for there are many |
| a mark of the app's | 18 px round, `PICKED` with `Glyph` check, or an empty ring |
| away with it | `GlassSoftButton` `sm`, `bare`, `iconOnly` |
| what a step leads to | the user's `GlassSoftButton` |

Open, and decided: one step is open at a time, and as it gets done the next opens. The marks of `readOnly` are round, so that nobody takes them for boxes to tick. It does not go away by itself at the end, and keeps nothing in the browser: which steps are done is a matter of the account. No glass on each row.
## page
```ts
{
    slug: 'onboarding-checklist',
    group: 'components',
    title: 'Onboarding Checklist',
    name: 'GlassOnboardingChecklist',
    description: 'The first things to do in an app, in any order: how many are done, and one of them open with what it is good for and a button that goes there.',
    verb: 'Welcome',
    signature: 'As a step gets done its part of the ring fills, and the next one unfolds.',
    hero: 'glass-onboarding-checklist-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The first days in an app: an account, a photo, the first friend.',
          'A few things to set up, that can be done today or next week.',
        ],
        avoid: [
          'Steps that need the one before: use Stepper.',
          'Showing where things are on the page: use Tour.',
          'Questions and answers that fold: use Accordion.',
        ],
      },
      { type: 'install', item: 'onboarding-checklist' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

<GlassOnboardingChecklist
  title="Get ready to travel"
  value={account.steps}
  onValueChange={saveSteps}
  steps={[
    { value: 'home', label: 'Say where you start', description: 'So that we know your station.' },
    {
      value: 'friends',
      label: 'Bring your friends',
      description: 'They see the plan and can add to it.',
      action: <GlassSoftButton onClick={invite}>Invite</GlassSoftButton>,
    },
  ]}
/>`,
      },
      {
        type: 'p',
        text: '`value` holds the steps that are done, in any order. Add one when your app sees that it is, and the next step opens. If the focus was on the button of the one that is done, it goes along. Keep `value` with the account and not in the browser, or the list begins anew on the phone.',
      },
      {
        type: 'note',
        text: 'What folds is UI SDK\'s underneath, so Onboarding Checklist needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-onboarding-checklist-corner', title: 'Over the page' },
      {
        type: 'p',
        text: '`variant="glass"` floats over a page or a picture. With `readOnly` nothing is ticked by hand, and the marks are round and no checkboxes. `onDismiss` gives it a button for those who have seen enough: take it away there, and leave a way back.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'steps', type: 'GlassOnboardingStep[]', description: '`{ value, label, description?, action?, disabled? }`. What `description` and `action` hold is seen while the step is open; a step without them does not fold.' },
          { name: 'title', type: 'ReactNode', description: 'What it is, in a few words.' },
          { name: 'doneTitle', type: 'ReactNode', description: 'What it says in place of that once all are done.' },
          { name: 'value', type: 'string[]', description: 'Which steps are done.' },
          { name: 'defaultValue', type: 'string[]', default: '[]', description: 'Which are done at first, when it keeps that itself.' },
          { name: 'onValueChange', type: '(value: string[]) => void', description: 'Runs when one is ticked, or not any more.' },
          { name: 'readOnly', type: 'boolean', default: 'false', description: 'Nothing is ticked by hand: your app knows what is done.' },
          { name: 'open', type: 'boolean', description: 'Whether the steps are seen: yours to keep, with `onOpenChange`.' },
          { name: 'defaultOpen', type: 'boolean', default: 'true', description: 'Whether they are seen at first.' },
          { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Runs when it folds to its title, or opens again.' },
          { name: 'onDismiss', type: '() => void', description: 'Gives it a button that takes it away. That is yours to do.' },
          { name: 'dismissLabel', type: 'string', default: "'Dismiss'", description: 'What a screen reader says for that button.' },
          { name: 'progressLabel', type: '(done: number, total: number) => string', description: 'How many are done, in words: "2 of 4 done".' },
          { name: 'doneLabel', type: 'string', default: "'Done'", description: 'What a screen reader hears after the name of a step that is done, with `readOnly`.' },
          { name: 'variant', type: "'plain' | 'glass' | 'bare'", default: "'plain'", description: '`plain` is a panel in the page, `glass` a card of glass over it, `bare` neither, for a card of yours.' },
          { name: 'level', type: '1 | 2 | 3 | 4 | 5 | 6', default: '2', description: 'What the title is on the page, `h1` to `h6`. Its size stays.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width, its place.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The title is a heading with a button in it, and the steps are a list. Each has a real checkbox and a button that says whether it is open.',
          'How many are done is said as it changes, once.',
          'Tab goes past what is folded away, and find in page opens it.',
          'Under reduced motion nothing unfolds: it is there at once, or fades.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'onboarding-checklist', title: 'GlassOnboardingChecklist', description: 'Onboarding Checklist: the first things to do in an app, how many are done, and one of them open with a button that goes there.', entries: [liquid('glass-onboarding-checklist.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'onboarding-checklist', text: 'Onboarding Checklist: the first things to do in an app, in any order, with a ring that shows how many are done. As one gets done the next opens.' },
```
## task
Greet new people on my dashboard with a list of four first steps: make an account, choose a home station, invite friends, plan a trip. Show how many are done, open the next one by itself, and let them put the list away.
## also
getting started|setup guide|first steps|setup checklist|activation|welcome|to do list|tasks
## skill
| Welcome | the first things to do in an app, in any order | `GlassOnboardingChecklist` | `onboarding-checklist` |
## imports
| `GlassOnboardingChecklist` | `glass-onboarding-checklist` | `steps`, `title`, `doneTitle`, `value`, `onValueChange`, `readOnly`, `open`, `onOpenChange`, `onDismiss`, `variant` (`plain`, `glass`, `bare`) |
## agents
- `glass-onboarding-checklist.tsx` (welcome): hand-written, on GlassCollapsible, GlassProgressCircle and `CheckboxPlain`. What is ticked is seen at once and goes through `useAnswers`. Which step is open is state of its own: closed in the same render in which it gets done, UI SDK would give the focus back to its row before it can go on to the next one.
## index
export { GlassOnboardingChecklist, type GlassOnboardingChecklistProps, type GlassOnboardingStep } from './glass-onboarding-checklist'
## shared
none
## edges
- Value: kept by itself and by a parent, one that is 80 ms late, one that says no; three ticks in one moment; set from outside; taken back; `open` of yours that does not move.
- Data: no steps, 40 of them, steps that come late or are changed for others, long words at 320 px, a step with nothing to unfold, one that is disabled.
- Focus: the button of a step that is done, by Enter and by mouse, also the last one, and one that opened in the place of a step that was taken away; a step done in a dialog that closes with it; Tab past what is folded.
- Pointer: 44 px for a finger, each its own.
- Glass and theme: plain and glass, light, dark, no WebGL2.
- Motion: reduced motion. React and the server: `edges.cjs`, and a `ref`.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at.
Found by its own case and repaired: a step done by its button gave the focus back to its own row.
Broken on purpose, and caught: a late parent and one that says no, the focus that goes along, what is kept open until then, the next one that opens, steps that come late, `Done` said, long words.
Broken on purpose, and not caught: ticks read from the last render instead of the latest list (React draws between two clicks, so there is nothing to lose there).
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader.
