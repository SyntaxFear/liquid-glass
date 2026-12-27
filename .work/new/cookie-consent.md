---
slug: cookie-consent
title: Cookie Consent
name: GlassCookieConsent
file: glass-cookie-consent.tsx
kind: news
after: banner
sdk: Dialog
---
## decided
It asks once and remembers. It holds nothing back by itself, and says so on its page: what needs a yes is loaded by the page, by `choice`.

| Piece | Part |
| --- | --- |
| the card at the foot of the window | GlassCard with `SURFACE_CARD`, UI SDK's Dialog that is not modal |
| the categories | GlassField `horizontal` with the Switch, lines as in Item |
| yes, no, choose, save | GlassSoftButton `lg` |
| the cross, where it was asked for again | GlassSoftButton `bare`, `md` |
| it grows as the categories open | `useGrow` |
| many of them | scrolls, with GlassScrollBar |

Left open and decided: yes and no are the same button, side by side, both quiet; nothing is switched on beforehand. Escape and a press beside it are no answer, and do not close it until there is one. It takes no focus as it comes by itself, and takes it where it was asked for. Only what is required: one button, "Got it". No answer yet is `null`, not a list of noes. An answer is kept for 180 days in the browser's own storage, or by you with `choice`. A new category or a new `version` asks everybody again. The demos do not ask by themselves, or every page of the site with one on it would.
## page
```ts
{
    slug: 'cookie-consent',
    group: 'components',
    title: 'Cookie Consent',
    name: 'GlassCookieConsent',
    description: 'Asks once what may be kept in the browser, and remembers the answer: a card at the foot of the window with yes and no of the same weight, and a switch for each category.',
    verb: 'Consent',
    signature: 'A card of glass that comes up at the foot of the window, and grows as the categories open.',
    hero: 'glass-cookie-consent-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A page that wants to count its visitors, or shows maps, films or adverts of others.',
          'A first question where no is as good an answer as yes.',
        ],
        avoid: [
          'A page that keeps nothing but what it needs: say so on its privacy page, and ask nobody.',
          'A question that must be answered before anything else: use Dialog.',
          'News for everybody: use Banner.',
        ],
      },
      { type: 'install', item: 'cookie-consent' },
      {
        type: 'note',
        text: 'The coming and going, the focus and the ARIA are UI SDK\'s Dialog, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'

export function Page() {
  const { choice, ask } = useCookieConsent()
  return (
    <>
      <GlassCookieConsent
        policy={<a href="/privacy">Read more</a>}
        categories={[
          { id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true },
          { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' },
        ]}
      />
      {choice?.statistics && <Statistics />}
      <GlassButton onClick={ask}>Cookies</GlassButton>
    </>
  )
}`,
      },
      {
        type: 'note',
        text: 'It asks and remembers, and stops nothing by itself. Load what needs a yes only where `choice` says so; until somebody has answered, `choice` is `null`. What the law asks of your page depends on where it is read: have it checked there.',
      },
      {
        type: 'p',
        text: 'Wherever you write it, it becomes the first thing in the page: Tab from the top comes to it before all that it lies over. Keep a way back to it on every page, in the footer for example: `ask()` brings the card back with what was chosen.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-cookie-consent-map', title: 'Something that waits for a yes' },
      {
        type: 'p',
        text: 'Everybody is asked again after 180 days (`days`), where a category is new, and where you count up `version`; give the hook the same `storageKey` and `version` as the card. An answer in one tab is one in the others. To keep it in a cookie of your own, give `choice` and write what `onConsent` hands you: nothing is stored in the browser then, and what you know on the server is not asked at all.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'categories', type: '{ id, label, description?, required? }[]', description: 'What there is to choose from. One that is `required` is always on. With no other the card has one button.' },
          { name: 'children', type: 'ReactNode', description: 'What it says, in place of its own two sentences.' },
          { name: 'policy', type: 'ReactNode', description: 'After that: a link to the page that has it all.' },
          { name: 'onConsent', type: '(choice: Record<string, boolean>) => void', description: 'Runs with each answer.' },
          { name: 'choice', type: 'Record<string, boolean> | null', description: 'The answer, where you keep it yourself: `null` is none yet.' },
          { name: 'storageKey', type: 'string', default: '\'cookie-consent\'', description: 'Under which name the browser remembers it.' },
          { name: 'version', type: 'number', default: '1', description: 'Count it up, and everybody is asked again.' },
          { name: 'days', type: 'number', default: '180', description: 'After how many days it asks again.' },
          { name: 'align', type: '\'start\' | \'center\' | \'end\'', default: '\'start\'', description: 'Where at the foot of the window it stands. On a phone it is as wide as the window.' },
          { name: 'labels', type: '{ title, accept, reject, choose, save, ok, close }', description: 'Its words, English of themselves.' },
          { name: 'className', type: 'string', description: 'On the card: its width, 26rem of itself.' },
          { name: 'useCookieConsent({ storageKey, version })', type: '{ choice, ask, forget }', description: 'What was allowed, `ask()` to bring the card back, and `forget()` to take the answer back.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The card is a `dialog` with its title. It holds nothing back: the page under it can be read and used, and it takes no focus when it comes by itself. Its title is said aloud then, and it is the first thing that Tab comes to.',
          'Where it was asked for, the focus goes into it, and back when it closes.',
          'Choose opens the categories and goes to the first that can be changed. Each is a `switch` with its name and its description.',
          'Escape and a press beside it are no answer. Where there is one already, Escape or the cross leaves it as it was.',
          'With reduced motion it fades. Without WebGL2 it is a plain frosted card.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'cookie-consent',
    title: 'GlassCookieConsent',
    description: 'Consent: asks once what may be kept in the browser and remembers the answer. Yes and no of the same weight, a switch for each category, and a hook that tells what was allowed. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-cookie-consent.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'cookie-consent', text: 'Cookie Consent: asks once what may be kept, with yes and no of the same weight, and remembers the answer.' },
```
## task
Ask my visitors once about statistics and maps, remember the answer, and load the map only for those who said yes.
## also
cookie banner|cookie notice|cookies|consent|gdpr|privacy banner|tracking consent|cookie preferences|cookie settings
## skill
| Consent | Asks once what may be kept, and remembers | `GlassCookieConsent` + `useCookieConsent` | `cookie-consent` |
## imports
| `GlassCookieConsent`, `useCookieConsent` | `glass-cookie-consent` | `categories`, `policy`, `onConsent`, `choice`, `storageKey`, `version`, `days` / `choice`, `ask`, `forget` |
## agents
- `glass-cookie-consent.tsx` (consent): UI SDK's Dialog, not modal, `dismissible` only once there is an answer, with a press beside it and the focus going elsewhere cancelled. Yes and no stay the same button, nothing is on beforehand, `null` is no answer. What is in `localStorage` is read as a stranger's words: only `true` is a yes. The server renders no card, since it cannot know. It has a place of its own at the start of `body`, so that Tab comes to it first, with a `role="status"` in it that says its title.
## index
export { GlassCookieConsent, useCookieConsent, type GlassCookieCategory, type GlassCookieChoice, type GlassCookieConsentLabels, type GlassCookieConsentProps } from './glass-cookie-consent'
## shared
Nothing.
## edges
- The answer: yes, no, a choice of one's own, only what is required, the second half of a double click; Escape and a press beside it, which are none.
- What is remembered: a good one, one that is over, without an end, of another version, no JSON, `null`, a list, a number, "yes" and 1 in place of `true`; storage that throws; another tab; two cards of two names.
- Asked again: a new version, a new category, after its days, `forget()`.
- `choice` of yours: none, one from the start, a parent that refuses, one that answers.
- Data: no categories, only a required one, thirteen; words of 48 letters, an address without a break, long German buttons.
- The keyboard: Tab from the top, back to it, answered at once and after a look around, answered in another tab while one is elsewhere. Its title said, once.
- A full storage with an old answer in it.
- `ask()`: while it is there already, twice; the focus in and back, a draft that is thrown away.
- In a form: no press sends it. With a Dialog of the page. A page that scrolls under it, its last button pressed.
- Where it stands: by machine in nine places; shut and open at 320 × 568, 390 × 844, 700 × 320, letters of 200%, right to left; at the start, in the middle, at the end.
- Glass and theme: light, dark, phone, no WebGL2 by picture, open. Motion: grows; with reduced motion at once.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the known errors only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL), looked at open too. edges: ALL PASS. scenes: ALL PASS; four parts broken on purpose failed their own cases. The double click did not at first: the case now presses at the same place twice, with a pause and without, and found that the second press could fall on a button that moved under it; nothing on the card takes a press for 400 ms after Choose now.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: whether a line about the law belongs on the page; it says to have it checked.
