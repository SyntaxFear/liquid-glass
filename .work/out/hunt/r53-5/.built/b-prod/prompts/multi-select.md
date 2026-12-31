Let people put several team members on a task, from a list they can search.

Use `GlassMultiSelect` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/multi-select.md (or `get_component` "multi-select" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/multi-select.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

   const [teams, setTeams] = useState<string[]>(['guides'])

   <GlassField name="teams">
     <GlassFieldLabel>Share with</GlassFieldLabel>
     <GlassMultiSelect
       options={[
         { value: 'bookings', label: 'Bookings' },
         { value: 'guides', label: 'Guides' },
         { value: 'support', label: 'Support' },
       ]}
       value={teams}
       onValueChange={setTeams}
       placeholder="Add teams"
       selectAll
       className="w-full"
     />
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- One value: use Combobox, or Select for a short list.
- Words that are in no list: use Tags Input.
- A few choices that fit on the page: use Checkbox or a row of Chips.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
