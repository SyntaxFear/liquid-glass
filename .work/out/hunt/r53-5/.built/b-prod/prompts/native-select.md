Add a country select to my address form that opens the phone's own list and works before scripts load.

Use `GlassNativeSelect` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/native-select.md (or `get_component` "native-select" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/native-select.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

   <GlassField name="country">
     <GlassFieldLabel>Country</GlassFieldLabel>
     <GlassNativeSelect placeholder="Choose a country" required>
       <option value="ge">Georgia</option>
       <option value="pt">Portugal</option>
     </GlassNativeSelect>
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- A list worth looking at, with icons, second lines or a search: use Select or Combobox.
- Two to five short choices: use Tabs or Radio Group, which show them all.
- Several at once: use Multi Select.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
