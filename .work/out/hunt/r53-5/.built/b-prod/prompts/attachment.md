Show the files and pictures somebody is about to send over the message field, each with its progress and a way to remove it.

Use `GlassAttachment` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/attachment.md (or `get_component` "attachment" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/attachment.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'

   <GlassAttachmentGroup aria-label="Attachments">
     {files.map(({ id, file, status, progress }) => (
       <GlassAttachment
         key={id}
         file={file}
         status={status}
         progress={progress}
         onRetry={() => send(id)}
         onRemove={() => remove(id)}
       />
     ))}
   </GlassAttachmentGroup>

   <GlassAttachment file={{ size: 2400000, name: 'Map.pdf' }} href="/map.pdf" download />
   ```

If I turn out to need one of these, use that instead and tell me:
- Choosing and dropping files, with a list of them: use File Upload.
- A gallery: use Lightbox with a layout of your own.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
