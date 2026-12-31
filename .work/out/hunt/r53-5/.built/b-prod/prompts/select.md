Add a currency select to my settings with my list of currencies.

Use `GlassSelect` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/select.md (or `get_component` "select" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/select.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassSelect } from '@/components/liquid-glass/glass-select'

   const [speed, setSpeed] = useState<string | null>(null)

   <GlassSelect
     label="Delivery"
     placeholder="Choose a speed"
     value={speed}
     onValueChange={setSpeed}
     options={[
       { value: 'standard', label: 'Standard' },
       { value: 'express', label: 'Express' },
       { value: 'pickup', label: 'Pickup', disabled: true },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Two to five options that fit on one line: use Tabs.
- An on/off setting: use Switch.
- Several of these on one screen: one stretching list is a moment, a form full of them is noise.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
