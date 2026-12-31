Add a card field to my checkout that takes only Visa and Mastercard, and hands the card to my payment provider.

Use `GlassCardInput` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/card-input.md (or `get_component` "card-input" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

   <GlassField>
     <GlassFieldLabel>Card</GlassFieldLabel>
     <GlassCardInput required className="w-full" onValueChange={(card, { complete }) => setCard(complete ? card : null)} />
     <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
     <GlassFieldError match="customError" />
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- Where your provider wants its own field in the page (a frame of theirs): use that, and card numbers never touch your code.
- A code that was sent to a phone: use OTP Input.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
