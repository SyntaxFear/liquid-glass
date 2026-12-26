<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# RangeSlider

> A range slider with a glass thumb: a small pill at rest that opens into a wide lens while you hold it.

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

export default function Demo() {
  const [brightness, setBrightness] = useState(40)
  return (
    <div className="w-full max-w-sm">
      <RangeSlider label="Brightness" value={brightness} onChange={setBrightness} startIcon="moon" endIcon="sun" />
    </div>
  )
}
```

**Use it for**

- Picking a value on a continuous range: volume, brightness, opacity.

**Not for**

- Exact numbers the user must type: use Number Input.
- Confirming one action: that is Slide to Confirm.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json
```

> Slider, Switch and Checkbox are drawn by their own renderer, in plain WebGL2 with no graphics library, and take their behaviour (keyboard, the label, the input a form reads) from UI SDK: `@ui-sdk/core` and `@ui-sdk/react`. The install command adds both; UI SDK is in beta, so it is added at the exact version this was built on.

## Usage

```tsx
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const [volume, setVolume] = useState(60)

<RangeSlider label="Volume" value={volume} onChange={setVolume} />
```

Drag the glass, or press the track to bring it there. While held, the pill swells into a clear lens that bends the track and the fill beneath it, and squashes and stretches with its speed; released, it springs back to the small pill.

## Examples

### Colours

```tsx
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

// `color` is the filled part of the track. Without it the slider is the kit's blue.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <RangeSlider label="Blue" value={30} />
      <RangeSlider label="Green" color="#34c759" value={45} />
      <RangeSlider label="Orange" color="#ff9500" value={60} />
      <RangeSlider label="Pink" color="#ff2d55" value={75} />
    </div>
  )
}
```

`color` is the filled part of the track; without it the slider is the kit's blue. The thumb stays white at rest and clear glass while held.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `50` | Current value. Without an `onChange` it is where the slider begins, and the slider keeps the value itself. |
| `onChange` | `(value: number) => void` | — | Called with the new value. Keep it and hand it back: what you do not take is not shown. |
| `min / max / step` | `number` | `0 / 100 / 1` | The range and its step. |
| `label` | `string` | — | Label above the track. Without one the GlassField around it names the slider; outside a field use `ariaLabel`. |
| `ariaLabel` | `string` | — | Its name for a screen reader where no label is shown. |
| `disabled` | `boolean` | `false` | It cannot be moved, and is dimmed. A disabled Field or fieldset does it too. |
| `name` | `string` | — | Submits the value under this name with the form around it. |
| `showValue` | `boolean` | `true` | Shows the value next to the label. Its digits roll to the new value on drums (GlassCounter, in `glass-counter.tsx`), the way the value went. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Track height 8, 12, 18 or 26 px; the glass scales with it. It is as wide as its container, up to 448 px. |
| `startIcon / endIcon` | `IconName \| 'none'` | `'none'` | Icons at either end of the track: `sun`, `moon`, `plus`, `minus`, `check`, `close`, `search`, `arrow-right`, `chevron-down`, `settings`, `bell`, `volume`, `sparkle`. |
| `color` | `string` | `'#3291FF'` | The filled part of the track: a hex, `rgb()` or named colour, not a CSS variable. |
| `theme` | `'light' \| 'dark'` | — | Overrides the page theme for this slider. |
| `restFrost` | `number` | `1` | The thumb at rest: 1 = a white pill, 0 = clear glass. Held, it is always clear glass. |
| `lensScale` | `number` | `1` | Size of the lens while held: 1 is the full lens, down to 0.57, where it is no taller than the thumb at rest. Its optics shrink with it. |
| `refraction` | `number` | `37` | How far the lens bends what lies beneath. |
| `dispersion / rimIntensity / magnification` | `number` | `0.12 / 0.55 / 0` | Colour fringing, rim light and zoom of the lens. |
| `motionStretch / motionSmoothing` | `number` | `3 / 30` | Squash and stretch with speed; how tightly the glass follows. |
| `pressSpeed / pressBounce` | `number` | `16 / 0.4` | The spring that opens and closes the lens. |
| `trackColor` | `string` | — | Colour of the part that is not filled: a hex, rgb() or named colour. Default: the kit's grey. |
| `buffered` | `number` | — | A second coat of the track up to this value (what a film has loaded). It shows with a half-clear `trackColor`. |
| `format` | `Intl.NumberFormatOptions \| ((value: number) => string)` | — | How a screen reader says the value: `Intl.NumberFormat` options, or your own words ("1 minute 20 seconds" for 80). |
| `locale` | `string` | — | The language of the value. By default the page's. |

## Accessibility

- A native range input does the work: arrow keys, Home, End and Page Up / Down, and screen readers announce the value.
- The `label` names the input.
- With reduced motion the glass follows without springs.
- Without WebGL2 it is a plain track with a white thumb.

Source: https://liquidglasskit.vercel.app/docs/slider
