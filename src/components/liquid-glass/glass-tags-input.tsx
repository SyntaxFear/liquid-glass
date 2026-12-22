'use client'

// GlassTagsInput — a field that turns words into chips as they are written.
//
//   ( [ harbour × ] [ night × ]  boa|            )     a comma or Enter, and the word is a chip
//   ( [ harbour × ] [ night × ] [ boats × ] |    )     no room left on the line: the glass grows by one
//   ( [ harbour × ] [ nig|t × ] [ boats × ]      )     press one, and it is written in where it stands
//
//   <GlassField name="tags">
//     <GlassFieldLabel>Tags</GlassFieldLabel>
//     <GlassTagsInput placeholder="Add a tag" className="w-full" />
//   </GlassField>
//
//   <GlassTagsInput aria-label="Guests" validate={(tag) => (tag.includes('@') ? undefined : 'That is not an email address.')} />
//
// The words are the visitor's own. A comma, Enter or leaving the field makes a chip of what is written;
// a list that is pasted (commas, semicolons, lines) becomes as many. A word that is there already is
// not taken twice: its chip nods. Backspace in the empty field takes back the last one in two presses,
// as in GlassMultiSelect, and ← goes into the chips, where Enter opens one to be written in. `max`
// stops at a number. What `validate` finds wrong stays in the field, with its reason as the field's error
// (`<GlassFieldError match="customError">`), and holds the form back. `suggestions` are words to begin
// with, in a list that opens as you write. Each word is sent with the form under `name`. Values out of
// a fixed list are a GlassMultiSelect.
//
// UI SDK's Combobox owns the behaviour (the values, the keys of the chips and the list, the form, ARIA),
// GlassFieldList the list, GlassInputGroup the field, whose glass follows its lines, and GlassChip
// the chips. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted field.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { isComposing } from '@ui-sdk/core'
import { Combobox, ComboboxChip, ComboboxChips, ComboboxInput, type ComboboxProps } from '@ui-sdk/react/combobox'
import { matchRanges } from '@ui-sdk/react/text-match'
import { useLayoutEffect, useMemo, useRef, useState, type ComponentProps } from 'react'

import { GlassChip, useComings } from './glass-chip'
import { GlassFieldList, hasCaret, useFieldOptions, type GlassFieldListProps } from './glass-field-list'
import { GlassInputGroup, INPUT_TEXT, type GlassInputGroupProps } from './glass-input-group'
import { IN_FIELD, LINES, MARKED } from './glass-multi-select'
import { SLIDE, still, useValue } from './glass-parts'

export type GlassTagsInputProps = {
  /** The words, when they are yours to keep, in their order. */
  value?: string[]
  /** The words at first, when the field keeps them itself. */
  defaultValue?: string[]
  /** Runs with the new words. */
  onValueChange?: (value: string[]) => void
  /** Words to choose from, in a list that opens as you write; any other word is taken too. */
  suggestions?: readonly string[]
  /** Looks at a word before it is taken: returns what is wrong with it, or nothing when it is right. */
  validate?: (tag: string) => string | null | undefined
  /** How many there can be at most. */
  max?: number
  /** What the field says once they are there. Default `No more than …`. */
  maxLabel?: (max: number) => string
  /** What a screen reader says of a word that is there already. Default `… is already there`. */
  duplicateLabel?: (tag: string) => string
  /** What a screen reader says for a chip, before its word: a press writes in it. Default `Edit`. */
  editLabel?: string
  /** And for its remove button. Default `Remove`. */
  removeLabel?: string
  /** What a screen reader hears as the list changes and a chip goes: UI SDK's own option. Default its English words (`3 results`, `night removed`). */
  announcement?: ComboboxProps<string, true>['announcement']
  readOnly?: boolean
  required?: boolean
  /** Each word is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** On the glass: its width (`w-80`, `w-full`; 18rem by default) and its corners (`rounded-*`). */
  className?: string
  /** On the native input inside. */
  inputClassName?: string
} & Pick<GlassInputGroupProps, 'size' | 'disabled' | 'shake'> &
  Pick<GlassFieldListProps, 'tempo' | 'surface'> &
  Omit<ComponentProps<typeof ComboboxInput>, 'className' | 'render' | 'size' | 'disabled' | 'required' | 'name' | 'form' | 'max' | 'type'>

/** What stands between two words: a comma of any script, a semicolon, a line, a tab. */
const BETWEEN = /[,;\n\r\t\u060c\u3001\uff0c\uff1b]/
const tidy = (text: string) => text.replace(/\s+/g, ' ').trim()
/** One word, however it is written: `Night` is `night`, and `resume` is not `résumé`. */
const same = (a: string, b: string) => a.localeCompare(b, undefined, { sensitivity: 'accent' }) === 0

const NONE: never[] = []
/** The chip that the arrow keys are at, and the one that is written in. */
const REACHED = 'has-[>button[data-glass-chip-main]:focus]:bg-[#1e6ef4]! [[data-glass-tone]_&]:has-[>button[data-glass-chip-main]:focus]:text-white! has-[>button[data-glass-chip-main]:focus]:text-white! *:data-[glass-chip-main]:outline-none has-[input]:outline-2 has-[input]:outline-solid has-[input]:outline-[#3291FF]'

/** Without `suggestions` there is no list to tell of: the input is a plain one. */
const PlainInput = ({ value, role, 'aria-autocomplete': _a, 'aria-expanded': _e, 'aria-controls': _c, 'aria-haspopup': _h, ...props }: ComponentProps<'input'>) => <input {...props} defaultValue={value} />

export function GlassTagsInput({
  value,
  defaultValue,
  onValueChange,
  suggestions,
  validate,
  max,
  maxLabel = (most) => `No more than ${most}`,
  duplicateLabel = (tag) => `${tag} is already there`,
  editLabel = 'Edit',
  removeLabel,
  announcement,
  placeholder,
  size = 'md',
  disabled = false,
  readOnly = false,
  required,
  name,
  form,
  shake,
  tempo,
  surface,
  className = '',
  inputClassName = '',
  onKeyDown,
  onPaste,
  onBlur,
  onBeforeInput,
  ...rest
}: GlassTagsInputProps) {
  const [values, setValues] = useValue<string[]>(value === null ? NONE : value, defaultValue ?? NONE, onValueChange)
  const options = useMemo(() => (suggestions ?? NONE).filter((word) => !values.some((one) => same(one, word))).map((word) => ({ value: word, label: word })), [suggestions, values])
  const { controller, field, input, root } = useFieldOptions<string, true>(options)
  const [text, setText] = useState('')
  const full = max !== undefined && values.length >= max
  // (UI SDK asks for the list with every letter: it is there while it has something to show.)
  const [asked, setAsked] = useState(false)
  const shows = (typed: string) => !full && options.some(({ label }) => !typed.trim() || matchRanges(label, typed, 'contains').length > 0)
  const open = asked && shows(text)

  const s = LINES[size]
  const lines = useRef<HTMLDivElement>(null)
  useComings(lines)
  // The last chip once Backspace has marked it, the one that is written in, and what a screen reader hears.
  const [mark, setMark] = useState<string | null>(null)
  const marked = mark !== null && mark === values.at(-1)
  const [editing, setEditing] = useState<string | null>(null)
  const [said, setSaid] = useState('')
  const [wrong, setWrong] = useState(false)
  // The words as they are at this moment: one press may finish one chip and take another away.
  const now = useRef(values)
  now.current = values
  const change = (next: string[]) => {
    now.current = next
    controller.setValue(next)
  }

  // A chip that is written in stays the same chip: it goes by a number, not by its word.
  const [ids] = useState(() => new Map<string, number>())
  const count = useRef(0)
  const idOf = (tag: string) => {
    if (!ids.has(tag)) ids.set(tag, count.current++)
    return ids.get(tag)
  }

  const nod = (tag: string) => {
    const chip = lines.current?.querySelectorAll<HTMLElement>('[data-glass-chip]:not([inert])')[values.indexOf(tag)]
    if (!chip) return
    // A sign that must be seen, not a change of state
    chip.animate({ backgroundColor: ['#1e6ef4', '#1e6ef4', ''] }, { duration: 600, easing: 'ease-out' })
    // (On its words themselves: the colour of the chip follows the glass by an `!important`, which no animation passes.)
    // A sign that must be seen, not a change of state
    for (const part of chip.children) part.animate({ color: ['#fff', '#fff', ''] }, { duration: 600, easing: 'ease-out' })
    if (!still()) chip.animate({ translate: ['0 0', '0 4px', '0 0'] }, SLIDE)
  }

  /** What of these words is taken beside `others`, and why the rest is not. */
  const sort = (words: string[], others: string[]) => {
    const taken: string[] = []
    const left: string[] = []
    let why = ''
    let twin: string | undefined
    for (const word of words.map(tidy).filter(Boolean)) {
      // (A suggestion lends it its spelling.)
      const tag = suggestions?.find((one) => same(one, word)) ?? word
      const there = others.find((one) => same(one, tag))
      if (there !== undefined) twin = there
      if (there !== undefined || taken.some((one) => same(one, tag))) continue
      const problem = max !== undefined && others.length + taken.length >= max ? maxLabel(max) : validate?.(tag)
      if (problem) {
        left.push(word)
        why ||= problem
      } else taken.push(tag)
    }
    return { taken, left, why, twin }
  }
  /** The reason is the input's own error, so that the form waits for it and a GlassField shows it. `ask`: at once, not only as the form is sent. */
  const complain = (el: HTMLInputElement, why: string, ask: boolean) => {
    el.setCustomValidity(why)
    if (why && ask) el.reportValidity()
  }

  /** Makes chips of what is written. What cannot be one stays in the field. */
  const add = (el: HTMLInputElement, words: string[], ask: boolean) => {
    const { taken, left, why, twin } = sort(words, now.current)
    if (taken.length) change([...now.current, ...taken])
    if (twin !== undefined) nod(twin)
    setSaid(twin === undefined ? '' : duplicateLabel(twin))
    controller.setQuery(left.join(', '))
    // (UI SDK misses a text that was written and taken in one breath, by a script.)
    if (el.value !== controller.getQuery()) el.value = controller.getQuery()
    setWrong(!!why)
    complain(el, why, ask)
  }
  /** The field is left with something in it. (No list opens over an empty field that nobody is in.) */
  const leave = (el: HTMLInputElement) => {
    add(el, el.value.split(BETWEEN), false)
    controller.setOpen(false)
    setAsked(false)
  }
  /** The chip that is written in, if there is one, is done with, as if it had been left. (A press in the field leaves the focus where it is.) */
  const finish = () => lines.current?.querySelector<HTMLInputElement>('[data-glass-chip] input')?.blur()
  const remove = (tag: string) => {
    // (The focus was on its button, for whoever works without a pointer: it goes back to the field.)
    const held = lines.current?.contains(document.activeElement)
    if (editing !== tag) finish()
    setMark(null)
    setEditing(null)
    setSaid(announcement ? (announcement({ type: 'removed', label: tag }) ?? '') : `${tag} removed`)
    change(now.current.filter((other) => other !== tag))
    if (held) controller.focus()
  }
  /** Puts what was written into a chip in its place; nothing, and it goes. False when it cannot be one. */
  const rename = (tag: string, words: string[], el: HTMLInputElement, ask: boolean) => {
    const at = now.current.indexOf(tag)
    // (Its own × was pressed: it is gone.)
    if (at < 0) return true
    const others = now.current.filter((other) => other !== tag)
    const { taken, why, twin } = sort(words, others)
    complain(el, why, ask)
    if (why) return false
    if (taken.length) {
      const id = idOf(tag) as number
      ids.delete(tag)
      ids.set(taken[0], id)
    }
    if (taken.length !== 1 || taken[0] !== tag) change([...others.slice(0, at), ...taken, ...others.slice(at)])
    if (twin !== undefined) nod(twin)
    setSaid(twin === undefined ? '' : duplicateLabel(twin))
    return true
  }

  const hint = full ? maxLabel(max) : values.length ? undefined : placeholder
  const chips = values.map((tag, i) => (
    <ComboboxChip
      key={idOf(tag)}
      value={tag}
      render={(props) => (
        <GlassChip
          {...props}
          {...(editing !== tag && !readOnly && { role: undefined, 'aria-label': `${editLabel} ${tag}`, onClick: () => (finish(), setEditing(tag)) })}
          size={s.chip}
          disabled={disabled}
          onRemove={readOnly ? undefined : () => remove(tag)}
          removeLabel={removeLabel}
          tabStop={false}
          className={`${IN_FIELD} ${REACHED} ${marked && i === values.length - 1 ? MARKED : ''}`}
        >
          {editing === tag ? (
            <Editing
              tag={tag}
              label={`${editLabel} ${tag}`}
              onDone={(words, el, by) => {
                // (Left with something that cannot be a chip in it, it is what it was.)
                if (words && !rename(tag, words, el, by === 'key') && by === 'key') return false
                setEditing(null)
                if (by === 'key') controller.focus()
                return true
              }}
            />
          ) : (
            tag
          )}
        </GlassChip>
      )}
    />
  ))

  return (
    <Combobox<string, true>
      {...root}
      multiple
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next, details) => {
        setValues(next)
        // (Chosen in the list: what was written of it goes.)
        if (details.reason === 'item-press') queueMicrotask(() => controller.setQuery(''))
      }}
      keepQuery
      onQueryChange={(next, details) => {
        setMark(null)
        if (details.reason === 'input-change') {
          const el = lines.current?.querySelector<HTMLInputElement>(':scope > input')
          el?.setCustomValidity('')
          setWrong(false)
          setSaid('')
          // (The browser filled it in, while the visitor is in another field or before React was there: it is taken as when the field is left.)
          queueMicrotask(() => {
            const filled = lines.current?.querySelector<HTMLInputElement>(':scope > input')
            if (filled && !hasCaret(filled)) leave(filled)
          })
          if (el && hasCaret(el) && BETWEEN.test(next)) {
            const words = next.split(BETWEEN)
            // (Behind the last comma something new has begun.)
            const begun = words.pop() ?? ''
            queueMicrotask(() => {
              add(el, words, true)
              if (begun.trim()) controller.setQuery([controller.getQuery(), begun.trimStart()].filter(Boolean).join(', '))
            })
          }
        }
        setText(next)
      }}
      open={open}
      onOpenChange={(next, details) => {
        setAsked(next)
        if (next && !shows(controller.getQuery())) details.cancel()
      }}
      maxSelected={max}
      announcement={announcement}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      form={form}
    >
      <GlassFieldList query={text} tempo={tempo} surface={surface}>
        <GlassInputGroup {...field} size={size} disabled={disabled} shake={shake} className={className}>
          <ComboboxChips
            ref={lines}
            data-input-group-lines=""
            // (A press on a chip, or between the chips, leaves the caret in the field.)
            onMouseDown={(event) => event.target instanceof HTMLInputElement || event.preventDefault()}
            className={`relative flex min-w-0 flex-1 flex-wrap items-center gap-1 ${s.box}`}
          >
            {chips}
            <ComboboxInput
              enterKeyHint="done"
              {...rest}
              render={suggestions ? input.render : PlainInput}
              aria-invalid={wrong || undefined}
              placeholder={hint}
              onBeforeInput={(event) => {
                onBeforeInput?.(event)
                if (full) event.preventDefault()
              }}
              onKeyDown={(event) => {
                onKeyDown?.(event)
                if (event.defaultPrevented || isComposing(event)) return
                const el = event.currentTarget
                if (event.key === 'Enter' && el.value.trim() && !(open && controller.getHighlighted() !== null)) {
                  event.preventDefault()
                  return add(el, el.value.split(BETWEEN), true)
                }
                const back = event.key === 'Backspace' && el.value === '' && values.length > 0 && !readOnly
                // Marked first. (Held down, it empties the text and stops there.)
                if (back && (!marked || event.repeat)) {
                  event.preventDefault()
                  if (!event.repeat) setMark(values[values.length - 1])
                } else setMark(null)
              }}
              onPaste={(event) => {
                onPaste?.(event)
                const el = event.currentTarget
                const list = event.clipboardData.getData('text')
                if (event.defaultPrevented || readOnly || !BETWEEN.test(list.trim())) return
                event.preventDefault()
                add(el, (el.value.slice(0, el.selectionStart ?? 0) + list + el.value.slice(el.selectionEnd ?? 0)).split(BETWEEN), true)
              }}
              onBlur={(event) => {
                onBlur?.(event)
                setMark(null)
                // (Not when the focus only goes to a chip, or the whole window is left for another.)
                const el = event.currentTarget
                if (el === document.activeElement || lines.current?.contains(event.relatedTarget) || !el.value.trim()) return
                leave(el)
              }}
              // As wide as its text, on a line of its own where it does not fit after the chips.
              style={{ flexBasis: `${Math.max(text.length, hint?.length ?? 0) + 1}ch` }}
              className={`max-w-full min-w-8! grow text-ellipsis ${s.input} ${values.length ? 'ms-1' : ''} ${INPUT_TEXT} ${inputClassName}`}
            />
            {/* What the first Backspace marked, or became of a word, for whoever does not see it. */}
            <span role="status" className="sr-only">
              {marked ? mark : said || (full ? maxLabel(max) : '')}
            </span>
          </ComboboxChips>
        </GlassInputGroup>
      </GlassFieldList>
    </Combobox>
  )
}

/** The word of a chip while it is written in: an input as wide as its text, letter for letter where the word was. */
function Editing({ tag, label, onDone }: { tag: string; label: string; onDone: (words: string[] | null, input: HTMLInputElement, by: 'key' | 'blur') => boolean }) {
  const [text, setText] = useState(tag)
  const input = useRef<HTMLInputElement>(null)
  const over = useRef(false)
  useLayoutEffect(() => {
    input.current?.focus({ preventScroll: true })
    input.current?.setSelectionRange(tag.length, tag.length)
  }, [tag])
  const done = (words: string[] | null, by: 'key' | 'blur') => {
    if (over.current || !input.current) return
    // (Done with a key, it hands the focus on, and is left by that.)
    over.current = true
    over.current = onDone(words, input.current, by)
  }
  return (
    <span className="inline-grid max-w-full align-top text-[16px] sm:text-[length:inherit]">
      <span aria-hidden className="invisible min-w-[1ch] overflow-clip pe-px whitespace-pre [grid-area:1/1]">
        {text}
      </span>
      <input
        ref={input}
        aria-label={label}
        size={1}
        value={text}
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="done"
        onChange={(event) => {
          const next = event.target.value
          event.target.setCustomValidity('')
          setText(next)
          if (BETWEEN.test(next)) done(next.split(BETWEEN), 'key')
        }}
        // The keys are its own while it is written in, not the chip's.
        onKeyDown={(event) => {
          event.stopPropagation()
          if (isComposing(event) || (event.key !== 'Enter' && event.key !== 'Escape')) return
          event.preventDefault()
          done(event.key === 'Enter' ? [text] : null, 'key')
        }}
        onBlur={() => done([text], 'blur')}
        className="w-full min-w-0 bg-transparent font-medium outline-none [grid-area:1/1]"
      />
    </span>
  )
}

export default GlassTagsInput
