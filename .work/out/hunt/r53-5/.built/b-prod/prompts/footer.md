Give my site a footer with its name, three groups of links, the legal links and a language picker, that folds on a phone.

Use `GlassFooter` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/footer.md (or `get_component` "footer" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/footer.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'

   <main>…</main>
   <GlassFooter>
     <GlassFooterBrand href="/" description="Slow travel, since 2014."><Logo /> Wayfare</GlassFooterBrand>
     <GlassFooterLinks>
       <GlassFooterGroup title="Company">
         <GlassFooterLink href="/about">About</GlassFooterLink>
         <GlassFooterLink asChild><Link to="/jobs">Jobs</Link></GlassFooterLink>
       </GlassFooterGroup>
     </GlassFooterLinks>
     <GlassFooterEnd>
       © 2026 Wayfare
       <GlassFooterLink href="/terms">Terms</GlassFooterLink>
     </GlassFooterEnd>
   </GlassFooter>
   ```

If I turn out to need one of these, use that instead and tell me:
- The few links people need all the time: use Navbar.
- The sections of an app: use Sidebar or Tab Bar.
- Buttons that belong to a form or a dialog: they have a footer of their own.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
