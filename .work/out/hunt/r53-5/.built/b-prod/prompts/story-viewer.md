Add stories to the top of my app, like on Instagram, with replies.

Use `GlassStoryViewer` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/story-viewer.md (or `get_component` "story-viewer" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/story-viewer.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'

   <GlassStoryViewer
     people={[
       {
         id: 'ana',
         name: 'Ana',
         src: '/people/ana.jpg',
         stories: [
           { id: '1', src: '/bay.jpg', alt: 'A boat in a bay', caption: 'Batumi, in the evening', when: '2h' },
           { id: '2', src: '/still.jpg', video: '/walk.mp4', alt: 'A walk by the sea' },
         ],
       },
     ]}
     onSeen={(story, person) => save(person.id, story.id)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Pictures to be looked at closely: use Lightbox, which zooms and does not hurry.
- A few pictures in the page itself: use Carousel.
- Steps that must be read: use Tour. A story goes on by itself.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
