<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDownloadButton

> A file, and how far it has come: the arrow turns into a ring that fills, the word into the percentage, and once the file is there a check draws itself in. A press on the ring stops it.

```tsx
'use client'

import { GlassDownloadButton, type GlassDownload } from '@/components/liquid-glass/glass-download-button'

/** Two and a half seconds of work, in pieces, as a file comes over a line. */
async function chart({ signal, progress }: GlassDownload) {
  for (let piece = 0; piece <= 20; piece++) {
    signal.throwIfAborted()
    progress(piece / 20)
    await new Promise((next) => setTimeout(next, 120))
  }
  return new Blob(['Ten lighthouses, from north to south.\n'], { type: 'text/plain' })
}

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the arrow turns into a ring that fills, and the word into how far it is. Press again to
// stop it. The file here is made on the spot; with `href` the button fetches yours by itself.
// Behind them, the Press demo's fine grid on the page's own colour, centred on the row: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl flex-wrap content-center items-center justify-center gap-3 px-4">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassDownloadButton size="lg" filename="Lighthouses.txt" onDownload={chart} />
      <GlassDownloadButton size="lg" iconOnly label="Download the tide table" filename="Tides.txt" onDownload={chart} />
    </div>
  )
}
```

**Use it for**

- Files that take a moment: a film, a report, an export that is made as one waits.
- A list of files, each with its own ring, with `variant="soft"` and `iconOnly`.
- Where one has to know that it failed, or wants to stop it.

**Not for**

- Files of gigabytes: use a link with `download`, which goes straight to the disk.
- Sending files the other way: use File Upload.
- Any other work that is waited for: use Action Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/download-button.json
```

> Its button and its progress are UI SDK's, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'

<GlassDownloadButton href="/files/map.pdf" />

<GlassDownloadButton
  filename="Film.mp4"
  onDownload={async ({ signal, progress }) => {
    const film = await render({ signal, onProgress: progress })
    return film.blob
  }}
/>
```

With `href` it fetches the file and saves it under `filename`, or under the name the server gives it. With `onDownload` the work is yours: tell `progress` how far it is, from 0 to 1, stop when `signal` says so, and return the file. A file of another site that does not let your page read it is handed to the browser. A download ends with its button: in a dialog that is shut, or a list that turns its page, it is stopped. Keep the button in the page while one runs, or give a plain link with `download`.

## Examples

### In a list

```tsx
'use client'

import { GlassDownloadButton, type GlassDownload } from '@/components/liquid-glass/glass-download-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const FILES = [
  { name: 'Lighthouses.txt', says: '2.4 MB', pieces: 24 },
  { name: 'Harbour at dawn.txt', says: '18 MB', pieces: 60 },
  { name: 'Lost at sea.txt', says: 'This one breaks off half way', pieces: 0 },
]

/** Files as they come over a line; the last one's breaks off. */
const fetchIt = (pieces: number) => async ({ signal, progress }: GlassDownload) => {
  for (let piece = 0; piece <= (pieces || 10); piece++) {
    signal.throwIfAborted()
    progress(piece / (pieces || 20))
    await new Promise((next) => setTimeout(next, 100))
  }
  if (!pieces) throw new Error('Connection lost')
  return new Blob(['A page of the log.\n'], { type: 'text/plain' })
}

// In a row the button is `soft` and an icon alone. A press on the ring stops it.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md p-2">
      <ul>
        {FILES.map(({ name, says, pieces }) => (
          <li key={name} className="flex items-center gap-3 p-3">
            <div className="min-w-0 flex-1 text-sm leading-5">
              <p className="truncate font-semibold">{name}</p>
              <p className="opacity-70">{says}</p>
            </div>
            <GlassDownloadButton variant="soft" iconOnly label={`Download ${name}`} filename={name} onDownload={fetchIt(pieces)} />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

In a row, use `variant="soft"` and `iconOnly`, and a `label` that says which file. A press on the ring stops it. The last one here breaks off: it shakes, and a press tries again.

### Without a percentage

```tsx
'use client'

import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'

/** A server that makes the file as you wait, and cannot say how long. */
const report = () => new Promise<Blob>((done) => setTimeout(() => done(new Blob(['Day,Ferries\nMonday,12\n'], { type: 'text/csv' })), 2400))

// Where nobody knows how far it is, the ring runs round and the word stands. The words are yours.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GlassDownloadButton label="Export" pendingLabel="Preparing" successLabel="Exported" filename="Ferries.csv" resetAfter={2500} onDownload={report} />
      <GlassDownloadButton material="tinted" className="bg-[#1e6ef4] text-white" label="Get the report" pendingLabel="Preparing" successLabel="Here it is" filename="Report.csv" onDownload={report} />
    </div>
  )
}
```

Where nobody knows how far it is, the ring runs round and `pendingLabel` stands beside it. `resetAfter` puts the arrow back by itself.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | The address of the file. |
| `filename` | `string` | — | The name it is saved under. Without it: what the server says, else the end of the address. |
| `onDownload` | `({ signal, progress }) => Blob \| Response \| void \| Promise` | — | Your own work in place of `href`. Return the file to have it saved, or nothing. |
| `onDownloaded` | `() => void` | — | Runs once the file is there. |
| `onDownloadError` | `(error: unknown) => void` | — | Runs with the reason when it failed. One that was stopped is no error. |
| `label` | `string` | `'Download'` | What it says, and its name. |
| `pendingLabel` | `string` | `'Downloading'` | What it says while it runs and how far is not known. |
| `successLabel` | `string` | `'Downloaded'` | What it says once the file is there. |
| `errorLabel` | `string` | `'Try again'` | What it says after a failure, until the next press. |
| `cancelLabel` | `string` | `'Stop the download'` | Its name for a screen reader while a press stops it. |
| `resetAfter` | `number` | `0` | Milliseconds after which the arrow is back. 0: it goes on saying that the file is there. |
| `icon / iconOnly` | `ReactNode / boolean` | — | An icon in place of the arrow; and the icon alone, in a circle. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | `soft` stands on a panel or in a list and has no glass of its own. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall; `soft` is 28, 32 or 40. |
| `locale` | `string` | — | The language of the percentage. Without it, the page's. |
| `disabled` | `boolean` | `false` | Dimmed. A download under way goes on. So it is without `href` and `onDownload`, as while the address is still fetched. |
| `material / surface / tint / pull` | `'clear' \| 'tinted' / …` | — | Button's own, for the `glass` variant. |
| `className` | `string` | — | On the button. |

## Accessibility

- While it runs its name is Stop the download, and a progress bar beside it says how far it is.
- That it runs, that the file is there and that it failed are said aloud.
- Enter and Space start it and stop it, and the focus stays on it.
- With reduced motion the ring fills without gliding, and nothing shakes.

Source: https://liquidglasskit.vercel.app/docs/download-button
