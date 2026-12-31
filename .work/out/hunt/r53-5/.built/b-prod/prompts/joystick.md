Let people move the camera with a joystick that springs back when they let go.

Use `GlassJoystick` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/joystick.md (or `get_component` "joystick" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/joystick.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'

   <GlassJoystick
     label="Camera"
     onHold={({ x, y }, seconds) => camera.move(x * 200 * seconds, y * 200 * seconds)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Two values that stay where they are put: use XY Pad.
- One value that stays: use Slider or Knob.
- A single step to one side: use a Button Group with arrows.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
