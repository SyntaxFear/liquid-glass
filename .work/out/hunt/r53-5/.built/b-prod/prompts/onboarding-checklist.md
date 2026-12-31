Greet new people on my dashboard with a list of four first steps: make an account, choose a home station, invite friends, plan a trip. Show how many are done, open the next one by itself, and let them put the list away.

Use `GlassOnboardingChecklist` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/onboarding-checklist.md (or `get_component` "onboarding-checklist" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/onboarding-checklist.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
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
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Steps that need the one before: use Stepper.
- Showing where things are on the page: use Tour.
- Questions and answers that fold: use Accordion.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
