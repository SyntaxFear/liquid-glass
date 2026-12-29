<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSignInButtons

> The ways to sign in, one under another or side by side. One press at a time: that button is busy, the others wait, and what went wrong stands under them.

```tsx
'use client'

import { Building03Icon, FingerPrintIcon, Mail01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'

/** Your sign-in: it takes a second and a half, and a passkey is not known here. */
const signIn = async (way: string) => {
  await new Promise((done) => setTimeout(done, 1500))
  if (way === 'passkey') throw new Error('No passkey')
}

// Press one: a spinner stands where its icon was, and the others wait until it is over. The passkey
// fails, and that is said under them. It says too which one was taken the last time.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm p-6">
      <h3 className="text-center text-[22px] leading-7 font-semibold">Welcome back</h3>
      <p className="mt-1 mb-6 text-center text-sm opacity-70">Your trips are where you left them.</p>
      <GlassSignInButtons onSignIn={signIn} last="email" errorLabel="There is no passkey for this page yet. Try another way.">
        <GlassSignInButton value="email" icon={<HugeiconsIcon icon={Mail01Icon} />}>
          Continue with email
        </GlassSignInButton>
        <GlassSignInButton value="passkey" icon={<HugeiconsIcon icon={FingerPrintIcon} />}>
          Continue with a passkey
        </GlassSignInButton>
        <GlassSignInButton value="work" icon={<HugeiconsIcon icon={Building03Icon} />}>
          Continue with work
        </GlassSignInButton>
      </GlassSignInButtons>
    </GlassPanel>
  )
}
```

**Use it for**

- A page or a dialog where one signs in or up, and there are several ways to do it.
- Any few actions that lead to the same end, of which one is taken.

**Not for**

- One action alone: use Action Button.
- Name and password: use Form, and these above or under it.
- Something chosen now and sent later: use Choice Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sign-in-buttons.json
```

The code on this page also uses Card and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

## Usage

```tsx
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'

<GlassSignInButtons onSignIn={(way) => auth.signIn(way)} last={lastWay}>
  <GlassSignInButton value="email" icon={<Mail />}>Continue with email</GlassSignInButton>
  <GlassSignInButton value="passkey" icon={<Fingerprint />}>Continue with a passkey</GlassSignInButton>
  <GlassSignInButton value="work" icon={<Building />} asChild>
    <a href="/auth/work">Continue with work</a>
  </GlassSignInButton>
</GlassSignInButtons>
```

`onSignIn` is told which one was pressed. Return its promise: until it settles that button is busy and the others wait. If it fails, a line under them says so; `errorLabel` is your own words, or a function that finds them from the error. One that was called off, with an `AbortError`, says nothing.

A passkey window that is closed is a `NotAllowedError` in browsers, and so is one whose time ran out. If that should say nothing too: `errorLabel={(error) => (error instanceof Error && /Abort|NotAllowed/.test(error.name) ? null : "That did not work. Try again.")}`.

If the page is left for the sign-in, give a promise that never ends, so that the button stays busy to the last moment. Someone who comes back with the browser finds all of them ready. On the page that one comes back to, `pending` and `error` say what you know there.

> The marks are yours to bring. A service that lets people sign in has rules for its mark, its colours and its words: look at them before you put it on a button.

> The buttons on the page take their look from Button, so Sign-in Buttons needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Examples

### Side by side, on the page

```tsx
'use client'

import { Building03Icon, FingerPrintIcon, SmartPhone01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'

const ways = [
  ['passkey', 'Passkey', FingerPrintIcon],
  ['phone', 'Phone', SmartPhone01Icon],
  ['work', 'Work', Building03Icon],
] as const

const signIn = () => new Promise((done) => setTimeout(done, 1500))

// On the page itself they are glass, and with short names they stand side by side. Make the window
// narrow: those that have no more room go under the others.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-80 w-full items-center justify-center overflow-hidden rounded-[20px] bg-[#0f766e] p-6">
      <div aria-hidden className="absolute -start-16 -top-20 -z-1 size-72 rounded-full bg-[#134e4a]" />
      <div aria-hidden className="absolute end-10 -bottom-24 -z-1 size-64 rounded-full bg-[#ccfbf1]" />
      <GlassSignInButtons variant="glass" layout="row" onSignIn={signIn} last="phone" className="max-w-lg">
        {ways.map(([value, name, icon]) => (
          <GlassSignInButton key={value} value={value} icon={<HugeiconsIcon icon={icon} />}>
            {name}
          </GlassSignInButton>
        ))}
      </GlassSignInButtons>
    </div>
  )
}
```

`variant="glass"` is for the page or a picture; on a card or a panel leave it out, glass never lies on glass. `layout="row"` is for short names. Which one was `last` is yours to keep, in a cookie for instance.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | One GlassSignInButton for each way. |
| `onSignIn` | `(value: string) => unknown` | — | Runs on a press, with the `value` of the button. Return a promise, and the others wait until it settles. |
| `last` | `string \| null` | — | The `value` of the way that was taken the last time: it says so. |
| `lastLabel` | `string` | `'Last used'` | The words for that. |
| `layout` | `'stack' \| 'row'` | `'stack'` | One under another, or side by side, as many as there is room for. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | Soft buttons for a card or a panel, or buttons of glass for the page. |
| `size` | `'md' \| 'lg'` | `'lg'` | 40 or 48 px tall. |
| `pending` | `string \| null` | — | The `value` of the one that is under way, where you know it better. |
| `pendingLabel` | `string` | `'Signing in'` | What a screen reader is told meanwhile. |
| `errorLabel` | `ReactNode \| ((error: unknown) => ReactNode)` | `'That did not work. Try again.'` | What stands under them when it failed. A function answers `null` for nothing. |
| `error` | `ReactNode` | — | What went wrong, where you know it from elsewhere. It is gone while a press runs, and stands again after it if you still give it. |
| `disabled` | `boolean` | `false` | None of them can be pressed. |
| `label` | `string` | `'Ways to sign in'` | What the group is called for a screen reader. |
| `className` | `string` | — | On the group: how wide it is. |
| `GlassSignInButton value` | `string` | — | Which way this is: what `onSignIn` is told, and what `last` and `pending` name. |
| `GlassSignInButton icon` | `ReactNode` | — | Its mark. The spinner takes its place while it is busy. |
| `GlassSignInButton asChild` | `boolean` | `false` | Your own element, a link, with the look. It goes where it goes, and `onSignIn` is not told. |

## Accessibility

- A group with a name, and each way is a button or a link of its own that Tab goes to.
- While one is under way that is said once; the others stay where Tab finds them, and say that they cannot be pressed.
- What went wrong is read out at once, and the focus stays on the button, for another try.
- "Last used" is part of the button's name.

Source: https://liquidglasskit.vercel.app/docs/sign-in-buttons
