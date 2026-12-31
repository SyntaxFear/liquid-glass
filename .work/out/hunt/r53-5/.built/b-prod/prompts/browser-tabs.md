Add a bar of tabs for the open documents: they can be closed, dragged into another order and added to, and one that is not saved is asked about first.

Use `GlassBrowserTabs` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/browser-tabs.md (or `get_component` "browser-tabs" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/browser-tabs.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'

   const [tabs, setTabs] = useState<GlassBrowserTab[]>([
     { value: 'trip', label: 'Trip to Lisbon' },
     { value: 'map', label: 'Map' },
   ])
   const [tab, setTab] = useState<string | null>('trip')

   <GlassBrowserTabs
     aria-label="Open pages"
     items={tabs}
     onItemsChange={setTabs}
     value={tab}
     onValueChange={setTab}
     onAdd={() => {
       const value = crypto.randomUUID()
       setTabs((all) => [...all, { value, label: 'Untitled' }])
       setTab(value)
     }}
   >
     {tabs.map((page) => (
       <GlassBrowserTabsPanel key={page.value} value={page.value}>{page.label}</GlassBrowserTabsPanel>
     ))}
   </GlassBrowserTabs>
   ```

If I turn out to need one of these, use that instead and tell me:
- A fixed set of two to five views: GlassTabs
- The main sections of an app: GlassTabBar or GlassSidebar

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
