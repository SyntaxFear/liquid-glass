Add a customer field that finds people by name from my API as I type.

Use `GlassCombobox` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/combobox.md (or `get_component` "combobox" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/combobox.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

   const [airport, setAirport] = useState<string | null>(null)

   <GlassField name="to">
     <GlassFieldLabel>Flying to</GlassFieldLabel>
     <GlassCombobox
       options={[
         { value: 'LIS', label: 'Lisbon', description: 'LIS, Humberto Delgado' },
         { value: 'OSL', label: 'Oslo', description: 'OSL, Gardermoen' },
       ]}
       value={airport}
       onValueChange={setAirport}
       placeholder="City or airport"
       className="w-full"
     />
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- A dozen options or fewer: use Select, which needs no keyboard.
- Several values at once: use Multi Select.
- Finding a thing to open rather than a value to keep: use Search.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
