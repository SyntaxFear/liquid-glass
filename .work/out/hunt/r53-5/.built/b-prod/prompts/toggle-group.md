Add bold, italic and underline toggles over my text field, where any of them can be on together.

Use `GlassToggleGroup` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/toggle-group.md (or `get_component` "toggle-group" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle-group.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

   const [style, setStyle] = useState(['bold'])
   const [align, setAlign] = useState<string | null>('left')

   <GlassToggleGroup multiple aria-label="Style" value={style} onValueChange={setStyle}>
     <GlassToggleGroupItem value="bold" aria-label="Bold" icon={<BoldIcon />} />
     <GlassToggleGroupItem value="italic" aria-label="Italic" icon={<ItalicIcon />} />
   </GlassToggleGroup>

   <GlassToggleGroup aria-label="Align" value={align} onValueChange={setAlign}>
     <GlassToggleGroupItem value="left" aria-label="Left" icon={<AlignLeftIcon />} />
     <GlassToggleGroupItem value="center" aria-label="Centre" icon={<AlignCenterIcon />} />
   </GlassToggleGroup>
   ```

If I turn out to need one of these, use that instead and tell me:
- Views of which one is always shown: use Tabs.
- Actions that do not stay down: use Button Group.
- An answer in a form: use Radio Group or Checkbox, which are sent with it.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
