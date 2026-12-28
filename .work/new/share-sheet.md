---
slug: share-sheet
title: Share Sheet
name: GlassShareSheet
file: glass-share-sheet.tsx
kind: overlays
after: sheet
sdk: Drawer, Avatar
---
## decided
It hands one thing on: what it is, to whom, by what. Sheet is an empty pane; Dropdown Menu has rows and no faces; Copy Button only copies.

| Piece | Part |
| --- | --- |
| the pane, its drag, the dim, the button that opens it | GlassSheet, whole |
| the small picture at the top | GlassFileThumb |
| the cross | `softButton('lg', 'bare', true)` on UI SDK's close |
| a face, the icon of an app | GlassAvatar `xl`, `circle` or `rounded` |
| a mark without a colour | the soft fill (`SOFT`) |
| a row one draws sideways | `useSideFade`, `useRoving`, GlassScrollBar |
| what else can be done | GlassItemGroup (a quiet fill in the pane) and GlassItem |
| Copy link | the way of Copy Button (`copy`), GlassSwap, the check that draws itself in |
| waiting, failing | GlassSpinner, `TONE.red` |

Left open and decided: a target is a picture over its name, which no button of the kit is, so it is a button of its own (`kit-ok`). A press closes the sheet, as on a phone; Copy link does not, since one may still want to send it. One thing at a time: while a Promise runs the others hold still, or the first to finish would close the sheet over the second. An answer that comes after the sheet was shut and opened again closes nothing. The sheet comes from below on a large screen too, as Sheet does. No company's mark is built in: icons are the user's.
## page
```ts
{
    slug: 'share-sheet',
    group: 'components',
    title: 'Share Sheet',
    name: 'GlassShareSheet',
    description: 'Hands something on: what it is at the top, the people and the apps it can go to in rows one draws sideways, and what else can be done with it.',
    verb: 'Hand on',
    signature: 'Sheet\'s pane with faces and apps in rows: choose one, and it goes.',
    hero: 'glass-share-sheet-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Sending a page, a file or a picture to people and apps you know of.',
          'Handing it to the device\'s own share sheet, with your own choices before that.',
          'A phone, where it stands near the thumb.',
        ],
        avoid: [
          'Only the address is wanted: use Copy Button.',
          'A few plain actions with no people or apps: use Dropdown Menu.',
          'Inviting many people at once and saying what they may do: use Dialog with Multi Select.',
        ],
      },
      { type: 'install', item: 'share-sheet' },
      {
        type: 'note',
        text: 'It stands on Sheet, whose behaviour (the drag, the top layer, the inert page, the focus, Escape and the ARIA) is UI SDK\'s Drawer, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'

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
</GlassShareSheet>`,
      },
      {
        type: 'p',
        text: '`title`, `text`, `url` and `files` say what is shared. `GlassShareSheetCopy` copies the address, whole, also where you give only its path. `GlassShareSheetMore` hands all of it to the device\'s own share sheet and is only there where the browser has one, which needs https. Everything else is yours: a target leads somewhere with `href`, or runs `onSelect`.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-share-sheet-sending', title: 'When sending takes a while' },
      {
        type: 'p',
        text: 'A press closes the sheet. Return a Promise from `onSelect` and it stays until that is done: the target is busy and the others hold still. One that fails says `errorLabel` under its name, and a press tries again. `event.preventDefault()` keeps the sheet open.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'GlassShareSheet open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open: boolean, details) => void', description: 'As on Sheet, whose other props it takes too.' },
          { name: 'GlassShareSheet controller', type: 'DrawerController', description: 'From `createDrawerController()`, in the same file: opens it from anywhere, with no trigger in it.' },
          { name: 'GlassShareSheetTrigger', type: 'GlassButton props, asChild', description: 'The button that opens it, with all of Button\'s props, or your own element.' },
          { name: 'GlassShareSheetContent title', type: 'string', description: 'What is shared, by its name. It names the sheet, too.' },
          { name: 'GlassShareSheetContent description', type: 'ReactNode', description: 'A line under it. Without it, the `url` you give.' },
          { name: 'GlassShareSheetContent image / preview', type: 'string / ReactNode', description: 'A small picture of it, or 48 px of your own in its place.' },
          { name: 'GlassShareSheetContent url', type: 'string', description: 'Its address, also one that begins at your own site. Without it, the page\'s.' },
          { name: 'GlassShareSheetContent text / files', type: 'string / File[]', description: 'What goes along with it to the device\'s own share sheet.' },
          { name: 'GlassShareSheetContent closeLabel', type: 'string', default: '\'Close\'', description: 'What the cross is called.' },
          { name: 'GlassShareSheetContent dim / tint / blur / className', type: 'number / number / number / string', description: 'The pane\'s, as on Sheet.' },
          { name: 'GlassShareSheetRow label', type: 'string', description: 'What the row holds, for a screen reader.' },
          { name: 'GlassShareSheetTarget label', type: 'string', description: 'Its name, on two lines at most.' },
          { name: 'GlassShareSheetTarget src / icon', type: 'string / ReactNode', description: 'Its picture, or a mark. A target with neither shows its initials.' },
          { name: 'GlassShareSheetTarget color', type: 'string', description: 'The ground of `icon`: any CSS colour that carries white. Without it, a soft fill.' },
          { name: 'GlassShareSheetTarget shape', type: '\'rounded\' | \'circle\'', default: '\'rounded\'', description: '`circle` for a person.' },
          { name: 'GlassShareSheetTarget badge', type: 'ReactNode', description: 'A small round mark on the corner of a picture: the app a person is reached through.' },
          { name: 'GlassShareSheetTarget / Action onSelect', type: '(event) => unknown', description: 'Runs as it is chosen. A Promise keeps the sheet open until it is done.' },
          { name: 'GlassShareSheetTarget / Action href', type: 'string', description: 'Where it leads. A page opens beside yours, a mail or a call in its app.' },
          { name: 'GlassShareSheetTarget / Action errorLabel', type: 'string', default: '\'Not sent\' / \'Not done\'', description: 'What it says when the Promise fails.' },
          { name: 'GlassShareSheetTarget / Action pendingLabel', type: 'string', default: '\'Sending\' / \'Working\'', description: 'What a screen reader hears while it runs.' },
          { name: 'GlassShareSheetTarget / Action disabled', type: 'boolean', default: 'false', description: 'Dimmed, and nothing happens.' },
          { name: 'GlassShareSheetAction label / icon / description', type: 'string / ReactNode / ReactNode', description: 'A row under the others.' },
          { name: 'GlassShareSheetMore label', type: 'string', default: '\'More\'', description: 'The device\'s own share sheet.' },
          { name: 'GlassShareSheetMore pendingLabel', type: 'string', default: '\'Sending\'', description: 'What a screen reader hears while the device\'s sheet is open.' },
          { name: 'GlassShareSheetActions variant / size', type: '\'panel\' | \'bare\' / \'sm\' | \'md\' | \'lg\'', default: '\'panel\' / \'md\'', description: 'As on Item\'s group.' },
          { name: 'GlassShareSheetCopy label / successLabel / errorLabel', type: 'string', default: '\'Copy link\' / \'Copied\' / \'Not copied\'', description: 'What it says before and after.' },
          { name: 'GlassShareSheetCopy value', type: 'string', description: 'A text to copy in place of the address.' },
          { name: 'GlassShareSheetCopy onCopied', type: '(text: string) => void', description: 'Runs with the text once it is copied.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A `dialog` named by what is shared: the page behind is inert, and the focus goes back to the button after.',
          'Each row is a group with a name and one stop for Tab. The arrow keys go along it, Home and End to its ends, and it is entered again where it was left.',
          'That something is being sent, was copied or failed is said aloud once, and written where it happened.',
          'With reduced motion the sheet fades in where it stands; without WebGL2 it is a plain frosted pane.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'share-sheet',
    title: 'GlassShareSheet',
    description: 'Hand on: a sheet that shares something, with people and apps in rows one draws sideways, Copy link, and the device\'s own share sheet. Waits for a Promise and says when it failed. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-share-sheet.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'share-sheet', text: 'Share Sheet: people and apps in rows, Copy link, and the device\'s own share sheet where there is one.' },
```
## task
Add a share button to the article page that opens a sheet with people, apps and Copy link.
## also
share|share menu|share dialog|social share|send to|native share|web share|activity sheet
## skill
| Hand on | Sharing a page, a file or a picture with people and apps | `GlassShareSheet` | `share-sheet` |
## imports
| `GlassShareSheet` | `glass-share-sheet` | `GlassShareSheetTrigger`, `GlassShareSheetContent` (`title`, `url`, `image`, `text`, `files`), `GlassShareSheetRow` (`label`), `GlassShareSheetTarget` (`label`, `src`, `icon`, `color`, `shape`, `href`, `onSelect`), `GlassShareSheetMore`, `GlassShareSheetActions`, `GlassShareSheetAction`, `GlassShareSheetCopy` |
## agents
- `glass-share-sheet.tsx` (hand on): GlassSheet with a head, rows and a GlassItemGroup; no glass of its own. `useChoice` is the one rule for a press: it closes the sheet by its controller, or once the Promise is done. `held` stops a second press at once and `busy` shows it after 200 ms (`PATIENCE`, Copy Button's); `turn` counts how often the sheet was closed, so that an old answer does not close a new one. What is under way lives in `Held`, inside the pane, so that it is new each time. The cross comes last in the page, so that the focus begins on the first target. A row has no `data-drawer-no-drag`: a pull down on it moves the sheet, a pull sideways the row. GlassShareSheetMore asks the browser after the first render, or the server's page would differ.
## index
export { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger, type GlassShareSheetActionProps, type GlassShareSheetActionsProps, type GlassShareSheetContentProps, type GlassShareSheetCopyProps, type GlassShareSheetMoreProps, type GlassShareSheetProps, type GlassShareSheetRowProps, type GlassShareSheetTargetProps, type GlassShareSheetTriggerProps } from './glass-share-sheet'
## shared
`src/components/liquid-glass/glass-copy-button.tsx`: `async function copy(` → `export async function copy(`, with a comment that says what it is for. Copy link copies as Copy Button does (a commit of its own, "Shared:").
## edges
- The value: `open` of a parent that refuses, that answers 80 ms late, that refuses after a Promise; an old answer after the sheet was shut and opened again.
- Data: none, 200 people, 30 rows; other people while one is busy, the busy one taken away; a word of 45 letters, an address of 300, an emoji, Arabic.
- In a form: no press sends it, Enter in a field beside it still does.
- Pointer and finger: a press runs once; a finger draws the row sideways and the sheet stays; a pull down on a row takes the sheet away; one that is off does nothing.
- Keyboard: one stop for a row, arrows (turned round in right to left), Home, End, Enter, Space, Escape; the focus begins on the first target and goes back to the button.
- Open and close: in a Dialog Escape and a press close the sheet alone; `defaultOpen`; from your own code by its controller (Sheet's).
- Where it stands: by machine in nine places; open at 320 × 568 and 700 × 320 with long words.
- Glass and theme: light, dark, phone, no WebGL2 by picture; the red of a failure measured on the glass.
- Print: neither the sheet nor its dim is on the paper, also from a row that prints.
- Motion: Sheet's; reduced motion measured, it stands where it is.
- React and the server: by machine; the server knows nothing of the device's share sheet.
## results
check: PASS. consistent: CONSISTENT. tsc: the known errors only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL), and the open sheet looked at in each. edges: ALL PASS. scenes: ALL PASS; four parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone, a screen reader; a real share sheet of a device (the test stands in for `navigator.share`).
Unsure: a page of another site that `href` opens from a Promise of yours is your code's, and a browser may block it.
