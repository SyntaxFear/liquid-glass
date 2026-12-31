Let people change their theme as JSON in the settings, with a preview, and show which line is wrong.

Use `GlassCodeEditor` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/code-editor.md (or `get_component` "code-editor" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/code-editor.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'

   const [text, setText] = useState('{ "radius": 12 }')

   <GlassCodeEditor
     title="theme.json"
     lang="json"
     value={text}
     onValueChange={setText}
   />

   // In a form it is a field as every other.
   <GlassCodeEditor name="query" lang="sql" rows={6} required />
   ```

If I turn out to need one of these, use that instead and tell me:
- Code that is only read or copied: use Code Block.
- Prose, also with bold words and lists: use Textarea or Rich Text Editor.
- Whole files of many thousand lines, or suggestions as one types: that is a program of its own.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
