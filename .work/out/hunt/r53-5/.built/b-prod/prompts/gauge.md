Show the server's load on a gauge that turns orange above 60 and red above 85.

Use `GlassGauge` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/gauge.md (or `get_component` "gauge" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/gauge.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassGauge } from '@/components/liquid-glass/glass-gauge'

   <GlassGauge
     label="Processor"
     value={load}
     format={(value) => `${value}%`}
     zones={[
       { from: 0, label: 'Normal', tone: 'green' },
       { from: 60, label: 'Busy', tone: 'orange' },
       { from: 85, label: 'Too much', tone: 'red' },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Work that gets done, or a goal that fills: use Progress Circle.
- A value someone sets: use Knob or Range Slider.
- A number that has no scale: use Stat. How it changed over time: use Chart.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
