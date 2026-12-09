'use client'

// GlassPasswordInput — a password in a field of glass, with an eye that opens on it.
//
//   ( ••••••••••                      [ ⌣ ] )     hidden: the eye is shut
//   ( kX9#mQ2vLp                      [ ◉ ] )     shown: the eye opens, and the dots turn into letters
//   ( ••••••••••   ⇪ Caps Lock is on  [ ⌣ ] )     said in the field while it is on
//     ▬▬▬▬▬ ▬▬▬▬▬ ▬▬▬▬▬ ─────   Good              `strength`
//     ✓ 12 characters or more                     `rules`: each is ticked as it is met
//     ○ A number
//
//   <GlassField name="password">
//     <GlassFieldLabel>Password</GlassFieldLabel>
//     <GlassPasswordInput required className="w-full" />
//   </GlassField>
//
//   <GlassPasswordInput aria-label="New password" strength rules={[{ label: '12 characters or more', test: /.{12}/ }]} />
//
// For signing in it is only the field. For a new password, `strength` puts a meter under it: four
// steps and a word, by a small rule of thumb (`scorePassword`) or by a `score` of yours, a library's.
// `rules` is the list of what you ask for: a password that breaks one is not sent with the form, and the
// ones that are left turn red. Neither replaces the check on your server. Pasting is always allowed, and
// a password manager finds the field by its `autoComplete`.
//
// The dots turn within 200 ms, from the first to the last, and turn back the same way. The field itself
// changes once, at the start; what turns is a picture over it, which no script on the page can read.
//
// UI SDK's Password Input owns the behaviour (the one native field, the caret that stays where it was,
// Caps Lock, hiding it again as the form is sent or the page is left); GlassInputGroup is the field.
// Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted field.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { PasswordInput, PasswordInputControl, PasswordInputToggle, createPasswordInputController, type PasswordInputOptions } from '@ui-sdk/react/password-input'
import { useEffect, useId, useLayoutEffect, useRef, useState, type ComponentProps } from 'react'

import { tellForm } from './controls/shared'
import { GlassInputGroup, GlassInputGroupButton, INPUT_TEXT, type GlassInputGroupProps } from './glass-input-group'
import { GlassSwap } from './glass-layer'
import { EASE, INK, noContent, ownHeight, QUIET, QUIET_ON_GLASS, TONE, upTo, type GlassTone, TypedInput } from './glass-parts'
import { TEXTAREA_SIZES } from './glass-textarea'

export { createPasswordInputController } from '@ui-sdk/react/password-input'

export type GlassPasswordRule = {
  /** What is asked for, in a few words: `A number`. */
  label: string
  /** Whether a password has it. */
  test: RegExp | ((password: string) => boolean)
}

type Options = Omit<PasswordInputOptions, 'debug'>

export type GlassPasswordInputProps = {
  /** A meter under the field: four steps and a word. Default false. */
  strength?: boolean
  /** How strong a password is, from 1 to 4 (0: nothing to say). Default `scorePassword`, a rule of thumb. */
  score?: (password: string) => number
  /** The words of the four steps. Default `Weak`, `Fair`, `Good`, `Strong`. */
  strengthLabels?: readonly [string, string, string, string]
  /** What a screen reader calls the meter. Default `Password strength`. */
  strengthLabel?: string
  /** What a password must have, as a list under the field that is ticked while it is written. One that breaks a rule is not sent. */
  rules?: GlassPasswordRule[]
  /** What a screen reader says after a rule that is met. Default `met`. */
  metLabel?: string
  /** And after one that is not. Default `not met`. */
  unmetLabel?: string
  /** The eye's accessible name; that it is pressed says the rest. Default `Show password`. */
  toggleLabel?: string
  /** What the field says while Caps Lock is on. Default `Caps Lock is on`. */
  capsLockLabel?: string
  /** On the whole: its width (`w-80`, `w-full`; 18rem by default) and the field's corners (`rounded-*`). */
  className?: string
  /** On the native input inside. */
  inputClassName?: string
} & Options &
  Pick<GlassInputGroupProps, 'size' | 'surface' | 'shake'> &
  Omit<ComponentProps<typeof PasswordInputControl>, keyof Options | 'className' | 'render' | 'size'>

// ── How strong ──────────────────────────────────────────────────────────────

/** What is guessed first, however it is dressed up (`P@ssw0rd`), and the year at the end. */
const KNOWN = /pass(?:wor[dt])?|qwert[yz]?|azerty|asdf(?:gh)?|letmein|welcome|admin|login|iloveyou|monkey|dragon|football|baseball|princess|sunshine|master|shadow|secret|hello/g
const YEAR = /(?:19|20)\d\d/g
const DRESSED: Record<string, string> = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a', $: 's' }
/** Bits of guessing: under the first it is weak, under the second fair, under the third good. */
const STEPS = [32, 52, 64]

/**
 * How hard a password is to guess, 1 to 4, by a rule of thumb: every character counts for as many as
 * it could have been, the ones inside a word for less, and what is guessed first or only goes on
 * (`password`, `2024`, `aaaa`, `4321`) for next to nothing. It has no list of leaked passwords: that is
 * a library's (zxcvbn) or your server's.
 */
export function scorePassword(password: string): number {
  if (!password) return 0
  const plain = password.toLowerCase().replace(/[013457@$]/g, (sign) => DRESSED[sign])
  const pool = (/[a-z]/.test(password) ? 26 : 0) + (/[A-Z]/.test(password) ? 26 : 0) + (/\d/.test(password) ? 10 : 0) + (/[^a-zA-Z\d]/.test(password) ? 33 : 0)
  const known = new Set<number>()
  let bits = 0
  for (const found of [...plain.matchAll(KNOWN), ...password.matchAll(YEAR)]) {
    bits += 6
    for (let i = 0; i < found[0].length; i++) known.add(found.index + i)
  }
  let last = 0
  for (let i = 0; i < password.length; i++) {
    const step = password.charCodeAt(i) - (i ? password.charCodeAt(i - 1) : 0)
    const goesOn = i > 0 && (step === 0 || (Math.abs(step) === 1 && step === last))
    last = step
    if (known.has(i)) continue
    bits += goesOn ? 0.5 : /[a-z]/.test(password[i]) && /[a-z]/i.test(password[i - 1] ?? '') ? 3 : Math.log2(pool)
  }
  return password.length < 8 ? 1 : 1 + STEPS.filter((step) => bits >= step).length
}

const WORDS = ['Weak', 'Fair', 'Good', 'Strong'] as const
const TONES: GlassTone[] = ['red', 'orange', 'green', 'green']

const passes = ({ test }: GlassPasswordRule, password: string) => (typeof test === 'function' ? test(password) : password.search(test) >= 0)

// ── Dots into letters ───────────────────────────────────────────────────────

/** How long they all take, how long one of them (ms), and past how many letters they are simply there. */
// The turn of the dots is the component's own motion
const TURN = { all: 200, one: 90, most: 64 }
type Turn = { back: () => void; stop: () => void }

/**
 * The letters of a field that has just been shown come out of its dots, one after another; `back` plays
 * it the other way, from wherever it is. The field has its new text already, unseen for as long as this
 * takes: both texts lie over it, letter for letter where the browser sets them. They are in a closed
 * shadow tree, so that nothing that reads the page (a recorder of sessions) finds a password in it.
 */
function turnLetters(input: HTMLInputElement, onEnd: () => void): Turn | null {
  const text = input.value
  const room = input.parentElement
  if (!room || !text || text.length > TURN.most || matchMedia('(prefers-reduced-motion: reduce)').matches) return null
  const { fontFamily, fontSize, fontWeight, letterSpacing } = getComputedStyle(input)
  const tall = `${input.offsetHeight}px`
  const make = (css: Partial<CSSStyleDeclaration>, words = '') => {
    const el = document.createElement('span')
    Object.assign(el.style, css)
    el.textContent = words
    return el
  }
  const layer = make({ position: 'absolute', inset: '0', display: 'flex', alignItems: 'center', overflow: 'clip', pointerEvents: 'none' })
  layer.ariaHidden = 'true'
  const line = make({ position: 'relative', width: '0', height: tall, lineHeight: tall, whiteSpace: 'pre', translate: `${-input.scrollLeft}px`, fontFamily, fontSize, fontWeight, letterSpacing })
  layer.attachShadow({ mode: 'closed' }).append(line)
  room.append(layer)

  /** Where each letter stands in the whole text, as letters or as dots. */
  const dots = { webkitTextSecurity: 'disc' } as Partial<CSSStyleDeclaration>
  const placesOf = (css: Partial<CSSStyleDeclaration>) => {
    const whole = make({ position: 'absolute', insetInlineStart: '0', ...css }, text)
    line.append(whole)
    const from = line.getBoundingClientRect().left
    const range = document.createRange()
    const places = Array.from(text, (_, i) => {
      range.setStart(whole.firstChild as Text, i)
      range.setEnd(whole.firstChild as Text, i + 1)
      return range.getBoundingClientRect().left - from
    })
    whole.remove()
    return places
  }
  const letterAt = placesOf({})
  const dotAt = placesOf(dots)

  const gap = text.length > 1 ? (TURN.all - TURN.one) / (text.length - 1) : 0
  const moves = Array.from(text, (letter, i) =>
    [false, true].flatMap((dot) => {
      const el = make({ position: 'absolute', left: '0', ...(dot ? dots : {}) }, letter)
      line.append(el)
      const delay = i * gap
      // (The dot is gone when its letter is half there. All of them end together, or played back they would not keep step.)
      const duration = dot ? TURN.one / 2 : TURN.one
      return [
        el.animate({ translate: [`${dotAt[i]}px`, `${letterAt[i]}px`] }, { duration: TURN.all, easing: 'cubic-bezier(0.2,0.8,0.2,1)', fill: 'both' }),
        el.animate({ opacity: dot ? [1, 0] : [0, 1], scale: dot ? [1, 1] : [0.7, 1] }, { duration, delay, endDelay: TURN.all - duration - delay, fill: 'both' }),
      ]
    }),
  ).flat()

  input.style.setProperty('-webkit-text-fill-color', 'transparent')
  const stop = () => {
    input.removeEventListener('input', stop)
    layer.remove()
    input.style.removeProperty('-webkit-text-fill-color')
    onEnd()
  }
  moves[0].onfinish = stop
  // (What is written meanwhile is seen at once.)
  input.addEventListener('input', stop)
  return { back: () => moves.forEach((move) => move.reverse()), stop }
}

/** What stands under the field dims with it, whoever turned it off. */
const OFF = '[:has(input:disabled)>&]:opacity-40'

/** An eye whose upper lid comes down on its lower one: the two are one curve, turned over. It is open while the button around it is `data-visible`; shut, it stands a little higher, in the middle of what is left. */
const Eye = () => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <g className={`-translate-y-[3px] group-data-visible/eye:translate-y-0 ${LID}`}>
      <path d="M2.5 12c5 7.6 14 7.6 19 0" />
      <path d="M2.5 12c5-7.6 14-7.6 19 0" className={`origin-center -scale-y-100 group-data-visible/eye:scale-y-100 ${LID}`} />
      <circle cx="12" cy="12" r="2.6" className="opacity-0 transition-opacity duration-150 group-data-visible/eye:opacity-100" />
      <path d="M12 17.7v3.2M5.8 15.6l-2.1 2.6M18.2 15.6l2.1 2.6" className="transition-opacity duration-150 group-data-visible/eye:opacity-0" />
    </g>
  </svg>
)
const LID = `transition-[scale,translate] ${EASE}`

export function GlassPasswordInput({
  strength = false,
  score = scorePassword,
  strengthLabels = WORDS,
  strengthLabel = 'Password strength',
  rules,
  metLabel = 'met',
  unmetLabel = 'not met',
  toggleLabel = 'Show password',
  capsLockLabel = 'Caps Lock is on',
  value: given,
  defaultValue,
  onValueChange,
  visible,
  defaultVisible,
  onVisibleChange,
  autoComplete = strength || rules ? 'new-password' : undefined,
  name,
  form,
  required,
  disabled,
  readOnly,
  controller,
  size = 'md',
  surface,
  shake,
  className = '',
  inputClassName = '',
  'aria-describedby': describedBy,
  onInvalid,
  ...rest
}: GlassPasswordInputProps) {
  // (`null`, as a server says that there is none, is an empty one.)
  const value = given === null ? '' : given
  const [own] = useState(createPasswordInputController)
  const field = controller ?? own
  const host = useRef<HTMLDivElement>(null)
  const input = () => host.current?.querySelector('input')
  const id = useId()

  // What is written, for the meter and the rules: yours, or read back from the field.
  const [typed, setTyped] = useState(defaultValue ?? '')
  const text = value ?? typed
  // (What was written past React: by the browser before React was there, by a form library that has the `ref`.)
  useEffect(() => {
    const now = field.getValue() ?? ''
    if (now !== typed) setTyped(now)
  })

  const broken = text ? rules?.find((rule) => !passes(rule, text))?.label : undefined
  useLayoutEffect(() => {
    const el = host.current?.querySelector('input')
    if (!el) return
    const was = el.validity.customError
    el.setCustomValidity(broken ?? '')
    // (A Field has looked already, as the letter was written: it looks again.)
    if (was !== el.validity.customError) tellForm(el, 'change')
  }, [broken])
  // The form was sent with a rule that is not met: the list says which, in red, until there is none.
  const [wrong, setWrong] = useState(false)
  if (wrong && !broken) setWrong(false)

  const turn = useRef<Turn | null>(null)
  useEffect(() => () => turn.current?.stop(), [])

  const level = strength ? Math.min(4, Math.max(0, Math.round(score(text)) || 0)) : 0
  const word = level ? strengthLabels[level - 1] : ''
  // Said once the typing pauses, and only when it is another one.
  const [said, setSaid] = useState('')
  const heard = useRef(word)
  useEffect(() => {
    if (word === heard.current) return
    const timer = setTimeout(() => {
      heard.current = word
      setSaid(word && `${strengthLabel}: ${word}`)
    }, 1000)
    return () => clearTimeout(timer)
  }, [word, strengthLabel])

  const width = `${upTo(className, 'w-72', 'w-72')} ${noContent(className, '[--glass-own:18rem]')}`
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : TEXTAREA_SIZES[size].corners
  return (
    <div className={`@container/password inline-grid ${ownHeight(className) ? 'shrink-0' : ''} grid-cols-[minmax(0,1fr)] align-top ${corners} ${width} ${className}`}>
      <PasswordInput
        {...{ value, defaultValue, visible, defaultVisible, autoComplete, name, form, required, disabled, readOnly }}
        controller={field}
        onValueChange={(next, details) => {
          onValueChange?.(next, details)
          // (Read back once the change is made: your code may refuse it.)
          queueMicrotask(() => setTyped(field.getValue()))
        }}
        onVisibleChange={(next, details) => {
          onVisibleChange?.(next, details)
          const el = input()
          const was = el?.type
          // (As the form is sent or the page is left, it is hidden at once.)
          if (!el || (details.reason !== 'toggle-press' && details.reason !== 'imperative')) return turn.current?.stop()
          queueMicrotask(() => {
            if (el.type === was) return
            if (turn.current) return turn.current.back()
            turn.current = turnLetters(el, () => (turn.current = null))
            if (!next) turn.current?.back()
          })
        }}
        render={<GlassInputGroup ref={host} size={size} disabled={disabled} surface={surface} shake={shake} className="w-full rounded-[inherit]" />}
      >
        <PasswordInputControl
          {...rest}
          aria-invalid={wrong || undefined}
          aria-describedby={[describedBy, rules && `${id}rules`].filter(Boolean).join(' ') || undefined}
          onInvalid={(event) => {
            onInvalid?.(event)
            if (!broken) return
            setWrong(true)
            if (event.defaultPrevented) return
            // The browser's own bubble would lie over the list. (It also puts the caret in the first field that is wrong.)
            event.preventDefault()
            if (!document.activeElement?.matches(':invalid')) event.currentTarget.focus()
          }}
          render={(props, state) => (
            <>
              {/* (Edge draws an eye and a cross of its own in a password: ours are there already.) One line tall, so that the letters that turn lie on its own. A press over or under it is the group's, and goes to it. */}
              <span className="relative flex h-full min-w-0 flex-1 items-center">
                <TypedInput {...props} className={`h-[1lh] w-full placeholder-shown:text-ellipsis [&::-ms-clear]:hidden [&::-ms-reveal]:hidden ${INPUT_TEXT} ${inputClassName}`} />
              </span>
              {/* It opens its own room at the end of the text. */}
              <span className={`-ms-2 grid shrink-0 transition-[grid-template-columns,opacity] ${EASE} ${state.capsLock ? 'grid-cols-[1fr]' : 'grid-cols-[0fr] opacity-0'}`}>
                <span className="min-w-0 overflow-clip">
                  <span aria-hidden className={`flex items-center gap-1 ps-2 text-[13px] whitespace-nowrap ${QUIET_ON_GLASS}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                      <path d="M12 3.5 4.5 11H9v4.5h6V11h4.5zM9 20h6" />
                    </svg>
                    <span className="@max-[20rem]/password:hidden">{capsLockLabel}</span>
                  </span>
                </span>
                <span role="status" className="sr-only">
                  {state.capsLock ? capsLockLabel : ''}
                </span>
              </span>
            </>
          )}
        />
        <PasswordInputToggle aria-label={toggleLabel} render={<GlassInputGroupButton className="group/eye px-0" />}>
          <Eye />
        </PasswordInputToggle>
      </PasswordInput>

      {strength && (
        <div className={`mt-2.5 flex items-center gap-3 px-4 ${OFF}`}>
          {/* Four steps and a word, not a share of a task (Progress) */}
          <div role="meter" aria-label={strengthLabel} aria-valuemin={0} aria-valuemax={4} aria-valuenow={level} aria-valuetext={word || undefined} className="flex h-1.5 min-w-0 flex-1 gap-0.5 overflow-clip rounded-full">
            {strengthLabels.map((_, i) => (
              <span key={i} className={`flex-1 bg-current/10 ${INK}`}>
                <span
                  style={{ transitionDelay: i < level ? `${i * 40}ms` : undefined }}
                  className={`block h-full origin-left transition-[scale,background-color] rtl:origin-right ${EASE} ${i < level ? '' : 'scale-x-0'} ${TONE[TONES[Math.max(level, 1) - 1]].solid}`}
                />
              </span>
            ))}
          </div>
          {/* As wide as the longest of the words, so that the tube keeps its length. */}
          <span aria-hidden className={`grid justify-items-end text-[13px] leading-5 font-medium *:col-start-1 *:row-start-1 ${TONE[TONES[Math.max(level, 1) - 1]].text}`}>
            {strengthLabels.map((label) => (
              <span key={label} className="invisible">
                {label}
              </span>
            ))}
            <span>
              <GlassSwap>{word}</GlassSwap>
            </span>
          </span>
          <span role="status" className="sr-only">
            {said}
          </span>
        </div>
      )}

      {rules && (
        <ul id={`${id}rules`} className={`not-prose mt-2.5 grid gap-1.5 px-4 text-[13px] leading-5 ${OFF}`}>
          {rules.map((rule) => {
            const met = passes(rule, text)
            return (
              <li key={rule.label} className={`flex items-start gap-2 transition-colors duration-150 ${met ? INK : wrong ? TONE.red.text : QUIET}`}>
                <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-4 shrink-0">
                  <circle cx="12" cy="12" r="8.25" className={`transition-opacity duration-150 ${met ? 'opacity-0' : 'opacity-60'}`} />
                  {/* Glyph's check, here as a line that is drawn, as GlassChip draws it */}
                  <path d="m5 12.5 4.5 4.5L19 7.5" pathLength={1} strokeDasharray={1} className={`[transition:stroke-dashoffset_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-reduce:[transition:opacity_.15s_ease-out] ${TONE.green.text} ${met ? '[stroke-dashoffset:0]' : 'opacity-0 [stroke-dashoffset:1]'}`} />
                </svg>
                <span>
                  {rule.label}
                  <span className="sr-only">, {met ? metLabel : unmetLabel}</span>
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default GlassPasswordInput
