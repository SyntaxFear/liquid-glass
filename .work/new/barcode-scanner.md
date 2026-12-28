---
slug: barcode-scanner
title: Barcode Scanner
name: GlassBarcodeScanner
file: glass-barcode-scanner.tsx
kind: forms
after: file-upload
sdk: Input Group
---
## decided
The kit imports no package for it. The browser's own `BarcodeDetector` reads where there is one, and one of the app's where there is none; the page names `barcode-detector`, which has the same `detect`.

| Piece | Part |
| --- | --- |
| the picture | the video player's box: 32 px corners, black a px in |
| the pill and its buttons | the video player's pill: `GlassLayer` in clear glass, `GlassSoftButton` |
| before it begins, and what went wrong | `GlassEmptyState` in `sm`, as the video player's own error |
| waiting | `GlassSpinner` |
| typing the code | `GlassInputGroup` |
| the frame | its own: four corners |

- The camera is asked for at a press, as Voice Input does with the microphone, and the reader is looked for first: without one nobody is asked.
- It ends with the first code. `continuous` goes on, and there the same code counts again only after a second and a half out of sight.
- Of more than one code it takes the one nearest the middle, and none that the cut of the picture hides.
- The field for typing always stands there: no camera, no light, a torn label and a keyboard user all have the same way.
- A picture of oneself is a mirror; a camera that does not say where it looks is taken for one over a screen.
- The demos draw their picture, say so, and ask for no camera. The tests have a camera that is a canvas.
## page
```ts
{
    slug: 'barcode-scanner',
    group: 'components',
    title: 'Barcode Scanner',
    name: 'GlassBarcodeScanner',
    description: 'Reads a QR code or a barcode with the camera. The frame goes to the code it has found, and where there is no camera the code is typed.',
    verb: 'Capture',
    signature: 'The four corners of the frame wait in the middle, and spring to the code as it is found.',
    hero: 'glass-barcode-scanner-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A number that is printed on something: a ticket, a parcel, a device, a product.',
          'Many things one after the other: stock, a till, guests at a door (`continuous`).',
          'A long code that nobody wants to type.',
        ],
        avoid: [
          'Showing a code for somebody else to scan: use QR Code.',
          'A number people know by heart: use Input or Masked Input.',
          'Taking a photograph to keep: it reads and keeps nothing.',
        ],
      },
      { type: 'install', item: 'barcode-scanner' },
      {
        type: 'note',
        text: 'The field and its button are UI SDK\'s, so Barcode Scanner needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. The camera needs a page with https, or `localhost`.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'

<GlassBarcodeScanner onScan={({ value, format }) => find(value)} />

// One after the other, and only the codes of products.
<GlassBarcodeScanner continuous formats={['ean_13', 'ean_8']} onScan={({ value }) => add(value)} />`,
      },
      {
        type: 'p',
        text: 'The browser asks for the camera when Start is pressed, and never before. With the first code the camera goes off and the picture stays, with the frame on what was read. The picture stays on the device: it is not kept and not sent.',
      },
      h('A reader for every browser'),
      {
        type: 'p',
        text: 'Some browsers can read codes by themselves, Chrome on Android and on a Mac among them; Safari, Firefox and Chrome on Windows cannot. For these, give it a `detector`. The package `barcode-detector` (MIT, tried with 3.2.6) has the same interface. It is not a part of the kit: add it to your app. Written as a function, it is loaded only when somebody presses Start.',
      },
      {
        type: 'code',
        title: 'scanner.tsx',
        code: `async function reader() {
  const { BarcodeDetector, prepareZXingModule } = await import('barcode-detector/ponyfill')
  // Its reader is a file of about 1 MB. Without this line it comes from a public server:
  // copy zxing_reader.wasm out of the package zxing-wasm and serve it yourself.
  prepareZXingModule({ overrides: { locateFile: (file: string) => '/' + file } })
  return new BarcodeDetector({ formats: ['qr_code', 'ean_13'] })
}

<GlassBarcodeScanner detector={reader} onScan={({ value }) => find(value)} />`,
      },
      {
        type: 'p',
        text: 'Without any reader it asks for no camera. It says that this browser cannot read codes, and the field under it takes the code from the keyboard.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-barcode-scanner-list', title: 'One after the other' },
      {
        type: 'p',
        text: 'With `continuous` the camera stays on until it is stopped. A code that stays in the picture counts once; taken away for a moment and shown again, it counts again. The pictures on this page are drawn: they come from a `stream` of the page, and your camera stays off.',
      },
      { type: 'demo', id: 'glass-barcode-scanner-field', title: 'From a field' },
      {
        type: 'p',
        text: 'In a dialog it can be on from the start, with `defaultActive`: the press that opened the dialog was the question. Closed, or taken off the page, it lets go of the camera. `manual={false}` leaves its own field out where there is one already.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'onScan', type: '({ value, format, typed }) => void', description: 'Runs with each code. `format` is the web\'s name of its kind, as `qr_code` or `ean_13`; a typed one is `unknown` and has `typed`.' },
          { name: 'active / defaultActive / onActiveChange', type: 'boolean', default: 'false', description: 'Whether the camera is on. On from the start, the browser asks as the page opens.' },
          { name: 'continuous', type: 'boolean', default: 'false', description: 'It goes on after a code. The same one counts again once it has been away for a second and a half.' },
          { name: 'formats', type: 'string[]', default: 'all it knows', description: 'The kinds the browser\'s own reader looks for. Fewer are quicker. A `detector` of yours has its own.' },
          { name: 'detector', type: '{ detect } | () => Promise<{ detect }>', default: 'the browser\'s', description: 'What reads the codes: anything with the `detect` of the web\'s `BarcodeDetector`, or a function that gets it once it is needed.' },
          { name: 'facing', type: "'environment' | 'user'", default: "'environment'", description: 'Which camera first: at the back or at the front. With more than one there is a button to change.' },
          { name: 'constraints', type: 'MediaTrackConstraints', description: 'What else to ask of the camera.' },
          { name: 'stream', type: 'MediaStream', description: 'A picture of yours in place of the camera. It is not stopped for you.' },
          { name: 'manual', type: 'boolean', default: 'true', description: 'A field under the picture to type the code.' },
          { name: 'onProblem', type: "(problem: 'denied' | 'missing' | 'unsupported') => void", description: 'Runs when it cannot scan: no access, no camera, no reader. It says so itself, too.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'The camera is off and nothing can be pressed.' },
          { name: 'labels', type: 'Partial<GlassBarcodeScannerLabels>', description: 'Its own words in your language: `scanner`, `title`, `about`, `start`, `starting`, `hint`, `read`, `again`, `stop`, `light`, `other`, `type`, `use`, `retry`, `instead`, `denied`, `missing`, `unsupported`.' },
          { name: 'className', type: 'string', description: 'On all of it: its width (as wide as its place) and its height (`h-*`; the picture is 4 to 3 without one).' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'What was read is said, and so is every problem. The frame is not the only sign: the code stands in words under it.',
          'Who cannot aim a camera types the code: the field is always there, and Enter uses it without sending the form around it.',
          'The focus stays: the button that starts hands it to the one that stops, and that one becomes Scan again.',
          'With reduced motion the frame is on the code at once.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'barcode-scanner', title: 'GlassBarcodeScanner', description: 'Capture: a camera that reads QR codes and barcodes, with a field to type them.', entries: [liquid('glass-barcode-scanner.tsx')], dependencies: ['@ui-sdk/core', '@ui-sdk/react'] },
```
## change
```ts
{ kind: 'new', page: 'barcode-scanner', text: 'Barcode Scanner: reads QR codes and barcodes with the camera, one or many. The frame goes to the code it finds; without a camera the code is typed.' },
```
## task
Let the people at the door scan the guests' tickets one after the other, and count who has come.
## also
qr scanner|qr reader|barcode reader|scan|camera|ean|upc|ticket scanner|code reader
## skill
| Capture | A code that is printed on something | `GlassBarcodeScanner` | `barcode-scanner` |
## imports
| `GlassBarcodeScanner` | `glass-barcode-scanner` | `onScan`, `continuous`, `formats`, `detector`, `active` / `defaultActive` / `onActiveChange`, `stream`, `manual` |
## agents
- `glass-barcode-scanner.tsx` (capture): the video player's box and pill around a camera. It imports no reader: `detector` has the web's `detect`, and without one the browser's own is asked for its kinds first, for on some systems it is there and knows none. One effect holds the camera from the press to the last code, and `off` in it is the only way out: whatever comes late (a camera that was allowed after Stop, a reader that answers after the page has gone) must find `over` set and let go. What is new with a render (`onScan`, `detector`, `formats`) is read from `latest`, so that a function written in a render does not begin the camera anew. The frame's place is CSS (`cqw`, `cqh`), the same sum as `object-fit: cover`. Never open a real camera in a demo or a test: `stream` is there for that.
## index
export { GlassBarcodeScanner, type GlassBarcode, type GlassBarcodeDetector, type GlassBarcodeScannerLabels, type GlassBarcodeScannerProblem, type GlassBarcodeScannerProps } from './glass-barcode-scanner'
## shared
Nothing.
## edges
- The value: told once a code; held, moved, two at once that change places, away and back, one without words, one out of sight; typed with room around it, typed while the camera looks.
- The camera: refused, none, in use elsewhere, no https, pulled out in the middle, stopped while the browser still asks, a light that does not go on, another camera, one that looks at you.
- The reader: none, one that knows no kinds, one that only fails, one that is fetched, the browser's own with its kinds.
- `active` of yours, on and off; a stream of yours, which is not stopped.
- In a form: Enter in its field does not send, off with its fieldset, `disabled` in the middle.
- Keyboard and focus: start, stop, again, each with the focus on what comes next.
- Open and close: in a dialog, on from the start; closed by Escape and by a code, the camera is off.
- Where it stands, long German words, right to left, glass and theme, React and the server: by machine; light, dark, phone and no WebGL2 looked at.
- Motion: the frame, which reduced motion puts there at once.
## results
- `scenes.cjs main barcode-scanner`: ALL PASS. `edges.cjs main barcode-scanner`: ALL PASS. `shoot.cjs` with the three demos: ALL PASS, 12 of 12, looked at; the demos played through to the end as well.
- With a real reader: `barcode-detector` 3.2.6 with its own file, a QR code of the kit's drawn askew into a stream of 1280 × 720: read. (In a folder of its own; the repository has no such package.)
- `check.cjs`: CHECK PASS. `consistent.cjs main barcode`: CONSISTENT. `hooks.sh main`: HOOKS PASS. `tsc`: the 2 known errors only.
- The test itself: twelve faults put in on purpose, eleven found. The twelfth, a first wait before anything is asked, changes nothing to be seen: the wait for the reader does the same.
- Repaired after the first judging (90): a chosen camera that had gone was asked for again for good, and the glass of the pill kept the picture it came with.
- An `onScan` that fails does not end the looking (judge-1's B).
- Not tried here: a real camera, its light, Safari, Firefox, a phone, a screen reader.
