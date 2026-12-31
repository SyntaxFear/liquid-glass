Add a button that copies the invite link and says so on itself, or says that it could not.

Use `GlassCopyButton` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/copy-button.md (or `get_component` "copy-button" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/copy-button.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'

   <GlassCopyButton value={url} label="Copy link" />

   <GlassCopyButton variant="soft" size="sm" value={code} />

   <p>
     Your booking is <GlassCopyButton variant="text" value="NX-4821" />.
   </p>

   <GlassCopyButton value={() => fetchInvite()} label="Copy invite" />
   ```

If I turn out to need one of these, use that instead and tell me:
- Sending something to someone: use Button with the system's share sheet.
- Another action whose success should show on the button: use Action Button.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
