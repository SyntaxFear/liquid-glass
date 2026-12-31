Give my editor one toolbar with undo and redo, text styles, alignment and insert tools, that folds what does not fit into a menu.

Use `GlassToolbar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/toolbar.md (or `get_component` "toolbar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toolbar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { useShortcut } from '@ui-sdk/react/shortcuts'
   import {
     GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup,
   } from '@/components/liquid-glass/glass-toolbar'

   // A toolbar only writes its shortcuts down: bind them where the action is.
   useShortcut('mod+z', undo)

   <GlassToolbar aria-label="Text">
     <GlassToolbarGroup label="History">
       <GlassToolbarButton label="Undo" icon={<UndoIcon />} shortcut="mod+z" onSelect={undo} />
       <GlassToolbarButton label="Redo" icon={<RedoIcon />} shortcut="mod+shift+z" onSelect={redo} />
     </GlassToolbarGroup>
     <GlassToolbarSelect priority={2} label="Style" options={styles} value={style} onValueChange={setStyle} />
     <GlassToolbarGroup priority={3} label="Letters">
       <GlassToolbarToggle label="Bold" icon={<BoldIcon />} shortcut="mod+b" pressed={bold} onPressedChange={setBold} />
       <GlassToolbarToggle label="Italic" icon={<ItalicIcon />} shortcut="mod+i" pressed={italic} onPressedChange={setItalic} />
     </GlassToolbarGroup>
     <GlassToolbarToggleGroup priority={1} label="Align" value={align} onValueChange={setAlign}>
       <GlassToolbarToggle value="left" label="Left" icon={<AlignLeftIcon />} />
       <GlassToolbarToggle value="center" label="Centre" icon={<AlignCenterIcon />} />
     </GlassToolbarToggleGroup>
   </GlassToolbar>
   ```

If I turn out to need one of these, use that instead and tell me:
- Two to five actions on one thing: use Button Group.
- All the commands of an app by kind: use Menubar, with a Toolbar under it for the usual ones.
- What can be done with chosen rows: use Action Bar.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
