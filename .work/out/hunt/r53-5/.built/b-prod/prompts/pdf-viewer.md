Show the contract as a PDF beside the form, with a download in its bar.

Use `GlassPdfViewer` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/pdf-viewer.md (or `get_component` "pdf-viewer" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npm install pdfjs-dist
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/pdf-viewer.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import type { GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'

   export async function openPdf({ src, password }: GlassPdfRequest) {
     const pdf = await import('pdfjs-dist')
     pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
     return pdf.getDocument({ url: src, password }).promise
   }
   ```

If I turn out to need one of these, use that instead and tell me:
- Words you have as words: show them as a page. That is easier to read on a phone and for a screen reader.
- A file to take away only: a link with File Card is enough.
- Pictures to look at closely: use Lightbox.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
