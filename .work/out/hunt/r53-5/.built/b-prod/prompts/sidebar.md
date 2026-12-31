Build the sidebar of my app from my routes, in groups, with the current page marked; it folds to icons and is a sheet on a phone.

Use `GlassSidebar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/sidebar.md (or `get_component` "sidebar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sidebar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

   <GlassSidebarProvider>
     <GlassSidebar>
       <GlassSidebarContent>
         <GlassSidebarGroup collapsible>
           <GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel>
           <GlassSidebarGroupContent>
             <GlassSidebarMenu>
               <GlassSidebarMenuItem>
                 <GlassSidebarMenuButton asChild current={path === '/invoices'}>
                   <Link href="/invoices"><InvoiceIcon /> Invoices</Link>
                 </GlassSidebarMenuButton>
                 <GlassSidebarMenuBadge>3</GlassSidebarMenuBadge>
               </GlassSidebarMenuItem>
             </GlassSidebarMenu>
           </GlassSidebarGroupContent>
         </GlassSidebarGroup>
       </GlassSidebarContent>
       <GlassSidebarFooter>…</GlassSidebarFooter>
       <GlassSidebarRail />
     </GlassSidebar>
     <GlassSidebarInset>
       <GlassSidebarTrigger />
       {children}
     </GlassSidebarInset>
   </GlassSidebarProvider>
   ```

If I turn out to need one of these, use that instead and tell me:
- A site with a handful of pages: use Navbar.
- An app on a phone with three to five sections: use Tab Bar.
- Files in folders in folders: use Tree View.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
