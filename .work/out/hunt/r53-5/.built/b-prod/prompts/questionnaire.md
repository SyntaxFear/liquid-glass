Ask new people three questions on their first day, one at a time, and hand me all the answers at the end.

Use `GlassQuestionnaire` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/questionnaire.md (or `get_component` "questionnaire" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/questionnaire.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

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

If I turn out to need one of these, use that instead and tell me:
- What people fill in from papers, or go back and forth in: use Form.
- The steps of a longer task, with fields of your own in them: use Stepper.
- One yes or no: use Popconfirm, or Dialog.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
