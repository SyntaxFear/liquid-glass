Show the signed-in person's picture in the header, with their initials until it is there.

Use `GlassAvatar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/avatar.md (or `get_component` "avatar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

   <GlassAvatar name="Ana Beridze" src="/people/ana.jpg" />
   <GlassAvatar name="Mateo Silva" status="online" />
   <GlassAvatar name="Design" shape="rounded"><PenIcon /></GlassAvatar>

   // Beside the name in print, say it once.
   <GlassAvatar name={person.name} src={person.photo} aria-hidden /> {person.name}
   ```

If I turn out to need one of these, use that instead and tell me:
- Several people of one thing: use Avatar Group.
- A picture to look at: use an image with corners of its own.
- Something to press: put the avatar inside a link or a button of yours.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
