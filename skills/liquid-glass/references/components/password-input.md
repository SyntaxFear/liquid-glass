<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPasswordInput

> A password in a field of glass, with an eye at its end. Press it and the dots turn into letters, one after another; for a new password a meter and a list of rules stand under it.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the eye: it opens, and the dots turn into letters, one after another. Press it again and they
// turn back. Write a password of your own and the meter under it goes along.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="password" className="w-80">
        <GlassFieldLabel>New password</GlassFieldLabel>
        <GlassPasswordInput size="lg" strength defaultValue="Kestrel-over-9-hills" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- Signing in: the field alone, which a password manager fills.
- Choosing a new password, with `strength`, `rules` or both.

**Not for**

- A code that comes in a message, or a PIN: use OTP Input.
- Text that only looks secret, such as an API key to be copied: use Input Group with a Copy button.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/password-input.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/field.json
```

> The behaviour (the native field, the caret that stays in its place, Caps Lock, hiding the password again as the form is sent) comes from UI SDK's Password Input, so Password Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

<GlassField name="password">
  <GlassFieldLabel>Password</GlassFieldLabel>
  <GlassPasswordInput required className="w-full" />
  <GlassFieldError match="valueMissing">Enter your password.</GlassFieldError>
</GlassField>
```

The field changes once, as the eye is pressed; what turns is a picture over it, which no script on the page can read. Pressed again on the way, it turns back from where it is. The password is hidden again when the form is sent and when the page is left. While Caps Lock is on, the field says so. Pasting is always allowed.

## Examples

### Rules

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

const rules = [
  { label: '12 characters or more', test: /.{12}/ },
  { label: 'A number', test: /\d/ },
  { label: 'No part of your email', test: (password: string) => password !== '' && !/noor|ortiz/i.test(password) },
]

// Write a password: each rule is ticked as it is met. Save before all of them are, and the ones that
// are left turn red. The caret in the field, turn on Caps Lock: the field says so.
export default function Demo() {
  return (
    <GlassForm className="min-h-[21rem] max-w-80 self-center" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="email">
        <GlassFieldLabel>Email</GlassFieldLabel>
        <GlassInput type="email" autoComplete="username" defaultValue="noor.ortiz@example.com" clearable={false} className="w-full" />
      </GlassField>
      <GlassField name="password">
        <GlassFieldLabel>New password</GlassFieldLabel>
        <GlassPasswordInput required rules={rules} className="w-full" />
        <GlassFieldError match="valueMissing">Choose a password.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Your password is changed." className="ps-4" />
        <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">
          Save
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

This example also uses Form:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/form.json
```

Each of the `rules` is ticked as it is met. A password that breaks one is not sent: the field shakes, and the rules that are left turn red. Ask for length before anything else.

`strength` puts a meter under the field: four steps and a word. `scorePassword` is a rule of thumb: it counts how much there is to guess, and gives little for common words, years and runs like `4321`. It has no list of leaked passwords. Give `score` a function of a library such as zxcvbn if you want one, and check on your server either way.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `strength` | `boolean` | `false` | A meter under the field: four steps and a word. |
| `score` | `(password: string) => number` | `scorePassword` | How strong a password is, from 1 to 4; 0 for nothing to say. |
| `strengthLabels` | `[string, string, string, string]` | `['Weak', 'Fair', 'Good', 'Strong']` | The words of the four steps. Write them in the page's language. |
| `strengthLabel` | `string` | `'Password strength'` | What a screen reader calls the meter. |
| `rules` | `{ label: string; test: RegExp \| ((password: string) => boolean) }[]` | — | What a password must have, as a list that is ticked while it is written. One that breaks a rule is not sent. |
| `metLabel` | `string` | `'met'` | What a screen reader says after a rule that is met. |
| `unmetLabel` | `string` | `'not met'` | And after one that is not. |
| `toggleLabel` | `string` | `'Show password'` | The eye's accessible name. That it is pressed says the rest. |
| `capsLockLabel` | `string` | `'Caps Lock is on'` | What the field says while Caps Lock is on; in a narrow field only its mark is seen. |
| `value / defaultValue / onValueChange` | `UI SDK Password Input` | — | The password, for a controlled field, or the one it starts with; and the change, with its reason. |
| `visible / defaultVisible / onVisibleChange` | `boolean` | — | Whether it is shown: yours to control, or as it starts; and the change, with its reason (`toggle-press`, `form-submit`…). |
| `autoComplete` | `string` | `'current-password'` | For password managers. With `strength` or `rules` it is `new-password`. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `shake` | `boolean` | `true` | Shake from side to side when the password fails its check, as Input does. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `name / form` | `string` | — | The password is sent with the form under this name; a GlassField's `name` does it too. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. One that is read-only can still be shown. |
| `controller` | `PasswordInputController` | — | From `createPasswordInputController()`: reads, sets, shows and hides it from anywhere. |
| `className` | `string` | — | On the whole: its width (18rem by default) and the field's corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `placeholder`, `onBlur`… |

## Accessibility

- One native password field, named by a GlassField's label or an `aria-label`. The eye is a button that stays pressed while the password is shown; Space or Enter on it leaves the focus there.
- The rules describe the field, each with whether it is met. The word of the meter is said once the typing pauses.
- Colour is never the only sign: the meter has a word, a rule its tick.
- With reduced motion the letters are simply there; without WebGL2 it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/password-input
