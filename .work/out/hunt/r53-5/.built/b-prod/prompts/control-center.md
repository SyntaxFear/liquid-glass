Build the quick settings of the app as a Control Center: Wi-Fi and Bluetooth toggles, brightness and volume sliders, and a Focus switch.

Use `GlassControlCenter` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/control-center.md (or `get_component` "control-center" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/control-center.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'

   <GlassControlCenter aria-label="Controls">
     <GlassControlGroup label="Connections">
       <GlassControlToggle label="Wi-Fi" icon={<WifiIcon />} defaultPressed />
       <GlassControlToggle label="Bluetooth" icon={<BluetoothIcon />} />
     </GlassControlGroup>
     <GlassControlSlider label="Brightness" icon={<SunIcon />} defaultValue={60} />
     <GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={<MoonIcon />} />
     <GlassControlButton label="Torch" icon={<TorchIcon />} onClick={light} />
   </GlassControlCenter>
   ```

If I turn out to need one of these, use that instead and tell me:
- Settings that need words to explain them: GlassField with Switch
- Two to five modes of one thing: GlassToggleGroup
- Tools for what is on the page: GlassToolbar

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
