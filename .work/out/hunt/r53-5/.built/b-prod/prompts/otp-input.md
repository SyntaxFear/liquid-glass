Build the step where people type the 6-digit code from their email, sent as soon as it is whole.

Use `GlassOtpInput` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/otp-input.md (or `get_component` "otp-input" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/otp-input.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

   const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)

   <GlassOtpInput
     aria-label="Code from the message"
     groups={[3, 3]}
     onValueChange={() => setAnswer(null)}
     onComplete={async (code) => setAnswer((await verify(code)) ? 'right' : 'wrong')}
     success={answer === 'right'}
     invalid={answer === 'wrong'}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- A password: use Password Input.
- Anything of no fixed length, or longer than eight: use Input.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
