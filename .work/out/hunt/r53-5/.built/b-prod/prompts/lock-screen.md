Put the page away behind the time when I press Lock, and let me slide it open again with a four digit code.

Use `GlassLockScreen` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/lock-screen.md (or `get_component` "lock-screen" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/lock-screen.json https://liquidglasskit.vercel.app/r/item.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
   import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'

   const [locked, setLocked] = useState(false)

   <GlassLockScreen locked={locked} onLockedChange={setLocked} wallpaper="/bay.jpg">
     <GlassItemGroup>
       <GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" />
     </GlassItemGroup>
   </GlassLockScreen>
   ```

If I turn out to need one of these, use that instead and tell me:
- Keeping something secret: it only covers the page. Sign the visitor out, and ask for a password on your server.
- Signing in: use a form with Input and OTP Input.
- Confirming one weighty act: use Slide to Confirm.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
