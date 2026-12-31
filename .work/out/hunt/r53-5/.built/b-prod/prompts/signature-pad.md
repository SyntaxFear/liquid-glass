Add a signature to the end of my delivery form, required, and sent with it as a picture.

Use `GlassSignaturePad` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/signature-pad.md (or `get_component` "signature-pad" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/signature-pad.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassSignaturePad, signatureToPng, type GlassSignature } from '@/components/liquid-glass/glass-signature-pad'

   // In a form: a PNG in a data URL, under this name.
   <GlassSignaturePad name="signature" required />

   // Or yours to keep, and to make into a picture when you need one.
   const [signature, setSignature] = useState<GlassSignature | null>(null)

   <GlassSignaturePad value={signature} onValueChange={setSignature} className="h-52 w-full" />
   <button onClick={() => send(signatureToPng(signature))}>Send</button>
   ```

If I turn out to need one of these, use that instead and tell me:
- Agreeing, where no signature is needed: use Checkbox, or Slide to Confirm.
- A name for its own sake: use Input.
- A picture of a paper that is signed already: use File Upload.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
