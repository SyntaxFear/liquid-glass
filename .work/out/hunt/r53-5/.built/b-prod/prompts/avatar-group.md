Show who is in each project: four faces and a number for the rest.

Use `GlassAvatarGroup` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/avatar-group.md (or `get_component` "avatar-group" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar-group.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
   import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

   <GlassAvatarGroup aria-label="On this trip" max={4}>
     {people.map((person) => (
       <GlassAvatar key={person.id} name={person.name} src={person.photo} />
     ))}
   </GlassAvatarGroup>

   // Only the first few at hand, and a number that can be pressed.
   <GlassAvatarGroup aria-label="Members" total={128} onMoreClick={openMembers}>…</GlassAvatarGroup>
   ```

If I turn out to need one of these, use that instead and tell me:
- One person: use Avatar.
- People to choose from or to take off a list: use Chip with an avatar in it.
- Names that must be read: write them in a list. Here they come one at a time.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
