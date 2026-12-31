Put my list of mails beside the open one, with a line between them that can be dragged and is remembered.

Use `GlassResizablePanels` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/resizable-panels.md (or `get_component` "resizable-panels" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/resizable-panels.json https://liquidglasskit.vercel.app/r/scroll-area.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
   import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

   <GlassResizablePanels storageKey="mail" className="h-96">
     <GlassResizablePanel defaultSize="240px" minSize="180px" maxSize={40} collapsible>
       <GlassScrollArea aria-label="Mail" className="h-full">…</GlassScrollArea>
     </GlassResizablePanel>
     <GlassResizableHandle label="Resize the list" />
     <GlassResizablePanel minSize={30}>…</GlassResizablePanel>
   </GlassResizablePanels>
   ```

If I turn out to need one of these, use that instead and tell me:
- The navigation of an app: use Sidebar, which folds to its icons and is a sheet on a phone.
- Two versions of one picture: use Compare Slider.
- A phone: there is rarely room for two panels. Show one at a time.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
