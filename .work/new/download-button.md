---
slug: download-button
title: Download Button
name: GlassDownloadButton
file: glass-download-button.tsx
kind: buttons
after: copy-button
sdk: Button, Progress
---
## decided
It fetches the file itself, so it can say how far it is, stop, and tell when it is there. Action Button waits for any work and cannot be stopped; a plain link with `download` says nothing on the page.

| Piece | Part |
| --- | --- |
| the button | GlassButton, or GlassSoftButton with `variant="soft"` |
| the ring | GlassProgressCircle, `xs` |
| the percentage | GlassCounter |
| the words and icons that change | GlassSwap, Glyph; the check draws itself in as Copy Button's |
| the bar for a screen reader | UI SDK's Progress |
| the shake | `useRefusal` of `glass-pressed.ts` |

Left open and decided: a press on the ring stops it, and a square in the ring says so. The second click of a double click stops nothing, since nothing says yet that it runs: that comes after 200 ms, Copy Button's patience. Once there it goes on saying so, and a press fetches the file again. A file of another site that no page may read goes to the browser in a tab of its own. Without a length, or with one that is not true, the ring runs round. The file is held in memory until it is whole. With neither `href` nor `onDownload` it does nothing and says it is there: give one.
## page
```ts
{
    slug: 'download-button',
    group: 'components',
    title: 'Download Button',
    name: 'GlassDownloadButton',
    description: 'A file, and how far it has come: the arrow turns into a ring that fills, the word into the percentage, and once the file is there a check draws itself in. A press on the ring stops it.',
    verb: 'Fetch',
    signature: 'Press it: the arrow becomes a ring that fills as the file comes, and ends in a check.',
    hero: 'glass-download-button-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Files that take a moment: a film, a report, an export that is made as one waits.',
          'A list of files, each with its own ring, with `variant="soft"` and `iconOnly`.',
          'Where one has to know that it failed, or wants to stop it.',
        ],
        avoid: [
          'Files of gigabytes: use a link with `download`, which goes straight to the disk.',
          'Sending files the other way: use File Upload.',
          'Any other work that is waited for: use Action Button.',
        ],
      },
      { type: 'install', item: 'download-button' },
      {
        type: 'note',
        text: 'Its button and its progress are UI SDK\'s, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'

<GlassDownloadButton href="/files/map.pdf" />

<GlassDownloadButton
  filename="Film.mp4"
  onDownload={async ({ signal, progress }) => {
    const film = await render({ signal, onProgress: progress })
    return film.blob
  }}
/>`,
      },
      {
        type: 'p',
        text: 'With `href` it fetches the file and saves it under `filename`, or under the name the server gives it. With `onDownload` the work is yours: tell `progress` how far it is, from 0 to 1, stop when `signal` says so, and return the file. A file of another site that does not let your page read it is handed to the browser.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-download-button-files', title: 'In a list' },
      {
        type: 'p',
        text: 'In a row, use `variant="soft"` and `iconOnly`, and a `label` that says which file. A press on the ring stops it. The last one here breaks off: it shakes, and a press tries again.',
      },
      { type: 'demo', id: 'glass-download-button-unknown', title: 'Without a percentage' },
      {
        type: 'p',
        text: 'Where nobody knows how far it is, the ring runs round and `pendingLabel` stands beside it. `resetAfter` puts the arrow back by itself.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'href', type: 'string', description: 'The address of the file.' },
          { name: 'filename', type: 'string', description: 'The name it is saved under. Without it: what the server says, else the end of the address.' },
          { name: 'onDownload', type: '({ signal, progress }) => Blob | Response | void | Promise', description: 'Your own work in place of `href`. Return the file to have it saved, or nothing.' },
          { name: 'onDownloaded', type: '() => void', description: 'Runs once the file is there.' },
          { name: 'onDownloadError', type: '(error: unknown) => void', description: 'Runs with the reason when it failed. One that was stopped is no error.' },
          { name: 'label', type: 'string', default: "'Download'", description: 'What it says, and its name.' },
          { name: 'pendingLabel', type: 'string', default: "'Downloading'", description: 'What it says while it runs and how far is not known.' },
          { name: 'successLabel', type: 'string', default: "'Downloaded'", description: 'What it says once the file is there.' },
          { name: 'errorLabel', type: 'string', default: "'Try again'", description: 'What it says after a failure, until the next press.' },
          { name: 'cancelLabel', type: 'string', default: "'Stop the download'", description: 'Its name for a screen reader while a press stops it.' },
          { name: 'resetAfter', type: 'number', default: '0', description: 'Milliseconds after which the arrow is back. 0: it goes on saying that the file is there.' },
          { name: 'icon / iconOnly', type: 'ReactNode / boolean', description: 'An icon in place of the arrow; and the icon alone, in a circle.' },
          { name: 'variant', type: "'glass' | 'soft'", default: "'glass'", description: '`soft` stands on a panel or in a list and has no glass of its own.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall; `soft` is 28, 32 or 40.' },
          { name: 'locale', type: 'string', description: 'The language of the percentage. Without it, the page\'s.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed. A download under way goes on.' },
          { name: 'material / surface / tint / pull', type: "'clear' | 'tinted' / …", description: 'Button\'s own, for the `glass` variant.' },
          { name: 'className', type: 'string', description: 'On the button.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'While it runs its name is Stop the download, and a progress bar beside it says how far it is.',
          'That it runs, that the file is there and that it failed are said aloud.',
          'Enter and Space start it and stop it, and the focus stays on it.',
          'With reduced motion the ring fills without gliding, and nothing shakes.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'download-button',
    title: 'GlassDownloadButton',
    description: 'Fetch: a button that downloads a file and says how far it is, in a ring that fills and a percentage, and ends in a check. A press on the ring stops it; one that fails can be tried again. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-download-button.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'download-button', text: 'Download Button: the arrow turns into a ring that fills as the file comes. Press again to stop it.' },
```
## task
Add a download button to the report page that shows the progress and lets people stop it.
## also
save file|export button|file download|download progress|fetch button
## skill
| Fetch | Downloading a file with its progress, a stop and a retry | `GlassDownloadButton` | `download-button` |
## imports
| `GlassDownloadButton` | `glass-download-button` | `href` or `onDownload` (`signal`, `progress`), `filename`, `onDownloaded`, `onDownloadError`, `label`, `pendingLabel`, `successLabel`, `errorLabel`, `resetAfter`, `iconOnly`, `variant`, `size` |
## agents
- `glass-download-button.tsx` (fetch): GlassProgressCircle `xs` and GlassCounter in GlassButton or GlassSoftButton. Each download has an AbortController of its own, and only the one in `running` is heard: what a stopped one still says must not come through. Nothing says that it runs for the first 200 ms (`PATIENCE`), and until then a press stops nothing, or a double click would. A length that the server packed or got wrong is no length. What is not `ok` is an error and never saved.
## index
export { GlassDownloadButton, type GlassDownload, type GlassDownloadButtonProps, type GlassDownloadButtonSize } from './glass-download-button'
## shared
none
## edges
- The value: 0, 42, 100, below, above, not a number, not known; stopped, started again while the old one still talks; there at once.
- Data: a name from the server, from the address, yours; an empty file; a 404, no network, broken off; a length that is missing, packed or wrong; another site's; Georgian and German words.
- In a form: it sends nothing and is none of its fields; Enter in a field still sends.
- Pointer and finger: a press, a double click, a tap to start and one to stop, off.
- Keyboard: Enter and Space start and stop; the focus stays.
- Open and close: in a Dialog, Escape goes to the Dialog; gone from the page, the work is told to stop.
- Where it stands: by machine in nine places; 320 px; a width of your own.
- Glass and theme: glass, tinted and soft, light and dark, with and without WebGL2; sixty in a panel.
- Motion: nothing beside it moves from the first press to the last; reduced motion.
- React and the server: by machine; a parent that draws itself again 25 times a second, at rest and under way.
## results
check: PASS. consistent: CONSISTENT. tsc: the known error only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS; six parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone, a screen reader; a real slow line (the pieces were sent by hand).
Unsure: a file of another site opens in a tab of its own, which a browser may block when the answer took long.
