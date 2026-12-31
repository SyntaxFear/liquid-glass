Show where the open folder is: a link for each folder above it and its own name last, with my router's links.

Use `GlassBreadcrumb` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/breadcrumb.md (or `get_component` "breadcrumb" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/breadcrumb.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

   <GlassBreadcrumb>
     <GlassBreadcrumbItem href="/trips" icon={<Luggage />}>Trips</GlassBreadcrumbItem>
     <GlassBreadcrumbItem href="/trips/georgia">Georgia</GlassBreadcrumbItem>
     <GlassBreadcrumbItem asChild>
       <Link to="/trips/georgia/kazbegi">Kazbegi</Link>
     </GlassBreadcrumbItem>
     <GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem>
   </GlassBreadcrumb>
   ```

If I turn out to need one of these, use that instead and tell me:
- The main sections of an app: use Tab Bar.
- The steps of a task, done in order: use Stepper.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
