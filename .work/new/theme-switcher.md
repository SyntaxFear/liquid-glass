---
slug: theme-switcher
title: Theme Switcher
name: GlassThemeSwitcher
file: glass-theme-switcher.tsx
kind: choosing
after: switch
sdk: Segmented Control
---
## decided
Light, dark, or as the system has it. Tabs switch between views, Toggle Group between modes of a tool; this one knows what a theme is: it writes it on the page, remembers it, tells the other tabs, follows the system, and has the line for the `<head>` that keeps a page from flashing white.

| Piece | Part |
| --- | --- |
| the three | GlassTabs, in a wrapper that has your `className`, `id` and `ref` |
| the one | GlassButton; `plain`: GlassSoftButton, the soft disc that every action in a bar has |
| late parents | `useHeld` |
| a way over | `turn`, which any function can fill, also `sweepPage`; the switcher imports none |

Open and decided: `data-theme` and the class are both written, since Tailwind's `dark:` goes by either. The colours turn at once (as the docs site does it), and only the sign moves. The demos theme a picture and a value of their own, never the docs page: the grid of all components would turn the visitor's theme.
## page
```ts
{
  slug: 'theme-switcher',
  group: 'components',
  title: 'Theme Switcher',
  name: 'GlassThemeSwitcher',
  description: 'Light, dark, or as the system has it. It turns the page, remembers what was chosen, and follows the system while the page is open.',
  verb: 'Dim',
  signature: 'Three signs under one lens, or a single button whose sun turns into a moon.',
  hero: 'glass-theme-switcher-basic',
  blocks: [
    { type: 'when', use: ['A page or an app that has a light and a dark look', 'A row in the settings', 'One small button in the bar at the top (`compact`)'], avoid: ['Views of the same page: GlassTabs', 'Modes of a tool: GlassToggleGroup', 'Any other setting that is on or off: Switch', 'A choice of many colours: GlassColorPicker'] },
    { type: 'install', item: 'theme-switcher' },
    { type: 'note', text: 'The arrow keys and ARIA come from UI SDK, so Theme Switcher needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.' },
    h('Usage'),
    { type: 'code', title: 'app.tsx', code: `import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'

<GlassThemeSwitcher />` },
    { type: 'p', text: 'It writes `data-theme` and the class `dark` or `light` on `<html>`. Tell Tailwind once to go by that, and not by the system:' },
    { type: 'code', title: 'styles.css', code: `@import 'tailwindcss';
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));` },
    { type: 'p', text: 'And put its script in the `<head>`, so that the page has its theme before the first paint and never flashes. The server cannot know the theme, which is what `suppressHydrationWarning` is for.' },
    { type: 'code', title: 'layout.tsx', code: `import { GlassThemeScript } from '@/components/liquid-glass/glass-theme-switcher'

<html lang="en" suppressHydrationWarning>
  <head>
    <GlassThemeScript />
  </head>
  <body>{children}</body>
</html>` },
    h('Behaviour'),
    { type: 'p', text: 'What was chosen is kept in this browser under `storageKey`, and the other tabs of the page turn with it. `system` follows the system while the page is open. Several switchers on one page always say the same.' },
    { type: 'p', text: '`compact` is one button: a press goes to the other theme. Where that is what the system has anyway, it follows the system again, so nobody is stuck in a choice they only tried.' },
    { type: 'p', text: 'The colours turn at once, without a smear of everything that has a transition. For a way over of your own give `turn` a function and call `change` in it, once, when the page is to be the new one:' },
    { type: 'code', title: 'swept.tsx', code: `import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'

<GlassThemeSwitcher
  compact
  turn={(change, control) => {
    const played = sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change })
    if (!played) change()
  }}
/>` },
    h('Examples'),
    { type: 'demo', id: 'glass-theme-switcher-settings', title: 'In a list of settings' },
    { type: 'p', text: 'With a `value` it writes nothing and keeps nothing: it only tells. That is the way with a library that has the theme already, such as next-themes. While the library does not know it yet, none of the three is marked.' },
    { type: 'code', title: 'next-themes.tsx', code: `const { theme, setTheme } = useTheme()

<GlassThemeSwitcher value={theme} onValueChange={setTheme} />` },
    { type: 'p', text: '`target` themes a part of the page. A part can be dark in a light page; a light part in a dark page needs a `dark:` that stops at it, which the line above does not.' },
    h('API reference'),
    { type: 'props', rows: [
      { name: 'value', type: "'system' | 'light' | 'dark' | null", description: 'What is chosen, when that is yours to keep, with `onValueChange`. It then writes nothing on the page. `undefined` or `null`: none is marked.' },
      { name: 'defaultValue', type: "'system' | 'light' | 'dark'", default: "'system'", description: 'What is chosen at first, where this browser remembers nothing.' },
      { name: 'onValueChange', type: '(value: GlassTheme) => void', description: 'Runs with what was chosen.' },
      { name: 'options', type: 'readonly GlassTheme[]', default: "['system', 'light', 'dark']", description: 'What can be chosen, in order.' },
      { name: 'compact', type: 'boolean', default: 'false', description: 'One round button that goes to the other theme.' },
      { name: 'showLabel', type: 'boolean', default: 'false', description: 'The words beside the signs. Not with `compact`.' },
      { name: 'labels', type: '{ system?, light?, dark?, toLight?, toDark? }', default: "'System', 'Light', 'Dark', 'Switch to light', 'Switch to dark'", description: 'Its words. The last two are what the button of `compact` does.' },
      { name: 'label', type: 'string', default: "'Theme'", description: 'The three together, for a screen reader.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The three are 36, 40 or 48 px tall, the one button is 32, 40 or 48 px.' },
      { name: 'variant', type: "'glass' | 'plain'", default: "'glass'", description: '`plain`: no glass of its own, for a bar or a panel that is glass already.' },
      { name: 'storageKey', type: 'string | null', default: "'theme'", description: 'The name it is remembered by in this browser. `null`: not at all.' },
      { name: 'target', type: 'string', default: "'html'", description: 'CSS selector of what is themed.' },
      { name: 'turn', type: '(change: () => void, control: Element) => void', description: 'Your own way from one theme to the other. `control` is what was pressed.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'It cannot be changed.' },
      { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'What the glass is made of. Default: the nearest GlassSurfaceProvider\'s.' },
      { name: 'className', type: 'string', description: 'On its element, as `id` and `ref`.' },
      { name: 'GlassThemeScript storageKey', type: 'string', default: "'theme'", description: 'The same as the switcher\'s.' },
      { name: 'GlassThemeScript defaultValue', type: "'system' | 'light' | 'dark'", default: "'system'", description: 'The same as the switcher\'s.' },
      { name: 'GlassThemeScript nonce', type: 'string', description: 'For a page whose content security policy asks for one.' },
    ] },
    h('Accessibility'),
    { type: 'list', items: ['The three are a radio group with a name: one tab stop, and the arrow keys choose.', 'The signs have their words for a screen reader. The button of `compact` says what a press does: "Switch to dark".', '`color-scheme` is written with the theme, so scroll bars and the browser\'s own fields go along.', 'With reduced motion the sun fades into the moon.'] },
  ],
},
```
## item
```ts
{ name: 'theme-switcher', title: 'GlassThemeSwitcher', description: 'Dim: light, dark or as the system has it, as three signs or one button. Turns the page, remembers it, and has the script that keeps a page from flashing. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-theme-switcher.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'theme-switcher', text: 'Theme Switcher: light, dark or as the system has it, as three signs or one button. It turns the page and remembers.' },
```
## task
Give the site a dark look, and let visitors choose between light, dark and what their system has, with a small button in the bar at the top. It must not flash white on loading.
## also
dark mode|dark mode toggle|theme toggle|color scheme|light and dark|night mode|mode toggle|appearance
## skill
| Dim | between light, dark and the system's theme | `GlassThemeSwitcher` | `theme-switcher` |
## imports
| `GlassThemeSwitcher`, `GlassThemeScript` | `glass-theme-switcher` | none needed; `compact`, `showLabel`, `variant`, `value`, `onValueChange`, `turn`, `target`; the script in the `<head>` |
## agents
- `glass-theme-switcher.tsx` (dim): GlassTabs for the three, GlassButton (or GlassSoftButton) for the one. What is chosen lives in one store for each `storageKey` and `target` (`storeOf`), outside React, so that all switchers say the same and the page is turned in the press itself, which a view transition around `turn` needs. `value` in the props at all, even `undefined`, makes it yours. `settle` ends the transitions the turn starts, before they are painted, but for the sign's (`data-glass-theme-sign`). GlassThemeScript's line does what `write` does: change both together. No demo may theme `<html>`: the page of all components shows it live.
## index
export { GlassThemeScript, GlassThemeSwitcher, type GlassTheme, type GlassThemeSwitcherProps } from './glass-theme-switcher'
## shared
none (it stands on `useHeld` of commit 58483589)
## edges
- The value: its own, yours, not known yet, one it does not know; a parent that refuses or is 150 ms late; the chosen one again; five quick presses.
- The browser: remembered over a reload, something else kept there, storage that is blocked, another tab, a cleared storage.
- The system: it turns while the page is open, chosen or not; `compact` goes back to it.
- The page: before the first paint, by the script; a part of the page, away and back; the switch goes and the theme stays.
- `turn`: with `sweepPage`, called once.
- In a form no press sends it. Off. `className`, `id`, `ref`. Its sizes.
- Pointer, finger, arrow keys, Enter and Space.
- Where it stands: all places by machine; 320 px with long words, right to left; a bar and a panel that are glass.
- Glass and theme: light, dark, no WebGL2, reduced motion.
- React and the server: StrictMode, no warning on hydration.
## results
check.cjs PASS, consistent.cjs CONSISTENT, hooks PASS, tsc only the 2 known errors, shoot ALL PASS (2 demos), edges.cjs ALL PASS (all parts), scenes.cjs ALL PASS (12 scenes). Not tried: Safari, Firefox, a real phone, a real screen reader, real smoothness (this machine draws WebGL in software).
