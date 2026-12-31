Add a place to drop receipts, PDF or images up to 10 MB, that uploads each one and shows how far it is.

Use `GlassFileUpload` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/file-upload.md (or `get_component` "file-upload" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/file-upload.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

   const send = (file: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
     new Promise<string>((done, fail) => {
       const request = new XMLHttpRequest()
       request.upload.onprogress = (event) => onProgress(event.loaded / event.total)
       request.onload = () => (request.status < 300 ? done(request.responseText) : fail('The server did not take it'))
       request.onerror = () => fail('The connection was lost')
       signal.addEventListener('abort', () => request.abort())
       request.open('POST', '/files')
       request.send(file)
     })

   <GlassFileUpload
     multiple
     accept="image/*,.pdf"
     maxSize={10_000_000}
     hint="Pictures and PDF, up to 10 MB"
     upload={send}
     onUploaded={(id, file) => add({ id, name: file.name })}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Choosing the part of a picture that shows: use Image Cropper, after this.
- Files that belong to a message: use Attachment.
- One long task with nothing to choose: use Progress.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
