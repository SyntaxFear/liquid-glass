Put a weather card over the photo on my home screen, with the city, the temperature and a line for today.

Use `GlassCard` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/card.md (or `get_component` "card" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCard } from '@/components/liquid-glass/glass-card'

   <GlassCard className="w-64 p-5">
     <p className="font-semibold">Wednesday</p>
     <p className="text-sm opacity-60">Design review · 10:00</p>
   </GlassCard>

   // Something moves behind it: repaint what it bends every frame.
   <GlassCard live className="size-44 p-4">…</GlassCard>

   // Clear glass: sharp, bent at the rim.
   <GlassCard surface="clear" className="w-64 p-5">…</GlassCard>

   // Frostier, and coloured. The colour's opacity is its strength.
   <GlassCard tintAmount="tinted" tintColor="#0088ff40" className="w-64 p-5">…</GlassCard>
   ```

If I turn out to need one of these, use that instead and tell me:
- Long text and forms: the backdrop shows through. Use GlassPanel, below.
- A card on a flat background: there is nothing to bend.
- One clickable action: use GlassButton.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
