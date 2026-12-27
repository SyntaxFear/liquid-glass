---
slug: quick-look
title: Quick Look
name: GlassQuickLook
file: glass-quick-look.tsx
kind: overlays
after: lightbox
sdk: Dialog
---
## decided
A file is looked at without being opened, whatever kind it is. Lightbox is for pictures alone, which fly and zoom; Attachment and File Upload only list files; Dialog is an empty pane.

| Piece | Part |
| --- | --- |
| the pane, the dim, its way in and out | GlassDialog, whole |
| the file on the page | GlassFileThumb and GlassFileName, or a GlassItem of yours |
| a picture, a video, a sound | GlassImage, GlassVideoPlayer, GlassAudioPlayer |
| code | GlassCodeBlock, `bare` |
| what cannot be shown | GlassEmptyState `sm` with the mark of the file, and a download |
| the arrows | GlassSoftButton `lg`, `bare`; the cross is the same look on UI SDK's close |

Left open and decided: `files` is a list and not found on the page, as Lightbox does, since one may look on past what the page shows. A File of the browser's goes in as it is. The pane does not change its size from file to file, so the arrows stay under the pointer. It does not fly out of its file: it comes as every Dialog does. No swipe: under a finger a text, a film and a map of yours have drags of their own. Its tint is 85%, heavier than Dialog's 60%, since one reads on it. Word and spreadsheet files have no view, rather than one that is wrong; `content` is for yours.
## page
```ts
{
    slug: 'quick-look',
    group: 'components',
    title: 'Quick Look',
    name: 'GlassQuickLook',
    description: 'A look at a file without opening it: pictures, video, sound, PDF, text and code on a pane over the page, and the next one a press away.',
    verb: 'Glance',
    signature: 'The space bar on a file, and there it is.',
    hero: 'glass-quick-look-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A list or a grid of files of many kinds.',
          'Files somebody has just chosen, before they are sent.',
          'Going through what came with a message.',
        ],
        avoid: [
          'Pictures alone: use Lightbox, which zooms.',
          'A document that is read or changed for long: give it a page.',
          'A single video or sound on a page: use Video Player or Audio Player.',
        ],
      },
      { type: 'install', item: 'quick-look' },
      {
        type: 'note',
        text: 'It stands on Dialog, whose behaviour (the top layer, the inert page, the focus, Escape and the ARIA) is UI SDK\'s, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'

const files = [
  { src: '/files/harbour.jpg', name: 'Harbour.jpg', size: 2_480_000, thumbnail: '/files/harbour-128.jpg' },
  { src: '/files/contract.pdf', name: 'Contract.pdf', size: 312_000 },
  { src: '/files/costs.csv', name: 'Costs.csv', size: 1_240 },
]

<GlassQuickLook files={files}>
  {files.map((file, i) => (
    <GlassQuickLookItem key={file.name} index={i} />
  ))}
</GlassQuickLook>`,
      },
      {
        type: 'p',
        text: 'A file is `{ name, size, src }`, or a `File` from an input as it is. What is shown goes by the ending of its name. Pictures, video, sound, PDF, plain text, CSV, Markdown and code have a view; for the rest it says so and offers the download. Nothing is fetched before it is looked at, of a text only the first 100 kB are read, and a page of HTML is shown as its text and never run.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-quick-look-list', title: 'In a list, with a view of your own' },
      {
        type: 'p',
        text: 'In a GlassItem with `asChild` the item is the row. `content` on a file stands in for its view, and `actions` is given the file that is looked at. A file that is taken out of `files` meanwhile leaves its place to the next one, and with the last one it closes.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'files', type: '(File | GlassQuickLookFile)[]', description: 'The files, in the order they are looked through.' },
          { name: 'index / defaultIndex / onIndexChange', type: 'number / number / (index: number) => void', description: 'Which one is shown, from 0: yours to keep, where it begins, and what runs as another is gone to.' },
          { name: 'onOpenChange / defaultOpen / open', type: '(open: boolean, details) => void / boolean / boolean', description: 'As on Dialog.' },
          { name: 'controller', type: 'DialogController', description: 'From `createDialogController()`, in the same file: opens it from anywhere.' },
          { name: 'actions', type: 'ReactNode | (file, index) => ReactNode', description: 'Beside the arrows: GlassSoftButtons of size `lg`, `bare`.' },
          { name: 'labels', type: 'Partial<GlassQuickLookLabels>', description: 'Its words: `close`, `previous`, `next`, `count`, `loading`, `unknown`, `error`, `download`, `cut`.' },
          { name: 'locale', type: 'string', description: 'The language the sizes and the times are written in. Without it, the page\'s.' },
          { name: 'dim / tint / blur', type: 'number / number / number', default: '0.3 / 0.85 / 10.25', description: 'The page behind it and the pane\'s glass, as on Dialog.' },
          { name: 'className', type: 'string', description: 'On the pane: its width and its height, 52rem by 44rem of itself. It is never larger than the window.' },
          { name: 'GlassQuickLookFile name', type: 'string', description: 'With its ending: what it is goes by that.' },
          { name: 'GlassQuickLookFile src', type: 'string | Blob', description: 'Where it is: an address, or the File itself. Leave it out only while it is still to come: it waits for it. Where there will be none, give `src: \'\'`, or a `content` of yours.' },
          { name: 'GlassQuickLookFile size / type', type: 'number / string', description: 'Its bytes, and its type where the name has no ending.' },
          { name: 'GlassQuickLookFile thumbnail', type: 'string', description: 'A small picture of it for the page, and the still of a video.' },
          { name: 'GlassQuickLookFile description', type: 'ReactNode', description: 'The line under its name. Without it, its kind and its size.' },
          { name: 'GlassQuickLookFile content', type: 'ReactNode', description: 'A view of your own, in place of the one it would have.' },
          { name: 'GlassQuickLookItem index', type: 'number', description: 'Which of the files it is, from 0.' },
          { name: 'GlassQuickLookItem children / asChild', type: 'ReactNode / boolean', description: 'What stands there in place of its mark and its name, or a button of your own that opens it.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A `dialog` named by the file: the page behind is inert, and the focus goes to the file that was looked at last.',
          'The space bar or Enter opens a file; the space bar and Escape close it. The left and right arrows go through the files, turned round where the page runs from right to left; in a field, a player or a long line of code they do what they do there.',
          'Which file is gone to is said aloud, with its place among them.',
          'A PDF is the browser\'s own viewer in a frame: once the focus is in it the keys are the viewer\'s, and Tab leads out again. Where a browser has none, the download is offered.',
          'With reduced motion it fades. Without WebGL2 it is a plain frosted pane.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'quick-look',
    title: 'GlassQuickLook',
    description: 'Glance: a look at a file without opening it. Pictures, video, sound, PDF, text and code on a pane over the page, with the arrow keys to the next one. Takes Files of the browser\'s as they are. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-quick-look.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'quick-look', text: 'Quick Look: a look at a file without opening it, whatever kind it is, and the next one a press away.' },
```
## task
Show the files that came with a message in a grid, and let people look at each one without downloading it.
## also
file preview|preview|file viewer|document preview|attachment preview|space bar preview|pdf preview
## skill
| Glance | Looking at a file of any kind without opening it | `GlassQuickLook` | `quick-look` |
## imports
| `GlassQuickLook` | `glass-quick-look` | `GlassQuickLookItem` (`index`, `asChild`), and on the root `files` (`name`, `src`, `size`, `thumbnail`, `content`), `actions` |
## agents
- `glass-quick-look.tsx` (glance): a GlassDialog whose stage is chosen by `viewOf`, from glass-file's `fileKind`. An address goes through `safe` before it is an `src` or an `href` (no `javascript:`), and a File shown as a PDF is given out again as `application/pdf`: one that is HTML would run as the page's own. `kept` remembers the file and not only its number, so that it stays while others come and go. The space bar closes only from the pane itself, on a button it is the button's. A text is read by its bytes, and the line is given up after `READS`.
## index
export { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile, type GlassQuickLookItemProps, type GlassQuickLookLabels, type GlassQuickLookProps } from './glass-quick-look'
## shared
Nothing.
## edges
- The value: an `index` of a parent that refuses; `open` of one that refuses, that answers 80 ms late.
- Data: none, one, 200; one put before it, the shown one taken out, all taken out, all made anew; a name of 170 letters, one word, Arabic, an emoji; 0 bytes; no address.
- What comes from outside: 404, bytes that are no text, a broken picture, 500 kB of text (the beginning, cut in the middle of a letter), UTF-16, windows-1252, HTML, `javascript:` addresses, HTML that calls itself a PDF.
- In a form: no press sends it.
- Pointer and finger: the arrows, the cross, a press beside it, a tap; buttons of 40 px.
- Keyboard: the space bar, Enter, Escape, the arrows (turned round in right to left), a second key held, the focus in what goes away; a field, a popover and a long line in it keep theirs.
- Open and close: in a Dialog it closes alone; `defaultOpen`; the focus goes to the file it was gone to.
- Where it stands: by machine in nine places; open at 320 × 568 and 700 × 320, where what is said scrolls.
- Glass and theme: light, dark, phone, no WebGL2 by picture.
- A ref of yours on an item and on your button; Arabic and English in one text; letters of 200%, two actions at 320 px; a sound, a film and a picture that are not read, each with its download; its address changing as another is put before it.
- Motion: Dialog's; reduced motion measured.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the known errors only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL), and each view looked at open. edges: ALL PASS. scenes: ALL PASS; three parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone, a screen reader; a real PDF in the browser's viewer (the test browser has none, so its frame is tested and not its pages); a film that plays in it (Video Player's own tests do that).
Unsure: in Safari on a phone a PDF in a frame shows its first page only.
