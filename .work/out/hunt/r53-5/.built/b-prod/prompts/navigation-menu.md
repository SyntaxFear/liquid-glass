Give my site a menu where Products and Resources open panels of links with an icon and a line of text each, and Pricing is a plain link.

Use `GlassNavigationMenu` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/navigation-menu.md (or `get_component` "navigation-menu" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navigation-menu.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

   <GlassNavigationMenu aria-label="Main">
     <GlassNavigationMenuItem>
       <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
       <GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-2">
         <GlassNavigationMenuLink asChild icon={<RouteIcon />} description="Every line on one map">
           <Link href="/routes">Routes</Link>
         </GlassNavigationMenuLink>
         <GlassNavigationMenuCard href="/spring" media={<img src="/spring.jpg" alt="" className="size-full object-cover" />} description="Six trains, one ticket">
           Spring by rail
         </GlassNavigationMenuCard>
       </GlassNavigationMenuContent>
     </GlassNavigationMenuItem>
     <GlassNavigationMenuItem>
       <GlassNavigationMenuLink href="/prices">Prices</GlassNavigationMenuLink>
     </GlassNavigationMenuItem>
   </GlassNavigationMenu>
   ```

If I turn out to need one of these, use that instead and tell me:
- Commands, things that are done and not places to go: use Menubar or Menu.
- A handful of links and nothing behind them: use Navbar alone.
- An app one works in all day: use Sidebar.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
