Show the weather at the destination of a trip: now, the next hours and three days, from the data our weather service sends.

Use `GlassWeatherCard` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/weather-card.md (or `get_component` "weather-card" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/weather-card.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

   <GlassWeatherCard
     place="Lisbon"
     temperature={16}
     condition="cloudy"
     high={19}
     low={12}
     hours={[{ time: '2026-10-16T15:00', temperature: 17, condition: 'rain', rain: 0.4 }]}
     days={[{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 }]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- How something went over time: use Chart.
- A single figure that is no weather: use Stat.
- A warning of a storm: use Alert or Banner, which say it out loud.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
