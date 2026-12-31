Add a screen that asks for an amount with large number keys and a Send button.

Use `GlassNumberKeypad` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/number-keypad.md (or `get_component` "number-keypad" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-keypad.json https://liquidglasskit.vercel.app/r/otp-input.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
   import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

   const [pin, setPin] = useState('')

   <GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} onComplete={unlock} />
   <GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} />
   ```

If I turn out to need one of these, use that instead and tell me:
- A number in a form among other fields: use Number Input, which brings the phone's own digits.
- A code out of a message: use OTP Input alone, which the phone fills in by itself.
- Sums: use Calculator.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
