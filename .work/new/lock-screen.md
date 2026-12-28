---
slug: lock-screen
title: Lock Screen
name: GlassLockScreen
file: glass-lock-screen.tsx
kind: overlays
after: lightbox
sdk: Dialog, Slider, OTP Input
---
## decided
It puts a page away behind the time and is slid open. A look and a gesture, and it says so in the file, on the page and in the note at its top: what it covers is still in the page.

| Piece | Part |
| --- | --- |
| the top layer, the page held behind it, the focus | UI SDK's Dialog, `dismissible={false}` |
| the slide, its keys, its ARIA | GlassSlideToConfirm `lg`, with no fill |
| the code | GlassOtpInput, masked |
| Cancel | GlassSoftButton `lg` |
| what has come in | yours: GlassItemGroup, Card |
| much of it | scrolls, with GlassScrollBar |

Left open and decided: Escape does not open it, since that would be a slide nobody made; in the code it goes back to the slide. A code is right only where `check` says `true`: a check that throws, fails, or says anything else has not said yes. An answer to a code that was cancelled opens nothing. Without a wallpaper the page lies behind it, dark and far out of focus, so that no word is read. It is dark on a light page too: its words are white, as on a phone. The time is the visitor's, so it comes with the browser and not from the server, and `am` or `pm` is heard but not shown. In a narrow place the two buttons stand over the slide, so that its words have their room. `inline` in a form makes UI SDK warn that a dialog lies in a form: a lock belongs round the form, not in it.
## page
```ts
{
    slug: 'lock-screen',
    group: 'components',
    title: 'Lock Screen',
    name: 'GlassLockScreen',
    description: 'Puts a page away behind the time and the date, until somebody slides it open. With a code after the slide, if you ask for one.',
    verb: 'Unlock',
    signature: 'The time in large over a picture, and a slide that opens what lies behind.',
    hero: 'glass-lock-screen-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A page left open on a desk, a wall or a counter, put away after a while.',
          'Showing a phone and its app on a page of yours.',
          'A pause between two people at one device, with what has come in meanwhile.',
        ],
        avoid: [
          'Keeping something secret: it only covers the page. Sign the visitor out, and ask for a password on your server.',
          'Signing in: use a form with Input and OTP Input.',
          'Confirming one weighty act: use Slide to Confirm.',
        ],
      },
      { type: 'install', item: 'lock-screen' },
      {
        type: 'note',
        text: 'It is a look and a gesture, and no protection by itself. What it covers is still in the page, and whoever opens the browser\'s tools can read it, take the cover away, or load the page again. Where that matters, sign the visitor out on your server and take what is private off the page as you lock it.',
      },
      {
        type: 'note',
        text: 'Its top layer, the inert page and the focus are UI SDK\'s Dialog, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'

const [locked, setLocked] = useState(false)

<GlassLockScreen locked={locked} onLockedChange={setLocked} wallpaper="/bay.jpg">
  <GlassItemGroup>
    <GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" />
  </GlassItemGroup>
</GlassLockScreen>`,
      },
      { type: 'p', text: 'Put it anywhere in your page: it covers the whole window. You lock it, with a button or after a time of your own. The children stand over the slide and say what has come in meanwhile.' },
      h('With a code'),
      { type: 'demo', id: 'glass-lock-screen-code' },
      { type: 'p', text: '`check` is given the code after the slide and says whether it is right: `true`, or a Promise of it. Anything else shakes the cells, also a check that fails, and one tries again. Ask your server, count the tries there, and never write the code itself into the page. Escape or Cancel goes back to the time.' },
      h('In a box'),
      { type: 'p', text: 'With `inline` it fills the positioned box around it (`relative`, with a height) and takes its corners. What else is in that box cannot be reached until it is open; the rest of the page can.' },
      h('What lies behind'),
      { type: 'p', text: '`wallpaper` is the address of a picture, or an element that fills the place, a film for example. Its words are white, so the picture is darkened: `dim` says how much. Without a wallpaper it is the page itself, dark and far out of focus.' },
      h('Props'),
      {
        type: 'props',
        rows: [
          { name: 'locked', type: 'boolean', description: 'Whether it is locked, where that is yours to keep.' },
          { name: 'defaultLocked', type: 'boolean', default: 'true', description: 'Whether it is locked at first, where it is left to it.' },
          { name: 'onLockedChange', type: '(locked: boolean) => void', description: 'Runs with `false` as it is opened. Keep `locked` as it is, and the slide goes back.' },
          { name: 'check', type: '(code: string) => boolean | PromiseLike<boolean>', description: 'Asks for a code after the slide and says whether it is right.' },
          { name: 'codeLength', type: 'number', default: '4', description: 'How many digits it has, 4 to 8.' },
          { name: 'wallpaper', type: 'ReactNode', description: 'The address of a picture, or an element that fills the place. Default: the page itself, out of focus.' },
          { name: 'dim', type: 'number', default: '0.5', description: 'How dark the wallpaper goes, 0 to 1. One that is nearly white needs 0.6.' },
          { name: 'inline', type: 'boolean', default: 'false', description: 'In the positioned box around it, and not over the whole window.' },
          { name: 'children', type: 'ReactNode', description: 'Over the slide: what has come in. Where there is much of it, it scrolls.' },
          { name: 'start / end', type: 'ReactNode', description: 'A round button on either side of the slide; in a narrow place, over it. A GlassButton of size `lg` with `w-12 px-0!`.' },
          { name: 'time', type: 'Date', description: 'Another time than now.' },
          { name: 'timeZone', type: 'string', description: 'Where it is that time, such as `Asia/Tbilisi`. Default: the visitor\'s own.' },
          { name: 'hour12', type: 'boolean', description: '12 hours or 24. Default: as the language has it.' },
          { name: 'locale', type: 'string', description: 'The language of the time and the date. Default: the page\'s.' },
          { name: 'labels', type: 'Partial<GlassLockScreenLabels>', description: 'Its words: `locked`, `slide`, `code`, `checking`, `wrong`, `cancel`.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A `dialog` called Locked, with the page behind it inert. As it opens, the focus goes back to where it was. With `inline` it takes the focus only from what it covers, and gives it back.',
          'The slide is a `slider`: End opens it, and so do Space or Enter, held. Escape does not.',
          'The code is a field of digits, which are not shown. That it is being checked, or was not right, is said aloud.',
          'With reduced motion it fades. Without WebGL2 its glass is plain and frosted.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'lock-screen',
    title: 'GlassLockScreen',
    description: 'Unlock: a page put away behind the time and the date until somebody slides it open, with a code if you ask for one. A look and a gesture, no protection by itself. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-lock-screen.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'lock-screen', text: 'Lock Screen: a page put away behind the time, slid open again, with a code if you ask for one.' },
```
## task
Put the page away behind the time when I press Lock, and let me slide it open again with a four digit code.
## also
lockscreen|lock|unlock|slide to unlock|passcode|pin code|idle screen|screen saver|screensaver
## skill
| Unlock | A page put away behind the time, slid open again (a look, no protection) | `GlassLockScreen` | `lock-screen` |
## imports
| `GlassLockScreen` | `glass-lock-screen` | `locked`, `onLockedChange`, `wallpaper`, `check`, `inline`, `children` |
## agents
- `glass-lock-screen.tsx` (unlock): UI SDK's Dialog, not dismissible, with GlassSlideToConfirm and, given `check`, GlassOtpInput. It protects nothing: say so to whoever asks for it, and sign out on the server. `inline` holds its neighbours in the box with `inert` (`useCovers`) and lets go of those alone that it held. Each time it is locked its inside is new (`round`). The time is asked in the browser only (`useMinute`), since a server's clock is not the visitor's. `READ` and `BED` make the slide's words readable on a picture.
## index
export { GlassLockScreen, type GlassLockScreenLabels, type GlassLockScreenProps } from './glass-lock-screen'
## shared
Nothing.
## edges
- The value: left alone; a parent that keeps it locked, that answers 1.5 s late; locked again while it still fades.
- The code: one that throws, that fails, that says "yes" and not `true`; an answer after Cancel; digits and Enter while it is checked; after a wrong one a press on any cell, or Tab and back, and the next is asked for whole; 8 digits at 320 px.
- In a form: no key and no press sends it.
- Pointer and finger: let go too early, drawn to the end, with a mouse, on a phone's width, on a page from right to left.
- Keyboard: Tab does not reach the page behind; Escape opens nothing, and goes back from the code; the focus goes to the slide, and after to where it was.
- The focus: with `inline`, locked by a key from inside the box (the slide has it, then what had it), come locked (the first thing in the box has it), and one outside the box (it stays).
- A right code while the parent keeps it locked: the field can be written in again.
- What is drawn under a message, with glass, on a light page and a dark one, measured.
- Open and close: over an open Dialog; in a box in a Dialog; what comes into the box later is held too.
- The time: a zone, a language, the page's own language, Arabic, a time that is none, the change of the minute.
- Where it stands: by machine in nine places; everything inside at 320 × 568, 700 × 320 and with letters of 200%; twelve messages; a long word in the slide with a button on either side.
- Pictures: an address that is not found, a white one, an element.
- Glass and theme: light, dark, phone, no WebGL2 by picture. Motion: reduced motion measured.
- React and the server: by machine; it comes locked from a server.
## results
check: PASS. consistent: CONSISTENT. tsc: the known errors only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL), looked at. edges: ALL PASS. scenes: ALL PASS; three parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone and its keyboard under the code, a screen reader.
Unsure: nothing.
