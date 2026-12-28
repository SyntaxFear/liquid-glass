<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassShareSheet

> Hands something on: what it is at the top, the people and the apps it can go to in rows one draws sideways, and what else can be done with it.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Bookmark02Icon, BubbleChatIcon, Calendar03Icon, Mail01Icon, Note01Icon, PrinterIcon, Share08Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const people = ['Ana Beridze', 'Kwame Mensah', 'Mei Tanaka', 'Mateo Silva', 'Ingrid Dahl', 'Omar Haddad', 'Priya Nair', 'Luca Ferri']

/** A small drawing of the walk: a hill, the water and the sun. */
const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#8fd0ff" d="M0 0h48v48H0z"/><circle cx="34" cy="14" r="6" fill="#ffd23f"/><path fill="#2f9e6e" d="M0 32 16 17l17 15z"/><path fill="#1c6fd1" d="M0 32h48v16H0z"/></svg>')}`

// Press it: the sheet comes up with what is shared at its top. Draw a row sideways for more people, or
// go along it with the arrow keys. Copy link says so on itself; everything else closes the sheet. More
// is only there on a device with a share sheet of its own, and hands the walk to that.
export default function Demo() {
  const [last, setLast] = useState('')
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-4">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassShareSheet>
        <GlassShareSheetTrigger size="lg" icon={<HugeiconsIcon icon={Share08Icon} />} iconPosition="start">
          Share
        </GlassShareSheetTrigger>
        <GlassShareSheetContent title="Harbour walk" description="6 km, two hours, one good café" url="https://tide.app/walks/harbour" image={picture}>
          <GlassShareSheetRow label="People">
            {people.map((name) => (
              <GlassShareSheetTarget key={name} label={name} shape="circle" onSelect={() => setLast(`Sent to ${name}`)} />
            ))}
          </GlassShareSheetRow>
          <GlassShareSheetRow label="Apps">
            <GlassShareSheetTarget label="Messages" icon={<HugeiconsIcon icon={BubbleChatIcon} />} color="#168529" onSelect={() => setLast('Opened in Messages')} />
            <GlassShareSheetTarget label="Mail" icon={<HugeiconsIcon icon={Mail01Icon} />} color="#1e6ef4" onSelect={() => setLast('Opened in Mail')} />
            <GlassShareSheetTarget label="Notes" icon={<HugeiconsIcon icon={Note01Icon} />} color="#976a13" onSelect={() => setLast('Added to Notes')} />
            <GlassShareSheetTarget label="Calendar" icon={<HugeiconsIcon icon={Calendar03Icon} />} color="#df2530" onSelect={() => setLast('Added to Calendar')} />
            <GlassShareSheetMore />
          </GlassShareSheetRow>
          <GlassShareSheetActions>
            <GlassShareSheetCopy />
            <GlassShareSheetAction label="Save for later" icon={<HugeiconsIcon icon={Bookmark02Icon} />} onSelect={() => setLast('Saved for later')} />
            <GlassShareSheetAction label="Print the map" icon={<HugeiconsIcon icon={PrinterIcon} />} onSelect={() => setLast('Sent to the printer')} />
          </GlassShareSheetActions>
        </GlassShareSheetContent>
      </GlassShareSheet>
      <p role="status" className="absolute inset-x-0 bottom-20 text-center text-sm text-neutral-600 dark:text-neutral-400">
        {last}
      </p>
    </div>
  )
}
```

**Use it for**

- Sending a page, a file or a picture to people and apps you know of.
- Handing it to the device's own share sheet, with your own choices before that.
- A phone, where it stands near the thumb.

**Not for**

- Only the address is wanted: use Copy Button.
- A few plain actions with no people or apps: use Dropdown Menu.
- Inviting many people at once and saying what they may do: use Dialog with Multi Select.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/share-sheet.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> It stands on Sheet, whose behaviour (the drag, the top layer, the inert page, the focus, Escape and the ARIA) is UI SDK's Drawer, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'

<GlassShareSheet>
  <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
  <GlassShareSheetContent title="Harbour walk" url="/walks/harbour" image="/walks/harbour.jpg">
    <GlassShareSheetRow label="People">
      {people.map((person) => (
        <GlassShareSheetTarget key={person.id} label={person.name} src={person.photo} shape="circle" onSelect={() => send(person.id)} />
      ))}
    </GlassShareSheetRow>
    <GlassShareSheetRow label="Apps">
      <GlassShareSheetTarget label="Mail" icon={<MailIcon />} color="#1e6ef4" href={mail} />
      <GlassShareSheetMore />
    </GlassShareSheetRow>
    <GlassShareSheetActions>
      <GlassShareSheetCopy />
      <GlassShareSheetAction label="Print" icon={<PrinterIcon />} onSelect={() => window.print()} />
    </GlassShareSheetActions>
  </GlassShareSheetContent>
</GlassShareSheet>
```

`title`, `text`, `url` and `files` say what is shared. `GlassShareSheetCopy` copies the address, whole, also where you give only its path. `GlassShareSheetMore` hands all of it to the device's own share sheet and is only there where the browser has one, which needs https. Everything else is yours: a target leads somewhere with `href`, or runs `onSelect`.

## Examples

### When sending takes a while

```tsx
'use client'

import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

// Each person here is sent to by a server that takes its time: the one you choose is busy, the others
// hold still, and the sheet closes once it is sent. Omar cannot be reached: the sheet stays and says
// so under the name, and a press tries again.
export default function Demo() {
  return (
    <GlassShareSheet>
      <GlassShareSheetTrigger>Send the menu</GlassShareSheetTrigger>
      <GlassShareSheetContent title="Menu for Saturday" description="Three courses for eight" url="https://tide.app/menus/saturday">
        <GlassShareSheetRow label="People">
          <GlassShareSheetTarget label="Ana Beridze" shape="circle" onSelect={() => wait(1600)} />
          <GlassShareSheetTarget label="Kwame Mensah" shape="circle" onSelect={() => wait(1600)} />
          <GlassShareSheetTarget
            label="Omar Haddad"
            shape="circle"
            onSelect={async () => {
              await wait(1200)
              throw new Error('Nobody there')
            }}
          />
        </GlassShareSheetRow>
        <GlassShareSheetActions>
          <GlassShareSheetCopy />
        </GlassShareSheetActions>
      </GlassShareSheetContent>
    </GlassShareSheet>
  )
}
```

A press closes the sheet. Return a Promise from `onSelect` and it stays until that is done: the target is busy and the others hold still. One that fails says `errorLabel` under its name, and a press tries again. `event.preventDefault()` keeps the sheet open.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassShareSheet open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean, details) => void` | — | As on Sheet, whose other props it takes too. |
| `GlassShareSheet controller` | `DrawerController` | — | From `createDrawerController()`, in the same file: opens it from anywhere, with no trigger in it. |
| `GlassShareSheetTrigger` | `GlassButton props, asChild` | — | The button that opens it, with all of Button's props, or your own element. |
| `GlassShareSheetContent title` | `string` | — | What is shared, by its name. It names the sheet, too. |
| `GlassShareSheetContent description` | `ReactNode` | — | A line under it. Without it, the `url` you give. |
| `GlassShareSheetContent image / preview` | `string / ReactNode` | — | A small picture of it, or 48 px of your own in its place. |
| `GlassShareSheetContent url` | `string` | — | Its address, also one that begins at your own site. Without it, the page's. |
| `GlassShareSheetContent text / files` | `string / File[]` | — | What goes along with it to the device's own share sheet. |
| `GlassShareSheetContent closeLabel` | `string` | `'Close'` | What the cross is called. |
| `GlassShareSheetContent dim / tint / blur / className` | `number / number / number / string` | — | The pane's, as on Sheet. |
| `GlassShareSheetRow label` | `string` | — | What the row holds, for a screen reader. |
| `GlassShareSheetTarget label` | `string` | — | Its name, on two lines at most. |
| `GlassShareSheetTarget src / icon` | `string / ReactNode` | — | Its picture, or a mark. A target with neither shows its initials. |
| `GlassShareSheetTarget color` | `string` | — | The ground of `icon`: any CSS colour that carries white. Without it, a soft fill. |
| `GlassShareSheetTarget shape` | `'rounded' \| 'circle'` | `'rounded'` | `circle` for a person. |
| `GlassShareSheetTarget badge` | `ReactNode` | — | A small round mark on the corner of a picture: the app a person is reached through. |
| `GlassShareSheetTarget / Action onSelect` | `(event) => unknown` | — | Runs as it is chosen. A Promise keeps the sheet open until it is done. |
| `GlassShareSheetTarget / Action href` | `string` | — | Where it leads. A page opens beside yours, a mail or a call in its app. |
| `GlassShareSheetTarget / Action errorLabel` | `string` | `'Not sent' / 'Not done'` | What it says when the Promise fails. |
| `GlassShareSheetTarget / Action pendingLabel` | `string` | `'Sending' / 'Working'` | What a screen reader hears while it runs. |
| `GlassShareSheetTarget / Action disabled` | `boolean` | `false` | Dimmed, and nothing happens. |
| `GlassShareSheetAction label / icon / description` | `string / ReactNode / ReactNode` | — | A row under the others. |
| `GlassShareSheetMore label` | `string` | `'More'` | The device's own share sheet. |
| `GlassShareSheetMore pendingLabel` | `string` | `'Sending'` | What a screen reader hears while the device's sheet is open. |
| `GlassShareSheetActions variant / size` | `'panel' \| 'bare' / 'sm' \| 'md' \| 'lg'` | `'panel' / 'md'` | As on Item's group. |
| `GlassShareSheetCopy label / successLabel / errorLabel` | `string` | `'Copy link' / 'Copied' / 'Not copied'` | What it says before and after. |
| `GlassShareSheetCopy value` | `string` | — | A text to copy in place of the address. |
| `GlassShareSheetCopy onCopied` | `(text: string) => void` | — | Runs with the text once it is copied. |

## Accessibility

- A `dialog` named by what is shared: the page behind is inert, and the focus goes back to the button after.
- Each row is a group with a name and one stop for Tab. The arrow keys go along it, Home and End to its ends, and it is entered again where it was left.
- That something is being sent, was copied or failed is said aloud once, and written where it happened.
- With reduced motion the sheet fades in where it stands; without WebGL2 it is a plain frosted pane.

Source: https://liquidglasskit.vercel.app/docs/share-sheet
