Show my folders as a list that stays in view, where the chosen one decides which notes are shown.

Use `GlassListbox` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/listbox.md (or `get_component` "listbox" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/listbox.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

   const [folder, setFolder] = useState<string | null>('inbox')

   <GlassListbox
     aria-label="Folders"
     options={[
       { value: 'inbox', label: 'Inbox', icon: <InboxIcon />, trailing: 12 },
       { value: 'drafts', label: 'Drafts', icon: <PencilIcon />, trailing: 3 },
       { value: 'sent', label: 'Sent', icon: <SentIcon /> },
     ]}
     value={folder}
     onValueChange={setFolder}
     className="h-80 w-64"
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- A choice in a form that can stay folded away: use Select.
- Things inside things: use Tree View.
- Actions rather than a choice: use Menu.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
