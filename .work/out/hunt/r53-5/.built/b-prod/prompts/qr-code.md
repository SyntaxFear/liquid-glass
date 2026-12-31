Show a QR code for the invite link, with my logo in its middle, that can be saved for print.

Use `GlassQrCode` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/qr-code.md (or `get_component` "qr-code" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/qr-code.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassButton } from '@/components/liquid-glass/glass-button'
   import { GlassQrCode, saveQrCode } from '@/components/liquid-glass/glass-qr-code'

   <GlassQrCode value="https://tide.app/i/7QK2" label="QR code for the invitation" />
   <GlassQrCode value={link} mark={<Logo />} color="#1e6ef4" className="w-full" />

   // With a button that saves it, or from one of your own:
   <GlassQrCode value={link} download="tide.png" />

   const code = useRef<HTMLDivElement>(null)
   <GlassQrCode ref={code} value={link} />
   <GlassButton onClick={() => saveQrCode(code.current, 'tide.svg')}>For print</GlassButton>
   ```

If I turn out to need one of these, use that instead and tell me:
- The only way to a link: whoever has the page open on their phone cannot scan it. Write the link beside it, with Copy Button.
- A long text: the squares get too small. Make a short link first.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
