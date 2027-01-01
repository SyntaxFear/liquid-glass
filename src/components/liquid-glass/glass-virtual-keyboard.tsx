'use client'

// GlassVirtualKeyboard — a keyboard on the screen, for a page that has none: a till, a wall, a television.
//
//   [q][w][e][r][t][y][u][i][o][p]
//    [a][s][d][f][g][h][j][k][l]
//   ⇧  [z][x][c][v][b][n][m]  ⌫      ⇧ once: one capital; twice: all of them; held: as long as it is
//   123  [       space       ] [return]
//
//   <GlassInput aria-label="Name" inputMode="none" />
//   <GlassVirtualKeyboard />
//
// It writes where the caret is: in the field that has the focus, or had it last, or in the one you name
// (`target`). To that field it is a keyboard: it hears `keydown`, `beforeinput` and `input`, may refuse a key, and
// what was written can be undone. Return sends a form as it does on a real one. A press never takes the focus
// away from the field, and is none outside a list or a pane that is open there. `inputMode="none"` on the field keeps a phone's own keyboard away.
//
// The pane is GlassPanel's, how the keys are pressed stands in glass-keys.tsx. Digits alone are
// GlassNumberKeypad's, a shortcut that is shown GlassKbd's. Needs @ui-sdk/core and @ui-sdk/react.
// COPY VERBATIM. MIT, see LICENSE.

import { bindPersistentLayer } from '@ui-sdk/core'
import { useEffect, useImperativeHandle, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode, type RefObject } from 'react'

import { usePageLocale } from './glass-dates'
import { PAD_SIZES, PadKey, usePad, type PadSize } from './glass-keys'
import { GlassPanel, type GlassPanelProps } from './glass-panel'
import { Glyph, ownHeight, upTo } from './glass-parts'

export type GlassVirtualKeyboardSize = PadSize
/** Rows of letters, three or more, each one text (`qwertyuiop`). `shifted`: what they are with Shift, where that is not their capitals. */
export type GlassVirtualKeyboardLayout = { rows: readonly string[]; shifted?: readonly string[] }
export type GlassVirtualKeyboardLabels = {
  /** The keyboard, for a screen reader. */
  keyboard: string
  shift: string
  capsLock: string
  delete: string
  /** On the space bar. */
  space: string
  /** On the key that ends a line or sends the form. */
  enter: string
  /** The key `#+=`, for a screen reader. */
  more: string
}
const LABELS: GlassVirtualKeyboardLabels = { keyboard: 'Keyboard', shift: 'Shift', capsLock: 'Caps lock', delete: 'Delete', space: 'space', enter: 'return', more: 'More signs' }

export type GlassVirtualKeyboardProps = {
  /** The field it writes in. Without it, the one that has the focus, or had it last. */
  target?: RefObject<HTMLElement | null>
  /** Its letters: a layout by name, or rows of your own for another alphabet. Default `qwerty`. */
  layout?: 'qwerty' | 'azerty' | 'qwertz' | GlassVirtualKeyboardLayout
  /** Keys of yours beside the space bar, each with the text it writes: `['@', '.com']`. Five have room, of four letters each at the most. */
  extra?: readonly string[]
  /** A key goes down as its real one does, while somebody types in the field. Default false. */
  listen?: boolean
  /** The keys are 40, 48 or 64 px tall. Default `md`. */
  size?: GlassVirtualKeyboardSize
  /** Whose capitals the letters have. Default: the page's language. */
  locale?: string
  disabled?: boolean
  /** The keyboard's own words. */
  labels?: Partial<GlassVirtualKeyboardLabels>
} & Omit<GlassPanelProps, 'children'>

const LAYOUTS: Record<'qwerty' | 'azerty' | 'qwertz', GlassVirtualKeyboardLayout> = {
  qwerty: { rows: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'] },
  azerty: { rows: ['éèêëàâçîôû', 'azertyuiop', 'qsdfghjklm', 'wxcvbn'] },
  // (The capital of ß is SS to a browser: that is two letters.)
  qwertz: { rows: ['qwertzuiopü', 'asdfghjklöä', 'yxcvbnmß'], shifted: ['QWERTZUIOPÜ', 'ASDFGHJKLÖÄ', 'YXCVBNMẞ'] },
}
const SIGNS = {
  signs: ['1234567890', '-/:;()$&@"', ".,?!'"],
  more: ['[]{}#%^*+=', '_\\|~<>€£¥•', ".,?!'"],
}
/** What a key does that writes nothing. */
const [SHIFT, DELETE, ENTER, LETTERS, DIGITS, MORE] = ['Shift', 'Backspace', 'Enter', 'to:letters', 'to:signs', 'to:more']
/** So many columns, two letters, the space bar keeps. */
const LEAST = 4
/** A second press of Shift within this (ms) locks it. */
const TWICE = 350

// ── The field ───────────────────────────────────────────────────────────────

type Field = HTMLInputElement | HTMLTextAreaElement
const NO_TEXT = /^(button|checkbox|color|date|datetime-local|file|hidden|image|month|radio|range|reset|submit|time|week)$/
const isText = (el: unknown): el is HTMLElement => (el instanceof HTMLInputElement ? !NO_TEXT.test(el.type) : el instanceof HTMLTextAreaElement || (el instanceof HTMLElement && el.isContentEditable))
const isField = (el: HTMLElement): el is Field => el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement
/** Whether something can be written in it now. */
const takes = (el: HTMLElement) => el.getClientRects().length > 0 && !el.closest('[inert]') && (isField(el) ? !el.readOnly && !el.matches(':disabled') : el.isContentEditable)

/** The last whole character of a text: an emoji is several of a text's units. */
const lastOf = (text: string) => ('Segmenter' in Intl ? ([...new Intl.Segmenter().segment(text)].at(-1)?.segment ?? '') : ([...text].at(-1) ?? ''))

/** What stands in a number that is none yet (`1.`, `-`): its field is asked for its value and says nothing. */
const drafts = new WeakMap<Field, { text: string; shown: string }>()
const NUMBER = /^(-?(\d+(\.\d+)?|\.\d+)(e[+-]?\d+)?)?$/i

/** Writes without the focus: the keys have it, for somebody who goes from one to the next with the arrows. */
function writeAside(el: Field, text: string | null) {
  const draft = drafts.get(el)
  const was = draft?.shown === el.value ? draft.text : el.value
  // (An `email` or a `number` does not say where its caret is: there it is written at the end.)
  const from = el.selectionStart ?? was.length
  const to = el.selectionEnd ?? was.length
  const inputType = text === null ? 'deleteContentBackward' : text === '\n' ? 'insertLineBreak' : 'insertText'
  const what = { bubbles: true, inputType, data: text }
  if (!el.dispatchEvent(new InputEvent('beforeinput', { ...what, cancelable: true }))) return
  const begin = text === null && from === to ? from - lastOf(was.slice(0, from)).length : from
  const room = el.maxLength < 0 ? Infinity : el.maxLength - (was.length - (to - begin))
  const next = (text ?? '').slice(0, Math.max(0, room))
  if (begin === to && !next) return
  if (el.selectionStart === null) {
    const whole = was.slice(0, begin) + next + was.slice(to)
    if (el.type === 'number') {
      if (/[^\d.e+-]/i.test(next)) return
      drafts.set(el, { text: whole, shown: NUMBER.test(whole) ? whole : el.value })
      if (!NUMBER.test(whole)) return
    }
    // (Past React, which would otherwise not hear of it.)
    const { set } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!
    set!.call(el, whole)
  } else el.setRangeText(next, begin, to, 'end')
  el.dispatchEvent(new InputEvent('input', what))
}

/** As the browser does it: the form's first button that sends is pressed, or a form of one field is sent. */
function send(el: HTMLInputElement) {
  const { form } = el
  if (!form) return
  const all = [...form.elements]
  const button = all.find((one): one is HTMLButtonElement | HTMLInputElement => (one instanceof HTMLButtonElement || one instanceof HTMLInputElement) && (one.type === 'submit' || one.type === 'image'))
  if (button) return void button.click()
  if (all.filter((one) => one instanceof HTMLInputElement && isText(one)).length === 1) form.requestSubmit()
}

/** The field that had the focus last, also before there was a keyboard: one that comes with a press on “Keyboard” writes in the field one was in. */
let before: HTMLElement | undefined
if (typeof document !== 'undefined') document.addEventListener('focusin', ({ target }) => isText(target) && (before = target))

/** One key into the field, as a keyboard's: the field hears of it first and may keep it for itself. */
function strike(el: HTMLElement, key: string, aside: boolean) {
  const had = document.activeElement
  const tell = (type: string) => el.dispatchEvent(new KeyboardEvent(type, { key, bubbles: true, cancelable: true, composed: true }))
  const goes = tell('keydown')
  if (goes && takes(el)) {
    const command = (name: string, text?: string) => document.execCommand(name, false, text)
    if (key === ENTER && el instanceof HTMLInputElement) {
      if (aside) el.dispatchEvent(new Event('change', { bubbles: true }))
      send(el)
    } else if (aside && isField(el)) writeAside(el, key === DELETE ? null : key === ENTER ? '\n' : key)
    // (What is written by a command the browser does not tell of before: a field that has to know where its caret was hears it from here.)
    else if (el.dispatchEvent(new InputEvent('beforeinput', { bubbles: true, cancelable: true, inputType: key === DELETE ? 'deleteContentBackward' : key === ENTER ? (isField(el) ? 'insertLineBreak' : 'insertParagraph') : 'insertText', data: key === DELETE || key === ENTER ? null : key }))) {
      // (The browser's own way: it can be undone, and is an edit to whoever listens.)
      const done = key === DELETE ? command('delete') : key !== ENTER ? command('insertText', key) : isField(el) ? command('insertText', '\n') : command('insertParagraph')
      // (Nothing to delete says no, too.)
      if (!done && key !== DELETE && isField(el)) writeAside(el, key === ENTER ? '\n' : key)
      // (Text of yours that is written in takes the focus as it is.)
      if (aside && had instanceof HTMLElement) had.focus({ preventScroll: true })
    }
  }
  tell('keyup')
}

/** The keys of a real keyboard that are down now, as they are named there. */
function useListen(on: boolean) {
  const [held, setHeld] = useState<readonly string[]>([])
  useEffect(() => {
    if (!on) return
    // By where the key is: what it types may be another by the time it is let go of.
    const down = new Map<string, string>()
    const show = () => setHeld([...down.values()])
    const press = (event: KeyboardEvent) => {
      if (!event.isTrusted || !event.key || !isText(document.activeElement)) return
      // (While ⌘ is held a Mac does not say that another key was let go of.)
      if (event.metaKey || event.ctrlKey) return
      down.set(event.code, event.key)
      show()
    }
    const release = (event: KeyboardEvent) => down.delete(event.code) && show()
    const clear = () => {
      down.clear()
      show()
    }
    addEventListener('keydown', press, true)
    addEventListener('keyup', release, true)
    addEventListener('blur', clear)
    return () => {
      removeEventListener('keydown', press, true)
      removeEventListener('keyup', release, true)
      removeEventListener('blur', clear)
      setHeld([])
    }
  }, [on])
  return held
}

export function GlassVirtualKeyboard({
  target,
  layout = 'qwerty',
  extra = [],
  listen = false,
  size = 'md',
  locale: asked,
  disabled = false,
  labels: own,
  className = '',
  ref,
  ...rest
}: GlassVirtualKeyboardProps) {
  const labels = { ...LABELS, ...own }
  const locale = usePageLocale(asked)
  const [page, setPage] = useState<'letters' | 'signs' | 'more'>('letters')
  const [shift, setShift] = useState<'off' | 'once' | 'lock'>('off')
  const { rows, shifted } = typeof layout === 'string' ? LAYOUTS[layout] : layout

  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current as HTMLDivElement, [])
  /** The field that had the focus last. */
  const last = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const note = (el: EventTarget | null) => {
      if (isText(el) && !root.current?.contains(el)) last.current = el
    }
    // (One in a dialog does not write behind it.)
    if (before?.closest('[role=dialog]') === root.current?.closest('[role=dialog]')) note(before ?? null)
    note(document.activeElement)
    const onFocus = (event: FocusEvent) => note(event.target)
    document.addEventListener('focusin', onFocus)
    return () => document.removeEventListener('focusin', onFocus)
  }, [])

  // Somebody writes with it in what is open: to UI SDK a press on it is none outside of that. (Under the dim of a dialog it cannot be pressed: there it goes into the dialog.)
  useEffect(() => bindPersistentLayer(root.current!), [])

  // Shift: when it was pressed last, and whether something was written while a finger was on it.
  const pressed = useRef({ at: -Infinity, used: false })
  const press = (key: string) => {
    if (key === SHIFT) {
      const now = performance.now()
      const twice = now - pressed.current.at < TWICE
      pressed.current = { at: now, used: false }
      return setShift(shift === 'off' ? 'once' : shift === 'once' && twice ? 'lock' : 'off')
    }
    pressed.current.at = -Infinity
    if (key.startsWith('to:')) return setPage(key.slice(3) as typeof page)
    const el = target?.current ?? last.current
    if (el && takes(el)) {
      // Somebody who goes over the keys with a keyboard stays there; else the caret is seen where it writes.
      const aside = !!root.current?.contains(document.activeElement)
      if (!aside && document.activeElement !== el) el.focus({ preventScroll: true })
      strike(el, key, aside)
    }
    if (root.current?.querySelector(`[data-glass-key=${SHIFT}][data-held]`)) pressed.current.used = true
    else if (shift === 'once' && key !== DELETE) setShift('off')
  }
  const { ref: pad, down, handlers } = usePad({
    press,
    // (Enter and Space press the key that has the focus.)
    read: ({ key }: ReactKeyboardEvent) => (key === DELETE || (key.length === 1 && key !== ' ') ? key : undefined),
    runs: [DELETE],
    early: [SHIFT],
    lifted: () => pressed.current.used && setShift('off'),
    leavesFocus: true,
    off: disabled,
  })

  const heard = useListen(listen && !disabled)
  const isDown = (value: string) => value === down || heard.some((one) => one === value || (value.length === 1 && one.toLocaleLowerCase(locale) === value.toLocaleLowerCase(locale)))

  const large = page === 'letters' && shift !== 'off'
  const lines = useMemo(() => {
    const split = (row: string) => ('Segmenter' in Intl ? [...new Intl.Segmenter().segment(row)].map((one) => one.segment) : [...row])
    if (page !== 'letters') {
      // (Beside four rows of letters the first signs of the other page stand here too, and nothing jumps.)
      const [first, ...others] = SIGNS[page]
      return [first, ...(rows.length > 3 ? [SIGNS[page === 'signs' ? 'more' : 'signs'][0]] : []), ...others].map(split)
    }
    if (large && shifted) return shifted.map(split)
    return rows.map((row) => split(row).map((char) => (large ? char.toLocaleUpperCase(locale) : char)))
    // (Rows that you write in place are others on every render.)
  }, [page, large, locale, rows.join('\n'), shifted?.join('\n')])

  // Every key is two columns wide. In the last row Shift and Delete share what the letters leave, a key and a half each at least.
  const letters = rows.map((row, i) => lines[i]?.length ?? row.length)
  const cols = Math.max(20, ...rows.map((row, i) => 2 * Math.max([...row].length, letters[i]) + (i === rows.length - 1 ? 6 : 0)))
  const s = PAD_SIZES[size]
  const key = (value: string, at: string, columns: string, content: ReactNode, { label, bare = false, word = false, pressed: on }: { label?: string; bare?: boolean; word?: boolean; pressed?: boolean } = {}) => (
    <PadKey key={at} value={value} size={size} variant={bare ? 'bare' : 'quiet'} down={isDown(value)} disabled={disabled} word={word} aria-label={label} aria-pressed={on} style={{ gridColumn: columns }} className={word ? '@max-md:text-[13px]! @max-xs:text-xs!' : ''}>
      {content}
    </PadKey>
  )
  // Keys of yours share what the space bar can spare, the widest gives way first. (What has no room is not shown.)
  const side = extra.length > 2 ? 3 : extra.length ? 4 : 5
  const spare = cols - 2 * side - LEAST
  const beside = extra.slice(0, Math.floor(spare / 2)).map((text) => Math.max(2, Math.min(4, [...text].length)))
  while (beside.reduce((sum, n) => sum + n, 0) > spare) beside[beside.lastIndexOf(Math.max(...beside))]--
  const bar = cols - 2 * side - beside.reduce((sum, n) => sum + n, 0)
  return (
    <GlassPanel
      role="group"
      aria-label={rest['aria-labelledby'] ? undefined : labels.keyboard}
      {...rest}
      ref={root}
      className={`@container flex flex-col p-2 ${upTo(className, 'w-[min(40rem,100vw-2rem)]')} ${/(^|\s)!?rounded-/.test(className) ? '' : s.pane} ${className}`}
    >
      {/* (A keyboard stands from the left in every language, and moves nothing that lies under it.) */}
      <div
        ref={pad}
        dir="ltr"
        data-drawer-no-drag=""
        data-carousel-no-drag=""
        style={{ gridTemplateColumns: `repeat(${cols},minmax(0,1fr))` }}
        className={`grid min-h-0 flex-1 gap-x-1 gap-y-1.5 @md:gap-x-1.5 ${ownHeight(className) ? 'auto-rows-[minmax(0,1fr)]' : s.rows}`}
        {...handlers}
      >
        {lines.map((line, row) => {
          const end = row === lines.length - 1
          const rest = cols - 2 * line.length
          const wide = Math.floor(rest / 2)
          // (Five signs in the last row are wider than letters.)
          const each = end && page !== 'letters' ? Math.floor((cols - 6) / line.length) : 2
          const first = end && page !== 'letters' ? Math.floor((cols - each * line.length) / 2) : wide
          return [
            end &&
              (page === 'letters'
                ? key(SHIFT, 'shift', `1 / span ${wide}`, <Glyph name={shift === 'lock' ? 'caps-lock' : 'shift'} className={`${s.icon} ${shift === 'off' ? '' : 'fill-current'}`} />, { label: shift === 'lock' ? labels.capsLock : labels.shift, bare: shift === 'off', pressed: shift !== 'off' })
                : key(page === 'signs' ? MORE : DIGITS, 'shift', `1 / span ${first}`, page === 'signs' ? '#+=' : '123', { label: page === 'signs' ? labels.more : undefined, bare: true, word: true })),
            ...line.map((char, i) => key(char, `${row}-${i}`, `${first + 1 + i * each} / span ${each}`, char)),
            end && key(DELETE, 'delete', `${first + 1 + each * line.length} / -1`, <Glyph name="backspace" className={s.icon} />, { label: labels.delete, bare: true }),
          ]
        })}
        {key(page === 'letters' ? DIGITS : LETTERS, 'page', `1 / span ${side}`, page === 'letters' ? '123' : 'ABC', { bare: true, word: true })}
        {key(' ', 'space', `span ${bar}`, labels.space, { word: true })}
        {extra.slice(0, beside.length).map((text, i) => key(text, `extra-${i}`, `span ${beside[i]}`, text, { word: [...text].length > 1 }))}
        {key(ENTER, 'enter', `span ${side}`, labels.enter, { word: true })}
      </div>
    </GlassPanel>
  )
}

export default GlassVirtualKeyboard
