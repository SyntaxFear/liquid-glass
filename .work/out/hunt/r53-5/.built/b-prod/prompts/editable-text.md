Make the title of my project editable where it stands, saved on Enter and put back on Escape.

Use `GlassEditableText` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/editable-text.md (or `get_component` "editable-text" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/editable-text.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

   <GlassEditableText
     as="h1"
     label="Board name"
     required
     className="text-3xl font-semibold tracking-tight"
     value={board.name}
     onSave={(name) => renameBoard(board.id, name)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Something a form asks for: use Input or Textarea, in a Field.
- Text with headings, lists and links: use Rich Text Editor.
- A choice from a list: use Select.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
