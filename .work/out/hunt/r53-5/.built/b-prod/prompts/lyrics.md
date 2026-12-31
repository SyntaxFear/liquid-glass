Show the lyrics next to my music player, and light up the line that is being sung.

Use `GlassLyrics` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/lyrics.md (or `get_component` "lyrics" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/lyrics.json https://liquidglasskit.vercel.app/r/audio-player.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
   import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'

   const audio = useRef<HTMLAudioElement>(null)

   <GlassAudioPlayer ref={audio} variant="card" src="/tram.mp3" title="Night Tram" />
   <GlassLyrics
     media={audio}
     lines={[
       { time: 0.5, text: 'The last tram leaves at two' },
       { time: 4.2, text: 'With nobody but you' },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Subtitles over a film: use Video Player and its tracks.
- Steps with their times that are not heard: use Timeline.
- A long text to read: plain paragraphs, in a Scroll Area if need be.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
