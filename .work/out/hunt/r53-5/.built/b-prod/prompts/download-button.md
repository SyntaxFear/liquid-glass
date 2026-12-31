Add a download button to the report page that shows the progress and lets people stop it.

Use `GlassDownloadButton` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/download-button.md (or `get_component` "download-button" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/download-button.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'

   <GlassDownloadButton href="/files/map.pdf" />

   <GlassDownloadButton
     filename="Film.mp4"
     onDownload={async ({ signal, progress }) => {
       const film = await render({ signal, onProgress: progress })
       return film.blob
     }}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Files of gigabytes: use a link with `download`, which goes straight to the disk.
- Sending files the other way: use File Upload.
- Any other work that is waited for: use Action Button.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
