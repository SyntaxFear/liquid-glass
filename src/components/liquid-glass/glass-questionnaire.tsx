'use client'

// GlassQuestionnaire — a few questions, one at a time: what an assistant has to know before it goes on,
// or what a new member is asked on the first day.
//
//   ( ▬▬▬▬▬▬ ▬▬▬▬▬▬ ────── ──────  2 of 4 )
//   ( Who is coming?                      )      press an answer, or its number, and the card goes on:
//   ( (•) Just me                      1  )      the question slides away, the next one comes in after
//   ( ( ) Two of us                    2  )      it, and the glass grows or shrinks to what it asks
//   ( ( ) Other…                       3  )
//   ( [ Back ]            Skip   [ Next ] )
//
//   <GlassQuestionnaire
//     aria-label="About your trip"
//     questions={[
//       { id: 'who', title: 'Who is coming?', options: [{ value: 'one', label: 'Just me' }, { value: 'two', label: 'Two of us' }], other: true },
//       { id: 'likes', type: 'multiple', title: 'What do you like?', options: likes },
//       { id: 'pace', type: 'scale', title: 'How full should a day be?', max: 5, minLabel: 'Slow', maxLabel: 'Full' },
//       { id: 'more', type: 'text', title: 'Anything else?' },
//     ]}
//     onComplete={(answers) => plan(answers)}     // { who: 'two', likes: ['food', 'walks'], pace: 3, more: null }
//   />
//
// A question is `single` (the default), `multiple`, `text` or `scale`. `other` adds a choice with a field in
// it: what is written there is the answer. One that is not `required` can be skipped, and its answer is
// `null` then. After the last one all the answers stand on the card, and a press on one goes back to it.
// It keeps the answers itself: `defaultAnswers` is what it starts from, `onAnswersChange` tells you of each
// one, to save them half-way. A Promise from `onComplete` keeps the button busy; if it fails, it can be
// pressed again. Once they are sent the card stays as a record of what was said.
//
// While the focus is in the card (a press anywhere in it is enough), 1 to 9 choose and Enter goes on. It is
// one pane of glass, and what is on it is soft. UI SDK's Radio Group, Checkbox Group and Textarea own the
// choices and the field; the order, the keys and the slide are the kit's own. Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion the questions fade and nothing slides. Without WebGL2 it is a plain
// frosted card. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { isComposing } from '@ui-sdk/core'
import { Checkbox, CheckboxGroup } from '@ui-sdk/react/checkbox'
import { Radio, RadioGroup } from '@ui-sdk/react/radio'
import { Textarea } from '@ui-sdk/react/textarea'
import { useEffect, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'

import { GlassCard } from './glass-card'
import { CheckWell, RadioWell } from './glass-choice-card'
import { useGrow } from './glass-grow'
import { GlassKbd } from './glass-kbd'
import { GlassSwap } from './glass-layer'
import { AUTOFILL, FOCUS_INSIDE, Glyph, noWider, ownWidth, PICKED, TONE } from './glass-parts'
import { SURFACE_CARD } from './glass-popup'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type GlassQuestionOption = {
  /** What the answer becomes. */
  value: string
  /** The choice in a word or two. */
  label: ReactNode
  /** What the word cannot say, under it. */
  description?: ReactNode
  disabled?: boolean
}

export type GlassQuestion = {
  /** Its own among the questions: the name of its answer. */
  id: string
  /** The question. Give it a heading (`<h3>`) where it is one. */
  title: ReactNode
  /** Why it is asked, or what counts as an answer. */
  description?: ReactNode
  /** It cannot be skipped. Default false. */
  required?: boolean
} & (
  | {
      /** One of the options, or (`multiple`) any number of them. Default `single`. */
      type?: 'single' | 'multiple'
      options: readonly GlassQuestionOption[]
      /** One more choice, with a field for an answer of one's own. Default false. */
      other?: boolean
    }
  | { type: 'text'; placeholder?: string }
  | {
      /** Whole numbers from `min` to `max`, side by side: eleven at most. */
      type: 'scale'
      /** Default 1. */
      min?: number
      /** Default 5. */
      max?: number
      /** What the lowest one means. */
      minLabel?: string
      /** What the highest one means. */
      maxLabel?: string
    }
)

/** The value of an option or the words of `other`, an array of them for `multiple`, a text, a number for `scale`, or `null` for none. */
export type GlassAnswer = string | string[] | number | null
export type GlassAnswers = Record<string, GlassAnswer>

/** The words of it. */
export type GlassQuestionnaireLabels = {
  next: string
  back: string
  skip: string
  /** The button that sends the answers. */
  done: string
  /** The choice with a field in it; the field shows it with an ellipsis. */
  other: string
  /** Where one is: `2 of 4`. */
  progress: (question: number, count: number) => string
  /** Over all the answers, after the last question. */
  summary: string
  /** Read out after an answer that can be changed there. */
  change: string
  /** In place of an answer, where there is none. */
  skipped: string
  /** Read out while the answers are on their way. */
  busy: string
  /** What it says when `onComplete` failed. */
  failed: string
}

const LABELS: GlassQuestionnaireLabels = {
  next: 'Next',
  back: 'Back',
  skip: 'Skip',
  done: 'Done',
  other: 'Other',
  progress: (question, count) => `${question} of ${count}`,
  summary: 'Your answers',
  change: 'Change',
  skipped: 'Skipped',
  busy: 'Sending',
  failed: 'That did not work. Try again.',
}

export type GlassQuestionnaireProps = {
  questions: readonly GlassQuestion[]
  /** Runs with every answer, by the `id` of its question. Return a Promise and the button is busy until it settles. */
  onComplete?: (answers: GlassAnswers) => unknown
  /** The answers it starts with. */
  defaultAnswers?: GlassAnswers
  /** Runs with all the answers so far each time one changes. */
  onAnswersChange?: (answers: GlassAnswers) => void
  /** A press on an answer, or its number, goes on to the next question where only one can be chosen. The arrow keys never do. Default true. */
  autoAdvance?: boolean
  /** Shows all the answers after the last question, before they are sent. Default: where there is more than one question. */
  summary?: boolean
  /** It cannot be answered (any more), and is dimmed. Default false. */
  disabled?: boolean
  /** Its words, in the page's language. */
  labels?: Partial<GlassQuestionnaireLabels>
  /** On the card: its width (28rem at most by default), its corners (`rounded-*`). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** What has been done to a question so far, whether or not it is an answer yet. */
type Draft = { picked: string[]; other: boolean; words: string; rate: number | null }
type Drafts = Record<string, Draft>

const OTHER = 'other'
/** How far a question comes from and goes to (px), and for how long: Command's pages. */
const SLIDE = { px: 32, in: 250, out: 150, ease: 'cubic-bezier(0.2,0.8,0.2,1)' }
/** How long an answer is seen to be chosen before the card goes on (ms). */
const SEEN = 350

const choices = (question: GlassQuestion) => ('options' in question ? question.options : [])

function draftOf(question: GlassQuestion, answer: GlassAnswer | undefined): Draft {
  const given = (Array.isArray(answer) ? answer : [answer]).filter((one): one is string => typeof one === 'string')
  if (question.type === 'text') return { picked: [], other: false, words: given[0] ?? '', rate: null }
  const known = given.filter((one) => choices(question).some((option) => option.value === one))
  const words = given.find((one) => !known.includes(one)) ?? ''
  return { picked: known, other: !!words, words, rate: question.type === 'scale' && typeof answer === 'number' && numbersOf(question).includes(answer) ? answer : null }
}

function answerOf(question: GlassQuestion, { picked, other, words, rate }: Draft): GlassAnswer {
  const own = words.trim()
  if (question.type === 'text') return own || null
  if (question.type === 'scale') return rate
  const all = choices(question).flatMap(({ value }) => (picked.includes(value) ? [value] : []))
  if (question.other && other && own) all.push(own)
  if (question.type === 'multiple') return all.length ? all : null
  // (Nothing written yet beside "Other" is no answer.)
  return all[0] ?? null
}

/** An answer in the words of its options. */
function wordsOf(question: GlassQuestion, answer: GlassAnswer): ReactNode {
  if (answer === null) return null
  return (Array.isArray(answer) ? answer : [answer]).map((one, i) => (
    <span key={i}>
      {i > 0 && ', '}
      {choices(question).find((option) => option.value === one)?.label ?? one}
    </span>
  ))
}

const numbersOf = ({ min = 1, max = 5 }: { min?: number; max?: number }) => Array.from({ length: Math.max(1, Math.min(11, Math.floor(max - min) + 1)) }, (_, i) => min + i)

/** Off as a whole, the card is dimmed once, with all that is on it: a button of it does not dim again. */
const ONCE = 'in-[fieldset:disabled]:opacity-100!'
/** A choice on the pane (dimmed alone where it alone is off, see ONCE): a soft capsule as tall as a finger needs, 14 px in from its edge, as Dialog's buttons are. */
const ROW =
  'relative flex min-h-11 cursor-pointer gap-3 rounded-[22px] bg-current/5 py-[11px] ps-[11px] pe-3 text-[16px] leading-[22px] sm:text-[15px] transition-[background-color] duration-150 hover:bg-current/10 has-[[data-checked]]:bg-[#0088ff]/8 dark:has-[[data-checked]]:bg-[#0091ff]/14 group-data-[glass-tone=light]/glass:has-[[data-checked]]:bg-[#0088ff]/8 group-data-[glass-tone=dark]/glass:has-[[data-checked]]:bg-[#0091ff]/14 has-[[role]:disabled]:cursor-not-allowed has-[[role]:disabled]:bg-current/5 has-[[role]:disabled]:opacity-40 in-[fieldset:disabled]:opacity-100! has-[[role]:focus-visible]:outline-2 has-[[role]:focus-visible]:outline-solid has-[[role]:focus-visible]:-outline-offset-2 has-[[role]:focus-visible]:outline-[#3291FF]'
/** Radio Group's and Checkbox's `md`. */
const WELL = { width: 22, height: 22 }

/** The number that chooses it, on a keycap. A touch screen has none. */
const Key = ({ n }: { n: number }) =>
  n > 9 ? null : (
    <span aria-hidden className="ms-auto self-center opacity-70 pointer-coarse:hidden">
      <GlassKbd size="sm">{n}</GlassKbd>
    </span>
  )

type AskProps = {
  id: string
  question: GlassQuestion
  draft: Draft
  labels: GlassQuestionnaireLabels
  onDraft: (draft: Draft) => void
  /** An answer was chosen with a press, on its row. */
  onPress: () => void
}

/** The answers to a question: rows, numbers side by side, or a field. */
function Ask({ id, question, draft, labels, onDraft, onPress }: AskProps) {
  const own = useRef<HTMLInputElement>(null)
  // Where the pointer is down: its well swells. And whether a click is a pointer's: a key's, or a screen reader's, goes on nowhere.
  const pressed = useRef('')
  const byHand = useRef(false)
  const named = { 'aria-labelledby': `${id}-title`, 'aria-describedby': `${id}-about` }

  if (question.type === 'text') {
    return (
      <>
        <Textarea
          {...named}
          autoResize
          rows={3}
          placeholder={question.placeholder}
          value={draft.words}
          onValueChange={(words) => onDraft({ ...draft, words })}
          enterKeyHint="next"
          className={`block w-full resize-none ${NO_BARS} rounded-[22px] bg-current/5 px-4 py-[11px] text-[16px] leading-[22px] transition-[background-color] duration-150 outline-none font-medium placeholder:font-normal placeholder:text-current/60 focus:bg-current/10 sm:text-[15px] ${AUTOFILL}`}
          style={{ minHeight: 'calc(3lh + 22px)', maxHeight: 'calc(8lh + 22px)' }}
        />
        <GlassScrollBar />
      </>
    )
  }

  if (question.type === 'scale') {
    const numbers = numbersOf(question)
    const { minLabel, maxLabel } = question
    const says = (n: number) => (n === numbers[0] ? minLabel : n === numbers.at(-1) ? maxLabel : undefined)
    return (
      <>
        <RadioGroup {...named} value={draft.rate === null ? null : String(draft.rate)} onValueChange={(rate) => onDraft({ ...draft, rate: rate === null ? null : Number(rate) })} className={`flex ${numbers.length > 7 ? 'gap-0.5 sm:gap-1' : 'gap-1.5'}`}>
          {numbers.map((n) => (
            <Radio
              key={n}
              value={String(n)}
              data-glass-pick=""
              aria-label={says(n) ? `${n}, ${says(n)}` : String(n)}
              onPointerDown={() => (byHand.current = true)}
              onKeyDown={() => (byHand.current = false)}
              onClick={() => byHand.current && onPress()}
              className={`h-11 min-w-0 flex-1 cursor-pointer rounded-full text-[15px] font-medium tabular-nums transition-[background-color,color,scale] duration-150 motion-safe:active:scale-[0.97] disabled:cursor-not-allowed ${FOCUS_INSIDE} ${n === draft.rate ? PICKED : 'bg-current/5 hover:bg-current/10'}`}
            >
              {n}
            </Radio>
          ))}
        </RadioGroup>
        {(minLabel || maxLabel) && (
          <div aria-hidden className="mt-2 flex justify-between gap-4 px-2 text-[13px] leading-5 opacity-70">
            <span>{minLabel}</span>
            <span className="text-end">{maxLabel}</span>
          </div>
        )}
      </>
    )
  }

  const several = question.type === 'multiple'
  const Group = several ? CheckboxGroup : RadioGroup
  const Control = several ? Checkbox : Radio
  const Well = several ? CheckWell : RadioWell
  // (By their places: a value of yours may be anything, `other` too.)
  const on = [...question.options.flatMap(({ value }, i) => (draft.picked.includes(value) ? [String(i)] : [])), ...(question.other && draft.other ? [OTHER] : [])]
  const choose = (next: string[]) => onDraft({ ...draft, other: next.includes(OTHER), picked: next.flatMap((i) => question.options[Number(i)]?.value ?? []) })
  const value = several ? { value: on, onValueChange: choose } : { value: on.at(-1) ?? null, onValueChange: (next: string | null) => choose(next === null ? [] : [next]) }

  const row = (key: string, words: (control: string) => ReactNode, option?: GlassQuestionOption) => {
    const place = key === OTHER ? question.options.length : Number(key)
    const control = `${id}-${key}`
    return (
      <div
        key={key}
        data-glass-pick=""
        className={ROW}
        onPointerDown={() => {
          pressed.current = key
          byHand.current = true
        }}
        onPointerUp={() => (pressed.current = '')}
        onPointerLeave={() => (pressed.current = '')}
        onPointerCancel={() => (pressed.current = '')}
      >
        <Control
          id={control}
          value={key}
          disabled={option?.disabled}
          aria-label={key === OTHER ? labels.other : undefined}
          aria-describedby={option?.description ? `${control}-about` : undefined}
          aria-keyshortcuts={place < 9 ? String(place + 1) : undefined}
          onKeyDown={(event) => {
            byHand.current = false
            // (Reached with the arrow keys, "Other" is written in at once: the field has the focus before the letter lands. A number is still the choice of that number.)
            if (key === OTHER && !event.ctrlKey && !event.metaKey && !event.altKey && /^([^\s\d]|Dead)$/u.test(event.key)) own.current?.focus()
          }}
          onClick={() => {
            if (key !== OTHER) return byHand.current && !several ? onPress() : undefined
            // (With several, a press on what is chosen takes it away.)
            if (byHand.current && !(several && draft.other)) own.current?.focus()
          }}
          className={`relative shrink-0 cursor-[inherit] outline-none ${several ? 'rounded-[6.6px]' : 'rounded-full'}`}
          style={WELL}
        >
          <Well on={on.includes(key)} pressed={() => pressed.current === key} />
        </Control>
        {words(control)}
        <Key n={place + 1} />
      </div>
    )
  }
  return (
    <Group {...named} {...(value as object)} className="flex flex-col gap-1.5">
      {question.options.map((option, i) =>
        row(
          String(i),
          (control) => (
            <span className="min-w-0 wrap-anywhere">
              {/* (All of the row is the label.) */}
              <label htmlFor={control} className="block cursor-[inherit] font-medium select-none after:absolute after:inset-0 after:rounded-[inherit]">
                {option.label}
              </label>
              {option.description && (
                <span id={`${control}-about`} className="block pb-0.5 text-[13px] leading-[18px] opacity-70">
                  {option.description}
                </span>
              )}
            </span>
          ),
          option,
        ),
      )}
      {question.other &&
        row(OTHER, () => (
          // (Writing in it chooses it, and so does a press. Coming by with Tab does not.)
          <input
            ref={own}
            type="text"
            data-questionnaire-other=""
            aria-label={labels.other}
            placeholder={`${labels.other}…`}
            value={draft.words}
            onChange={(event) => onDraft({ ...draft, words: event.target.value, other: true, picked: several ? draft.picked : [] })}
            onClick={() => draft.other || onDraft({ ...draft, other: true, picked: several ? draft.picked : [] })}
            enterKeyHint="next"
            className={`-my-[11px] min-w-0 flex-1 cursor-text bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px] ${AUTOFILL}`}
          />
        ))}
    </Group>
  )
}

export function GlassQuestionnaire({ questions, onComplete, defaultAnswers, onAnswersChange, autoAdvance = true, summary = questions.length > 1, disabled = false, labels: own, className = '', ...rest }: GlassQuestionnaireProps) {
  const labels = { ...LABELS, ...own }
  const id = useId()
  const count = questions.length
  const card = useRef<HTMLElement | null>(null)
  const inside = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const view = useRef<HTMLDivElement>(null)
  useGrow(card, inside)

  // What was answered. (The latest is at hand too: two answers may come before React has drawn the first.)
  const [drafts, setDrafts] = useState<Drafts>({})
  const latest = useRef(drafts)
  const draft = (question: GlassQuestion) => latest.current[question.id] ?? draftOf(question, defaultAnswers?.[question.id])
  const answers = (): GlassAnswers => Object.fromEntries(questions.map((question) => [question.id, answerOf(question, draft(question))]))
  const write = (question: GlassQuestion, next: Draft) => {
    const before = answerOf(question, draft(question))
    latest.current = { ...latest.current, [question.id]: next }
    setDrafts(latest.current)
    if (JSON.stringify(before) !== JSON.stringify(answerOf(question, next))) onAnswersChange?.(answers())
  }

  // Where one is: a question, by its name, or all the answers (`null`). `edits`: come from there to change one.
  type Step = string | null
  const [at, setAt] = useState<{ step: Step; index: number; way: 1 | -1; edits: boolean }>({ step: questions[0]?.id ?? '', index: 0, way: 1, edits: false })
  const [left, setLeft] = useState<Step>()
  const place = (step: Step) => (step === null ? count : questions.findIndex((question) => question.id === step))
  // (A question that was taken out meanwhile leaves one at the one in its place.)
  const index = place(at.step) < 0 ? Math.max(0, Math.min(at.index, count - 1)) : place(at.step)
  const question = questions[index] as GlassQuestion | undefined
  const step: Step = at.step === null ? null : (question?.id ?? '')

  const [state, setState] = useState<'open' | 'busy' | 'done' | 'failed'>('open')
  const running = useRef(false)
  const alive = useRef(true)
  const soon = useRef(0)
  useEffect(() => {
    alive.current = true
    return () => void (alive.current = false)
  }, [])

  /** Whether the focus was in the card as it went on: then it goes along. */
  const held = useRef(false)
  const go = (next: Step, edits = false) => {
    held.current = !!inner.current?.contains(document.activeElement)
    if (next === step) return
    // (What it said of the last try does not follow.)
    if (state === 'failed') setState('open')
    setLeft(step)
    setAt({ step: next, index: place(next), way: place(next) > index ? 1 : -1, edits })
  }
  const settle = (worked: boolean) => {
    running.current = false
    if (!alive.current) return
    // The card stays as a record.
    if (worked) go(null)
    setState(worked ? 'done' : 'failed')
  }
  const finish = () => {
    if (running.current) return
    try {
      const work = onComplete?.(answers())
      if (!work || typeof (work as Promise<unknown>).then !== 'function') return settle(true)
      running.current = true
      setState('busy')
      Promise.resolve(work).then(
        () => settle(true),
        () => settle(false),
      )
    } catch {
      settle(false)
    }
  }
  const onward = () => {
    if (at.edits || (index === count - 1 && summary)) return go(null)
    if (index < count - 1) return go(questions[index + 1].id)
    finish()
  }
  const answered = step === null || (!!question && answerOf(question, draft(question)) !== null)
  const ended = step === null || (index === count - 1 && !summary && !at.edits)
  /** By itself, or by a fieldset around it, which tells it nothing. */
  const isOff = () => disabled || !!inner.current?.querySelector(':scope > fieldset')?.matches(':disabled')
  const next = () => {
    if (!answered || isOff() || running.current || state === 'done') return
    if (step === null) finish()
    else onward()
  }
  const latestNext = useRef(next)
  latestNext.current = next
  /** Goes on by itself, once the answer has been seen to be chosen. It never sends them. */
  const goSoon = () => {
    clearTimeout(soon.current)
    if (autoAdvance && !ended) soon.current = window.setTimeout(() => latestNext.current(), SEEN)
  }
  useEffect(() => () => clearTimeout(soon.current), [step, state])

  // One question slides out as the next slides in, from where each is seen: one that is called back on its way out turns round there.
  const shown = useRef(step)
  const runs = useRef(new WeakMap<Element, Animation>())
  useLayoutEffect(() => {
    const el = view.current
    if (!el || shown.current === step) return
    shown.current = step
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const way = at.way * (getComputedStyle(el).direction === 'rtl' ? -1 : 1) * SLIDE.px
    const now = el.querySelector<HTMLElement>(':scope > :not([data-left])')
    const out = el.querySelector<HTMLElement>(':scope > [data-left]')
    const slide = (part: Element, from: Keyframe | null, to: Keyframe, options: KeyframeAnimationOptions) => {
      const { opacity, translate } = getComputedStyle(part)
      const seen = from && !runs.current.has(part) ? from : { opacity, translate }
      runs.current.get(part)?.cancel()
      const run = part.animate(
        [seen, to].map((frame) => (still ? { opacity: frame.opacity } : frame)),
        { easing: SLIDE.ease, ...options },
      )
      runs.current.set(part, run)
      return run
    }
    if (now) slide(now, { opacity: 0, translate: `${way}px` }, { opacity: 1, translate: '0px' }, { duration: SLIDE.in })
    if (out) slide(out, null, { opacity: 0, translate: `${-way}px` }, { duration: SLIDE.out, fill: 'forwards' }).finished.then(() => alive.current && shown.current === step && setLeft(undefined), () => {})
    if (held.current) (now?.querySelector<HTMLElement>('[role=radio][tabindex="0"], [role=checkbox]:enabled, textarea') ?? now?.querySelector<HTMLElement>('[role=group]'))?.focus()
  }, [step, at.way])
  // (Once they are sent, the button that had the focus is gone.)
  useLayoutEffect(() => {
    if (state === 'done' && held.current) view.current?.querySelector<HTMLElement>(':scope > :not([data-left]) [role=group]')?.focus()
  }, [state])

  /** The nth choice of the question, as its number says it. */
  const choose = (digit: number) => {
    if (!question || step === null || question.type === 'text') return false
    if (question.type === 'scale') {
      // (0 is 10 where the scale has none of its own.)
      const n = [digit, digit || 10].find((one) => numbersOf(question).includes(one))
      if (n === undefined) return false
      write(question, { ...draft(question), rate: n })
      goSoon()
      return true
    }
    const rows = view.current?.querySelector(':scope > :not([data-left])')?.querySelectorAll<HTMLElement>('[role=radio], [role=checkbox]')
    const control = rows?.[digit - 1]
    if (!control || control.matches(':disabled')) return false
    control.focus()
    control.click()
    const field = control.parentElement?.querySelector<HTMLElement>('[data-questionnaire-other]')
    // (With several, the number of what is chosen takes it away.)
    if (!field) question.type === 'multiple' || goSoon()
    else if (draft(question).other) field.focus()
    return true
  }
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const el = event.target as HTMLElement
    if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey || isComposing(event) || state === 'busy' || isOff()) return
    if (el.matches('input, textarea, select, [contenteditable]') || !/^\d$/.test(event.key)) return
    if (choose(Number(event.key))) event.preventDefault()
  }
  // (Before the choices hear of it: there Enter would send a form that is around the card.)
  const onEnter = (event: KeyboardEvent<HTMLElement>) => {
    const el = event.target as HTMLElement
    if (event.key !== 'Enter' || event.ctrlKey || event.metaKey || event.altKey) return
    if (el.matches('button:not([role]), a, [role=button]') || (el.matches('textarea') && event.shiftKey)) return
    // (The Enter that ends a word in Japanese is the word's own.)
    if (isComposing(event)) return
    event.preventDefault()
    event.stopPropagation()
    if (event.repeat) return
    // On a choice that is not made yet, with none made, it makes it.
    if (!answered && el.matches('[role=radio][aria-checked=false], [role=checkbox][aria-checked=false]')) el.click()
    else next()
  }

  const busy = state === 'busy'
  const done = state === 'done'
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[38px]'
  const width = `${ownWidth(className) ? '' : 'w-full'} ${/(^|\s)!?(max-)?w-/.test(className) ? noWider(className) : 'max-w-[28rem]'}`
  const back = at.edits ? null : questions[index - 1]?.id

  const panel = (one: Step) => {
    const i = one === null ? count : place(one)
    const asked = questions[i] as GlassQuestion | undefined
    const gone = one !== step
    const key = `${id}-${i}`
    const words = asked ?? { title: labels.summary, description: undefined }
    return (
      <div key={one ?? '\n'} data-left={gone ? '' : undefined} inert={gone || busy} className={gone ? 'absolute inset-x-0 top-0' : ''}>
        <div role={asked ? undefined : 'group'} aria-labelledby={asked ? undefined : `${key}-title`} tabIndex={asked ? undefined : -1} className="px-3.5 outline-none">
          <div className="px-2 pb-4 wrap-anywhere">
            <div id={`${key}-title`} className="text-[17px] leading-[22px] font-semibold text-pretty">
              {words.title}
            </div>
            {/* (What describes the choices: where one is, and why it is asked.) */}
            <div id={`${key}-about`}>
              {asked && count > 1 && <span className="sr-only">{labels.progress(i + 1, count)}. </span>}
              {words.description && <span className="mt-1 block text-[15px] leading-5 text-pretty opacity-70">{words.description}</span>}
            </div>
          </div>
          {asked ? <Ask id={key} question={asked} draft={draft(asked)} labels={labels} onDraft={(next) => write(asked, next)} onPress={goSoon} /> : all()}
        </div>
      </div>
    )
  }

  const all = () => (
    <ul className="flex flex-col gap-0.5">
      {questions.map((one) => {
        const said = wordsOf(one, answerOf(one, draft(one)))
        const line = (
          <>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] leading-[18px] opacity-70">{one.title}</span>
              <span className={`mt-0.5 block text-[15px] leading-5 whitespace-pre-line ${said ? 'font-medium' : 'opacity-70'}`}>{said ?? labels.skipped}</span>
            </span>
            {!done && (
              <>
                <span className="sr-only">{labels.change}</span>
                <Glyph name="pencil" className="opacity-60" />
              </>
            )}
          </>
        )
        const look = 'flex w-full items-center gap-3 rounded-[22px] px-2 text-start wrap-anywhere'
        return (
          <li key={one.id}>
            {done ? (
              <div className={`${look} py-1.5`}>{line}</div>
            ) : (
              // A row of two lines that is pressed, as a menu's
              <button type="button" data-glass-item="" onClick={() => go(one.id, true)} className={`${look} cursor-pointer py-2 transition-[background-color] duration-150 hover:bg-current/10 ${FOCUS_INSIDE}`}>
                {line}
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )

  // (In the order of the questions, whichever is leaving: neither is moved in the page, and keeps what it has.)
  const steps = (left === undefined || left === step || (left !== null && place(left) < 0) ? [step] : [left, step]).sort((a, b) => place(a) - place(b))
  return (
    <GlassCard {...SURFACE_CARD} role="group" aria-disabled={disabled || undefined} className={`group/glass relative ${corners} ${width} ${className}`} {...rest}>
      {/* A press anywhere in the card brings the focus into it, and the keys with it. */}
      <div
        ref={(el) => {
          inner.current = el
          card.current = el?.parentElement ?? null
        }}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        onKeyDownCapture={onEnter}
        className="relative h-full overflow-clip rounded-[inherit] outline-none has-[>fieldset:disabled]:opacity-40"
      >
        <fieldset disabled={disabled} className="contents">
          {/* (The room under it is the buttons', which stand at the foot of the glass, wherever that is on its way.) */}
          <div ref={inside} className={`flow-root ${done ? 'pb-4' : 'pb-[4.875rem]'}`}>
            {count > 1 && (
              <div aria-hidden className="flex items-center gap-4 px-[22px] pt-4.5">
                <span className="flex flex-1 gap-1">
                  {questions.map((one, i) => (
                    // One segment for each question, which Progress has not: it is one tube
                    <span key={one.id} className={`h-1 min-w-0 flex-1 rounded-full transition-[background-color] duration-150 ${i <= index ? 'bg-[#0088ff] dark:bg-[#0091ff]' : 'bg-current/15'}`} />
                  ))}
                </span>
                <span className="text-[13px] leading-5 font-medium tabular-nums opacity-70">
                  <GlassSwap>{labels.progress(Math.min(index + 1, count), count)}</GlassSwap>
                </span>
              </div>
            )}
            <div ref={view} className={`relative ${count > 1 ? 'mt-4' : 'mt-[23px]'}`}>
              {steps.map(panel)}
            </div>
            {state === 'failed' && (
              <p role="alert" className={`px-[22px] pt-4 text-sm leading-5 text-pretty ${TONE.red.text}`}>
                {labels.failed}
              </p>
            )}
          </div>
          {!done && (
            <div className="absolute inset-x-0 bottom-0 flex justify-end gap-2 p-3.5">
              {(at.edits || back !== undefined) && (
                <GlassSoftButton size="xl" aria-disabled={busy || undefined} onClick={() => busy || go(at.edits ? null : (back as string))} className={`me-auto ${ONCE}`}>
                  {labels.back}
                </GlassSoftButton>
              )}
              {question && step !== null && !question.required && (
                <GlassSoftButton
                  size="xl"
                  variant="bare"
                  aria-disabled={busy || undefined}
                  onClick={() => {
                    if (busy) return
                    write(question, draftOf(question, null))
                    onward()
                  }}
                  className="in-[fieldset:disabled]:opacity-70!"
                >
                  {labels.skip}
                </GlassSoftButton>
              )}
              <GlassSoftButton
                size="xl"
                variant="solid"
                aria-disabled={!answered || busy || undefined}
                aria-busy={busy || undefined}
                // (The second click of a double one on Next is not a press on what has come in its place.)
                onClick={(event: MouseEvent) => (step === null && event.detail > 1) || next()}
                className={`min-w-24 aria-busy:cursor-progress! aria-busy:opacity-100! ${ONCE}`}
              >
                <span className="grid place-items-center *:col-start-1 *:row-start-1">
                  <span className={`transition-opacity duration-150 ${busy ? 'opacity-0' : ''}`}>
                    <GlassSwap>{ended ? labels.done : labels.next}</GlassSwap>
                  </span>
                  {busy && <GlassSpinner size="sm" label={labels.busy} />}
                </span>
              </GlassSoftButton>
            </div>
          )}
        </fieldset>
      </div>
    </GlassCard>
  )
}

export default GlassQuestionnaire
