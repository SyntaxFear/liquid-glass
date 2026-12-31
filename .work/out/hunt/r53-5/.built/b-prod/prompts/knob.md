Add knobs for gain, bass and treble to my audio settings, side by side.

Use `GlassKnob` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/knob.md (or `get_component` "knob" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/knob.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassKnob } from '@/components/liquid-glass/glass-knob'

   const [gain, setGain] = useState(40)

   <GlassKnob label="Gain" value={gain} defaultValue={40} onValueChange={setGain} />
   ```

If I turn out to need one of these, use that instead and tell me:
- A single value with room for a track: use Slider, which shows where it can go and is easier to aim.
- An exact number that people know: use Number Input.
- How far something has come: use Progress.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
