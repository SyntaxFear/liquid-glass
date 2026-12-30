'use client'

// GlassOnboardingChecklist — the first things to do in an app, in any order: how many are done, and one of
// them open with what it is about and a button that goes there.
//
//   ( ◔ )  Get started                 ⌄  ✕
//          2 of 4 done
//   [✓]    Make an account             ⌄
//   [ ]    Bring your friends          ⌃
//          A trip is better with them.
//          ( Invite )
//
//   <GlassOnboardingChecklist
//     title="Get started"
//     steps={[{ value: 'friends', label: 'Bring your friends', description: '…', action: <GlassSoftButton>Invite</GlassSoftButton> }]}
//     value={done}                       // which are done; your app knows
//     onValueChange={setDone}            // one was ticked by hand
//   />
//
// As the open one gets done the next opens, and the focus goes along if it was in there. It folds to its
// title, and `onDismiss` gives it a button for those who have seen enough: what goes away is yours.
// `readOnly`: only the app says what is done, and the marks are no checkboxes.
// Steps that come one after another, where the next needs the one before, are GlassStepper's.
// Needs @ui-sdk/core and @ui-sdk/react, for Collapsible. COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useId, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'

import { CheckboxPlain } from './controls/Checkbox'
import { GlassCard } from './glass-card'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from './glass-collapsible'
import { Glyph, INK, PICKED, QUIET_ON_GLASS, SHAPED, noWider, mostly, onlyMost, across, ownWidth, useAnswers, useValue } from './glass-parts'
import { GlassPanel } from './glass-panel'
import { GlassProgressCircle } from './glass-progress-circle'
import { GlassSoftButton } from './glass-soft-button'
import { SURFACE_CARD } from './glass-surface'

export type GlassOnboardingStep<T extends string = string> = {
  value: T
  /** What to do, in a few words. */
  label: ReactNode
  /** What it is good for: seen while the step is open. */
  description?: ReactNode
  /** What goes there: a GlassSoftButton, or a link in one. Seen while the step is open. */
  action?: ReactNode
  /** It cannot be ticked yet. Default false. */
  disabled?: boolean
}

export type GlassOnboardingChecklistProps<T extends string = string> = {
  steps: readonly GlassOnboardingStep<T>[]
  /** What it is, in a few words: "Get started". */
  title: ReactNode
  /** What it says in place of that once all are done. */
  doneTitle?: ReactNode
  /** Which steps are done. */
  value?: readonly T[]
  /** Which are done at first, when it keeps that itself. */
  defaultValue?: readonly T[]
  /** Runs when one is ticked, or not any more. */
  onValueChange?: (value: T[]) => void
  /** Nothing is ticked by hand: your app knows what is done. Default false. */
  readOnly?: boolean
  /** Whether the steps are seen: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether they are seen at first, when it keeps that itself. Default true. */
  defaultOpen?: boolean
  /** Runs when it folds to its title, or opens again. */
  onOpenChange?: (open: boolean) => void
  /** Gives it a button that takes it away. That is yours to do. */
  onDismiss?: () => void
  /** What a screen reader says for that button. Default "Dismiss". */
  dismissLabel?: string
  /** How many are done, in words. Default "2 of 4 done". */
  progressLabel?: (done: number, total: number) => string
  /** What a screen reader hears after the name of a step that is done, with `readOnly`. Default "Done". */
  doneLabel?: string
  /** `plain`: a panel in the page. `glass`: a card of glass, over the page or a picture. `bare`: neither, for a card or a panel of yours. Default `plain`. */
  variant?: 'plain' | 'glass' | 'bare'
  /** Which heading the title is, `h1` to `h6`. Its size stays. Default 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** On the whole of it: its width, its place. */
  className?: string
} & Omit<ComponentProps<'div'>, 'title' | 'children' | 'className' | 'defaultValue' | 'onChange'>

const NONE: readonly never[] = []
/** Two lists that hold the same are one answer, whatever their order. */
const keyOf = (value: readonly string[]) => JSON.stringify([...value].sort())

export function GlassOnboardingChecklist<T extends string>({
  steps,
  title,
  doneTitle = title,
  value,
  defaultValue = NONE,
  onValueChange,
  readOnly = false,
  open: given,
  defaultOpen = true,
  onOpenChange,
  onDismiss,
  dismissLabel = 'Dismiss',
  progressLabel = (done, total) => `${done} of ${total} done`,
  doneLabel = 'Done',
  variant = 'plain',
  level = 2,
  className = '',
  ref,
  ...rest
}: GlassOnboardingChecklistProps<T>) {
  const id = useId()
  const root = useRef<HTMLDivElement | null>(null)
  // (The same function from render to render, or a `ref` of yours would be called on each of them.)
  const hold = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  const [open, setOpen] = useValue(given, defaultOpen, onOpenChange)

  // What is ticked is seen at once and told; a parent that answers late, after a second tick, takes none of them back.
  const [ticked, setTicked] = useState<readonly T[]>(value ?? defaultValue)
  const now = useRef(ticked)
  const put = (next: readonly T[]) => {
    now.current = next
    setTicked(next)
  }
  const tell = useAnswers(value && keyOf(value), () => keyOf(now.current), () => put(value ?? NONE))
  const tick = (step: T, on: boolean) => {
    const next = on ? [...now.current, step] : now.current.filter((one) => one !== step)
    put(next)
    tell(keyOf(next))
    onValueChange?.(next)
  }
  const isDone = (step: T) => ticked.includes(step)
  const count = steps.filter((step) => isDone(step.value)).length
  const all = steps.length > 0 && count === steps.length

  // One is open: the first that is not done, until one is chosen (`null`: none). As the open one gets done, the next after it.
  const known = value ?? ticked
  const [chosen, setChosen] = useState<T | null>()
  const at = chosen === null || steps.some((step) => step.value === chosen) ? (chosen as T | null) : (steps.find((step) => !known.includes(step.value))?.value ?? null)
  const was = useRef({ known, at })
  const [, look] = useState({})
  const [said, setSaid] = useState(false)
  useLayoutEffect(() => {
    const before = was.current
    was.current = { known, at }
    // (Kept from now on: what gets done is not closed before the focus is out of it.)
    if (at !== null && chosen !== at) setChosen(at)
    if (keyOf(before.known) === keyOf(known)) return
    setSaid(true)
    const from = steps.findIndex((step) => step.value === before.at)
    // (Another was chosen in the same moment: that one stays.)
    if (from < 0 || at !== before.at || before.known.includes(steps[from].value) || !known.includes(steps[from].value)) return
    // (A dialog or a popover opened in the step still says something: the step waits until it has closed, see onFocus.)
    if (root.current!.querySelectorAll('[data-onboarding-step]')[from].querySelector('[data-onboarding-more] :is([role=dialog],[role=alertdialog]):not([data-closed])')) {
      was.current = before
      return
    }
    const next = [...steps.slice(from + 1), ...steps.slice(0, from)].find((step) => !known.includes(step.value))
    // (The button that was pressed goes out of sight with its step.)
    const rows = root.current!.querySelectorAll<HTMLElement>('[data-onboarding-step]')
    if (rows[from].querySelector('[data-onboarding-more]')?.contains(document.activeElement)) {
      const to = next && rows[steps.indexOf(next)]
      ;(to?.querySelector<HTMLElement>('button') ?? to?.querySelector('input') ?? root.current!.querySelector('button'))?.focus()
    }
    setChosen(next?.value)
  })

  const Heading = `h${level}` as const
  const words = progressLabel(count, steps.length)
  // (Its own width, as a card; no wider than its place.)
  const shared = { ref: hold, ...rest, className: `not-prose ${ownWidth(className) ? across(className) : onlyMost(className) ? mostly(className, 'w-[min(22rem,100%)]') : 'w-88'} ${noWider(className)} min-w-0 ${variant === 'bare' ? '' : 'p-2'} [:where(&)]:text-start ${className}` }
  const inside = (
    <GlassCollapsible open={open} onOpenChange={setOpen}>
      <div className="flex items-center gap-1 ps-2">
        <span aria-hidden className="shrink-0">
          <GlassProgressCircle size="sm" value={count} max={Math.max(1, steps.length)} segments={Math.max(1, steps.length)} celebrate aria-label={words} />
        </span>
        <Heading className="min-w-0 flex-1">
          <GlassCollapsibleTrigger className="py-1.5! ps-2.5! pe-2.5!">
            <span className="min-w-0 wrap-anywhere">
              <span className="block text-[15px] font-semibold">{all ? doneTitle : title}</span>
              <span className={`block text-[13px] font-normal tabular-nums ${QUIET_ON_GLASS}`}>{words}</span>
            </span>
          </GlassCollapsibleTrigger>
        </Heading>
        {onDismiss && (
          <GlassSoftButton size="sm" variant="bare" iconOnly aria-label={dismissLabel} onClick={onDismiss} className="me-1.5">
            <Glyph name="close" />
          </GlassSoftButton>
        )}
      </div>
      <GlassCollapsibleContent className="p-0 pt-1">
        <ul onFocus={() => keyOf(was.current.known) !== keyOf(known) && look({})}>
          {steps.map((step, i) => {
            const done = isDone(step.value)
            const name = `${id}-${i}`
            const more = [step.description, step.action].some((one) => one != null && one !== '' && typeof one !== 'boolean')
            const label = (
              <span id={name} className={`min-w-0 wrap-anywhere ${done ? `font-normal ${QUIET_ON_GLASS}` : ''}`}>
                {step.label}
                {readOnly && done && <span className="sr-only fixed!"> {doneLabel}</span>}
              </span>
            )
            return (
              <li key={step.value} data-onboarding-step="" className="relative flex items-start gap-1 ps-2">
                {/* (In the middle of the ring's column and of the row's first line.) */}
                <span className="flex h-11 w-8 shrink-0 items-center justify-center sm:h-10">
                  {readOnly ? (
                    <span aria-hidden className={`grid size-[18px] place-items-center rounded-full ${done ? PICKED : `ring-[1.5px] ring-current/25 ring-inset ${SHAPED}`}`}>{done && <Glyph name="check" className="size-3" strokeWidth={3} />}</span>
                  ) : (
                    <CheckboxPlain checked={done} disabled={step.disabled} aria-labelledby={name} onChange={(event) => tick(step.value, event.target.checked)} />
                  )}
                </span>
                {more ? (
                  <GlassCollapsible open={at === step.value} onOpenChange={(opens: boolean) => setChosen(opens ? step.value : null)} className="min-w-0 flex-1">
                    <GlassCollapsibleTrigger className="px-2.5!">{label}</GlassCollapsibleTrigger>
                    <GlassCollapsibleContent data-onboarding-more="" className="px-2.5 pb-3">
                      {step.description != null && <div className={`text-[13px] leading-5 text-pretty wrap-anywhere ${QUIET_ON_GLASS}`}>{step.description}</div>}
                      {step.action != null && <div className="mt-2.5 flex flex-wrap gap-2">{step.action}</div>}
                    </GlassCollapsibleContent>
                  </GlassCollapsible>
                ) : (
                  <span className="flex min-h-11 min-w-0 flex-1 items-center px-2.5 py-2 text-sm leading-5 font-medium sm:min-h-10">{label}</span>
                )}
              </li>
            )
          })}
        </ul>
      </GlassCollapsibleContent>
      <span role="status" className="sr-only fixed!">
        {said ? words : ''}
      </span>
    </GlassCollapsible>
  )
  if (variant === 'bare') return <div {...shared}>{inside}</div>
  if (variant === 'glass')
    return (
      <GlassCard {...SURFACE_CARD} {...shared}>
        {inside}
      </GlassCard>
    )
  return (
    <GlassPanel {...shared} className={`${INK} ${shared.className}`}>
      {inside}
    </GlassPanel>
  )
}

export default GlassOnboardingChecklist
