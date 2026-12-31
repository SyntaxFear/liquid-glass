Let people choose a colour for a label, from my swatches or any other, and keep it as hex.

Use `GlassColorPicker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/color-picker.md (or `get_component` "color-picker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/color-picker.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'

   const [color, setColor] = useState('#1e6ef4')

   <GlassColorPicker
     aria-label="Label colour"
     value={color}
     onValueChange={setColor}
     swatches={['#ff383c', '#ffcc00', { value: '#34c759', label: 'Grass' }]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Only a few colours are allowed: use Radio Group, or Select with their names.
- One value on a scale, like the brightness of a lamp: use Slider.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
