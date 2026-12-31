Build the top bar of my site: my logo, links to my pages with the current one marked, and a Sign in button; on a phone the links go into a menu.

Use `GlassNavbar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/navbar.md (or `get_component` "navbar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navbar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'

   <html className="scroll-pt-20">
     …
     <GlassNavbar>
       <GlassNavbarBrand href="/"><Logo /> Wayfare</GlassNavbarBrand>
       <GlassNavbarLinks>
         {sections.map(({ href, name }) => (
           <GlassNavbarLink key={href} asChild current={path === href}>
             <Link href={href}>{name}</Link>
           </GlassNavbarLink>
         ))}
       </GlassNavbarLinks>
       <GlassNavbarActions>
         <GlassNavbarAction variant="solid" asChild><Link href="/book">Book</Link></GlassNavbarAction>
       </GlassNavbarActions>
     </GlassNavbar>
     <main id="main">…</main>
   </html>
   ```

If I turn out to need one of these, use that instead and tell me:
- An app one works in all day, with many places to go: use Sidebar.
- The three to five sections of an app on a phone: use Tab Bar.
- Views of one thing on one page: use Tabs.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
