'use client'

// GlassSignInButtons — the ways to sign in, one under another: one press at a time, and what came of it.
//
//   ( ✉    Continue with email      )
//   (            Last used           )
//   ( ⚿  Continue with a passkey   )      pressed: a spinner stands where the icon was,
//   ( ▦    Continue with work       )      and the others wait
//
//   <GlassSignInButtons onSignIn={(way) => auth.signIn(way)} last="email">
//     <GlassSignInButton value="email" icon={<Mail />}>Continue with email</GlassSignInButton>
//     <GlassSignInButton value="passkey" icon={<Key />}>Continue with a passkey</GlassSignInButton>
//     <GlassSignInButton value="work" icon={<Building />} asChild><a href="/auth/work">Continue with work</a></GlassSignInButton>
//   </GlassSignInButtons>
//
// `onSignIn` is told which way and returns its promise: until that settles nothing else can be pressed.
// One that fails says so under the buttons; one that was called off (an AbortError: a window that was
// closed) says nothing. A page that is left for the sign-in and comes back is ready again.
//
// It knows no service and keeps nothing: the marks and the names are yours, and so is the way there.
// On a card or a panel they are soft buttons, `variant="glass"` is for the page itself.
// Needs @ui-sdk/core and @ui-sdk/react, for the look of GlassButton. COPY VERBATIM. MIT, see LICENSE.

import { cloneElement, createContext, useContext, useEffect, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from 'react'

import { BUTTON_FALLBACK, BUTTON_SIZES } from './glass-button'
import { GlassLayer, GlassStyles, GlassSwap, offProps } from './glass-layer'
import { FOCUS, QUIET_ON_GLASS, TONE, fills, giveWay, onlyChild, softButton } from './glass-parts'
import { GlassSpinner } from './glass-spinner'
import { DEFAULT_SURFACE, useGlassSurface } from './glass-surface'

export type GlassSignInButtonsProps = {
  /** One GlassSignInButton for each way. */
  children: ReactNode
  /** Runs on a press, with the `value` of the button. Return a promise: until it settles that one is busy and the others wait. */
  onSignIn?: (value: string) => unknown
  /** The `value` of the way that was taken the last time: it says so. */
  last?: string | null
  /** The words for that. Default "Last used". */
  lastLabel?: string
  /** `stack`: one under another. `row`: side by side, for short names, as many as there is room for. Default `stack`. */
  layout?: 'stack' | 'row'
  /** `plain`: soft buttons, for a card or a panel. `glass`: buttons of glass, for the page. Default `plain`. */
  variant?: 'plain' | 'glass'
  /** 40 or 48 px tall. Default `lg`. */
  size?: 'md' | 'lg'
  /** Which one is under way, where you know it better: on the page that one comes back to, for instance. */
  pending?: string | null
  /** What a screen reader is told meanwhile. Default "Signing in". */
  pendingLabel?: string
  /** What stands under them when it failed, or a function that says it from the error (`null` for nothing). Default "That did not work. Try again." */
  errorLabel?: ReactNode | ((error: unknown) => ReactNode)
  /** What went wrong, where you know it from elsewhere. It stands until the next press. */
  error?: ReactNode
  /** Nothing can be pressed. Default false. */
  disabled?: boolean
  /** What the group is called for a screen reader. Default "Ways to sign in". */
  label?: string
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className'>

export type GlassSignInButtonProps = {
  /** Which way this is: what `onSignIn` is told, and what `last` and `pending` name. */
  value: string
  /** Its mark: an icon, or the service's own as its rules ask for it. */
  icon?: ReactNode
  /** Your own element, a link, with the button's look. It goes where it goes: `onSignIn` is not told. Default false. */
  asChild?: boolean
} & Omit<ComponentProps<'button'>, 'value'>

type Around = {
  busy: string | null
  last?: string | null
  lastLabel: string
  row: boolean
  glass: boolean
  size: 'md' | 'lg'
  disabled: boolean
  press: (value: string) => void
}
const AroundContext = createContext<Around | null>(null)

const FAILED = 'That did not work. Try again.'
const calledOff = (error: unknown) => error instanceof Error && error.name === 'AbortError'
const says = (words: ReactNode) => words !== null && words !== undefined && words !== '' && typeof words !== 'boolean'

export function GlassSignInButtons({
  children,
  onSignIn,
  last,
  lastLabel = 'Last used',
  layout = 'stack',
  variant = 'plain',
  size = 'lg',
  pending,
  pendingLabel = 'Signing in',
  errorLabel = FAILED,
  error,
  disabled = false,
  label = 'Ways to sign in',
  className = '',
  ...rest
}: GlassSignInButtonsProps) {
  const [own, setOwn] = useState<string | null>(null)
  // What we say ourselves, and since which `error` of yours.
  const [said, setSaid] = useState<{ words: ReactNode; over: ReactNode } | null>(null)
  const run = useRef<object | null>(null)
  const given = useRef(error)
  given.current = error
  // (Another `error` of yours, or none: what was said over the last one is past, and the same words again are news.)
  if (said && !Object.is(said.over, error)) setSaid(null)
  const busy = pending ?? own
  const words = busy !== null ? null : said && Object.is(said.over, error) ? said.words : error

  // (A page the browser had kept, with the sign-in it was left for still under way.)
  useEffect(() => {
    const back = (event: PageTransitionEvent) => {
      if (!event.persisted) return
      run.current = null
      setOwn(null)
    }
    window.addEventListener('pageshow', back)
    return () => window.removeEventListener('pageshow', back)
  }, [])

  const press = (value: string) => {
    if (run.current || busy !== null || disabled) return
    const mine = (run.current = {})
    setSaid({ words: null, over: error })
    const end = (failed?: { error: unknown }) => {
      if (run.current !== mine) return
      run.current = null
      setOwn(null)
      if (failed) setSaid({ words: typeof errorLabel === 'function' ? errorLabel(failed.error) : calledOff(failed.error) ? null : errorLabel, over: says(given.current) ? error : given.current })
    }
    let work: unknown
    try {
      work = onSignIn?.(value)
    } catch (thrown) {
      return end({ error: thrown })
    }
    if (typeof (work as PromiseLike<unknown> | undefined)?.then !== 'function') {
      // (You tell of it in `pending` and `error`: what you say there stands.)
      setSaid(null)
      return end()
    }
    setOwn(value)
    ;(work as PromiseLike<unknown>).then(
      () => {
        // (It answered, and did not fail: an `error` that you still give is what it answered. The same words again would be no change.)
        if (run.current === mine) setSaid(null)
        end()
      },
      (thrown: unknown) => end({ error: thrown }),
    )
  }

  const row = layout === 'row'
  return (
    <AroundContext.Provider value={{ busy, last, lastLabel, row, glass: variant === 'glass', size, disabled, press }}>
      <div role="group" aria-label={label} aria-busy={busy !== null || undefined} className={`not-prose flex min-w-0 flex-col ${fills(className)} ${className}`} {...rest}>
        <GlassStyles />
        <div className={`flex gap-2 ${row ? 'flex-wrap' : 'flex-col'}`}>{children}</div>
        {/* (There from the start, or a screen reader would not hear what comes into it.) */}
        <div className={`text-sm leading-5 text-pretty wrap-break-word ${says(words) ? 'mt-3 text-center' : 'sr-only fixed!'}`}>
          <p role="alert" className={TONE.red.text}>
            {says(words) && (
              <span data-glass-in="" className={variant === 'glass' ? 'mx-auto block w-fit max-w-full rounded-2xl bg-white/85 px-3 py-1 backdrop-blur-md dark:bg-[#2c2d31]/85' : 'block'}>
                {words}
              </span>
            )}
          </p>
        </div>
        <span role="status" className="sr-only fixed!">
          {busy !== null ? pendingLabel : ''}
        </span>
      </div>
    </AroundContext.Provider>
  )
}

export function GlassSignInButton({ value, icon, asChild = false, disabled = false, className = '', type = 'button', onClick, children, ...rest }: GlassSignInButtonProps) {
  const around = useContext(AroundContext)
  if (!around) throw new Error('GlassSignInButton stands in GlassSignInButtons.')
  const { busy, last, lastLabel, row, glass, size } = around
  const surface = useGlassSurface(undefined, DEFAULT_SURFACE)
  const mine = busy === value
  const waits = busy !== null && !mine
  const off = disabled || around.disabled
  const child = asChild ? onlyChild<ComponentProps<'a'>>(children) : null

  const press = (event: MouseEvent<HTMLElement>) => {
    if (busy !== null || off) return event.preventDefault()
    child?.props.onClick?.(event as MouseEvent<HTMLAnchorElement>)
    onClick?.(event as MouseEvent<HTMLButtonElement>)
    if (!child && !event.defaultPrevented) around.press(value)
  }
  const all = `${child?.props.className ?? ''} ${className}`
  // (As tall as its words where they need two lines, so the height is a least one.)
  const look = glass
    ? `relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold select-none transition-opacity duration-150 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 [&_svg]:shrink-0 ${FOCUS} ${BUTTON_SIZES[size]} ${BUTTON_FALLBACK}`
    : softButton(size === 'lg' ? 'xl' : 'lg')
  // (Side by side they share the row, and what goes under the others fills its own.)
  const shape = `${row ? 'flex-1 basis-32' : 'w-full'} min-w-0 whitespace-normal! px-4! ${/(^|\s)!?(h|min-h|size)-/.test(all) ? '' : `h-auto! ${size === 'lg' ? 'min-h-12 py-1.5' : 'min-h-10 py-0.5'}`} ${row ? '' : 'grid! grid-cols-[1fr_auto_1fr]'} aria-busy:cursor-progress`
  const classes = `${giveWay(all, `${look} ${shape}`)} ${all}`
  const mark = size === 'lg' ? 'size-[18px]' : 'size-4'
  const content = (words: ReactNode) => (
    <>
      {glass && <GlassLayer surface={surface} pull />}
      {/* The icon's place is there also without one, for the spinner: nothing moves as it comes. */}
      <span aria-hidden className={`grid shrink-0 place-items-center justify-self-start ${mark} ${row && !icon ? 'absolute inset-0 m-auto' : ''}`}>
        <GlassSwap>{mine ? <GlassSpinner size="sm" label="" /> : (icon ?? null)}</GlassSwap>
      </span>
      <span className={`min-w-0 leading-5 text-balance wrap-anywhere ${row ? 'text-start' : 'text-center'} ${mine && row && !icon ? 'opacity-0' : ''}`}>
        {words}
        {/* (Under the name and not at the end: a narrow button has no room beside it.) */}
        {last === value && lastLabel && (
          <span className={`block text-xs leading-4 font-medium ${QUIET_ON_GLASS}`}>{lastLabel}</span>
        )}
      </span>
      {!row && <span aria-hidden />}
    </>
  )
  const props = {
    ...rest,
    onClick: press,
    'aria-busy': mine || undefined,
    ...(glass ? { 'data-glass-host': '' } : { 'data-glass-pick': '' }),
    className: classes,
  }
  if (child) return cloneElement(child, { ...props, ...offProps(child, off || undefined), ...(waits ? { 'aria-disabled': true } : {}) } as Record<string, unknown>, content(child.props.children))
  return (
    // kit-ok: a layout inside, which GlassSwap in GlassSoftButton and GlassButton is not for
    <button {...props} type={type} disabled={off} aria-disabled={waits || undefined}>
      {content(children)}
    </button>
  )
}

export default GlassSignInButtons
