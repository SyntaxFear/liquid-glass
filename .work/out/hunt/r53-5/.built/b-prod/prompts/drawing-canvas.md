Let people mark the damage on a photo of their car, and send the marks with the claim form.

Use `GlassDrawingCanvas` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/drawing-canvas.md (or `get_component` "drawing-canvas" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/drawing-canvas.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassDrawingCanvas, drawingToPng, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'

   // In a form: a PNG in a data URL, under this name.
   <GlassDrawingCanvas name="sketch" aria-label="Sketch" />

   // Or yours to keep, and to make into a picture when you need one.
   const [drawing, setDrawing] = useState<GlassDrawing | null>(null)

   <GlassDrawingCanvas value={drawing} onValueChange={setDrawing} />
   <button onClick={() => send(drawingToPng(drawing))}>Send</button>
   ```

If I turn out to need one of these, use that instead and tell me:
- A name written by hand: use Signature Pad, which has a line to sign on and a way to type.
- Cutting a picture: use Image Cropper.
- Boxes, arrows and text that can be moved afterwards: it has lines only.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
