When rows of my list are ticked, show a bar at the foot of the window with how many, and Move, Export and Delete.

Use `GlassActionBar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/action-bar.md (or `get_component` "action-bar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/action-bar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
   import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

   <main>
     <LetterList chosen={chosen} onChange={setChosen} />
     {/* Last in what scrolls, and always in the page: the count says when it is there. */}
     <GlassActionBar count={chosen.length} onClear={() => setChosen([])}>
       <GlassToolbarButton priority={1} label="Archive" icon={<ArchiveIcon />} onSelect={archive} />
       <GlassToolbarButton label="Delete" icon={<TrashIcon />} destructive onSelect={remove} />
     </GlassActionBar>
   </main>
   ```

If I turn out to need one of these, use that instead and tell me:
- A table: Data Table has a bar of its own.
- Tools that are there all the time: use Toolbar.
- The one main action of a screen: use Floating Action Button.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
