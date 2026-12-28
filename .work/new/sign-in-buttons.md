---
slug: sign-in-buttons
title: Sign-in Buttons
name: GlassSignInButtons
file: glass-sign-in-buttons.tsx
kind: buttons
after: action-button
sdk: none
---
## decided
Several ways to the same end, of which one is taken: one press at a time, the others wait, and what came of it stands under all of them. Action Button is one action and says of itself how it went; Button Group is one body.

| Piece | Part |
| --- | --- |
| a button on a card or a panel | `softButton('xl')` or `('lg')` |
| a button on the page | `GlassLayer` with `BUTTON_SIZES`, `BUTTON_FALLBACK` and the page's glass, as Popconfirm's |
| under way | `GlassSpinner size="sm"`, in and out by `GlassSwap` |
| what went wrong | Form's line: `TONE.red.text`, 14 px, `role="alert"` |
| "Last used" | 12 px, `QUIET_ON_GLASS` |

Open, and decided: it knows no service, has no mark of one and asks for nothing: no field, no password. "Last used" stands under the name and not at the end, where 320 px has no room for it. A link in it goes where it goes and is not called busy: only the browser knows when a page has been left. It keeps nothing in the browser: which way was the last is for the app to know.
## page
```ts
{
    slug: 'sign-in-buttons',
    group: 'components',
    title: 'Sign-in Buttons',
    name: 'GlassSignInButtons',
    description: 'The ways to sign in, one under another or side by side. One press at a time: that button is busy, the others wait, and what went wrong stands under them.',
    verb: 'Enter',
    signature: 'A spinner takes the place of the icon and nothing moves; the others step back until it is over.',
    hero: 'glass-sign-in-buttons-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A page or a dialog where one signs in or up, and there are several ways to do it.',
          'Any few actions that lead to the same end, of which one is taken.',
        ],
        avoid: [
          'One action alone: use Action Button.',
          'Name and password: use Form, and these above or under it.',
          'Something chosen now and sent later: use Choice Card.',
        ],
      },
      { type: 'install', item: 'sign-in-buttons' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'

<GlassSignInButtons onSignIn={(way) => auth.signIn(way)} last={lastWay}>
  <GlassSignInButton value="email" icon={<Mail />}>Continue with email</GlassSignInButton>
  <GlassSignInButton value="passkey" icon={<Fingerprint />}>Continue with a passkey</GlassSignInButton>
  <GlassSignInButton value="work" icon={<Building />} asChild>
    <a href="/auth/work">Continue with work</a>
  </GlassSignInButton>
</GlassSignInButtons>`,
      },
      {
        type: 'p',
        text: '`onSignIn` is told which one was pressed. Return its promise: until it settles that button is busy and the others wait. If it fails, a line under them says so; `errorLabel` is your own words, or a function that finds them from the error. One that was called off, with an `AbortError`, says nothing.',
      },
      {
        type: 'p',
        text: 'A passkey window that is closed is a `NotAllowedError` in browsers, and so is one whose time ran out. If that should say nothing too: `errorLabel={(error) => (error instanceof Error && /Abort|NotAllowed/.test(error.name) ? null : "That did not work. Try again.")}`.',
      },
      {
        type: 'p',
        text: 'If the page is left for the sign-in, give a promise that never ends, so that the button stays busy to the last moment. Someone who comes back with the browser finds all of them ready. On the page that one comes back to, `pending` and `error` say what you know there.',
      },
      {
        type: 'note',
        text: 'The marks are yours to bring. A service that lets people sign in has rules for its mark, its colours and its words: look at them before you put it on a button.',
      },
      {
        type: 'note',
        text: 'The buttons on the page take their look from Button, so Sign-in Buttons needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-sign-in-buttons-glass', title: 'Side by side, on the page' },
      {
        type: 'p',
        text: '`variant="glass"` is for the page or a picture; on a card or a panel leave it out, glass never lies on glass. `layout="row"` is for short names. Which one was `last` is yours to keep, in a cookie for instance.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'ReactNode', description: 'One GlassSignInButton for each way.' },
          { name: 'onSignIn', type: '(value: string) => unknown', description: 'Runs on a press, with the `value` of the button. Return a promise, and the others wait until it settles.' },
          { name: 'last', type: 'string | null', description: 'The `value` of the way that was taken the last time: it says so.' },
          { name: 'lastLabel', type: 'string', default: "'Last used'", description: 'The words for that.' },
          { name: 'layout', type: "'stack' | 'row'", default: "'stack'", description: 'One under another, or side by side, as many as there is room for.' },
          { name: 'variant', type: "'plain' | 'glass'", default: "'plain'", description: 'Soft buttons for a card or a panel, or buttons of glass for the page.' },
          { name: 'size', type: "'md' | 'lg'", default: "'lg'", description: '40 or 48 px tall.' },
          { name: 'pending', type: 'string | null', description: 'The `value` of the one that is under way, where you know it better.' },
          { name: 'pendingLabel', type: 'string', default: "'Signing in'", description: 'What a screen reader is told meanwhile.' },
          { name: 'errorLabel', type: 'ReactNode | ((error: unknown) => ReactNode)', default: "'That did not work. Try again.'", description: 'What stands under them when it failed. A function answers `null` for nothing.' },
          { name: 'error', type: 'ReactNode', description: 'What went wrong, where you know it from elsewhere. It stands until the next press.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'None of them can be pressed.' },
          { name: 'label', type: 'string', default: "'Ways to sign in'", description: 'What the group is called for a screen reader.' },
          { name: 'className', type: 'string', description: 'On the group: how wide it is.' },
          { name: 'GlassSignInButton value', type: 'string', description: 'Which way this is: what `onSignIn` is told, and what `last` and `pending` name.' },
          { name: 'GlassSignInButton icon', type: 'ReactNode', description: 'Its mark. The spinner takes its place while it is busy.' },
          { name: 'GlassSignInButton asChild', type: 'boolean', default: 'false', description: 'Your own element, a link, with the look. It goes where it goes, and `onSignIn` is not told.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A group with a name, and each way is a button or a link of its own that Tab goes to.',
          'While one is under way that is said once; the others stay where Tab finds them, and say that they cannot be pressed.',
          'What went wrong is read out at once, and the focus stays on the button, for another try.',
          '"Last used" is part of the button\'s name.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'sign-in-buttons', title: 'GlassSignInButtons', description: 'Sign-in Buttons: the ways to sign in, one press at a time, with what went wrong under them.', entries: [liquid('glass-sign-in-buttons.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'sign-in-buttons', text: 'Sign-in Buttons: the ways to sign in, one under another or side by side. One is busy while the others wait, what went wrong stands under them, and it says which was used the last time.' },
```
## task
Build a sign-in card with email, passkey and work account, where the pressed one shows a spinner and an error appears under the buttons.
## also
social login|social sign in|oauth buttons|login buttons|single sign-on|sso|passkey button|auth buttons
## skill
| Enter | several ways to sign in, one at a time | `GlassSignInButtons` | `sign-in-buttons` |
## imports
| `GlassSignInButtons`, `GlassSignInButton` | `glass-sign-in-buttons` | `onSignIn` (return the promise), `last`, `layout`, `variant` (`glass` on the page), `pending`, `error`, `errorLabel`; `value`, `icon`, `asChild` |
## agents
- `glass-sign-in-buttons.tsx` (enter): hand-written, on `softButton`, or GlassLayer with Button's classes for `variant="glass"`: the buttons have a layout inside, which GlassButton's and GlassSoftButton's GlassSwap would break. `run` holds the press that counts: what ends after another, after the page came back (`pageshow`) or after it has gone says nothing. The others are `aria-disabled` and not `disabled`, so that no focus is lost. It names no service and has no mark of one, and stays so.
## index
export { GlassSignInButton, GlassSignInButtons, type GlassSignInButtonProps, type GlassSignInButtonsProps } from './glass-sign-in-buttons'
## shared
none
## edges
- Value: `pending`, `last` and `error` given, changed and taken away; the parent renders again in the middle.
- Data: nine ways, long names, Arabic, one without an icon.
- In a form: it does not send it; a link beside it; one that is off; one whose own handler says no.
- Pointer and keyboard: double click, another one pressed meanwhile by mouse and key, a finger, Enter and Space; the focus stays.
- A promise that ends well, fails, is called off, throws at once, never ends, ends after the page came back, ends after it has gone.
- Where it stands: the places and looks of `edges.cjs`; side by side at 480 and 360 px, right to left.
- Glass and theme: the red on a light and a dark panel; no WebGL2.
- Motion: nothing moves as the spinner comes and goes, measured to 0.1 px.
- React and the server: `edges.cjs`; ref, id, data and corners of the user's arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (36 lines). edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at, also busy and failed.
Seen in the pictures and changed: "Last used" at the end broke into two lines on a phone; the third of a row stood alone at half its width.
Broken on purpose, and caught: the link that waits, the page that comes back, one called off, one that ends late, `type="button"`, the share of a row.
Broken on purpose, and not caught: the guard against two presses in one and the same moment (React has the first on the screen before the second comes), the spinner's place in a row without an icon.
Not tried, for it cannot be here: a real sign-in, a real page kept by the browser (only its event), Safari, Firefox, a real phone, a real screen reader.
