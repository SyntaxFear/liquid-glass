Put mute, camera and hang-up buttons over my video call.

Use `GlassCallControls` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/call-controls.md (or `get_component` "call-controls" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/call-controls.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'

   <GlassCallControls startedAt={call.startedAt} className="absolute inset-x-0 bottom-6">
     <GlassCallControl kind="microphone" pressed={muted} onPressedChange={setMuted} />
     <GlassCallControl kind="camera" pressed={hidden} onPressedChange={setHidden} />
     <GlassCallControl kind="screen" pressed={shares} onPressedChange={setShares} />
     <GlassCallAction kind="leave" onAction={hangUp} />
   </GlassCallControls>
   ```

If I turn out to need one of these, use that instead and tell me:
- Recording a voice note: use Voice Input.
- Playing a film or a song: use Video Player or Audio Player.
- The tools of an editor: use Toolbar, which folds.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
