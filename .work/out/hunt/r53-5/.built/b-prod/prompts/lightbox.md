Let the pictures of my gallery open large, one after another, with their captions.

Use `GlassLightbox` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/lightbox.md (or `get_component` "lightbox" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/lightbox.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'

   <GlassLightbox>
     <div className="grid grid-cols-3 gap-2">
       {photos.map((photo) => (
         <GlassLightboxImage
           key={photo.id}
           src={photo.large}
           thumbnail={photo.small}
           width={photo.width}
           height={photo.height}
           alt={photo.alt}
           caption={photo.caption}
           className="aspect-square"
         />
       ))}
     </div>
   </GlassLightbox>
   ```

If I turn out to need one of these, use that instead and tell me:
- Two versions of one picture: use Compare Slider.
- Choosing the part of a picture that shows: use Image Cropper.
- Words, a form or a question over the page: use Dialog.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
