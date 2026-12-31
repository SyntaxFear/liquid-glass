Add a dock with our five main tools at the foot of the window; show which are open and how many messages wait.

Use `GlassDock` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/dock.md (or `get_component` "dock" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dock.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'

   <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
     <GlassDockItem label="Mail" icon={<MailIcon />} badge={3} running onSelect={() => open('mail')} />
     <GlassDockItem label="Notes" icon={<NoteIcon />} onSelect={() => start('notes')} />
     <GlassDockSeparator />
     <GlassDockItem label="Help" icon={<HelpIcon />} asChild>
       <a href="/help" />
     </GlassDockItem>
   </GlassDock>
   ```

If I turn out to need one of these, use that instead and tell me:
- The main sections of an app on a phone: GlassTabBar, which has room for their words
- Tools for what is on the page: GlassToolbar

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
