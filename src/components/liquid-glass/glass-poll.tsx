'use client'

// GlassPoll — one question to many people, and what they answered.
//
//   | Where shall we meet?     |      | Where shall we meet?     |     a vote, and each answer fills up to
//   | ( ) At the lake          |  →   | (•) At the lake ▓▓▓  62% |     its share of all of them
//   | ( ) In the park          |      | ( ) In the park ▓    38% |
//
//   <GlassPoll
//     question="Where shall we meet?"
//     options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }]}
//     onValueChange={send}
//   />
//
// `votes` are those of the others: the visitor's own is added here, so the figures are right the moment they vote,
// and stay so while your server is asked. They show once the visitor has voted, for one who has seen them votes with
// the crowd: `results` shows them `always`, or only once it has `ended`. A vote can be changed until then. With
// `multiple` one can choose several, and the value is an array.
//
// The answers lie on one GlassPanel, and the wells are those of RadioGroup and Checkbox. UI SDK's Radio Group and
// Checkbox Group own the behaviour (the form, ARIA), but for the arrow keys: here they only move, and Space votes.
// Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion the shares are simply there. Without WebGL2 the wells
// are plain and the panel is frosted by CSS.
// COPY VERBATIM. MIT, see LICENSE.

import { Checkbox, CheckboxGroup } from '@ui-sdk/react/checkbox'
import { Radio, RadioGroup } from '@ui-sdk/react/radio'
import { useEffect, useId, useRef, useState, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode, type Ref } from 'react'

import { tellForm, useReset } from './controls/shared'
import { CheckWell, RadioWell } from './glass-choice-card'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassPanel } from './glass-panel'
import { EASE, fills, FILLED, Glyph, QUIET, TRACED, useHeld, useInputShake } from './glass-parts'

export type GlassPollOption = {
  /** What the value becomes. */
  value: string
  /** The answer in words. */
  label: string
  /** How many others have chosen it: without the visitor's own vote. */
  votes: number
  /** Before the words. */
  icon?: ReactNode
  disabled?: boolean
}

export type GlassPollProps<Multiple extends boolean = false> = {
  /** What is asked. */
  question: ReactNode
  /** The answers. */
  options: readonly GlassPollOption[]
  /** Several can be chosen: the value is then an array. Default false. */
  multiple?: Multiple
  /** What the visitor has chosen, when it is yours to keep. `null`: nothing yet. */
  value?: Multiple extends true ? readonly string[] : string | null
  /** What they had chosen before, when the poll keeps it itself. */
  defaultValue?: Multiple extends true ? readonly string[] : string | null
  /** Runs with each vote. */
  onValueChange?: (value: Multiple extends true ? string[] : string) => void
  /** When the shares show: once the visitor has `voted` (default), `always`, or only when it has `ended`. */
  results?: 'voted' | 'always' | 'ended'
  /** It is over: the shares show, and nothing can be chosen. Default false. */
  ended?: boolean
  /** With `multiple`: how many others have voted. The shares are then of the people, not of the votes. */
  voters?: number
  /** After the number of votes: "2 days left". */
  note?: ReactNode
  /** How the number of votes is written. Default `1 vote`, `33 votes`, with `voters` `33 people`. */
  votesLabel?: (votes: number) => string
  /** What a screen reader hears after the visitor's own answer once it has ended. Default `Your vote`. */
  ownLabel?: string
  /** What it hears before the shares as they come. Default `Results`. */
  resultsLabel?: string
  disabled?: boolean
  required?: boolean
  /** The vote is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** The language of the numbers. Default: the page's (`<html lang>`). */
  locale?: string
  ref?: Ref<HTMLDivElement>
  /** On the whole of it: its width, its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange' | 'results'>

/** RadioGroup's and Checkbox's `md`. */
const WELL = 22

const listOf = (value: readonly string[] | string | null | undefined) => (value == null ? [] : typeof value === 'string' ? [value] : value)
const real = (votes: number) => (votes > 0 && Number.isFinite(votes) ? votes : 0)

type AnswerProps = {
  option: GlassPollOption
  multiple: boolean
  chosen: boolean
  ended: boolean
  /** What part of all it has, once that is shown. */
  share?: number
  written: string
  ownLabel: string
  disabled: boolean
}

/** One answer: all of the row is its label, and its share fills the row from the start. */
function Answer({ option, multiple, chosen, ended, share, written, ownLabel, disabled }: AnswerProps) {
  const id = useId()
  const pressed = useRef(false)
  const release = () => void (pressed.current = false)
  const off = disabled || !!option.disabled
  const control = {
    id,
    value: option.value,
    disabled: option.disabled,
    'data-poll-well': '',
    'aria-describedby': share === undefined ? undefined : `${id}-share`,
    // (Once it has ended there is nothing to press: the well is still there for the keyboard, and is not seen.)
    className: `cursor-[inherit] outline-none ${ended ? 'absolute inset-0 opacity-0' : `relative z-2 shrink-0 ${multiple ? 'rounded-[6.6px]' : 'rounded-full'}`}`,
    style: ended ? undefined : { width: WELL, height: WELL },
  }
  const swells = () => pressed.current
  return (
    <div
      data-poll-answer=""
      data-glass-pick={ended ? undefined : ''}
      // (The well swells under a press anywhere on the row.)
      onPointerDown={(event: PointerEvent) => void (pressed.current = event.button === 0 && !off)}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      className={`relative isolate flex min-h-11 flex-wrap items-center gap-x-3 overflow-clip rounded-[14px] bg-current/5 px-3 py-2.5 transition-[background-color] duration-150 ${TRACED} has-[[data-poll-well]:focus-visible]:outline-2 has-[[data-poll-well]:focus-visible]:outline-solid has-[[data-poll-well]:focus-visible]:outline-offset-2 has-[[data-poll-well]:focus-visible]:outline-[#3291FF] ${off ? 'cursor-not-allowed opacity-40' : ended ? '' : 'cursor-pointer hover:bg-current/10'}`}
    >
      {share !== undefined && (
        <span
          aria-hidden
          data-poll-share=""
          className={`absolute inset-y-0 start-0 -z-1 transition-[width,background-color] starting:w-0! ${EASE} ${FILLED} forced-colors:top-auto forced-colors:h-1 ${chosen ? 'bg-[#0088ff]/20 dark:bg-[#0091ff]/30' : 'bg-current/10'}`}
          style={{ width: `${+(share * 100).toFixed(2)}%` }}
        />
      )}
      {multiple ? (
        <Checkbox {...control}>{({ checked }) => !ended && <CheckWell on={checked === true} pressed={swells} />}</Checkbox>
      ) : (
        <Radio {...control}>{({ checked }) => !ended && <RadioWell on={checked} pressed={swells} />}</Radio>
      )}
      <label htmlFor={id} className="flex min-w-[min(100%-2.125rem,4.5rem)] flex-1 cursor-[inherit] items-center gap-2 text-[15px] leading-5 font-medium select-none after:absolute after:inset-0 after:z-1 [&_svg]:size-[18px] [&_svg]:shrink-0">
        {option.icon}
        <span data-poll-label="" className="min-w-0 wrap-anywhere hyphens-auto">
          {option.label}
        </span>
        {ended && chosen && <Glyph name="check" />}
      </label>
      {/* (Its room is there before it is, so that no word moves.) */}
      <span className="ms-auto min-w-10 text-end text-[13px] leading-5 font-semibold tabular-nums">
        {share !== undefined && (
          <span className="transition-opacity duration-150 starting:opacity-0">
            <span aria-hidden>
              <GlassCounter value={share} text={written} follow />
            </span>
            <span id={`${id}-share`} className="sr-only">
              {ended && chosen ? `${written}, ${ownLabel}` : written}
            </span>
          </span>
        )}
      </span>
    </div>
  )
}

export function GlassPoll<Multiple extends boolean = false>({
  question,
  options,
  multiple,
  value,
  defaultValue,
  onValueChange,
  results = 'voted',
  ended = false,
  voters,
  note,
  votesLabel,
  ownLabel = 'Your vote',
  resultsLabel = 'Results',
  disabled = false,
  required,
  name,
  locale: ownLocale,
  className = '',
  ref,
  ...rest
}: GlassPollProps<Multiple>) {
  const id = useId()
  const locale = usePageLocale(ownLocale)
  const group = useRef<HTMLDivElement>(null)
  const first = useRef(defaultValue)
  const [own, setOwn] = useState<readonly string[]>(() => listOf(defaultValue))
  const given = value !== undefined
  // (An answer that is not among them any more is none.)
  const chosen = listOf(given ? value : own).filter((one) => options.some((option) => option.value === one))
  useInputShake(group, true)
  // (A form that resets is no vote.)
  useReset(group, given ? null : () => setOwn(listOf(first.current)))

  // (Of several the next one goes on from what was asked for: a `value` of yours may come late.)
  const [, hold, asked] = useHeld(given ? JSON.stringify(chosen) : undefined, '[]')
  const choose = (picked: string[]) => {
    const was: string[] = given && multiple ? JSON.parse(asked.current) : picked
    const next = [...was.filter((one) => picked.includes(one) || !chosen.includes(one)), ...picked.filter((one) => !was.includes(one) && !chosen.includes(one))]
    hold(JSON.stringify(next))
    if (!given) setOwn(next)
    onValueChange?.((multiple ? next : next[0]) as Multiple extends true ? string[] : string)
  }

  // (In a radio group an arrow chooses, and here every answer on the way would be a vote.)
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    // (The one place for Tab stays where it was: from there it leaves the answers, both ways.)
    if (event.key === 'Tab') return event.currentTarget.querySelector<HTMLElement>('[data-poll-well][tabindex="0"]')?.focus()
    const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    const wells = [...event.currentTarget.querySelectorAll<HTMLElement>('[data-poll-well]:not([aria-disabled=true], :disabled)')]
    const at = wells.indexOf(event.target as HTMLElement)
    if (at < 0) return
    event.preventDefault()
    event.stopPropagation()
    const turned = /Left|Right/.test(event.key) && getComputedStyle(event.currentTarget).direction === 'rtl'
    wells[(at + (turned ? -step : step) + wells.length) % wells.length].focus()
  }

  // ── The shares ──
  const shows = ended || results === 'always' || (results === 'voted' && chosen.length > 0)
  const votes = options.map((option) => real(option.votes) + (chosen.includes(option.value) ? 1 : 0))
  const sum = votes.reduce((a, b) => a + b, 0)
  // (Of the people, never fewer than the answer that most of them gave.)
  const all = multiple && voters !== undefined ? Math.max(real(voters) + (chosen.length ? 1 : 0), ...votes) : sum
  const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 })
  /** (What somebody chose is never 0%, and what not all of them did is never 100%.) */
  const write = (share: number) => (share > 0 && share < 0.005 ? `<${percent.format(0.01)}` : percent.format(share < 1 ? Math.min(0.99, share) : share))
  const shares = votes.map((n) => (all ? n / all : 0))
  const amount = new Intl.NumberFormat(locale).format(all)
  const [one, many] = multiple && voters !== undefined ? ['person', 'people'] : ['vote', 'votes']
  const counted = votesLabel ? votesLabel(all) : `${amount} ${all === 1 ? one : many}`

  // As they come after a vote they are said once, all of them.
  const [said, say] = useState('')
  const seen = useRef(shows)
  const words = options.map(({ label }, i) => `${label} ${write(shares[i])}`).join(', ')
  useEffect(() => {
    if (shows && !seen.current) say(`${resultsLabel}: ${words}`)
    if (!shows) say('')
    seen.current = shows
  }, [shows])

  const answers = options.map((option, i) => (
    <Answer
      key={option.value}
      option={option}
      multiple={!!multiple}
      chosen={chosen.includes(option.value)}
      ended={ended}
      share={shows ? shares[i] : undefined}
      written={write(shares[i])}
      ownLabel={ownLabel}
      disabled={disabled}
    />
  ))
  const shared = { ref: group, 'aria-labelledby': `${id}-question`, name, disabled, readOnly: ended, required, className: 'flex flex-col gap-2 outline-none' }

  return (
    <GlassPanel ref={ref} className={`flex min-w-0 flex-col gap-3 p-4 text-start ${fills(className)} ${className}`} {...rest}>
      <p id={`${id}-question`} className="px-1 text-[17px] leading-6 font-semibold text-pretty wrap-anywhere">
        {question}
      </p>
      {multiple ? (
        <CheckboxGroup {...shared} value={[...chosen]} onValueChange={(next: string[]) => choose(next)}>
          {answers}
        </CheckboxGroup>
      ) : (
        <RadioGroup
          {...shared}
          value={chosen[0] ?? null}
          onKeyDownCapture={move}
          onValueChange={(next: string | null) => {
            if (next === null) return
            choose([next])
            // (From none UI SDK tells the form nothing: it does so through the one that was chosen before.)
            if (!chosen.length) tellForm(group.current?.querySelector('input'), 'input', 'change')
          }}
        >
          {answers}
        </RadioGroup>
      )}
      {/* (The dot stands before the note, and is cut off where that has a line of its own.) */}
      <p className={`flex flex-wrap gap-x-4 overflow-x-clip px-1 text-[13px] leading-5 ${QUIET}`}>
        <span className="tabular-nums">{counted}</span>
        {note != null && note !== '' && typeof note !== 'boolean' && (
          <span className="relative min-w-0 wrap-anywhere">
            <span aria-hidden data-poll-dot="" className="absolute -start-2.5">
              ·
            </span>
            {note}
          </span>
        )}
      </p>
      <span role="status" className="sr-only fixed!">
        {said}
      </span>
    </GlassPanel>
  )
}

export default GlassPoll
