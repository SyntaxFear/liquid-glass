'use client'

// GlassCodeEditor — a field to write code in: coloured as it is typed, with the keys an editor has.
//
//   | theme.json                              (⧉) |
//   |   1  {                                      |
//   | ▌ 2    "radius": 12,|                       |     the line one is in, a little darker
//   |   3    "blur": }                            |     a line with something wrong in it
//   |   ⚠ Line 3: a value is missing              |     and what that is: press it to go there
//
//   <GlassCodeEditor aria-label="Theme" lang="json" value={text} onValueChange={setText} />
//   <GlassCodeEditor name="query" lang="sql" rows={6} highlight={(code, lang) => lines} />
//   <GlassCodeEditor lang="json" value={text} problems={[{ line: 3, message: 'A value is missing.' }]} />
//
// It looks as GlassCodeBlock does: its panel, letters and colours, and the same `highlight` for another language.
// The field is the browser's own text area, whose letters are clear, over the same letters in colour: typing,
// marking, the clipboard, undo, search in the page and what a phone or a screen reader does are the browser's.
//
// Tab moves the marked lines a step in and Shift+Tab a step back; Escape first, and Tab goes on to the next thing on
// the page. Enter keeps the indent, a bracket brings its other half. ⌘ or Ctrl with / makes a comment of
// the lines, Alt with an arrow key moves them, with Shift too it copies them. What the keys do is glass-code-keys.ts.
//
// A GlassField around it gives it a label, a hint and errors; a form gets the text under `name`. It grows from `rows`
// to `maxRows` lines, then scrolls. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 the panel is frosted by CSS.
// COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { useFieldControl } from '@ui-sdk/react/field'
import { memo, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type TextareaHTMLAttributes, type Ref } from 'react'

import { KIND } from './glass-code-block'
import { backspace, comment, enter, indent, matching, moveLines, outdent, pair, type GlassCodeEdit } from './glass-code-keys'
import { linesOf, tokensOf, type GlassCodeLang, type GlassCodeToken } from './glass-code-tokens'
import { GlassCopyButton } from './glass-copy-button'
import { GlassPanel } from './glass-panel'
import { FOCUS_INSIDE, Glyph, QUIET, ROW_CORNERS, TONE, ownHeight, placed, useAnswers, useInputShake } from './glass-parts'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { useSideFade } from './glass-side-fade'

export type { GlassCodeKind, GlassCodeLang, GlassCodeToken } from './glass-code-tokens'

/** Something that is wrong in a line. */
export type GlassCodeProblem = {
  /** The line it is in, from 1. */
  line: number
  /** What it is, for people. */
  message: string
}

/** Every word it brings itself. */
export type GlassCodeEditorLabels = {
  /** The field, where nothing else names it. `Code` */
  editor: string
  /** What a screen reader hears of its keys. `Tab indents. Press Escape, then Tab, to leave.` */
  keys: string
  /** The button that copies. `Copy code` */
  copy: string
  /** Before a problem: `{n}` is its line. `Line {n}` */
  line: string
}

const LABELS: GlassCodeEditorLabels = { editor: 'Code', keys: 'Tab indents. Press Escape, then Tab, to leave.', copy: 'Copy code', line: 'Line {n}' }

export type GlassCodeEditorProps = {
  /** The text, when it is yours to keep. */
  value?: string
  /** What is there at first, and again when its form resets. */
  defaultValue?: string
  /** Runs with the text on every change. */
  onValueChange?: (value: string) => void
  /** The language it is coloured as: `tsx`, `ts`, `js`, `json`, `css`, `html`, `bash`, or any that `highlight` knows. Default `text`. */
  lang?: GlassCodeLang | (string & {})
  /** Reads the code in place of the kit's own: the lines, each its runs of letters with a `kind`, a `className` or a `style`. Keep the function the same between renders. */
  highlight?: (code: string, lang: string) => GlassCodeToken[][]
  /** Lines with something wrong in them. They are marked, and listed under the code. */
  problems?: readonly GlassCodeProblem[]
  /** Over the code: the file's name. */
  title?: ReactNode
  /** Numbers before the lines. Default true. */
  lineNumbers?: boolean
  /** Long lines break, and do not scroll. Default false. */
  wrap?: boolean
  /** One step of the indent: so many spaces, or `tab`. Default 2. */
  indent?: number | 'tab'
  /** A bracket or a quote brings its other half. Default true. */
  closeBrackets?: boolean
  /** The lines it has room for while empty. Default 5. */
  rows?: number
  /** The lines it grows to; past them it scrolls. Default 20. */
  maxRows?: number
  /** A button that copies the code. Default true. */
  copy?: boolean
  /** Letters of 12, 13 or 14 px, and 16 on a phone. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** Shake from side to side when the value fails its check. Default true. */
  shake?: boolean
  /** Its own words, in your language: those you give replace the English ones. */
  labels?: Partial<GlassCodeEditorLabels>
  /** On the panel: its width, its corners (`rounded-*`), its height (`h-*`). */
  className?: string
  /** The native text area. */
  ref?: Ref<HTMLTextAreaElement>
} & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'children' | 'title' | 'className' | 'wrap' | 'cols'>

/** (16 px on a phone, or iOS zooms in as one begins to write.) */
const SIZE = {
  sm: { text: 'text-[16px] leading-6 sm:text-xs sm:leading-5', room: 'py-3', y: '0.75rem', head: 'text-xs', button: 'top-2' },
  md: { text: 'text-[16px] leading-6 sm:text-[13px]', room: 'py-3.5', y: '0.875rem', head: 'text-[13px]', button: 'top-3' },
  lg: { text: 'text-[16px] leading-6 sm:text-sm', room: 'py-4', y: '1rem', head: 'text-sm', button: 'top-3.5' },
}
/** The room of the button that copies, where it stands on the code (px). */
const BESIDE = 40
/** What stays free around the caret when it is brought into sight (px). */
const ROOM = 24
/** What both the letters in colour and the clear ones over them are written with: a hair of difference, and the caret stands beside its letter. */
const SAME = '[font-variant-ligatures:none] [tab-size:var(--tab)] indent-0 tracking-normal [word-spacing:0] hyphens-manual normal-case text-start'

const oneBreak = (text: string) => text.replace(/\r\n?/g, '\n')

/**
 * Some phones give a text area 3 px of room on either side that no style takes away. Asked of the browser itself: a text that
 * fits by 2 px breaks where there is such a room.
 */
let inner: number | undefined
function innerRoom() {
  if (inner !== undefined) return inner
  const el = document.createElement('textarea')
  el.rows = 1
  el.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;box-sizing:content-box;height:0;padding:0;border:0;overflow:hidden;font:16px/20px monospace;white-space:pre-wrap;overflow-wrap:anywhere'
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) return (inner = 0)
  ctx.font = '16px monospace'
  el.value = 'xxxx'
  el.style.width = `${ctx.measureText(el.value).width + 2}px`
  document.body.append(el)
  inner = el.scrollHeight > 30 ? 3 : 0
  el.remove()
  return inner
}

const sameLine = (a: readonly GlassCodeToken[], b: readonly GlassCodeToken[]) => a === b || (a.length === b.length && a.every((one, i) => one.text === b[i].text && one.kind === b[i].kind && one.className === b[i].className && one.style === b[i].style))

type LineProps = { tokens: GlassCodeToken[]; number: number | undefined; now: boolean; wrong: boolean; pairs: string; className: string }
/** One line in colour. (A key changes one of a thousand: the others stay as they are.) */
const Line = memo(
  ({ tokens, number, now, wrong, pairs, className }: LineProps) => {
    const marks = pairs ? pairs.split(',').map(Number) : []
    let at = 0
    return (
      <span data-line={number} data-now={now ? '' : undefined} data-wrong={wrong ? '' : undefined} className={`${className} ${wrong ? `${TONE.red.wash} shadow-[inset_3px_0_#ff383c] dark:shadow-[inset_3px_0_#ff4245]` : now ? 'bg-current/5' : ''}`}>
        {tokens.map(({ text, kind, className: own, style }, k) => {
          const from = at
          at += text.length
          const inside = marks.filter((mark) => mark >= from && mark < at)
          // (The two brackets that belong together, in the words they stand in.)
          const words: ReactNode = !inside.length
            ? text
            : [...text].map((char, i, all) =>
                inside.includes(from + all.slice(0, i).join('').length) ? (
                  <span key={i} className="rounded-[3px] bg-current/15 outline-1 outline-current/30 outline-solid">
                    {char}
                  </span>
                ) : (
                  char
                ),
              )
          return kind || own || style ? (
            <span key={k} className={own ?? (kind && KIND[kind])} style={style}>
              {words}
            </span>
          ) : (
            <span key={k}>{words}</span>
          )
        })}
        {'\n'}
      </span>
    )
  },
  (a, b) => a.number === b.number && a.now === b.now && a.wrong === b.wrong && a.pairs === b.pairs && a.className === b.className && sameLine(a.tokens, b.tokens),
)
Line.displayName = 'Line'

export function GlassCodeEditor({
  value: given,
  defaultValue = '',
  onValueChange,
  lang = 'text',
  highlight,
  problems = [],
  title,
  lineNumbers = true,
  wrap = false,
  indent: steps = 2,
  closeBrackets = true,
  rows = 5,
  maxRows = 20,
  copy = true,
  size = 'md',
  shake = true,
  labels: own,
  className = '',
  style,
  ref,
  disabled = false,
  readOnly = false,
  onChange,
  onKeyDown,
  onPointerDown,
  onSelect,
  onFocus,
  onBlur,
  ...rest
}: GlassCodeEditorProps) {
  const labels = { ...LABELS, ...own }
  const id = useId()
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const root = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const code = useRef<HTMLElement>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  useImperativeHandle(ref, () => area.current!, [])
  useInputShake(root, shake)

  // ── The text ──────────────────────────────────────────────────────────────

  const [text, setText] = useState(() => oneBreak(given ?? defaultValue))
  const latest = useRef(text)
  const show = (next: string) => {
    latest.current = next
    setText(next)
  }
  /** Where the caret is to be once a text of yours is in the field: the browser puts it at the end. */
  const back = useRef<[number, number] | null>(null)
  const tell = useAnswers(
    given === null ? '' : given,
    () => latest.current,
    () => {
      const now = oneBreak(given ?? '')
      if (now === latest.current) return
      const el = area.current
      if (el && el === document.activeElement) back.current = [el.selectionStart, el.selectionEnd]
      show(now)
    },
  )
  useLayoutEffect(() => {
    if (text !== latest.current) return
    const at = back.current
    back.current = null
    if (at) area.current?.setSelectionRange(...at)
  }, [text])
  const write = (next: string) => {
    if (next === latest.current) return
    show(next)
    tell(next)
    onValueChange?.(next)
  }
  // (Written before a script ran, or put back by the browser as somebody came back to the page.)
  useEffect(() => {
    const now = area.current?.value
    if (now !== undefined && now !== latest.current && given === undefined) show(now)
  }, [])
  const first = useRef(defaultValue)
  const reset = useRef(() => {})
  reset.current = () => {
    if (given === undefined) show(oneBreak(first.current))
  }
  useEffect(() => {
    const onReset = (event: Event) => {
      if (event.target !== area.current?.form) return
      // (Somebody may still stop it.)
      setTimeout(() => event.defaultPrevented || reset.current())
    }
    document.addEventListener('reset', onReset, true)
    return () => document.removeEventListener('reset', onReset, true)
  }, [])

  // ── What is seen ──────────────────────────────────────────────────────────

  const lines = useMemo(() => {
    const all = highlight?.(text, lang) ?? linesOf(tokensOf(text, lang))
    // (A reader of yours may leave out what is empty: there is always a line for each.)
    return text.split('\n').map((line, i) => (all[i]?.map((token) => token.text).join('') === line ? all[i] : [{ text: line }]))
  }, [text, lang, highlight])
  /** Where each line begins, and one more for the end. */
  const begins = useMemo(() => {
    const all = [0]
    for (let i = text.indexOf('\n'); i >= 0; i = text.indexOf('\n', i + 1)) all.push(i + 1)
    return all
  }, [text])
  const lineAt = (at: number) => {
    let [low, high] = [0, begins.length - 1]
    while (low < high) {
      const middle = (low + high + 1) >> 1
      if (begins[middle] <= at) low = middle
      else high = middle - 1
    }
    return low
  }
  // Where the caret is, while the field has the focus.
  const [at, setAt] = useState<{ start: number; end: number } | null>(null)
  const now = at && at.start === at.end ? lineAt(Math.min(at.start, text.length)) : -1
  const two = useMemo(() => {
    if (!at || at.start !== at.end) return null
    const plain = (index: number) => {
      const line = lineAt(index)
      let from = begins[line]
      const token = lines[line].find((one) => (from += one.text.length) > index)
      return token?.kind !== 'string' && token?.kind !== 'comment'
    }
    return matching(text, at.start, plain)
  }, [at, text, lines])
  const wrong = useMemo(() => new Set(problems.map((one) => one.line - 1)), [problems])

  const [room, setRoom] = useState(0)
  useLayoutEffect(() => setRoom(innerRoom()), [])

  /** Brings the caret into sight, as a field that scrolls by itself does. */
  const reveal = () => {
    const [el, scroller] = [area.current, box.current]
    if (!el || !scroller) return
    const at = el.selectionDirection === 'backward' ? el.selectionStart : el.selectionEnd
    const line = lineAt(Math.min(at, latest.current.length))
    const row = code.current?.children[line]
    if (!row) return
    let left = at - begins[line]
    const range = document.createRange()
    const walk = document.createTreeWalker(row, NodeFilter.SHOW_TEXT)
    for (let node = walk.nextNode(); node; node = walk.nextNode()) {
      const long = node.nodeValue!.length
      if (left > long) {
        left -= long
        continue
      }
      range.setStart(node, left)
      break
    }
    // (An empty place has no box of its own in every browser: the line's start is where it is.)
    const caret = range.getClientRects()[0] ?? row.getBoundingClientRect()
    const seen = scroller.getBoundingClientRect()
    const x = caret.left
    if (caret.top < seen.top + 8) scroller.scrollTop -= seen.top + 8 - caret.top
    else if (caret.bottom > seen.bottom - 8) scroller.scrollTop += caret.bottom - seen.bottom + 8
    // (At the start of a line all of its number is seen too.)
    if (at === begins[line]) scroller.scrollLeft = 0
    else if (x < seen.left + ROOM) scroller.scrollLeft -= seen.left + ROOM - x
    else if (x > seen.right - ROOM - (beside ? BESIDE : 0)) scroller.scrollLeft += x - seen.right + ROOM + (beside ? BESIDE : 0)
  }
  /** Whether the caret went by a key: a press of the pointer is where it is seen. */
  const byKey = useRef(false)
  useLayoutEffect(() => {
    if (!byKey.current || !at) return
    byKey.current = false
    reveal()
  }, [at, text])

  // ── The keys ──────────────────────────────────────────────────────────────

  const step = steps === 'tab' ? '\t' : ' '.repeat(Math.max(1, Math.round(steps)))
  const options = { lang, indent: step }
  /** One change as if it had been typed: the browser keeps it for its undo. */
  const put = (edit: GlassCodeEdit | null) => {
    const el = area.current
    if (!edit || !el) return false
    byKey.current = true
    if (edit.from !== edit.to || edit.insert) {
      el.setSelectionRange(edit.from, edit.to)
      // (An old command, and the only one that a text area's own undo knows of. Where it is gone the text is put in without.)
      let told = false
      const hears = () => void (told = true)
      el.addEventListener('input', hears)
      const done = edit.insert ? document.execCommand('insertText', false, edit.insert) : document.execCommand('delete')
      el.removeEventListener('input', hears)
      // (What a phone's keyboard hands over is still being put in, and `input` waits for that: React would draw the old text over it first.)
      if (!told || !done || el.value.slice(edit.from, edit.from + edit.insert.length) !== edit.insert) {
        if (!done) el.setRangeText(edit.insert, edit.from, edit.to, 'end')
        el.dispatchEvent(new InputEvent('input', { bubbles: true }))
      }
    }
    el.setSelectionRange(...edit.at)
    setAt({ start: edit.at[0], end: edit.at[1] })
    return true
  }
  /** A page up or down, with the caret. The browser does not: to it the text area, as tall as its text, has only one. */
  const turn = (way: 1 | -1, marks: boolean) => {
    const [el, scroller, rows] = [area.current, box.current, code.current?.children as HTMLCollectionOf<HTMLElement> | undefined]
    if (!el || !scroller || !rows?.length) return
    const back = el.selectionDirection === 'backward'
    const [fixed, at] = back ? [el.selectionEnd, el.selectionStart] : [el.selectionStart, el.selectionEnd]
    const from = lineAt(at)
    const far = scroller.clientHeight - rows[from].offsetHeight * 2
    let to = from
    while (rows[to + way] && (to === from || Math.abs(rows[to].offsetTop - rows[from].offsetTop) < far)) to += way
    const next = Math.min(begins[to] + at - begins[from], (begins[to + 1] ?? text.length + 1) - 1)
    const [start, end] = marks ? [Math.min(fixed, next), Math.max(fixed, next)] : [next, next]
    el.setSelectionRange(start, end, marks && next < fixed ? 'backward' : 'forward')
    scroller.scrollTop += rows[to].offsetTop - rows[from].offsetTop
    byKey.current = true
    setAt({ start, end })
  }
  const still = off || readOnly
  /** Escape was pressed: the next Tab leaves. */
  const leaves = useRef(false)

  const keys = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented || isComposing(event)) return
    // (All of it is marked where one is: nothing goes to its end.)
    byKey.current = !/^(Shift|Control|Alt|Meta)$/.test(event.key) && !((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'a')
    if ((event.key === 'PageDown' || event.key === 'PageUp') && box.current && box.current.scrollHeight > box.current.clientHeight + 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault()
      return turn(event.key === 'PageDown' ? 1 : -1, event.shiftKey)
    }
    if (still) return
    const el = event.currentTarget
    const [start, end] = [el.selectionStart, el.selectionEnd]
    const now = el.value
    const mod = event.metaKey || event.ctrlKey
    const go = (edit: GlassCodeEdit | null) => {
      event.preventDefault()
      put(edit)
    }
    if (event.key === 'Tab' && !mod && !event.altKey) {
      if (leaves.current) return
      return go((event.shiftKey ? outdent : indent)(now, start, end, options))
    }
    if (event.key === 'Escape') {
      if (leaves.current) return
      // (It is answered once: the next one is the dialog's around it.)
      leaves.current = true
      event.preventDefault()
      return
    }
    if (!/^(Shift|Control|Alt|Meta)$/.test(event.key)) leaves.current = false
    if (event.altKey && !mod && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) return go(moveLines(now, start, end, event.key === 'ArrowUp' ? -1 : 1, event.shiftKey))
    // (On some keyboards the sign is on Shift with another key.)
    if (mod && !event.altKey && event.key === '/') return go(comment(now, start, end, options))
  }
  // What is typed is asked of the field and not of the key: a phone's keyboard has no keys.
  const typed = useRef<(event: InputEvent) => void>(() => {})
  typed.current = (event) => {
    const el = area.current!
    if (event.isComposing || still || event.defaultPrevented) return
    const [start, end] = [el.selectionStart, el.selectionEnd]
    const now = el.value
    const edit =
      event.inputType === 'insertLineBreak' || event.inputType === 'insertParagraph'
        ? enter(now, start, end, options)
        : event.inputType === 'deleteContentBackward'
          ? backspace(now, start, end, options, closeBrackets)
          : closeBrackets && event.inputType === 'insertText' && event.data?.length === 1
            ? pair(now, start, end, event.data)
            : null
    if (!edit) return
    event.preventDefault()
    // (After the event: a command inside of one is not run everywhere.)
    queueMicrotask(() => put(edit))
  }
  useEffect(() => {
    const el = area.current!
    const before = (event: InputEvent) => {
      byKey.current = true
      typed.current(event)
    }
    el.addEventListener('beforeinput', before)
    return () => el.removeEventListener('beforeinput', before)
  }, [])

  const goTo = (line: number) => {
    const el = area.current
    if (!el) return
    const n = Math.min(begins.length, Math.max(1, Math.round(line) || 1)) - 1
    const start = begins[n] + (/^\s*/.exec(lines[n].map((one) => one.text).join(''))?.[0].length ?? 0)
    el.focus({ preventScroll: true })
    el.setSelectionRange(start, start)
    byKey.current = true
    setAt({ start, end: start })
    root.current?.scrollIntoView({ block: 'nearest' })
    code.current?.children[n]?.scrollIntoView({ block: 'nearest' })
  }

  // ── How it stands ─────────────────────────────────────────────────────────

  const s = SIZE[size]
  const named = title !== undefined && title !== null && title !== false && title !== ''
  // (With nothing over the code, the button stands on it: a long line goes by before that, not under it.)
  const beside = copy && !named
  useSideFade(box, !wrap, beside ? BESIDE : 0)
  const digits = Math.max(2, String(lines.length).length)
  const tall = ownHeight(className)
  const place = { '--numbers': lineNumbers ? `calc(${digits}ch + 1.25rem)` : '0px', '--tab': steps === 'tab' ? 2 : steps } as CSSProperties
  const line = `relative block min-h-[1lh] ${beside ? 'pe-12' : 'pe-4'} ps-[calc(1rem+var(--numbers))] ${lineNumbers ? 'before:absolute before:start-4 before:w-[calc(var(--numbers)-1.25rem)] before:text-end before:opacity-70 before:content-[attr(data-line)]' : ''}`
  const button = copy && <GlassCopyButton variant="soft" size="sm" iconOnly value={text} label={labels.copy} disabled={!text} className="shrink-0" />
  const described = [rest['aria-describedby'], !readOnly && `${id}-keys`, problems.length > 0 && `${id}-problems`].filter(Boolean).join(' ')
  const mine = {
    ...rest,
    'aria-describedby': described,
    'aria-label': rest['aria-label'] ?? (rest['aria-labelledby'] || field || named || rest.id ? undefined : labels.editor),
    'aria-labelledby': rest['aria-labelledby'] ?? (named && !field && !rest['aria-label'] ? `${id}-title` : undefined),
    disabled: off,
    readOnly,
  }
  const props = (field ? field.props(mine) : mine) as TextareaHTMLAttributes<HTMLTextAreaElement>
  // (In a Field that has no label of its own the name of the file is still its name.)
  if (field && !rest.id && !props['aria-label'] && !props['aria-labelledby']) Object.assign(props, named ? { 'aria-labelledby': `${id}-title` } : { 'aria-label': labels.editor })
  return (
    <GlassPanel
      ref={root}
      data-glass-code-editor=""
      style={{ ...place, ...style }}
      className={`not-prose flex min-w-0 flex-col overflow-clip has-[textarea:disabled]:opacity-40 ${placed(className)} [:where(&)]:text-start ${className}`}
    >
      {named && (
        <div className="flex min-h-11 shrink-0 items-center gap-3 border-b border-current/15 ps-4 pe-2">
          <span id={`${id}-title`} className={`min-w-0 flex-1 truncate font-medium ${s.head} ${QUIET}`}>
            {title}
          </span>
          {button}
        </div>
      )}
      <div className={`relative flex min-h-0 has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:-outline-offset-2 has-[textarea:focus-visible]:outline-[#3291FF] ${tall ? 'flex-1' : ''} ${named ? '' : 'rounded-t-[inherit]'} ${problems.length ? '' : 'rounded-b-[inherit]'}`}>
        <div
          ref={box}
          dir="ltr"
          onPointerDown={(event) => {
            // (Under a short text the panel is the field's too.)
            if (still || event.target !== event.currentTarget || event.button) return
            event.preventDefault()
            area.current?.focus()
          }}
          className={`min-h-0 min-w-0 flex-1 cursor-text overscroll-x-contain font-mono has-[textarea:disabled]:cursor-not-allowed ${NO_BARS} ${wrap ? 'overflow-x-clip overflow-y-auto' : 'overflow-auto'} ${s.text}`}
          style={tall ? undefined : { minHeight: `calc(${rows}lh + 2 * ${s.y})`, maxHeight: `calc(${Math.max(rows, maxRows)}lh + 2 * ${s.y})` }}
        >
          <div className={`relative ${wrap ? '' : 'w-max'} min-h-full min-w-full ${s.room}`}>
            <pre aria-hidden className={`${SAME} font-[inherit] ${wrap ? 'whitespace-pre-wrap wrap-anywhere' : 'whitespace-pre'}`}>
              <code ref={code} className="block font-[inherit]">
                {lines.map((tokens, i) => (
                  <Line key={i} tokens={tokens} number={lineNumbers ? i + 1 : undefined} now={i === now} wrong={wrong.has(i)} pairs={two ? two.filter((mark) => lineAt(mark) === i).map((mark) => mark - begins[i]).join() : ''} className={line} />
                ))}
              </code>
            </pre>
            <textarea
              rows={1}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              translate="no"
              data-gramm="false"
              {...props}
              ref={area}
              // (Whether a line breaks is one thing for both: a text area says it with an attribute as well.)
              wrap={wrap ? 'soft' : 'off'}
              value={text}
              onChange={(event) => {
                onChange?.(event)
                setAt({ start: event.currentTarget.selectionStart, end: event.currentTarget.selectionEnd })
                write(oneBreak(event.currentTarget.value))
              }}
              onKeyDown={keys}
              onPointerDown={(event) => {
                onPointerDown?.(event)
                // (Back in the text by hand: Tab writes again.)
                leaves.current = false
              }}
              onSelect={(event) => {
                onSelect?.(event)
                const { selectionStart: start, selectionEnd: end } = event.currentTarget
                if (document.activeElement === event.currentTarget) setAt((was) => (was?.start === start && was.end === end ? was : { start, end }))
              }}
              onFocus={(event) => {
                onFocus?.(event)
                leaves.current = false
                setAt({ start: event.currentTarget.selectionStart, end: event.currentTarget.selectionEnd })
              }}
              onBlur={(event) => {
                onBlur?.(event)
                setAt(null)
              }}
              style={{ marginInline: room ? -room : undefined, width: room ? `calc(100% + ${2 * room}px)` : undefined }}
              className={`${SAME} absolute inset-0 m-0 block size-full resize-none overflow-hidden border-0 bg-transparent font-[inherit] text-inherit caret-current outline-none [-webkit-text-fill-color:transparent] placeholder:text-current/60 placeholder:[-webkit-text-fill-color:currentcolor] selection:bg-[#0088ff]/25 disabled:cursor-not-allowed ${s.room} ${beside ? 'pe-12' : 'pe-4'} ps-[calc(1rem+var(--numbers))] ${wrap ? 'wrap-anywhere whitespace-pre-wrap' : 'whitespace-pre'}`}
            />
          </div>
        </div>
        <GlassScrollBar />
        <GlassScrollBar axis="x" />
        {/* (At the end of the code's lines, whichever way the page runs.) */}
        {beside && <span className={`absolute right-3 flex ${s.button}`}>{button}</span>}
      </div>
      <span id={`${id}-keys`} hidden>
        {labels.keys}
      </span>
      {problems.length > 0 && (
        <ul id={`${id}-problems`} className="flex shrink-0 flex-col border-t border-current/15 p-1.5">
          {problems.map((one, i) => (
            <li key={i}>
              {/* kit-ok: a row of a list, as a menu's: the whole line is pressed, and its words break. */}
              <button type="button" disabled={off} data-glass-item="" onClick={() => goTo(one.line)} className={`flex min-h-8 w-full items-start gap-2 ${ROW_CORNERS} px-2.5 py-1.5 text-start text-[13px] leading-5 hover:bg-current/10 ${FOCUS_INSIDE}`}>
                <Glyph name="error" className={`mt-0.5 ${TONE.red.text}`} />
                <span className={`shrink-0 tabular-nums ${QUIET}`}>{labels.line.replace('{n}', String(one.line))}</span>
                <span className="min-w-0 wrap-anywhere">{one.message}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </GlassPanel>
  )
}

export default GlassCodeEditor
