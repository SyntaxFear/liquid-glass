---
slug: workspace-switcher
title: Workspace Switcher
name: GlassWorkspaceSwitcher
file: glass-workspace-switcher.tsx
kind: navigation
after: app-switcher
sdk: Menu
---
## decided
Where one is (a team, a company, a project), and the way to another. App Switcher goes to another app and shows a grid of icons; User Menu is who is signed in, and what is theirs; Select is a field of a form.

| Piece | Part |
| --- | --- |
| the list, its glass, its motion | GlassMenu with radio items |
| the logo | GlassAvatar `rounded`, one letter |
| the sign on the button | the `chevrons-up-down` glyph; while a promise runs GlassSpinner, in the same 16 px |
| in glass, or on a row of yours | `variant="plain"`, `trigger`, as User Menu |
| late parents | `useHeld` |

Open and decided: no search in the list. Letters typed go to a workspace by its name, the list scrolls, and Command is for hundreds. Where one that was chosen fails to come, the one before is back and nothing is said here: a Toast of yours says why.
## page
```ts
{
  slug: 'workspace-switcher',
  group: 'components',
  title: 'Workspace Switcher',
  name: 'GlassWorkspaceSwitcher',
  description: 'The team, the company or the project one is in, on a button that opens into the list of all of them.',
  verb: 'Switch',
  signature: 'The button grows into the list, and while the next workspace is on its way a mark turns on it.',
  hero: 'glass-workspace-switcher-basic',
  blocks: [
    { type: 'when', use: ['One person has several workspaces, teams or projects', 'Everything on the page belongs to the one that is open'], avoid: ['Going to another app: GlassAppSwitcher', 'Who is signed in: GlassUserMenu', 'A value in a form: GlassSelect', 'Hundreds of them: GlassCommand, which finds one by its name'] },
    { type: 'install', item: 'workspace-switcher' },
    { type: 'note', text: 'The behaviour (the top layer, the arrow keys, the letters typed, Escape, the focus, ARIA) comes from UI SDK\'s Menu, so Workspace Switcher needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.' },
    h('Usage'),
    { type: 'code', title: 'app.tsx', code: `import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

<GlassWorkspaceSwitcher
  workspaces={[
    { value: 'harbour', name: 'Harbour', detail: '24 members', src: '/harbour.png' },
    { value: 'home', name: 'Personal', detail: 'Just you' },
  ]}
  value={workspace}
  onValueChange={setWorkspace}
  onAdd={() => setCreating(true)}
/>` },
    h('Behaviour'),
    { type: 'p', text: 'The button says which one is open. Without `value` and `defaultValue` that is the first of them. When the open one is taken out of the list, or `value` is `null`, the button asks for a choice.' },
    { type: 'p', text: 'Return a promise from `onValueChange` where the change takes a moment: the button names the new one at once and has a turning mark until the promise settles. If it fails, the one before is back. With a `value` of yours, change it once the promise has come through, or there is nothing to go back to. Say why it failed with a Toast.' },
    { type: 'p', text: '`onAdd` puts an item for a new workspace under the list. Whatever you put inside comes after it: GlassMenuItem, GlassMenuSeparator, any part of Menu\'s.' },
    { type: 'p', text: '`compact` shows the logo alone. In a bar or a panel that is glass already, use `variant="plain"`, since glass never lies on glass.' },
    h('Examples'),
    { type: 'demo', id: 'glass-workspace-switcher-sidebar', title: 'At the head of a sidebar' },
    { type: 'p', text: '`trigger` puts the list on a control of yours, here a row of GlassSidebar. What that row says is yours to write, also that the next one is on its way: the mark turns on the switcher\'s own button alone. When the sidebar folds, its logo is still the button.' },
    h('API reference'),
    { type: 'props', rows: [
      { name: 'workspaces', type: 'readonly GlassWorkspace[]', description: 'All of them, in order.' },
      { name: 'value', type: 'string | null', description: 'The one that is open. Yours to keep, with `onValueChange`.' },
      { name: 'defaultValue', type: 'string | null', description: 'The one that is open at first. Without one: the first of them.' },
      { name: 'onValueChange', type: '(value: string) => unknown', description: 'Runs with the one that was chosen, unless it is the one that is open. It may return a promise.' },
      { name: 'onAdd', type: '() => void', description: 'Puts an item for a new one under the list, and runs when it is chosen.' },
      { name: 'addLabel', type: 'ReactNode', default: "'New workspace'", description: 'What that item says.' },
      { name: 'children', type: 'ReactNode', description: 'More items under the list.' },
      { name: 'heading', type: 'ReactNode', default: "'Workspaces'", description: 'The quiet heading over the list. `null` for none.' },
      { name: 'label', type: 'string', default: "'Workspace'", description: 'The button for a screen reader, before the name.' },
      { name: 'placeholder', type: 'string', default: "'Choose a workspace'", description: 'What the button says while none is open.' },
      { name: 'compact', type: 'boolean', default: 'false', description: 'The logo alone.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The button: 32, 40 or 48 px.' },
      { name: 'variant', type: "'glass' | 'plain'", default: "'glass'", description: '`plain`: no glass of its own, for a bar or a panel that is glass already.' },
      { name: 'trigger', type: 'ReactElement', description: 'A control of yours in place of the button.' },
      { name: 'side', type: "'top' | 'right' | 'bottom' | 'left' | 'start' | 'end'", default: "'bottom'", description: 'Where the list opens.' },
      { name: 'align', type: "'start' | 'center' | 'end'", default: "'start'", description: 'Which edge of the button it is in line with.' },
      { name: 'open', type: 'boolean', description: 'Whether it is open, when that is yours to keep. `defaultOpen` opens it at first.' },
      { name: 'onOpenChange', type: '(open: boolean, details) => void', description: 'Runs when it opens or closes.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'It cannot be opened.' },
      { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'What the glass is made of. Default: the nearest GlassSurfaceProvider\'s.' },
      { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: 'How fast it opens and closes.' },
      { name: 'className', type: 'string', description: 'On the button. Other attributes go to the same element.' },
      { name: 'GlassWorkspace value', type: 'string', description: 'Its own among them.' },
      { name: 'GlassWorkspace name', type: 'string', description: 'Its name, cut in one line.' },
      { name: 'GlassWorkspace detail', type: 'string', description: 'A word about it under the name, in the list.' },
      { name: 'GlassWorkspace src', type: 'string', description: 'Its logo. Without one: the first letter of its name.' },
      { name: 'GlassWorkspace color', type: 'string', description: 'The colour behind that letter, any that carries white. Without one it is chosen by the name.' },
      { name: 'GlassWorkspace disabled', type: 'boolean', default: 'false', description: 'It cannot be chosen.' },
    ] },
    h('Accessibility'),
    { type: 'list', items: ['The button is read as "Workspace: Harbour", and as busy while the next one is on its way.', 'The list is a menu of radio items: the open one is read as checked. Arrow keys, Home, End and the first letters of a name move in it.', 'Enter or Space chooses and closes, Escape closes. The focus goes back to the button.', 'With reduced motion the list fades.'] },
  ],
},
```
## item
```ts
{ name: 'workspace-switcher', title: 'GlassWorkspaceSwitcher', description: 'Switch: a button that says which workspace is open and grows into the list of all of them, with a turning mark while the next one loads. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-workspace-switcher.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'workspace-switcher', text: 'Workspace Switcher: a button that says which workspace is open and grows into the list of all of them.' },
```
## task
Put a switch at the top of the app that shows the workspace the user is in, lists the others with their logos, and lets them create a new one.
## also
team switcher|organization switcher|org switcher|project switcher|tenant switcher|company switcher|change team
## skill
| Switch | from one workspace, team or project to another | `GlassWorkspaceSwitcher` | `workspace-switcher` |
## imports
| `GlassWorkspaceSwitcher` | `glass-workspace-switcher` | `workspaces` (`value`, `name`, `detail`, `src`), `value`, `onValueChange` (may return a promise), `onAdd`, `compact`, `variant`, `trigger` |
## agents
- `glass-workspace-switcher.tsx` (switch): GlassMenu with radio items; nothing of the menu is written here. `going` is the one on its way while the promise of `onValueChange` runs: it is what is shown, whoever keeps the value, and of several only the last one (`turn`) ends it; `settled` is the last that came through, which a failure goes back to, told to nobody (`quietly`). The chevrons and the turning mark share 16 px, so the button keeps its width. A name is `w-fit` in its line (`ONE_LINE`): with `dir="auto"` on the whole line an Arabic name would stand at the other end. All rows are 52 px as soon as one has a `detail`.
## index
export { GlassWorkspaceSwitcher, type GlassWorkspace, type GlassWorkspaceSwitcherProps } from './glass-workspace-switcher'
## shared
none (it stands on `useHeld` of commit 58483589)
## edges
- The value: yours, its own, none; a parent that refuses or is 150 ms late; the open one again; a promise that takes its time, fails, or is overtaken by the next.
- Data: none, late, one that is off, sixty, very long, Arabic, an emoji; the open one and then all taken away while it is open.
- In a form: no press sends it. It has no value of a form (Select has).
- Pointer and finger: five quick presses, a press outside (Menu's), off and pressed, a finger.
- Keyboard and screen reader: down, Home, End, letters, Enter, Escape; the focus after; the logo is not read.
- Open and close: in a dialog Escape closes the menu alone.
- Where it stands: all places by machine; 320 px; a bar that is glass; a row of a sidebar and of its sheet.
- Glass and theme: light, dark, no WebGL2.
- Motion: reduced motion.
- React and the server: StrictMode, `ref` once, taken away while it opens.
## results
check.cjs PASS, consistent.cjs CONSISTENT, hooks PASS, tsc only the 2 known errors, shoot ALL PASS (2 demos), edges.cjs ALL PASS (all parts), scenes.cjs ALL PASS (13 scenes). Not tried: Safari, Firefox, a real phone, a real screen reader, real smoothness (this machine draws WebGL in software).
