Split my checkout into Address, Delivery and Payment, where Next checks the step before it goes on.

Use `GlassStepper` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/stepper.md (or `get_component` "stepper" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/stepper.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

   const steps = [
     { value: 'address', label: 'Address' },
     { value: 'payment', label: 'Payment', description: 'Card or cash' },
     { value: 'review', label: 'Review' },
   ]

   <GlassStepper steps={steps} value={step} onValueChange={setStep} aria-label="Checkout">
     <GlassStepperPanel value="address">…</GlassStepperPanel>
     <GlassStepperPanel value="payment">…</GlassStepperPanel>
     <GlassStepperPanel value="review">…</GlassStepperPanel>
     <GlassStepperPrevious />
     <GlassStepperNext onClick={() => form.validate(step)} />
   </GlassStepper>
   ```

If I turn out to need one of these, use that instead and tell me:
- Work that is measured, not counted in parts: use Progress.
- Views that can be looked at in any order: use Tabs.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
