Add a tags field to my post editor, up to five, with the tags I already use as suggestions.

Use `GlassTagsInput` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/tags-input.md (or `get_component` "tags-input" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tags-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

   const [tags, setTags] = useState(['harbour', 'night'])

   <GlassField name="tags">
     <GlassFieldLabel>Tags</GlassFieldLabel>
     <GlassTagsInput value={tags} onValueChange={setTags} placeholder="Add a tag" className="w-full" />
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- Values out of a list that is fixed: use Multi Select.
- Chips that are pressed on and off, with nothing to write: use Chip.
- A sentence: use Input or Textarea.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
