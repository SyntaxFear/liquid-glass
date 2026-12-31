Put a round button in the corner of the canvas whose tools come out in an arc around it, so that one can also press, drag towards a tool and let go.

Use `GlassRadialMenu` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/radial-menu.md (or `get_component` "radial-menu" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/radial-menu.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'

   <GlassRadialMenu
     label="Add"
     items={[
       { label: 'Photo', icon: <CameraIcon />, onSelect: addPhoto },
       { label: 'Note', icon: <NoteIcon />, onSelect: addNote },
       { label: 'Place', icon: <PinIcon />, onSelect: addPlace },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- The one main action of a screen, with others in words: GlassFloatingActionButton
- More than about eight, or names that no icon tells: GlassMenu
- A choice that should stay in sight: GlassToggleGroup

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
