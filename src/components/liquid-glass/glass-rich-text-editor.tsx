'use client'

// GlassRichTextEditor — a text with form: headings, lists, quotes, links and words that stand out,
// written in a field of glass or straight on the page.
//
//   ( B I U S <> ) ( H1 H2 H3 ) ( • 1. ” ) ( ⌁ ) ( ↶ ↷ )      the tools, in bodies of glass
//   ( Three days in Lisbon                             )
//   ( • Alfama on foot   ( B I U S <> | ⌁ )            )      select some words: the tools for them
//   ( • The late ferry                                 )      come up over them
//
//   <GlassRichTextEditor aria-label="Notes" value={html} onValueChange={setHtml} />
//   <GlassRichTextEditor name="post" defaultValue={post.html} maxLength={2000} placeholder="What happened?" />
//   <GlassRichTextEditor variant="plain" toolbar={false} aria-label="Page" />
//   <GlassRichText html={post.html} />
//
// The value is HTML, `''` while nothing is written: paragraphs, h1 to h3, lists in lists, quotes, bold,
// italic, underlined, struck out, code and links. Whatever else comes in, by `value` or by paste, comes
// in as its words, and a link to `javascript:` as no link. GlassRichText shows such HTML on a page, cleaned
// the same way.
//
// Markdown takes shape as it is typed: `# `, `- `, `1. `, `> `, `**bold**`, `_italic_`, `~~struck~~`, a word
// in backticks, `[text](address)`. An undo gives the marks back as they were written. Mod+K, or the link
// tool, asks for the address in the bubble.
//
// `toolbar` takes your own row in place of the kit's: GlassButtonGroups with GlassRichTextEditorTool in them,
// and buttons of yours that use `useGlassRichTextEditor()`. A GlassField around it gives it a label, a hint
// and errors.
//
// UI SDK has no such editor: the writing is glass-editor.ts, the kit's own. UI SDK owns the rest (Toolbar:
// one tab stop and the arrow keys; Popover and Tooltip: what opens and where; the shortcuts, the undo stack,
// the Field around it); the kit's engine draws the glass, Textarea's under the text and the one of all that
// opens in the bubble. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 all of it is plain and frosted.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { announce, isComposing } from '@ui-sdk/core'
import { useFieldControl } from '@ui-sdk/react/field'
import { Popover, PopoverContent } from '@ui-sdk/react/popover'
import { useShortcutHint } from '@ui-sdk/react/shortcuts'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@ui-sdk/react/toolbar'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import {
  createContext,
  memo,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from 'react'

import { tellForm } from './controls/shared'
import { GlassButtonGroup, GlassButtonGroupItem } from './glass-button-group'
import { GlassCard } from './glass-card'
import { EDITOR_KEYS, cleanHtml, createEditor, readLink, type GlassEditor, type GlassEditorState, type GlassEditorTool } from './glass-editor'
import { useGrow } from './glass-grow'
import { INPUT_GLASS, INPUT_SHAKE, useInputShake, type GlassInputSize } from './glass-input'
import { GlassLayer, followGlass } from './glass-layer'
import { Glyph, INK, LINE, ownWidth, POP, QUIET, QUIET_ON_GLASS, softButton, useAnswers } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { DEFAULT_SURFACE, SURFACE_CARD, useGlassSurface, type GlassSurface } from './glass-surface'
import { TEXTAREA_SIZES } from './glass-textarea'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, createTooltipController } from './glass-tooltip'
import { PROSE, ProseStyles } from './glass-typography'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type { GlassEditorTool } from './glass-editor'

export type GlassRichTextEditorLabels = Record<GlassEditorTool, string> & {
  /** The row of tools. */
  toolbar: string
  /** The tools over a selection. */
  bubble: string
  /** The field for a link's address, and what stands in it while it is empty. */
  address: string
  /** The button that takes the address. */
  apply: string
  /** The link that opens the address. */
  open: string
  /** The button that takes the link off the words. */
  unlink: string
  /** How much is written, for a screen reader. */
  count: (length: number, most: number) => string
}

const LABELS: GlassRichTextEditorLabels = {
  toolbar: 'Formatting',
  bubble: 'Selection',
  bold: 'Bold',
  italic: 'Italic',
  underline: 'Underline',
  strike: 'Strikethrough',
  code: 'Code',
  h1: 'Heading 1',
  h2: 'Heading 2',
  h3: 'Heading 3',
  bullets: 'Bulleted list',
  numbers: 'Numbered list',
  quote: 'Quote',
  indent: 'Indent',
  outdent: 'Outdent',
  link: 'Link',
  undo: 'Undo',
  redo: 'Redo',
  address: 'Link address',
  apply: 'Apply',
  open: 'Open link',
  unlink: 'Remove link',
  count: (length, most) => `${length} of ${most} characters`,
}

export type GlassRichTextEditorProps = {
  /** The text as HTML, when it is yours to keep. `''`: nothing is written. */
  value?: string
  /** The text at first, when the editor keeps it itself, and the one a form's reset goes back to. Default `''`. */
  defaultValue?: string
  /** Runs with the new HTML on every change. */
  onValueChange?: (value: string) => void
  /** `glass` (default): in Textarea's glass, which grows with the lines. `plain`: on the page itself, with the tools staying at the top of the window while the text goes by under them. */
  variant?: 'glass' | 'plain'
  /** The text and its room, as GlassTextarea's. Default `md`. */
  size?: GlassInputSize
  /** The lines it has room for while empty. Default 5. */
  rows?: number
  /** The lines it grows to; past them the text scrolls. Default 14, and no end on a `plain` page. */
  maxRows?: number
  /** `false`: no row of tools; or your own in its place. Default: all of the kit's. */
  toolbar?: ReactNode | false
  /** The tools for some words come up over them when they are selected. Default true. */
  bubble?: boolean
  /** The most letters it takes, a new line counted as one; how many there are is written under the text. */
  maxLength?: number
  /** What it says while it is empty. */
  placeholder?: string
  /** The form gets the HTML under this name. Default: the name of the GlassField around it. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** The form is not sent while nothing is written. Default false. */
  required?: boolean
  disabled?: boolean
  /** It can be read, selected and copied, and not changed: no tools. Default false. */
  readOnly?: boolean
  /** Which glass is under the text: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** Every word it brings itself (names of the tools, the link's field), for a page in another language. */
  labels?: Partial<GlassRichTextEditorLabels>
  /** On the whole of it: its width (as wide as there is room, by default) and its place. */
  className?: string
  /** The element that is written in. */
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'contentEditable' | 'dangerouslySetInnerHTML' | 'onChange'>

export type GlassRichTextEditorToolProps = {
  /** What it does: a mark, a kind of line, a list step, the link, or a step back. */
  tool: GlassEditorTool
  /** Your own icon in place of the kit's. */
  children?: ReactNode
  className?: string
}

export type GlassRichTextProps = {
  /** The HTML an editor gave, or anybody's: only what the editor knows is shown. */
  html: string
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'dangerouslySetInnerHTML'>

/** The room above and below the text and beside it, as in GlassTextarea, and the row of tools over it. */
const SIZE: Record<GlassInputSize, { room: string; tools: 'sm' | 'md'; item: string; inset: string }> = {
  sm: { room: '[--room:3px] sm:[--room:5px]', tools: 'sm', item: 'w-7', inset: 'px-3' },
  md: { room: '[--room:7px] sm:[--room:9px]', tools: 'md', item: 'w-8', inset: 'px-4' },
  lg: { room: '[--room:11px]', tools: 'md', item: 'w-8', inset: 'px-[18px]' },
}

/** The glass is shaded as a field of three lines is, however long the text: its rim, its bend and its shadow would grow with it. */
const SHADE = 80

// ── The marks of the tools ──────────────────────────────────────────────────

// Drawn as the kit's Glyphs are (24 units, one line of 2 with round ends); the dots and figures of the lists have a pen of their own.
const MARKS: Partial<Record<GlassEditorTool | 'open', string>> = {
  bold: 'M7.5 4.5H13a3.6 3.6 0 0 1 0 7.2H7.5zM7.5 11.7h6.3a3.9 3.9 0 0 1 0 7.8H7.5z',
  italic: 'M10.5 4.5H17M7 19.5h6.5M13.8 4.5l-3.6 15',
  underline: 'M7 4v7a5 5 0 0 0 10 0V4M5.5 20h13',
  strike: 'M4 12h16M16.6 7.6C16 5.6 14.3 4.5 12 4.5c-2.6 0-4.6 1.4-4.6 3.6 0 1.7 1 2.9 2.8 3.5M7 16.2c.6 2.1 2.5 3.3 5 3.3 2.8 0 4.8-1.4 4.8-3.7 0-1-.3-1.8-.9-2.4',
  code: 'm8.5 7-5 5 5 5M15.5 7l5 5-5 5',
  bullets: 'M10 6.5h10M10 12h10M10 17.5h10',
  numbers: 'M11 6.5h9M11 12h9M11 17.5h9',
  quote: 'M10 7.5c-3 .4-4.5 2.3-4.5 5.2v3.8H10v-4H7.8M18.5 7.5c-3 .4-4.5 2.3-4.5 5.2v3.8h4.5v-4h-2.2',
  indent: 'M4 6h16M11 12h9M11 18h9M4 9.5l3 2.5-3 2.5',
  outdent: 'M4 6h16M11 12h9M11 18h9M7 9.5 4 12l3 2.5',
  link: 'M10.2 13.8a3.9 3.9 0 0 0 5.5 0l3.2-3.2a3.9 3.9 0 0 0-5.5-5.5l-1.4 1.4M13.8 10.2a3.9 3.9 0 0 0-5.5 0l-3.2 3.2a3.9 3.9 0 0 0 5.5 5.5l1.4-1.4',
  redo: 'm15.5 5 4 4-4 4M19.5 9H10a5 5 0 0 0 0 10h3.5',
  open: 'M9 6H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-2M13 5h6v6M19 5l-8 8',
}
const PEN: Partial<Record<GlassEditorTool, { d: string; width: number }>> = {
  bullets: { d: 'M4.8 6.5h.01M4.8 12h.01M4.8 17.5h.01', width: 3 },
  numbers: { d: 'M4.2 5.2 5.7 4.5v4.2M4 14.9c.2-1.5 2.7-1.5 2.7 0 0 1.2-2.7 1.9-2.7 3.6h2.8', width: 1.5 },
}
const TURNS = /^(bullets|numbers|quote|indent|outdent|redo|open)$/

function Mark({ name }: { name: GlassEditorTool | 'open' }) {
  // (A heading is best said by its name.)
  if (/^h\d$/.test(name)) return <span aria-hidden className="text-[13px] font-semibold tracking-tight">{name.toUpperCase()}</span>
  if (name === 'undo') return <Glyph name="undo" />
  const pen = PEN[name as GlassEditorTool]
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={`size-4 shrink-0 ${TURNS.test(name) ? 'rtl:-scale-x-100' : ''}`}>
      <path d={MARKS[name]} />
      {pen && <path d={pen.d} strokeWidth={pen.width} />}
    </svg>
  )
}

// ── What the parts share ────────────────────────────────────────────────────

type Shared = {
  editor: GlassEditor
  id: string
  labels: GlassRichTextEditorLabels
  size: GlassInputSize
  /** Nothing can be changed now. */
  off: boolean
  /** Asks for the address of a link. */
  link: () => void
}
const EditorContext = createContext<Shared | null>(null)

function useShared() {
  const shared = useContext(EditorContext)
  if (!shared) throw new Error('This part belongs in the `toolbar` of a GlassRichTextEditor.')
  return shared
}
/** One thing the editor says. Whoever reads it is drawn again only when it changes. */
const useSaid = <T extends string | number | boolean>(editor: GlassEditor, read: (state: GlassEditorState) => T): T => {
  const now = () => read(editor.getState())
  return useSyncExternalStore(editor.subscribe, now, now)
}

const KIND: Partial<Record<GlassEditorTool, GlassEditorState['kind']>> = { h1: 'h1', h2: 'h2', h3: 'h3', bullets: 'ul', numbers: 'ol', quote: 'blockquote' }
const isStep = (tool: GlassEditorTool): tool is keyof GlassEditorState['can'] => /^(undo|redo|indent|outdent)$/.test(tool)
const isOn = (tool: GlassEditorTool, { format, kind }: GlassEditorState) => (isStep(tool) ? false : tool in KIND ? kind === KIND[tool] : !!format[tool as keyof typeof format])
const isAble = (tool: GlassEditorTool, { can }: GlassEditorState) => !isStep(tool) || can[tool]

/** A press on a tool leaves the caret, and the words that are selected, where they are. */
const stay = (event: MouseEvent) => event.preventDefault()

/** What a tool is and does, for the row over the text and for the bubble. */
function useTool(tool: GlassEditorTool) {
  const { editor, labels, off, link } = useShared()
  const on = useSaid(editor, (state) => isOn(tool, state))
  const able = useSaid(editor, (state) => isAble(tool, state))
  const { ariaKeyshortcuts } = useShortcutHint(EDITOR_KEYS[tool])
  return {
    'aria-label': labels[tool],
    'aria-keyshortcuts': ariaKeyshortcuts,
    'aria-pressed': isStep(tool) ? undefined : on,
    disabled: off || !able,
    onMouseDown: stay,
    onClick: (event: MouseEvent) => {
      if (tool === 'link') return link()
      editor.run(tool)
      // (From the keyboard the focus stays on the tool: another press may follow.)
      if (event.detail) editor.focus()
    },
  }
}

/** One tooltip for all the tools of a row, about the one that was reached last. */
const Tip = createContext<{ controller: ReturnType<typeof createTooltipController>; about: (tool: GlassEditorTool) => void } | null>(null)

function Tips({ children }: { children: ReactNode }) {
  const { labels } = useShared()
  const [controller] = useState(createTooltipController)
  const [tool, about] = useState<GlassEditorTool>('bold')
  const tip = useMemo(() => ({ controller, about }), [controller])
  return (
    <Tip.Provider value={tip}>
      {children}
      <GlassTooltip controller={controller} type="description">
        <GlassTooltipContent>
          {labels[tool]}
          <GlassTooltipShortcut shortcut={EDITOR_KEYS[tool]} />
        </GlassTooltipContent>
      </GlassTooltip>
    </Tip.Provider>
  )
}

/** A tool in a GlassButtonGroup of yours, for `toolbar`: it knows whether it is on, and shows its name and its keys. */
export function GlassRichTextEditorTool({ tool, children, className = '' }: GlassRichTextEditorToolProps) {
  const { size } = useShared()
  const tip = useContext(Tip)
  const props = useTool(tool)
  return (
    <TooltipTrigger
      {...props}
      controller={tip?.controller}
      onPointerEnter={() => tip?.about(tool)}
      onFocus={() => tip?.about(tool)}
      // (The tooltip shows the name the tool already has: a screen reader is not told it twice.)
      render={({ 'aria-describedby': _, ...own }: ComponentProps<'button'>) => (
        <GlassButtonGroupItem {...own} className={`px-0! ${SIZE[size].item} transition-[background-color] duration-150 aria-pressed:bg-current/15 ${className}`}>
          {children ?? <Mark name={tool} />}
        </GlassButtonGroupItem>
      )}
    />
  )
}

/** For a button of your own in `toolbar`: what the editor can do, and what is on where the caret is. */
export function useGlassRichTextEditor() {
  const { editor } = useShared()
  const state = useSyncExternalStore(editor.subscribe, editor.getState, editor.getState)
  return {
    /** Does what a tool does. */
    run: editor.run,
    isOn: (tool: GlassEditorTool) => isOn(tool, state),
    can: (tool: GlassEditorTool) => isAble(tool, state),
    /** Writes at the caret, over what is selected: an emoji, a name. */
    insertText: editor.insertText,
    focus: editor.focus,
    /** How long the text is, as `maxLength` counts. */
    length: state.length,
  }
}

const GROUPS: GlassEditorTool[][] = [['bold', 'italic', 'underline', 'strike', 'code'], ['h1', 'h2', 'h3'], ['bullets', 'numbers', 'quote'], ['link'], ['undo', 'redo']]

/** The kit's row: a body of glass for each family. Where there is no room for all of them side by side they stand in two rows. */
const Tools = memo(function Tools() {
  const { id, labels, size } = useShared()
  return (
    <GlassButtonGroup aria-label={labels.toolbar} aria-controls={id} className="max-w-full flex-wrap">
      {GROUPS.map((tools) => (
        <GlassButtonGroup key={tools[0]} size={SIZE[size].tools}>
          {tools.map((tool) => (
            <GlassRichTextEditorTool key={tool} tool={tool} />
          ))}
        </GlassButtonGroup>
      ))}
    </GlassButtonGroup>
  )
})

// ── The bubble ──────────────────────────────────────────────────────────────

const WORDS: GlassEditorTool[] = ['bold', 'italic', 'underline', 'strike', 'code']
/** A tool in the bubble. The bubble is glass, so it has no glass of its own; one that is on is filled, as in the row over the text. (UI SDK's part is the button.) */
const TOOL = `${softButton('md', 'bare', true)} aria-pressed:bg-current/15 aria-pressed:opacity-100`

function BubbleTool({ tool }: { tool: GlassEditorTool }) {
  return (
    <ToolbarButton {...useTool(tool)} data-glass-pick="" className={TOOL}>
      <Mark name={tool} />
    </ToolbarButton>
  )
}

/** The address of a link, in the bubble. Enter takes it, Escape leaves it as it was. */
function Address({ onDone }: { onDone: () => void }) {
  const { editor, labels } = useShared()
  const field = useRef<HTMLInputElement>(null)
  // (The link it was opened on. The bubble has it while it closes, too.)
  const [was] = useState(() => editor.getState().format.link ?? '')
  const [text, setText] = useState(was)
  const [wrong, setWrong] = useState(false)
  useEffect(() => {
    field.current?.focus({ preventScroll: true })
    field.current?.select()
    // The words the link is for stay marked while the focus is in the field.
    const range = editor.range()
    if (!range || typeof Highlight === 'undefined') return
    CSS.highlights.set('glass-editor', new Highlight(range))
    return () => {
      CSS.highlights.delete('glass-editor')
    }
  }, [editor])

  const apply = () => {
    const link = readLink(text)
    if (text.trim() && !link) {
      setWrong(true)
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) field.current?.animate(INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x}px)`, easing: INPUT_SHAKE.ease })), INPUT_SHAKE.ms)
      return
    }
    editor.setLink(link)
    onDone()
  }
  return (
    <>
      <input
        ref={field}
        type="text"
        inputMode="url"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label={labels.address}
        aria-invalid={wrong || undefined}
        placeholder={labels.address}
        value={text}
        onChange={(event) => {
          setText(event.target.value)
          setWrong(false)
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Enter' || isComposing(event)) return
          // (Not the form's Enter.)
          event.preventDefault()
          apply()
        }}
        className="h-8 w-52 min-w-0 bg-transparent px-3 text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:w-60 sm:text-sm"
      />
      <GlassSoftButton variant="bare" iconOnly aria-label={labels.apply} onClick={apply}>
        <Glyph name="check" />
      </GlassSoftButton>
      {was && (
        <>
          <GlassSoftButton asChild variant="bare" iconOnly>
            <a href={was} target="_blank" rel="noopener noreferrer" aria-label={labels.open}>
              <Mark name="open" />
            </a>
          </GlassSoftButton>
          <GlassSoftButton
            variant="bare"
            iconOnly
            aria-label={labels.unlink}
            onClick={() => {
              editor.setLink(null)
              onDone()
            }}
          >
            <Glyph name="trash" />
          </GlassSoftButton>
        </>
      )}
    </>
  )
}

/** Over the words that are selected: the tools for them, or the address of their link. */
function Bubble({ field, words, linking, onLinking }: { field: { current: HTMLElement | null }; words: boolean; linking: boolean; onLinking: (linking: boolean) => void }) {
  const { editor, id, labels, off } = useShared()
  // (Which words, as a name: Escape puts the bubble away for these.)
  const which = useSaid(editor, (state) => (state.focused ? state.selected : ''))
  const [held, setHeld] = useState(false)
  const [hushed, setHushed] = useState('')
  const inner = useRef<HTMLSpanElement>(null)
  const open = !off && (linking || (words && !!which && !held && which !== hushed))

  // While the pointer is still selecting there is nothing to choose for.
  useEffect(() => {
    const el = field.current
    if (!el) return
    const press = () => setHeld(true)
    const release = () => setHeld(false)
    el.addEventListener('pointerdown', press)
    addEventListener('pointerup', release)
    addEventListener('pointercancel', release)
    return () => {
      el.removeEventListener('pointerdown', press)
      removeEventListener('pointerup', release)
      removeEventListener('pointercancel', release)
    }
  }, [field])

  // It stands by the words, or by the edge of the field they have scrolled out of; on its way out it stays where it was.
  const showing = useRef({ open, box: null as DOMRect | null })
  showing.current.open = open
  const [anchor] = useState(() => ({
    getBoundingClientRect() {
      const now = showing.current
      if (now.open || !now.box) {
        const { x, y, width, height } = editor.rect()
        const view = field.current?.getBoundingClientRect()
        const top = view ? Math.min(Math.max(y, view.top), view.bottom) : y
        const bottom = view ? Math.max(Math.min(y + height, view.bottom), top) : y + height
        now.box = new DOMRect(x, top, width, bottom - top)
      }
      return now.box
    },
  }))
  // (A phone has its own menu over the words: this one goes under them.)
  const under = useSyncExternalStore(noChange, () => matchMedia('(pointer: coarse)').matches, () => false)

  // The glass goes where UI SDK puts the bubble as the selection grows or the page scrolls.
  useEffect(() => {
    const host = inner.current?.parentElement
    if (!open || !host) return
    const watch = new MutationObserver(() => followGlass(host))
    watch.observe(host, { attributes: true, attributeFilter: ['style'] })
    return () => watch.disconnect()
  }, [open])

  return (
    <Popover
      open={open}
      onOpenChange={(_, { reason }) => {
        if (reason === 'escape-key') {
          if (linking) editor.focus()
          else setHushed(which)
        }
        // (Whether some words are selected is the text's to say: a press or a focus elsewhere ends only the address.)
        if (linking) onLinking(false)
      }}
    >
      <PopoverContent
        data-glass-skip=""
        aria-label={linking ? labels.address : labels.bubble}
        anchor={anchor}
        side={under ? 'bottom' : 'top'}
        sideOffset={under ? 14 : 8}
        initialFocus="none"
        finalFocus="none"
        // (UI SDK names it after the button that opens it, too, and there is none.)
        render={({ 'aria-labelledby': _, ...own }: ComponentProps<'div'>) => <GlassCard {...own} {...SURFACE_CARD} className={`group/glass w-max max-w-[calc(100vw-1rem)] rounded-full p-1 overflow-visible! outline-none ${POP}`} />}
      >
        <span ref={inner} aria-hidden className="hidden" />
        {linking ? (
          <div
            className="flex items-center gap-1"
            // (It stands in the text for the keys: Tab past either end goes back there, not to the end of the page.)
            onKeyDown={(event) => {
              const stops = event.currentTarget.querySelectorAll('input,button,a')
              if (event.key !== 'Tab' || event.target !== stops[event.shiftKey ? 0 : stops.length - 1]) return
              event.preventDefault()
              onLinking(false)
              editor.focus()
            }}
          >
            <Address
              onDone={() => {
                onLinking(false)
                editor.focus()
              }}
            />
          </div>
        ) : (
          <Toolbar
            aria-label={labels.bubble}
            aria-controls={id}
            className="flex items-center gap-1"
            onKeyDown={(event) => {
              if (event.key !== 'Escape') return
              editor.focus()
            }}
          >
            {WORDS.map((tool) => (
              <BubbleTool key={tool} tool={tool} />
            ))}
            <ToolbarSeparator className={`h-4 w-px shrink-0 ${LINE}`} />
            <BubbleTool tool="link" />
          </Toolbar>
        )}
      </PopoverContent>
    </Popover>
  )
}
const noChange = () => () => {}

// ── The editor ──────────────────────────────────────────────────────────────

/** How much is written. Read out as the focus comes, and once more when there is no room left. */
function Count({ id, most, className }: { id: string; most: number; className: string }) {
  const { editor, labels } = useShared()
  const length = useSaid(editor, (state) => state.length)
  const full = length >= most
  const said = useRef(full)
  useEffect(() => {
    if (full && !said.current) announce(labels.count(length, most))
    said.current = full
  })
  return (
    <p className={`text-end text-xs leading-4 tabular-nums select-none ${className}`}>
      <span aria-hidden>
        {length} / {most}
      </span>
      <span id={id} className="sr-only">
        {labels.count(length, most)}
      </span>
    </p>
  )
}

export function GlassRichTextEditor({
  value: given,
  defaultValue = '',
  onValueChange,
  variant = 'glass',
  size = 'md',
  rows = 5,
  maxRows = variant === 'glass' ? 14 : undefined,
  toolbar,
  bubble = true,
  maxLength,
  placeholder,
  name,
  form,
  required = false,
  disabled = false,
  readOnly = false,
  surface,
  labels: ownLabels,
  className = '',
  ref,
  id: ownId,
  style,
  onKeyDown,
  onFocus,
  onBlur,
  ...rest
}: GlassRichTextEditorProps) {
  const madeId = useId()
  const around = useFieldControl()
  const off = disabled || !!around?.disabled
  const id = ownId ?? `${madeId}-text`
  const host = useRef<HTMLDivElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const sent = useRef<HTMLTextAreaElement>(null)
  const tools = useRef<HTMLDivElement>(null)
  const [linking, setLinking] = useState(false)
  const made = useGlassSurface(surface, DEFAULT_SURFACE)
  const glass = variant === 'glass'
  const s = SIZE[size]
  useImperativeHandle(ref, () => text.current as HTMLDivElement, [glass])
  useInputShake(host, true)
  useGrow(host, inside, glass)

  // (`null`, as a server says that there is none, is an empty one.)
  const value = given === null ? '' : given
  const tell = useAnswers(value, (): string => editor.source(), () => follow())
  const latest = useRef({ tell, value, onValueChange, maxLength, still: off || readOnly, defaultValue })
  latest.current = { tell, value, onValueChange, maxLength, still: off || readOnly, defaultValue }
  const [editor] = useState(() =>
    createEditor(value ?? defaultValue, {
      // (A fieldset around it turns it off without a word to it: the form's own field knows.)
      editable: () => !latest.current.still && !sent.current?.matches(':disabled'),
      maxLength: () => latest.current.maxLength,
      onLink: () => setLinking(true),
      onChange() {
        send()
        tellForm(sent.current, 'input')
        // (A value of yours that does not take the change: the text is what the value says.)
        latest.current.tell(editor.html())
        latest.current.onValueChange?.(editor.html())
      },
    }),
  )
  /** The form's field has the text as it is now. */
  const send = () => {
    // (A list or a heading with no word in it is nothing written.)
    if (sent.current) sent.current.value = /^(?:<[^>]*>)*$/.test(editor.html()) ? '' : editor.html()
  }
  /** The text is what your value says. */
  const follow = () => {
    const { value: now } = latest.current
    if (now !== undefined && now !== editor.source()) editor.load(now)
    send()
  }
  useLayoutEffect(follow, [editor])
  useLayoutEffect(() => (text.current ? editor.bind(text.current) : undefined), [editor])

  // A form that resets puts back what it began with.
  useEffect(() => {
    const onReset = (event: Event) => {
      if (event.target !== sent.current?.form) return
      // (Somebody may still stop it.)
      setTimeout(() => {
        if (event.defaultPrevented) return
        const was = editor.html()
        if (latest.current.value === undefined) editor.load(latest.current.defaultValue)
        follow()
        if (latest.current.value === undefined && editor.html() !== was) latest.current.onValueChange?.(editor.html())
      })
    }
    document.addEventListener('reset', onReset, true)
    return () => document.removeEventListener('reset', onReset, true)
  }, [editor])

  const labels = useMemo(() => ({ ...LABELS, ...ownLabels }), [ownLabels])
  const still = off || readOnly
  const shared = useMemo<Shared>(() => ({ editor, id, labels, size, off: still, link: () => setLinking(true) }), [editor, id, labels, size, still])
  const empty = useSaid(editor, (state) => state.empty)
  // (React draws the text once, from the lines the editor read; from then on it is the editor's.)
  const [first] = useState(() => ({ __html: editor.initial, sent: editor.html() }))
  const began = useRef('')

  const counts = maxLength !== undefined && !readOnly
  const described = [rest['aria-describedby'], counts && `${madeId}-count`].filter(Boolean).join(' ') || undefined
  const own = {
    ...rest,
    id,
    role: 'textbox',
    'aria-multiline': true,
    'aria-placeholder': placeholder,
    'aria-describedby': described,
    'aria-readonly': readOnly || undefined,
    'aria-disabled': off || undefined,
    'aria-required': required || undefined,
    tabIndex: off ? undefined : (rest.tabIndex ?? 0),
    ref: text,
    onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
      onKeyDown?.(event)
      // The keys that lead to the tools, as in every editor.
      if (event.key !== 'F10' || !event.altKey) return
      event.preventDefault()
      const stop = tools.current?.querySelector<HTMLElement>('[tabindex="0"]') ?? document.querySelector<HTMLElement>(`[role=toolbar][aria-controls="${id}"] [tabindex="0"]`)
      stop?.focus()
    },
    onFocus(event: FocusEvent<HTMLDivElement>) {
      onFocus?.(event)
      began.current = editor.source()
    },
    onBlur(event: FocusEvent<HTMLDivElement>) {
      onBlur?.(event)
      if (began.current !== editor.source()) tellForm(sent.current, 'change')
    },
  }
  const props = around ? around.props(own) : own
  const field = (
    <div
      {...props}
      contentEditable={!still}
      suppressContentEditableWarning
      suppressHydrationWarning
      // html-ok: written by glass-editor.ts from its own lines, with every word escaped and every address checked.
      dangerouslySetInnerHTML={first}
      data-placeholder={placeholder}
      data-empty={empty ? '' : undefined}
      style={{ minHeight: `calc(${rows}lh + 2 * var(--room))`, maxHeight: maxRows ? `calc(${Math.max(rows, maxRows)}lh + 2 * var(--room))` : undefined, ...style }}
      className={`relative w-full py-(--room) whitespace-pre-wrap outline-none data-empty:before:pointer-events-none data-empty:before:absolute data-empty:before:[padding-inline-end:inherit] data-empty:before:text-current/50 data-empty:before:content-[attr(data-placeholder)] ${NO_BARS} ${TEXTAREA_SIZES[size].text} ${s.room} ${glass ? s.inset : ''} ${maxRows ? 'overflow-y-auto' : ''} ${off ? 'cursor-not-allowed' : readOnly ? '' : 'cursor-text'} ${PROSE}`}
    />
  )
  const under = counts && <Count id={`${madeId}-count`} most={maxLength} className={glass ? `pb-2.5 ${s.inset} ${QUIET_ON_GLASS}` : `pt-1 ${QUIET}`} />
  // What a form reads and checks, and where the browser points if it is missing.
  const posted = (
    <textarea
      ref={sent}
      name={name ?? around?.name}
      form={form}
      required={required}
      disabled={off}
      defaultValue={first.sent}
      aria-hidden
      tabIndex={-1}
      // (One line: broken at one pixel, a long text would take 40 ms of every key.)
      wrap="off"
      onFocus={() => editor.focus()}
      className="pointer-events-none absolute bottom-0 left-1/2 size-px resize-none opacity-0"
    />
  )

  return (
    <EditorContext.Provider value={shared}>
      <div className={`flex min-w-0 flex-col gap-2 ${ownWidth(className) ? '' : 'w-full'} ${className}`}>
        {toolbar !== false && !readOnly && (
          <div
            ref={tools}
            // (Stuck, the words of the page go by under it: where there is no glass its CSS frost is Table of Contents', heavy enough to read on.)
            // (Off, it dims as one, as the field does: the glass with the tools, and those not twice.)
            className={`[:has(textarea:disabled)>&]:opacity-40 [:has(textarea:disabled)>&_:is(:disabled,[data-disabled],[aria-disabled=true])]:opacity-100! ${glass ? '' : 'sticky top-2 z-10 [&_[data-glass-host]]:backdrop-blur-lg'}`}
            onKeyDown={(event) => {
              if (event.key !== 'Escape' || event.defaultPrevented) return
              // (It is answered: the dialog around the editor stays.)
              event.preventDefault()
              editor.focus()
            }}
          >
            <Tips>{toolbar ?? <Tools />}</Tips>
          </div>
        )}
        {glass ? (
          <div ref={host} data-glass-host="" className={`group/glass relative has-[textarea:disabled]:opacity-40 ${TEXTAREA_SIZES[size].corners} ${INPUT_GLASS.fallback.clear}`}>
            {/* The glass layer must be the host's first child. Still under the pointer, as a field is. */}
            <GlassLayer material="clear" surface={made} tint={INPUT_GLASS.tint} blur={INPUT_GLASS.blur} swell={false} optics={INPUT_GLASS.optics} restHeight={SHADE} />
            {/* The text is cut to the glass while its edge is on the way to a new line. (Not the host itself: its glass reaches past its edge.) */}
            <div className="h-full overflow-clip rounded-[inherit]">
              <div ref={inside}>
                {field}
                <GlassScrollBar />
                {under}
              </div>
            </div>
            {posted}
          </div>
        ) : (
          <div ref={host} className={`relative has-[textarea:disabled]:opacity-40 ${INK}`}>
            {field}
            <GlassScrollBar />
            {under}
            {posted}
          </div>
        )}
        <ProseStyles />
        {/* (Not a class: Tailwind takes `::highlight` for a mistake.) */}
        <style href="glass-rich-text-editor" precedence="default">
          {'::highlight(glass-editor){background-color:rgb(0 136 255/.3)}'}
        </style>
        {!readOnly && <Bubble field={text} words={bubble} linking={linking} onLinking={setLinking} />}
      </div>
    </EditorContext.Provider>
  )
}

/** Shows what was written, on a page or on glass: no editor, no script, and only the lines and formats the editor knows. */
export function GlassRichText({ html, className = '', ...rest }: GlassRichTextProps) {
  const clean = useMemo(() => ({ __html: cleanHtml(html) }), [html])
  return (
    <>
      <ProseStyles />
      <div {...rest} dangerouslySetInnerHTML={clean} className={`${PROSE} ${className}`} />
    </>
  )
}

export default GlassRichTextEditor
