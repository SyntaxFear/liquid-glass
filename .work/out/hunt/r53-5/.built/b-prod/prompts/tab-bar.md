Add a floating tab bar with Home, Search, Library and Profile to the phone layout of my app.

Use `GlassTabBar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/tab-bar.md (or `get_component` "tab-bar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tab-bar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'

   const [tab, setTab] = useState<'home' | 'saved'>('home')

   <GlassTabBar
     aria-label="Sections"
     value={tab}
     onValueChange={setTab}
     items={[
       { value: 'home', label: 'Home', icon: <HomeIcon /> },
       { value: 'saved', label: 'Saved', icon: <HeartIcon /> },
     ]}
     className="fixed bottom-6 left-1/2 -translate-x-1/2"
   >
     <GlassTabBarPanel value="home">…</GlassTabBarPanel>
     <GlassTabBarPanel value="saved">…</GlassTabBarPanel>
   </GlassTabBar>
   ```

If I turn out to need one of these, use that instead and tell me:
- Switching a view or a range inside one section: use `GlassTabs`.
- Actions such as New or Share: use `GlassButtonGroup`.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
