Show the API key in a field with buttons in it to copy it and to make a new one.

Use `GlassInputGroup` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/input-group.md (or `get_component` "input-group" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/input-group.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'

   <GlassInputGroup className="w-96">
     <GlassInputGroupText>https://</GlassInputGroupText>
     <GlassInputGroupInput aria-label="Link to the board" value={link} onValueChange={setLink} />
     <GlassInputGroupButton onClick={copy}>{copied ? 'Copied' : 'Copy'}</GlassInputGroupButton>
   </GlassInputGroup>
   ```

If I turn out to need one of these, use that instead and tell me:
- Fixed words or an icon beside the text, or only a clear button: use Input.
- A number that is stepped up and down: use Number Input.
- Buttons with no field among them: use Button Group.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
