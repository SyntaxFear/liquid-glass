Show my messages as a list of rows with sender, first line and time, where a row can be archived or deleted.

Use `GlassItem` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/item.md (or `get_component` "item" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json https://liquidglasskit.vercel.app/r/avatar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
   import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'

   <GlassItemGroup aria-label="Messages">
     {messages.map((m) => (
       <GlassItem
         key={m.id}
         media={<GlassAvatar name={m.from} size="lg" />}
         title={m.from}
         description={m.text}
         meta={m.time}
         href={`/messages/${m.id}`}
         swipeActions={[
           { label: 'Delete', icon: <TrashIcon />, tone: 'red', onSelect: () => remove(m.id) },
           { label: 'Pin', icon: <PinIcon />, onSelect: () => pin(m.id) },
         ]}
       />
     ))}
   </GlassItemGroup>

   <GlassItem title="Offline maps" actions={<GlassItemAction onClick={get}>Download</GlassItemAction>} />
   ```

If I turn out to need one of these, use that instead and tell me:
- The same facts about many things, to compare: use Table.
- A setting that is changed in the row: use Field with `orientation="horizontal"`.
- Choosing from a list: use Listbox. Putting it in order: use Sortable List.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
