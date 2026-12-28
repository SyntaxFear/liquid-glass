---
slug: control-center
title: Control Center
name: GlassControlCenter
file: glass-control-center.tsx
kind: overlays
after: dynamic-island
sdk: Toggle
---
## decided
The switches and levels one reaches for all day, as large tiles on one pane. Toggle Group is a few modes in one row; Slider and Switch are fields in a form, with a label beside each; Toolbar is the tools for what is on the page. Here each control is a tile on a grid of square cells, and the whole tile is what one presses or pulls.

| Piece | Part |
| --- | --- |
| the pane | GlassPanel, or GlassCard with `SURFACE_CARD`, or none |
| a tile | `softButton`, GlassSoftButton for one that is a button |
| what is on | GlassToggle's `useFlood`, `FLOODS` and `TOGGLE_TONE` |
| a level | UI SDK's Slider, with a hand of ours |
| the names | GlassTooltipShared, one for the pane |

Open and decided: no lens on a slider and no glass on a tile (no glass on glass); no popover of its own (GlassPopover with `bare` inside it); a drag goes on from where the level is, a press without one sets it where it lands.
## page
```ts
{
  slug: 'control-center',
  group: 'components',
  title: 'Control Center',
  name: 'GlassControlCenter',
  description: 'The switches and levels one reaches for all day, as large tiles on one pane of glass: toggles, sliders, buttons and anything of yours.',
  verb: 'Control',
  signature: 'A tile fills with colour from where it is pressed, and a slider is pulled from anywhere on it.',
  hero: 'glass-control-center-basic',
  blocks: [
    { type: 'when', use: ['The quick settings of an app, a device or a house: a handful of switches and levels in one place', 'They are changed often, at a glance and with a thumb'], avoid: ['Settings that need words to explain them: GlassField with Switch', 'Two to five modes of one thing: GlassToggleGroup', 'Tools for what is on the page: GlassToolbar'] },
    { type: 'install', item: 'control-center' },
    { type: 'note', text: 'The behaviour (the switches, the keys of a slider, forms, the names, ARIA) comes from UI SDK\'s Toggle, Slider and Tooltip, so Control Center needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.' },
    h('Usage'),
    { type: 'code', title: 'app.tsx', code: `import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'

<GlassControlCenter aria-label="Controls">
  <GlassControlGroup label="Connections">
    <GlassControlToggle label="Wi-Fi" icon={<WifiIcon />} defaultPressed />
    <GlassControlToggle label="Bluetooth" icon={<BluetoothIcon />} />
  </GlassControlGroup>
  <GlassControlSlider label="Brightness" icon={<SunIcon />} defaultValue={60} />
  <GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={<MoonIcon />} />
  <GlassControlButton label="Torch" icon={<TorchIcon />} onClick={light} />
</GlassControlCenter>` },
    h('Behaviour'),
    { type: 'p', text: 'The pane is a grid of square cells: four across, six or eight where it is wider. Each part says how many it takes with `columns` and `rows`. One of a single cell shows its icon and has its `label` in a tooltip; from two columns on a toggle or a button shows its words, beside the icon or, with two rows, under it. A slider always shows its icon alone.' },
    { type: 'p', text: 'A touch screen shows no tooltip: give a control whose icon does not speak for itself two columns.' },
    { type: 'p', text: 'The whole of a slider is its handle. Pull it from anywhere, and it goes on from where it is; press it without pulling, and it goes to that place. Escape in the middle of a pull puts it back. A finger that moves the other way scrolls the page.' },
    { type: 'p', text: 'By itself it rests on the page. `variant="glass"` floats over what is behind it, and `variant="bare"` has no pane, for the inside of a GlassPopover or a GlassSheet, whose glass it then lies on.' },
    h('Examples'),
    { type: 'demo', id: 'glass-control-center-popover', title: 'Out of a button' },
    { type: 'p', text: 'With `bare` in a popover. A lamp\'s slider and its switch show one value, kept by the page.' },
    h('API reference'),
    { type: 'props', rows: [
      { name: 'children', type: 'ReactNode', description: 'The controls, in the order they stand and are reached.' },
      { name: 'variant', type: "'panel' | 'glass' | 'bare'", default: "'panel'", description: 'Rests on the page, floats over it, or has no pane.' },
      { name: 'aria-label', type: 'string', description: 'What the controls are about, for a screen reader.' },
      { name: 'className', type: 'string', description: 'On the pane: its width (20rem by default). Other attributes go to the same element.' },
      { name: 'GlassControlToggle label', type: 'string', description: 'What it is, on every part: shown where there is room, else in a tooltip, and read out. On a group or a tile it is only read out.' },
      { name: 'GlassControlToggle icon', type: 'ReactNode', description: 'Its icon, on a button and a slider too.' },
      { name: 'GlassControlToggle columns', type: '1 | 2 | 3 | 4', default: '1', description: 'How many cells wide it is, on every part. A group is 2, a tile and a horizontal slider 4.' },
      { name: 'GlassControlToggle rows', type: '1 | 2 | 3 | 4', default: '1', description: 'How many cells tall it is, on every part. A group and a vertical slider are 2.' },
      { name: 'GlassControlToggle className', type: 'string', description: 'On the part, whichever it is. Other attributes go to the same element.' },
      { name: 'GlassControlToggle description', type: 'ReactNode', description: 'A second line under the label, from two columns on.' },
      { name: 'GlassControlToggle pressedIcon', type: 'ReactNode', default: '`icon`', description: 'The icon while it is on.' },
      { name: 'GlassControlToggle tone', type: "'blue' | 'green' | 'orange' | 'red' | 'neutral'", default: "'blue'", description: 'Its colour while it is on.' },
      { name: 'GlassControlToggle pressed', type: 'boolean', description: 'Whether it is on, when it is yours to keep.' },
      { name: 'GlassControlToggle defaultPressed', type: 'boolean', default: 'false', description: 'Whether it is on at first.' },
      { name: 'GlassControlToggle onPressedChange', type: '(pressed: boolean, details) => void', description: 'Runs with the new state; `details.cancel()` leaves it as it was.' },
      { name: 'GlassControlToggle disabled', type: 'boolean', default: 'false', description: 'Dimmed, and it keeps its state. The keyboard still reaches it.' },
      { name: 'GlassControlSlider value', type: 'number', description: 'The value, when it is yours to keep.' },
      { name: 'GlassControlSlider defaultValue', type: 'number', default: '`min`', description: 'The value at first.' },
      { name: 'GlassControlSlider onValueChange', type: '(value: number) => void', description: 'Runs all the while it moves.' },
      { name: 'GlassControlSlider onValueCommit', type: '(value: number) => void', description: 'Runs once, with the value it is left at. One you keep that comes back late is waited for; one you refuse is not told.' },
      { name: 'GlassControlSlider min, max, step', type: 'number', default: '0, 100, 1', description: 'Its range, and the least it moves by.' },
      { name: 'GlassControlSlider orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Fills from the foot, or from where the text starts.' },
      { name: 'GlassControlSlider tone', type: "'blue' | 'green' | 'orange' | 'red' | 'neutral'", default: "'blue'", description: 'The colour of what is filled.' },
      { name: 'GlassControlSlider format', type: 'Intl.NumberFormatOptions | ((value: number) => string)', default: 'a percentage', description: 'How the value is read out.' },
      { name: 'GlassControlSlider name', type: 'string', description: 'The name it is submitted under in a form.' },
      { name: 'GlassControlSlider disabled', type: 'boolean', default: 'false', description: 'Dimmed; it cannot be moved.' },
      { name: 'GlassControlButton description', type: 'ReactNode', description: 'A second line under the label, from two columns on.' },
      { name: 'GlassControlButton onClick', type: '(event) => void', description: 'What a press does.' },
      { name: 'GlassControlButton asChild', type: 'boolean', default: 'false', description: 'Renders on the one child, an empty link of yours, which gets the icon and the words.' },
      { name: 'GlassControlButton disabled', type: 'boolean', default: 'false', description: 'Dimmed; a press does nothing.' },
    ] },
    { type: 'p', text: 'GlassControlGroup puts single cells that belong together on a ground of their own. GlassControlTile is an empty place on the grid for anything of yours, such as what is playing.' },
    h('Accessibility'),
    { type: 'list', items: ['Every control is a tab stop, in the order it stands. Space and Enter turn a toggle on and off, and its state is read out.', 'A slider goes with the arrow keys, Page Up, Page Down, Home and End, and is read out as a percentage unless you say how.', 'The tooltip shows the name a tile already has and is not read twice.', 'With reduced motion what is on only fades in, and a slider goes to its place at once.', 'In forced colours every tile has a line round it, and what is on or filled takes the system\'s highlight.'] },
  ],
},
```
## item
```ts
{ name: 'control-center', title: 'GlassControlCenter', description: 'Control: switches, levels and buttons as large tiles on one pane, on the page, over it or inside a popover. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-control-center.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'control-center', text: 'Control Center: toggles, sliders and buttons as large tiles on one pane of glass, pulled and pressed anywhere on them.' },
```
## task
Build the quick settings of the app as a Control Center: Wi-Fi and Bluetooth toggles, brightness and volume sliders, and a Focus switch.
## also
quick settings|settings panel|smart home|device controls|brightness|volume tile|control panel
## skill
| Control | switches and levels one reaches for all day, as tiles | `GlassControlCenter` | `control-center` |
## imports
| `GlassControlCenter` | `glass-control-center` | `variant`; `GlassControlToggle` (`label`, `icon`, `description`, `tone`, `pressed`), `GlassControlSlider` (`value`, `orientation`, `min`, `max`), `GlassControlButton`, `GlassControlGroup`, `GlassControlTile`; `columns` and `rows` on each |
## agents
- `glass-control-center.tsx` (control): one pane and nothing on it is glass. The cells are square in CSS alone: the pane is a size container, and a row is as tall as `100cqw` less the gaps is wide (`GRID`: change its gap and the sums together, for four, six and eight columns). `Face` is what a toggle and a button show; what is on fills with GlassToggle's `useFlood`, on the disc or, in a tile of one cell, on the whole of it. A slider is filled by one `clip-path` over a second copy of the icon, so the icon changes colour at the edge (`--glass-rest`, from UI SDK's own state, so a refused value is never seen). Its hand is ours: it writes through UI SDK's controller, goes on from where the value is, and only takes a finger once it goes along the slider; `data-follows` takes the transition away while it is held, unless its steps are large enough to be seen. `disabled` is `aria-disabled` on toggles and buttons, so that their names can still be read. A slider shows the value the hand gave it until yours has answered (`useAnswers`), tells the form of the hand (`tellForm`; UI SDK does of the keys) and commits in `hear`, once the value stands with you too. A button is always `asChild`: as its own content GlassSoftButton would swap the face for every new icon element. Room between and around the cells is px, so that larger text does not eat them.
## index
export { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle, type GlassControlButtonProps, type GlassControlCenterProps, type GlassControlGroupProps, type GlassControlSliderProps, type GlassControlSpan, type GlassControlTileProps, type GlassControlToggleProps } from './glass-control-center'
## shared
none
## edges
- The value: refused, 80 ms late, set from outside, five quick presses (Basic, Kept, Level); steps, hundredths, below nought, `min` equal to `max`.
- Data: none, two hundred parts (Many), very long names, Arabic, an emoji (Long).
- In a form: no tile sends it, the level is sent, reset, a fieldset that is off (InForm, Shut).
- Pointer and finger: press, drag from anywhere, past the end, the other button, turned off in the hand; a finger up, along, across (the page scrolls) and a tap (Page).
- Keyboard and screen reader: order of Tab, Space, Enter, arrows, Page Down, Home, End; ring for keys only; names and values read out.
- Open and close: in a popover (second example), in a dialog and a sheet by machine.
- Where it stands: nine places and eight looks by machine; `w-full` at 1200 and 320 px, own width, corners and handlers (Own); every cell square.
- Glass and theme: light, dark, over colour, no WebGL2, forced colours.
- Others that come and go beside the one in the hand or in focus, all of it there and on in one update, sizes of the type, the page's width while things move at 500 and 320 px (Around).
- Motion: reduced motion by machine.
- React and the server: StrictMode, server and browser the same, twenty mounts.
- After the judging: icons made in render with a parent that renders again, measured frame by frame (Drawn); parents that answer 80 ms late, at once and never, for a drag, a press and five quick keys, and what the form hears (Late); Escape in the middle of a pull in a dialog (InDialog); text twice as large at 320 px; sliders of two cells both ways (Blocks).
## results
After the first judging: check.cjs PASS, consistent.cjs CONSISTENT, hooks PASS, tsc only the 2 known errors, shoot ALL PASS (2 demos, looked at in light and dark), edges.cjs ALL PASS (all parts), scenes.cjs ALL PASS (15 scenes). The new cases failed on the version before. Kept on purpose: the hand of a slider carries the name as an attribute without a role, because UI SDK's tooltip asks for one on what it stands on; the browser gives it no role, so only the slider itself is announced. In development UI SDK writes a note for a tile of one cell in a fieldset that is off (its tooltip is out of the keyboard's reach); it does so for every tooltip of the kit. Not tried: Safari, Firefox, a real phone, a real screen reader, real smoothness.
