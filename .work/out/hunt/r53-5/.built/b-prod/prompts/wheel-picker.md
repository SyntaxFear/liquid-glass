Add a cooking timer to my kitchen page: a wheel for the hours and one for the minutes, in steps of 5.

Use `GlassWheelPicker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/wheel-picker.md (or `get_component` "wheel-picker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/wheel-picker.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

   <GlassWheelPicker aria-label="Size" options={['Small', 'Medium', 'Large']} defaultValue="Medium" onValueChange={setSize} />

   // Several wheels under one band:
   <GlassWheelPicker aria-label="Cook for">
     <GlassWheel aria-label="Hours" unit="hours" options={hours} value={hour} onValueChange={setHour} />
     <GlassWheel aria-label="Minutes" unit="min" loop options={minutes} value={minute} onValueChange={setMinute} />
   </GlassWheelPicker>
   ```

If I turn out to need one of these, use that instead and tell me:
- A date or a time of day: use Date Reel, which knows the calendar and the clock.
- Entries in no order that people know, or that have to be compared: use Listbox or Select, where they are seen together.
- Hundreds of names: use Combobox, where one types.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
