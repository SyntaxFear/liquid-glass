Show the code in my docs with colours, line numbers and a copy button, and install commands in tabs for npm and pnpm.

Use `GlassCodeBlock` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/code-block.md (or `get_component` "code-block" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/code-block.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'

   <GlassCodeBlock title="app.tsx" lang="tsx" code={code} lineNumbers marks="2,5-7" />

   <GlassCodeBlock
     lang="bash"
     files={[
       { name: 'npm', code: '$ npm install tide' },
       { name: 'pnpm', code: '$ pnpm add tide' },
     ]}
   />

   <GlassCodeBlock title="book.ts" lang="ts" diff code={change} />

   <p>Call <GlassInlineCode>open()</GlassInlineCode> first.</p>
   ```

If I turn out to need one of these, use that instead and tell me:
- A word of code in a sentence: use `GlassInlineCode`, from the same file.
- One value to copy, a key or an address: use Copy Button.
- Code to be written: use Textarea, or an editor made for it.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
