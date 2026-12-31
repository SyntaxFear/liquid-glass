Ask for the delivery in my checkout: Standard, Express or Pick-up, one of them, with a line about each.

Use `RadioGroup` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/radio-group.md (or `get_component` "radio-group" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/radio-group.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

   const [plan, setPlan] = useState('pro')

   <RadioGroup
     label="Plan"
     value={plan}
     onChange={setPlan}
     options={[
       { value: 'free', label: 'Free', description: 'For personal projects' },
       { value: 'pro', label: 'Pro', description: 'For a small team' },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Any number of answers: use Checkbox.
- Switching the view beside it at once: use Tabs.
- A long list, or no room for one: use Select.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
