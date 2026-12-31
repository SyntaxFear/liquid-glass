Add a font picker for the headings of my editor, with the fonts of my own server.

Use `GlassFontPicker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/font-picker.md (or `get_component` "font-picker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/font-picker.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'

   const [font, setFont] = useState<string | null>('Georgia')

   <GlassFontPicker aria-label="Font" value={font} onValueChange={setFont} />

   <p style={{ fontFamily: font ?? undefined }}>The text it is for</p>
   ```

If I turn out to need one of these, use that instead and tell me:
- Two or three fonts: use Choice Card with a sample of each.
- Bold, italic, a size: use a Toolbar with Toggles and a Number Input.
- Any other long list: use Combobox.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
