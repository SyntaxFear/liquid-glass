Add a follow button to each person in my list, and undo it if the request fails.

Use `GlassFollowButton` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/follow-button.md (or `get_component` "follow-button" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/follow-button.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'

   <GlassFollowButton
     aria-label={`Follow ${person.name}`}
     defaultPressed={person.followed}
     onPressedChange={(followed) => saveFollow(person.id, followed)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- A like, a star or a bookmark with a number: use Like Button.
- A setting that is on or off: use Toggle, or Switch in a form.
- One press that is done and over, such as Send: use Action Button.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
