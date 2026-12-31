Let people crop their profile picture to a square before it is uploaded.

Use `GlassImageCropper` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/image-cropper.md (or `get_component` "image-cropper" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/image-cropper.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassButton } from '@/components/liquid-glass/glass-button'
   import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'

   const cropper = useRef<GlassImageCropperHandle>(null)

   <GlassImageCropper ref={cropper} src={file} alt="Your picture" aspect={1} shape="round" />
   <GlassButton
     onClick={async () => {
       const picture = await cropper.current?.getCropped({ type: 'image/webp', quality: 0.9, width: 512 })
       if (picture) await send(picture)
     }}
   >
     Save
   </GlassButton>
   ```

If I turn out to need one of these, use that instead and tell me:
- Taking the file into the page: use File Upload.
- Looking at a picture closely: use Lightbox.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
