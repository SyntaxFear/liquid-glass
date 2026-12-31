Add a share button to the article page that opens a sheet with people, apps and Copy link.

Use `GlassShareSheet` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/share-sheet.md (or `get_component` "share-sheet" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/share-sheet.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'

   <GlassShareSheet>
     <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
     <GlassShareSheetContent title="Harbour walk" url="/walks/harbour" image="/walks/harbour.jpg">
       <GlassShareSheetRow label="People">
         {people.map((person) => (
           <GlassShareSheetTarget key={person.id} label={person.name} src={person.photo} shape="circle" onSelect={() => send(person.id)} />
         ))}
       </GlassShareSheetRow>
       <GlassShareSheetRow label="Apps">
         <GlassShareSheetTarget label="Mail" icon={<MailIcon />} color="#1e6ef4" href={mail} />
         <GlassShareSheetMore />
       </GlassShareSheetRow>
       <GlassShareSheetActions>
         <GlassShareSheetCopy />
         <GlassShareSheetAction label="Print" icon={<PrinterIcon />} onSelect={() => window.print()} />
       </GlassShareSheetActions>
     </GlassShareSheetContent>
   </GlassShareSheet>
   ```

If I turn out to need one of these, use that instead and tell me:
- Only the address is wanted: use Copy Button.
- A few plain actions with no people or apps: use Dropdown Menu.
- Inviting many people at once and saying what they may do: use Dialog with Multi Select.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
