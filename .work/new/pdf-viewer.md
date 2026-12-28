---
slug: pdf-viewer
title: PDF Viewer
name: GlassPdfViewer
file: glass-pdf-viewer.tsx
kind: content
after: map
sdk: Toolbar
---
## decided
A document to read where it is mentioned, without the browser's own frame, which looks different in each, cannot be styled, and on most phones shows nothing at all.

| Piece | Part |
| --- | --- |
| both bars | GlassToolbar with its buttons, its groups and its choice; what has no room folds into its menu |
| scrolling | the browser's own, with GlassScrollBar |
| zooming | the engine's frame and Lightbox's numbers |
| password | GlassPasswordInput, GlassSoftButton |
| waiting, nothing there, not to be opened | GlassSpinner, GlassEmptyState |
| reading the file | pdf.js, brought by the app |
| words over the picture, links, search, which sheets are drawn | written here |

The package: a PDF is a program that draws, with fonts, colour spaces and scripts of its own; nothing in a browser hands its pages to a site, and writing that again is work of years. `pdfjs-dist` is Mozilla's, Apache-2.0, what Firefox itself uses, with releases every few weeks. 136 kB and a worker of 378 kB, both gzipped and only fetched when a document is opened. It is a devDependency of this repo, for the demos, exactly 6.5.438. The component does not import it: it takes `load`. So the kit costs nobody anything who shows no PDF, a server never meets it, and another version or another reader fits. pdf.js's own viewer is not used: it brings its own buttons, styles and words.
Glass: the bar and the search, for they lie over what moves. The sheets are paper, white in the dark too.
Open, and decided: the sheets lie one under the other and scroll, as on every phone; no single sheets to turn, no two side by side, no small pictures of all of them, no filling in of forms and no notes. A print is the app's: `actions` takes it. Ctrl F opens the search of the reader only while the focus is in it.
Phone: a finger scrolls, two fingers zoom, and the page around it does not zoom with them. Reduced motion: at its new place at once. No WebGL2: the kit's plain panes.
## page
```ts
{
    slug: 'pdf-viewer',
    group: 'components',
    title: 'PDF Viewer',
    name: 'GlassPdfViewer',
    description: 'A PDF to read on your page: its sheets go by under a bar of glass that turns pages, zooms and finds. Its words can be selected and its links work.',
    verb: 'Leaf',
    signature: 'The sheets go by under the glass, and grow under the hand where it is.',
    hero: 'glass-pdf-viewer-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A document that is there as a PDF and is to be read here: a guide, a contract, an invoice.',
          'Reading beside something else: a form, a list of chapters, a conversation.',
        ],
        avoid: [
          'Words you have as words: show them as a page. That is easier to read on a phone and for a screen reader.',
          'A file to take away only: a link with File Card is enough.',
          'Pictures to look at closely: use Lightbox.',
        ],
      },
      { type: 'install', item: 'pdf-viewer' },
      {
        type: 'note',
        text: 'It does not read PDFs by itself: your app installs pdf.js for that, with `pnpm add pdfjs-dist@6.5.438`, the version it is tested with, and hands it over in `load`. pdf.js is about 136 kB, and its worker 378 kB, both compressed. They are only fetched when a document is opened. The bars are UI SDK\'s Toolbar, so it needs `@ui-sdk/core` and `@ui-sdk/react` too, which the install command adds.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'open-pdf.ts',
        code: `import type { GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'

export async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}`,
      },
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { openPdf } from './open-pdf'

<GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="The guide" className="h-[36rem]" />`,
      },
      {
        type: 'p',
        text: 'The worker is a file of your own site: the line with `workerSrc` puts it there, in Vite, Next.js and most others, and nothing is fetched from another server.',
      },
      {
        type: 'p',
        text: 'It has the width of its place, and a height of 32rem until you give it one. Only the sheets in sight and the next ones are drawn, so a long document costs no more than a short one.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-pdf-viewer-actions', title: 'With a download' },
      {
        type: 'p',
        text: '`actions` are more of Toolbar\'s parts, after its own. What has no room in the bar is in the menu of its dots.',
      },
      { type: 'demo', id: 'glass-pdf-viewer-contents', title: 'Beside its chapters' },
      {
        type: 'p',
        text: 'One number for both. `onPageChange` runs as another sheet comes to be read, by scrolling too, and a new `page` is gone to.',
      },
      h('Passwords, and files from elsewhere'),
      {
        type: 'p',
        text: 'A document with a password asks for it, and `load` runs again with what was written. `src` is whatever your `load` takes: an address, or a file that was just chosen. Another `src` is another document, and `null` is none yet. `load` is also given a `signal`, which is aborted when nobody waits for the document any more.',
      },
      {
        type: 'code',
        title: 'app.tsx',
        code: `<GlassPdfViewer
  src={file}
  load={async ({ src, password }) => {
    const pdf = await import('pdfjs-dist')
    pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
    return pdf.getDocument({ data: await src.arrayBuffer(), password }).promise
  }}
/>`,
      },
      {
        type: 'note',
        text: 'A PDF from another address is fetched by the reader\'s browser, so that server has to allow your site (CORS). For fonts that are not in the file, and for Chinese, Japanese and Korean, give pdf.js its `standardFontDataUrl` and `cMapUrl`, copied from the package to your own site.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'src', type: 'S | null', description: 'The document: its address, or whatever your `load` takes.' },
          { name: 'load', type: '(request) => Promise<GlassPdfDocument>', description: 'Opens it with pdf.js. Gets `src`, the `password` that was written, and a `signal`.' },
          { name: 'page', type: 'number', description: 'The sheet that is read, from 1. `defaultPage` to begin with, `onPageChange` to know.' },
          { name: 'zoom', type: '\'width\' | \'page\' | number', default: '\'width\'', description: 'As wide as there is room, a whole sheet, or a number: 1 is its size on paper. The first two go by the sheet that is read when they are chosen. `defaultZoom` to begin with, `onZoomChange` to know.' },
          { name: 'minZoom, maxZoom', type: 'number', default: '0.25, 5', description: 'How far out and how near it goes.' },
          { name: 'controls', type: 'boolean', default: 'true', description: 'The bar over the sheets.' },
          { name: 'actions', type: 'ReactNode', description: 'More of Toolbar\'s parts in that bar.' },
          { name: 'onLoad', type: '(document) => void', description: 'Runs once it is open, with pdf.js\'s document: its number of pages, its title, its outline.' },
          { name: 'onError', type: '(error) => void', description: 'Runs when it cannot be opened. The reader says so and offers another try.' },
          { name: 'labels', type: 'GlassPdfViewerLabels', description: 'Its words, all of them.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of numbers.' },
          { name: 'aria-label', type: 'string', default: '\'Document\'', description: 'What it is, for a screen reader.' },
          { name: 'className', type: 'string', description: 'On the whole: its width, its height (`h-[32rem]` by default) and its corners.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The words of a sheet are there as words, over its picture: a screen reader reads them, and they can be selected and copied. A scan is only a picture: it has none.',
          'The reader is one stop for Tab, and the browser\'s own keys scroll it. In it `+` and `-` zoom, `0` fits the width.',
          'Ctrl F or Cmd F in the reader opens its own search, for the browser\'s finds only sheets that are drawn. Enter goes to the next match, Shift Enter to the one before, Escape closes it. Capitals and accents make no difference.',
          'Links in the document are links: one inside it goes to its sheet, one that leads away opens a new tab.',
          'With reduced motion it is at its new place at once. Without WebGL2 the bars are plain frosted ones.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'pdf-viewer', title: 'GlassPdfViewer', description: 'Leaf: a PDF to read on the page, its sheets under a bar of glass that turns pages, zooms and finds, with words to select and links that work. Your app installs pdfjs-dist and hands it over in `load`. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-pdf-viewer.tsx')], dependencies: ['@ui-sdk/core', '@ui-sdk/react'] },
```
## change
```ts
{ kind: 'new', page: 'pdf-viewer', text: 'PDF Viewer: a document to read on the page, under a bar of glass that turns pages, zooms and finds. Your app installs pdf.js for it.' },
```
## task
Show the contract as a PDF beside the form, with a download in its bar.
## also
pdf|document viewer|document reader|pdf reader|pdf.js|preview|contract|invoice
## skill
| Leaf | a PDF to read on the page | `GlassPdfViewer` | `pdf-viewer` |
## imports
| `GlassPdfViewer` | `glass-pdf-viewer` | `src`, `load`, `page`, `zoom`, `minZoom`, `maxZoom`, `controls`, `actions`, `onLoad`, `onError`, `labels`, `locale` |
## agents
- `glass-pdf-viewer.tsx` (leaf): never imports pdf.js; the app hands its document over in `load`, and `GlassPdfDocument` is as much of its shape as is used. The zoom while it moves is one CSS variable (`--glass-pdf-zoom`) on the scrolling box: sheets, words, marks and links grow by it without React, and only at rest (`scale`) are the canvases drawn anew, each put in the place of the one before. Near sheets alone have a canvas, and it is made 0 px wide before it is let go, for Safari keeps its memory. Until a sheet has been seen it has the first one's size; `sized` keeps what is read in its place when it turns out otherwise. Nothing in it is a `<form>`. Links other than http, https, mailto and tel are left out: a PDF may say `javascript:`.
## index
export { GlassPdfViewer, type GlassPdfDocument, type GlassPdfPage, type GlassPdfRequest, type GlassPdfViewerLabels, type GlassPdfViewerProps, type GlassPdfZoom } from './glass-pdf-viewer'
## shared
- `package.json`, `pnpm-lock.yaml`: `pdfjs-dist` as a devDependency, exactly 6.5.438, for the demos (Apache-2.0).
- `public/guide.pdf` (80 kB, six pages, made here): what the demos show. Nothing fetches it but them.
- `.work/tools/lib.cjs`, `scenes.cjs`: their pages have the site's `public` folder; and the test server knows the types of `.mjs` (a worker with another type is refused) and `.pdf`.
- `.work/tools/shoot.cjs`: words that are written clear on purpose have no contrast to measure: here they lie over a picture of themselves.
## edges
- The value: `page` and `zoom` of the parent's, changed from outside and by hand; a zoom that is refused goes back; a sheet number too large, no number, in other digits: tested. A `page` that is refused is not fought: the reader has scrolled there.
- Data: none, one sheet, a thousand (four drawn at most), sheets of another size met while scrolling up (nothing jumps), Arabic, very long words, a file that is not there, one that never comes, one that comes at the third try, a password, a wrong one, another file while one is open (the first is closed): tested.
- In a form: nothing in it is a form or sends one: tested.
- Pointer and finger: Ctrl and wheel with the place under the pointer kept, pinch, the page itself not zoomed; links inside and away; a link that would run a script is left out: tested. A pen, a trackpad in Safari: not tried.
- Keyboard and screen reader: Home, `+`, `-`, `0`, Ctrl F, Enter, Shift Enter, Escape; the words lie on their ink from end to end, are read and can be selected; every link has a name; matches are said.
- Open and close: the search; in a dialog Escape closes the search alone.
- Where it stands: `edges.cjs`, all nine places; both bars whole at 320 px, also right to left.
- Glass and theme: light, dark, no WebGL2, forced colours: pictures. Paper is white in the dark too.
- Motion: with reduced motion the next sheet is there at once.
- React and the server: `edges.cjs`; a `load` made anew at every render loads nothing anew; taken away, it closes its file; sheets passed by quickly are not drawn to their end.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for the three demos, pictures looked at; the search, the password, a file that does not open and the menu of zooms looked at as well.
Tried on the built site too, joined with `join.cjs` in a tree of its own: `pnpm build` ends OK; the page fetches pdf.js (136 kB gzipped), its worker (378 kB) and the document from the site itself, and another page (Gauge) fetches none of the three.
Fourteen breaks put in on purpose: nine made a line fail at once; for the other five the tests were made stricter (words as wide as the paper's, accents in the middle, sheets far away let go of, nothing told of the sheets on the way, the focus after a wrong password).
Its search reads the document from the first sheet on: in one of a thousand the matches come in as they are found.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a trackpad, a real screen reader, a document of many hundred megabytes, Chinese, Japanese and Korean without their fonts.
The password was tried with a stand-in in `pdf-viewer.cjs`, and once by hand with a really locked copy of the guide: asked for, refused, opened.
After judge-4 and the hunter: a sheet far wider than the others, a whole page and a fitted width on a later sheet, words of a font that is not in the file, a tab that is hidden and shown again, another width of the reader (judge-3; 7 lines fail on f750266c). The lines before that fail on 1375e474 (14 of them) and pass now. While the sheet that is read is not the one that was fitted, the bar says its percentage, so that it can be fitted too.
After judge-4's second look and the hunter's: a sheet and a zoom asked for in one go, one while the other is on its way, a hand that scrolls meanwhile, sheets of four sizes met for the first time. 13 of these lines fail on e3b83043 and pass now.
After judge-3's fifth look: another document, with its page and zoom, while the one before was still on its way: 2 lines fail on e17deab5 and pass now.
