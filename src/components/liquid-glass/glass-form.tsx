'use client'

// GlassForm — a form that knows what is wrong with it, and says so once. Send it with a field that
// fails its check, and the first such field has the caret, every one of them shakes, and each says
// what it wants under itself. Send it whole, and the fields wait while the button says so.
//
//   <GlassForm
//     onSubmit={async ({ email }: { email: string }) => {
//       if (await taken(email)) return { email: 'That address has an account.' }
//     }}
//   >
//     <GlassField name="email">
//       <GlassFieldLabel>Email</GlassFieldLabel>
//       <GlassInput type="email" required className="w-full" />
//       <GlassFieldError match="valueMissing">Enter your email.</GlassFieldError>
//     </GlassField>
//     <GlassFormMessage sent="You are in." />
//     <GlassFormSubmit pendingLabel="Joining" successLabel="Joined">Join</GlassFormSubmit>
//   </GlassForm>
//
// `onSubmit` runs only once the browser finds every value right. It gets the values as a plain
// object (a name that comes more than once is an array; the button that was pressed is in it, if it
// has a `name`) and may return a Promise: until it settles the fields are inert and a second submit
// does nothing. What it returns, or rejects with, as `{ name: message }` stands under the GlassField
// of that name, which gets the focus; a message for a name no GlassField has, and a rejection that is
// an Error, go to GlassFormMessage. A new value takes its field's message away.
// `summary` is a heading: with it, everything that is wrong is also listed over the fields, each
// line a way to its field: a red GlassAlert, which unfolds and folds away. A long form wants it; a short one does not.
//
// GlassFormSubmit is a GlassButton that says how it goes (Save, Saving, Saved) and is as wide as
// its longest word from the start; GlassFormReset puts the first values back; GlassFormMessage is
// one line about the form as a whole. Switch, Checkbox, RadioGroup and RangeSlider go back
// with the rest; a value you keep yourself stays as you say: set it in `onReset`.
//
// The browser owns the checks and the values, UI SDK's Field when a message shows and where the
// focus goes; the kit owns what the form says while it is sent and after. Needs @ui-sdk/core and
// @ui-sdk/react. Without WebGL2 only its buttons change: they are plain ones.
// COPY VERBATIM. MIT, see LICENSE.

import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type FormHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react'
import { flushSync, useFormStatus } from 'react-dom'

import { GlassAlert } from './glass-alert'
import { GlassButton, type GlassButtonProps } from './glass-button'
import { GlassFieldFormContext, fieldWidth } from './glass-field'
import { GlassSwap, followGlass } from './glass-layer'
import { FOCUS, Glyph, TONE } from './glass-parts'
import { GlassSpinner } from './glass-spinner'

/** What a form holds: a string or a File for each name, an array where a name comes more than once. */
export type GlassFormValues = Record<string, FormDataEntryValue | FormDataEntryValue[]>
/** What is wrong, by the name of the field. */
export type GlassFormErrors = Record<string, ReactNode>
export type GlassFormState = 'idle' | 'pending' | 'sent'

type Answer = void | GlassFormErrors

export type GlassFormProps<Values extends object = GlassFormValues> = {
  children?: ReactNode
  /** Runs with the values once every check has passed. Return a Promise to keep the form pending; return (or reject with) `{ name: message }` to say what is wrong. Left out, the form is the browser's own (`action`, `method`). */
  onSubmit?: (values: Values, event: FormEvent<HTMLFormElement>) => Answer | Promise<Answer>
  /** Called with what `onSubmit` threw or rejected with, when that was not `{ name: message }`. */
  onSubmitError?: (error: unknown) => void
  /** A heading (`Check these fields`): with it, what is wrong is also listed over the fields. Write it in the page's language. */
  summary?: ReactNode
  className?: string
} & Omit<FormHTMLAttributes<HTMLFormElement>, 'children' | 'className' | 'onSubmit'>

export type GlassFormSubmitProps = {
  /** What it says at rest. Default `'Submit'`. */
  children?: string
  /** What it says while the form is being sent. Default `'Sending'`. */
  pendingLabel?: string
  /** What it says once the form was sent, until a value changes. Default `'Sent'`. */
  successLabel?: string
} & Omit<GlassButtonProps, 'children' | 'type' | 'asChild' | 'icon' | 'iconPosition'>

export type GlassFormResetProps = Omit<GlassButtonProps, 'type' | 'asChild'>

export type GlassFormMessageProps = {
  /** A line of your own, in `tone`. Left out, the line says how the form stands. */
  children?: ReactNode
  /** The colour of your own line: `red` (default), read out at once, or `green`, read out when there is a pause. */
  tone?: 'red' | 'green'
  /** The line once the form was sent. Default: none. */
  sent?: ReactNode
  /** The line when the form could not be sent and nothing else says why. Default `'That did not work. Try again.'`. */
  failed?: ReactNode
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

type Status = { state: GlassFormState; /** What was said of the form as a whole. */ said: ReactNode; /** It could not be sent, and nothing said why. */ failed: boolean }
const IDLE: Status = { state: 'idle', said: null, failed: false }
const FormContext = createContext<Status>(IDLE)

const FOCUSABLE = ':is(input:not([type=hidden]), textarea:not([data-slot=listbox-form-input]), select, button, [tabindex="0"]):not(:disabled)'
/** Puts the focus on the control of this field: the one that is wrong, or what in it takes the focus (a radio of a group). */
function focusField(field?: HTMLElement | null) {
  const control = field?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? field
  const target = control?.matches(FOCUSABLE) ? control : control?.querySelector<HTMLElement>(FOCUSABLE)
  target?.focus()
}
const WRONG = '[data-slot="field"][data-invalid]'

/** Nobody has the focus: what had it was taken away or turned off. */
const nowhere = () => !document.activeElement || document.activeElement === document.body

function valuesOf(form: HTMLFormElement, submitter: HTMLElement | null) {
  const data = new FormData(form, submitter)
  const entry = (name: string) => {
    const all = data.getAll(name)
    return [name, all.length > 1 ? all : all[0]] as const
  }
  return Object.fromEntries(Array.from(new Set(data.keys()), entry))
}

/** `{ name: message }`, or null for anything else (an Error, a Response, nothing). */
function errorsOf(answer: unknown): GlassFormErrors | null {
  if (typeof answer !== 'object' || answer === null || ![Object.prototype, null].includes(Object.getPrototypeOf(answer))) return null
  const said = Object.entries(answer).filter(([, message]) => message)
  return said.length ? Object.fromEntries(said) : null
}

export function GlassForm<Values extends object = GlassFormValues>({ children, onSubmit, onSubmitError, onReset, onInput, summary, className = '', ...rest }: GlassFormProps<Values>) {
  const [errors, setErrors] = useState<GlassFormErrors>({})
  const [status, setStatus] = useState(IDLE)
  const form = useRef<HTMLFormElement>(null)
  // The submit that is running: its number, and 0 for none. A reset or an unmount drops its answer.
  const running = useRef(0)
  const count = useRef(0)
  /** One has been refused in this turn: it has the focus. */
  const refused = useRef<EventTarget | null>(null)
  useEffect(() => () => void (running.current = 0), [])

  const answer = (said: GlassFormErrors | null, failed = false, by?: HTMLElement | null) => {
    running.current = 0
    // What no field here is called is about the form.
    const fields = new Map(Array.from(form.current?.querySelectorAll<HTMLElement>('[data-slot="field"][data-name]') ?? [], (field) => [field.dataset.name, field]))
    const whole = said && Object.entries(said).filter(([name]) => !fields.has(name))
    const show = () => {
      setErrors(said ?? {})
      setStatus({ state: said || failed ? 'idle' : 'sent', said: whole?.length ? whole.map(([name, message]) => <span key={name} className="block">{message}</span>) : null, failed })
    }
    if (!said) return show()
    // The first field with a message gets the focus, unless the user has gone on to something outside the form.
    const here = nowhere() || document.activeElement === by || !!form.current?.contains(document.activeElement)
    if (here)
      for (const name of Object.keys(said)) {
        // An `invalid`, as after the browser's own checks: the glass shakes, and the field does not have its message read
        // out by itself (the one with the focus is read with it). Not on the control, which passed its checks and may
        // have an `onInvalid` of yours.
        const field = fields.get(name)
        ;(field?.querySelector('[data-glass-host]') ?? field)?.dispatchEvent(new Event('invalid'))
      }
    flushSync(show)
    if (here) focusField(form.current?.querySelector<HTMLElement>(WRONG))
  }

  // Where the focus was as the fields took it away with them.
  const left = useRef<HTMLElement | null>(null)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    // (A form in a dialog written inside this one sends its own.)
    if (!onSubmit || event.target !== event.currentTarget) return
    event.preventDefault()
    if (running.current) return
    const id = (running.current = ++count.current)
    const { submitter } = event.nativeEvent as SubmitEvent
    let result: Answer | Promise<Answer>
    let waits = false
    try {
      result = onSubmit(valuesOf(event.currentTarget, submitter) as Values, event)
      waits = typeof (result as { then?: unknown } | undefined)?.then === 'function'
      if (!waits && !errorsOf(result)) return answer(null)
    } catch (error) {
      result = Promise.reject(error)
    }
    // What was said before goes first: the same answer again shakes the fields and takes the focus again.
    setErrors({})
    setStatus({ ...IDLE, state: waits ? 'pending' : 'idle' })
    // The fields are about to refuse the focus: it waits on the button.
    if (waits && document.activeElement?.closest('[data-slot="field"]')) {
      submitter?.focus({ preventScroll: true })
      left.current = document.activeElement as HTMLElement
    }
    void Promise.resolve(result).then(
      (said) => id === running.current && answer(errorsOf(said), false, submitter),
      (error: unknown) => {
        if (id !== running.current) return
        const said = errorsOf(error)
        answer(said, !said, submitter)
        if (!said) onSubmitError?.(error)
      },
    )
  }

  const clear = useCallback((name: string) => setErrors(({ [name]: _, ...others }) => others), [])
  const pending = status.state === 'pending'
  // (A button that stands in a field went inert with it: it has the focus back.)
  useEffect(() => {
    if (pending) return
    if (left.current && nowhere()) left.current.focus({ preventScroll: true })
    left.current = null
  }, [pending])
  const around = useMemo(() => ({ errors, pending, clear }), [errors, pending, clear])
  return (
    <form
      ref={form}
      aria-busy={pending || undefined}
      onSubmit={submit}
      // (The browser goes to the first control whose `invalid` nobody has taken: a Checkbox or a Select with a label of its own, however far down, past the fields that have said it already.)
      onInvalidCapture={(event) => {
        // (Asked twice in one turn, `checkValidity()` and then `reportValidity()`, the first is the first again. One that is not to be seen takes no focus.)
        if (refused.current && refused.current !== event.target) return event.preventDefault()
        if ((event.target as HTMLElement).checkVisibility?.() === false) return
        refused.current = event.target
        setTimeout(() => (refused.current = null))
      }}
      onReset={(event) => {
        onReset?.(event)
        if (event.defaultPrevented || event.target !== event.currentTarget) return
        running.current = 0
        setErrors({})
        setStatus(IDLE)
      }}
      onInput={(event) => {
        onInput?.(event)
        // What was sent is not what stands here any more.
        if (status.state === 'sent') setStatus(IDLE)
      }}
      className={`flex ${fieldWidth(className)} flex-col gap-6 ${className}`}
      {...rest}
    >
      <GlassFieldFormContext.Provider value={around}>
        <FormContext.Provider value={status}>
          {summary && <Summary heading={summary} />}
          {children}
        </FormContext.Provider>
      </GlassFieldFormContext.Provider>
    </form>
  )
}

type Wrong = { field: HTMLElement; label: string; message: string }

/** Everything that is wrong, over the fields. It reads what the fields say, so it never says anything else, and a line goes as its field is put right. */
function Summary({ heading }: { heading: ReactNode }) {
  const id = useId()
  const mark = useRef<HTMLSpanElement>(null)
  const [wrong, setWrong] = useState<Wrong[]>([])
  useEffect(() => {
    const form = mark.current?.closest('form')
    if (!form) return
    const read = () => {
      const next = Array.from(form.querySelectorAll<HTMLElement>(WRONG), (field) => ({
        field,
        // (The label's first part: the word after it, Optional, is not its name. A Checkbox brings a label of its own.)
        label: ((label) => label?.firstElementChild ?? label)(field.querySelector('[data-slot="field-label"]') ?? field.querySelector('label'))?.textContent ?? '',
        message: field.querySelector('[data-slot="field-error"]')?.textContent ?? field.querySelector<HTMLInputElement>(':invalid')?.validationMessage ?? '',
      }))
      setWrong((before) => (before.length === next.length && next.every((w, i) => w.field === before[i].field && w.message === before[i].message) ? before : next))
    }
    const watch = new MutationObserver(read)
    watch.observe(form, { subtree: true, childList: true, characterData: true, attributeFilter: ['data-invalid'] })
    return () => watch.disconnect()
  }, [])
  // A line that goes takes the fields up, and their glass with them. (As it unfolds, GlassAlert says so itself.)
  useLayoutEffect(() => {
    const form = mark.current?.closest('form')
    if (form) followGlass(form)
  }, [wrong.length])
  return (
    <>
      {/* (By which it finds its form while there is nothing to say.) */}
      <span ref={mark} hidden />
      {/* (A group and not an alert: the focus goes to the first field that is wrong, and that is what is read.) */}
      <GlassAlert tone="red" role="group" aria-labelledby={id} open={wrong.length > 0} title={<span id={id}>{heading}</span>}>
        <ul>
          {wrong.map(({ field, label, message }, i) => (
            <li key={i}>
              {/* A line of text that wraps and leads to its field, as a link does */}
              <button type="button" onClick={() => focusField(field)} className={`cursor-pointer rounded-[6px] py-0.5 text-start underline-offset-2 hover:underline ${FOCUS}`}>
                {label && <span className="font-medium">{label}: </span>}
                {message}
              </button>
            </li>
          ))}
        </ul>
      </GlassAlert>
    </>
  )
}

const Spinner = () => <GlassSpinner size="sm" label="" />

/** What the button says: letter by letter, as every glass button's label changes. (An element of its own: the GlassSwap around a button's label sees it stay the same.) */
function Words({ idle, pending, sent }: { idle: string; pending: string; sent: string }) {
  const { state: own } = useContext(FormContext)
  const state = useFormStatus().pending ? 'pending' : own
  const row = 'col-start-1 row-start-1 inline-flex items-center gap-2'
  return (
    <span className="grid place-items-center">
      {/* As wide as the longest of the three, so that nothing beside the button moves. */}
      <span aria-hidden className={`invisible ${row}`}>{idle}</span>
      <span aria-hidden className={`invisible ${row}`}><Spinner />{pending}</span>
      <span aria-hidden className={`invisible ${row}`}><Spinner />{sent}</span>
      <span className={row}>
        <GlassSwap>
          {state === 'pending' ? <Spinner /> : state === 'sent' ? <Glyph name="check" /> : null}
          {state === 'pending' ? pending : state === 'sent' ? sent : idle}
        </GlassSwap>
      </span>
    </span>
  )
}

/** The button that sends the form: Apple's blue, unless you bring a `bg-*` of your own or `material="clear"`. */
export function GlassFormSubmit({ children = 'Submit', pendingLabel = 'Sending', successLabel = 'Sent', material = 'tinted', className = '', onClick, ...rest }: GlassFormSubmitProps) {
  const { state: own } = useContext(FormContext)
  const state = useFormStatus().pending ? 'pending' : own
  const pending = state === 'pending'
  const colour = material === 'tinted' && !/(^|\s)!?bg-/.test(className) ? TONE.blue.solid : ''
  return (
    <>
      <GlassButton
        type="submit"
        material={material}
        aria-busy={pending || undefined}
        // (Pending it keeps the focus, and a press does nothing.)
        onClick={(event, details) => (pending ? event.preventDefault() : onClick?.(event, details))}
        className={`${colour} ${className}`}
        {...rest}
      >
        <Words idle={children} pending={pendingLabel} sent={successLabel} />
      </GlassButton>
      <span role="status" className="sr-only">
        {pending ? pendingLabel : state === 'sent' ? successLabel : ''}
      </span>
    </>
  )
}

/** Puts every field back to its first value and takes the messages away. */
export function GlassFormReset({ children = 'Reset', disabled, ...rest }: GlassFormResetProps) {
  const { state } = useContext(FormContext)
  return (
    <GlassButton type="reset" disabled={disabled || state === 'pending'} {...rest}>
      {children}
    </GlassButton>
  )
}

/** One line about the form as a whole: that it was sent, or why it was not. It takes no room while it has nothing to say. */
export function GlassFormMessage({ children, tone = 'red', sent, failed = 'That did not work. Try again.', className = '', ...rest }: GlassFormMessageProps) {
  const status = useContext(FormContext)
  const own = children !== undefined && children !== null && children !== false
  const red = own ? tone === 'red' && children : (status.said ?? (status.failed && failed))
  const green = own ? tone === 'green' && children : status.state === 'sent' && sent
  // (Both are on the page from the start: a line that comes with its words in it may not be read out.)
  return (
    <div className={`text-sm leading-5 text-pretty ${red || green ? '' : 'sr-only'} ${className}`} {...rest}>
      <p role="alert" className={TONE.red.text}>
        {red && <span data-glass-in="" className="block">{red}</span>}
      </p>
      <p role="status" className={TONE.green.text}>
        {green && <span data-glass-in="" className="block">{green}</span>}
      </p>
    </div>
  )
}

export default GlassForm
