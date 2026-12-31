# Installation

> Add components with the shadcn CLI, or copy the folder by hand.

## What your project needs

- React 19 (Next.js 15+, Vite, TanStack Start, React Router…). In a JavaScript project set `"tsx": true` in `components.json` first: the files are TypeScript.
- Tailwind CSS 4.1 or newer, with its reset (Preflight, part of `@import 'tailwindcss'`) and no prefix.
- An `@/` import alias pointing at your source folder (the shadcn default).
- Your own rules for plain elements (`button`, `p`, `svg`) in `@layer base`: outside a layer they win over every class of a component.
- Under a Content Security Policy: `style-src 'unsafe-inline'` and `img-src data: blob:`.

## Frameworks

The kit is written for React today. The glass is drawn by an engine in plain TypeScript that knows no framework, and the behaviour comes from UI SDK, which has a package for each framework below. So the same components are on their way to every one of them.

- **React**: available now
- **Vue**: coming soon
- **Svelte**: coming soon
- **Solid**: coming soon
- **Angular**: coming soon

## With the CLI

Every component page has its own command. This one installs all of them into `components/liquid-glass/`:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/liquid-glass.json
```

The files arrive as they are here, in the components folder of your `components.json`, under two lines that keep ESLint, Oxlint and the TypeScript compiler off them (with Biome, leave the folder out in `biome.json`). Your own code is still checked against their props. To update, run the command again with `--overwrite`; `--diff` in its place shows what would change.

Adding a component later, end its command with `--overwrite` too: components share files, and all of the kit's have to be of one version.

Where nobody can answer the CLI's questions (an agent, a script), a project without a `components.json` gets one first; then add with `--overwrite`:

```bash
npx shadcn@4.24.1 init -d
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/liquid-glass.json --overwrite
```

## By hand

Copy `src/components/liquid-glass/` from the repository into your project as `components/liquid-glass/`, and add the two packages most components take their behaviour from. UI SDK is in beta: keep the exact versions. There is no CSS file: the components inject the few rules they need.

```bash
npm install --save-exact @ui-sdk/core@0.1.0-beta.13 @ui-sdk/react@0.1.0-beta.13
```

Copied by hand, the files come without the two lines that keep linters off them. With ESLint, leave the folder out in `eslint.config.mjs` (`src/components/…` where your project has a `src`):

```tsx
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  // …what is there already
  globalIgnores(["components/liquid-glass/**"]),
]);
```

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'

export function Hero() {
  return <GlassButton material="tinted" className="bg-sky-500 text-white">Get started</GlassButton>
}
```

## Dark mode

The glass reads its colours from your CSS (the nearest opaque background and the element's own colours), so it follows whatever theme system you use. Clear glass picks its text colour from the tone it ends up, so labels stay readable on light and dark backdrops alike. Checkbox, Slider and the other controls take the nearest `data-theme`, `.dark` or `.light`, and where nothing says it, your `dark:` variant: the system's setting, unless you gave Tailwind another.

## Next.js

The files already start with `"use client"`. Import them from server components as usual. A file of your own that keeps state, or hands a function or a regular expression to a component, starts with it too, as the examples do.

## Beside another library

What opens over the page here (Dialog, Sheet, Popover, a menu) stands in the browser's top layer, which no `z-index` reaches. A Select or a menu of another library (Radix, shadcn/ui) that opens from inside one is drawn into `body`, and so lies behind the pane. Hand it the pane as its `container`:

```tsx
// Select is Radix's here.
import { GlassDialogContent } from '@/components/liquid-glass/glass-dialog'

const [pane, setPane] = useState<HTMLElement | null>(null)

<GlassDialogContent ref={setPane}>
  <Select.Root>
    <Select.Trigger><Select.Value placeholder="Role" /></Select.Trigger>
    <Select.Portal container={pane}>
      <Select.Content position="popper">…</Select.Content>
    </Select.Portal>
  </Select.Root>
</GlassDialogContent>
```

In a GlassPopover the `ref` goes on a `<div>` of yours inside the content. shadcn/ui's `SelectContent` and `DropdownMenuContent` keep their Portal to themselves: give them a `container` prop in your copy and pass it on. For toasts, GlassToaster is seen over a pane; one of another library lies under its dim. A copy that follows the pointer (`DragOverlay` of dnd-kit) takes `data-glass-skip`, so that the glass under it does not picture it.

## In tests

jsdom has no layout, no top layer and no animations, so what opens is not found there. With this in the setup file of Vitest or Jest, Testing Library finds and presses the kit as a visitor would; only Video Player and Audio Player want a real browser. In happy-dom nearly everything works without it.

```tsx
class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return [] }
}
const animation = { finished: Promise.resolve(), ready: Promise.resolve(), cancel() {}, play() {}, pause() {}, finish() {}, reverse() {}, commitStyles() {}, addEventListener() {}, removeEventListener() {} }

Object.assign(globalThis, { ResizeObserver: Observer, IntersectionObserver: Observer })
window.matchMedia = ((media: string) => ({ matches: false, media, addEventListener() {}, removeEventListener() {} })) as never
Object.assign(document, { timeline: { currentTime: 0 }, fonts: Object.assign(new EventTarget(), { ready: Promise.resolve() }) })
Object.assign(Element.prototype, {
  animate: () => ({ ...animation }),
  getAnimations: () => [],
  scrollTo() {},
  scrollIntoView() {},
  hasPointerCapture: () => false,
  setPointerCapture() {},
  releasePointerCapture() {},
  showPopover() {},
  hidePopover() {},
})
Object.assign(SVGElement.prototype, { getTotalLength: () => 0 })
document.head.append(Object.assign(document.createElement('style'), { textContent: '[popover] { display: block !important }' }))
```

Source: https://liquidglasskit.vercel.app/docs/installation
