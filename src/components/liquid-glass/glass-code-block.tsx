'use client'

// GlassCodeBlock — code to read and to copy.
//
//   | app.tsx                                 (⧉) |     its name, and a button for all of it
//   |   1  import { useState } from 'react'       |
//   | ▌ 2  const [open, setOpen] = useState(false)|     a marked line
//   |   3  …                                      |
//   |            ( Show all 48 lines ⌄ )          |     past `maxLines` it is folded
//
//   <GlassCodeBlock title="app.tsx" lang="tsx" code={code} lineNumbers marks="2,5-7" />
//   <GlassCodeBlock lang="bash" code={'$ pnpm add tide\nadded 1 package'} />
//   <GlassCodeBlock files={[{ name: 'npm', lang: 'bash', code: 'npm i tide' }, { name: 'pnpm', lang: 'bash', code: 'pnpm add tide' }]} />
//   <p>Call <GlassInlineCode>open()</GlassInlineCode> first.</p>
//
// It lies on a GlassPanel, one pane for all of it. A line that is too long scrolls and fades out where there is more,
// or breaks with `wrap`. With several `files` there are GlassTabs over it.
// In a shell a line that begins with `$ ` is a command: the sign is neither marked nor copied, and lines
// without one are what the command said, quiet, and not copied with the button either. `diff` reads a `+`, a `-`
// or a space at the start of each line as what became of it, in any language; copied, it is the code as it
// is afterwards. (`lang="diff"` is a patch as such, and is copied whole.)
//
// The colours come from glass-code-tokens.ts, a small reader of ts, tsx, js, json, css, html and bash, each
// 4.5:1 on light glass and on dark: they follow the glass, not the page. For another language, or a theme, bring a reader of yours (Shiki's tokens, say):
//
//   <GlassCodeBlock lang="rust" code={code} highlight={(code, lang) => lines} />
//
// All of it is there before the script runs. The tabs and the button that copies are the kit's, and need
// UI SDK's packages. Under reduced motion it unfolds at once. Without WebGL2 the panel is frosted by CSS.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { isPatch, linesOf, tokensOf, type GlassCodeKind, type GlassCodeLang, type GlassCodeToken } from './glass-code-tokens'
import { GlassCopyButton } from './glass-copy-button'
import { useGlide } from './glass-grow'
import { followGlass } from './glass-layer'
import { GlassPanel } from './glass-panel'
import { EASE, Glyph, placed, QUIET, TONE, TURNS, useValue } from './glass-parts'
import { useSideFade } from './glass-side-fade'
import { GlassSoftButton } from './glass-soft-button'
import { GlassTabs } from './glass-tabs'
import { ProseStyles } from './glass-typography'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export type { GlassCodeKind, GlassCodeLang, GlassCodeToken } from './glass-code-tokens'

export type GlassCodeFile = {
  /** What its tab says. */
  name: string
  code: string
  /** Its language. Default: the block's. */
  lang?: GlassCodeLang | (string & {})
}

export type GlassCodeBlockProps = {
  /** The code. An empty line at its start, and what is empty at its end, are left out. */
  code?: string
  /** The language it is coloured as: `tsx`, `ts`, `js`, `json`, `css`, `html`, `bash`, `diff`, or any that `highlight` knows. Default `text`. */
  lang?: GlassCodeLang | (string & {})
  /** Over the code: the file's name. */
  title?: ReactNode
  /** Several pieces with a tab each, in place of `code`: package managers, files that belong together. */
  files?: readonly GlassCodeFile[]
  /** The name of the file that is shown, when it is yours to keep (one choice for all the blocks of a page). */
  value?: string
  /** The one shown at first. Default: the first. */
  defaultValue?: string
  /** Runs with the name of the file whose tab is pressed. */
  onValueChange?: (name: string) => void
  /** Numbers before the lines, or the number of the first. Default false. */
  lineNumbers?: boolean | number
  /** The lines to look at: `'2,5-7'`, or an array of them. They count from 1, or from `lineNumbers`. */
  marks?: string | readonly number[]
  /** Each line begins with `+`, `-` or a space: added, taken out, as it was. Default false. */
  diff?: boolean
  /** Long lines break, and do not scroll. Default false. */
  wrap?: boolean
  /** More lines than this are folded away under a button. */
  maxLines?: number
  /** A button that copies the code. Default true. */
  copy?: boolean
  /** Letters of 12, 13 or 14 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `panel`: on a GlassPanel of its own. `bare`: with nothing under it, for a GlassCard or a panel of yours. Default `panel`. */
  variant?: 'panel' | 'bare'
  /** Reads the code in place of the kit's own: the lines, each its runs of letters with a `kind`, a `className` or a `style`. Keep the function the same between renders. */
  highlight?: (code: string, lang: string) => GlassCodeToken[][]
  /** What a screen reader calls code that scrolls and has no `title`. Default `Code`. */
  label?: string
  /** What it calls the row of tabs. Default `File`. */
  filesLabel?: string
  /** What the button that copies is called. Default `Copy code`. */
  copyLabel?: string
  /** What the button under a folded block says. Default `Show all 48 lines`. */
  moreLabel?: (lines: number) => string
  /** What it says once it is open. Default `Show less`. */
  lessLabel?: string
  /** On the block: its width, its corners (`rounded-*`), a height it scrolls in (`max-h-*`). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'className' | 'defaultValue' | 'onChange'>

/** 4.5:1 on the panel, on a marked line and on one that was added or taken out. By the page, and once there is glass around it by the tone of that. (A shade deeper on light glass than TONE's words, and paler on dark: a strong colour behind the pane comes through it.) */
const KIND: Record<GlassCodeKind, string> = {
  comment: QUIET,
  string: TONE.green.text,
  number: 'text-orange-800 dark:text-orange-300 [[data-glass-tone=light]_&]:text-orange-800 [[data-glass-tone=dark]_&]:text-orange-300',
  keyword: 'text-blue-800 dark:text-blue-300 [[data-glass-tone=light]_&]:text-blue-800 [[data-glass-tone=dark]_&]:text-blue-300',
  title: 'text-violet-800 dark:text-violet-300 [[data-glass-tone=light]_&]:text-violet-800 [[data-glass-tone=dark]_&]:text-violet-300',
  tag: 'text-rose-800 dark:text-rose-300 [[data-glass-tone=light]_&]:text-rose-800 [[data-glass-tone=dark]_&]:text-rose-300',
  name: 'text-cyan-800 dark:text-cyan-300 [[data-glass-tone=light]_&]:text-cyan-800 [[data-glass-tone=dark]_&]:text-cyan-300',
}
/** The sign before a line that was added or taken out, in the green and the red of TONE. */
const SIGN = {
  '+': 'after:text-green-800 dark:after:text-green-400 [[data-glass-tone=light]_&]:after:text-green-800 [[data-glass-tone=dark]_&]:after:text-green-400',
  '-': 'after:text-red-700 dark:after:text-red-400 [[data-glass-tone=light]_&]:after:text-red-700 [[data-glass-tone=dark]_&]:after:text-red-400',
}

/** (`button`: how far down the one that copies stands on the code, level with the first line.) */
const SIZE = {
  sm: { text: 'text-xs leading-5', room: 'py-3', head: 'text-xs', button: 'top-2' },
  md: { text: 'text-[13px] leading-6', room: 'py-3.5', head: 'text-[13px]', button: 'top-3' },
  lg: { text: 'text-sm leading-6', room: 'py-4', head: 'text-sm', button: 'top-3.5' },
}

/** The room of the button that copies, where it stands on the code (px). */
const BESIDE = 40

type Line = { tokens: GlassCodeToken[]; /** What became of it. */ sign?: '+' | '-'; /** It is a command, or what one said. */ shell?: 'command' | 'said' }

/** The lines as they are shown, and the text to copy. */
function readCode(given: string, lang: string, diff: boolean, highlight: GlassCodeBlockProps['highlight']): { lines: Line[]; text: string } {
  const code = given.replace(/\r\n?/g, '\n').replace(/^[^\S\n]*\n/, '').trimEnd()
  const paint = (text: string) => highlight?.(text, lang) ?? linesOf(tokensOf(text, lang))
  if (isPatch(lang) && !diff) {
    const lines = code.split('\n').map((line): Line => {
      const head = /^(diff |index |--- |\+\+\+ |@@)/.test(line)
      const sign = head ? undefined : line.startsWith('+') ? '+' : line.startsWith('-') ? '-' : undefined
      return { sign, tokens: [{ text: head ? line : line.slice(1), kind: head ? 'comment' : undefined }] }
    })
    return { lines, text: code }
  }
  if (diff) {
    const rows = code.split('\n')
    const signs = rows.map((row) => (row[0] === '+' || row[0] === '-' ? row[0] : undefined))
    const plain = rows.map((row) => row.slice(1))
    const tokens = paint(plain.join('\n'))
    return { lines: plain.map((_, i) => ({ tokens: tokens[i] ?? [], sign: signs[i] })), text: plain.filter((_, i) => signs[i] !== '-').join('\n') }
  }
  const rows = code.split('\n')
  if (!/^(bash|sh|shell|zsh|console|terminal)$/i.test(lang) || !rows.some((row) => row.startsWith('$ '))) return { lines: paint(code).map((tokens) => ({ tokens })), text: code }
  // A command may go on over the end of its line.
  let on = false
  const shell = rows.map((row) => {
    const command = on || row.startsWith('$ ')
    const begins = !on && command
    on = command && row.endsWith('\\')
    return { command, begins, text: begins ? row.slice(2) : row }
  })
  const commands = shell.filter((row) => row.command).map((row) => row.text)
  const tokens = paint(commands.join('\n'))
  let next = 0
  return {
    lines: shell.map(({ command, begins, text }): Line => (command ? { tokens: tokens[next++] ?? [], shell: begins ? 'command' : undefined } : { tokens: [{ text }], shell: 'said' })),
    text: commands.join('\n'),
  }
}

/** `'2,5-7'` as the lines it means. */
function readMarks(marks: GlassCodeBlockProps['marks']) {
  if (typeof marks !== 'string') return new Set(marks)
  return new Set(
    marks.split(',').flatMap((part) => {
      const [from, to = from] = part.split('-').map(Number)
      return from && to >= from ? Array.from({ length: Math.min(to - from + 1, 1e4) }, (_, i) => from + i) : []
    }),
  )
}

const TAGS = { '+': 'ins', '-': 'del' } as const

export function GlassCodeBlock({
  code = '',
  lang = 'text',
  title,
  files,
  value,
  defaultValue,
  onValueChange,
  lineNumbers = false,
  marks,
  diff = false,
  wrap = false,
  maxLines,
  copy = true,
  size = 'md',
  variant = 'panel',
  highlight,
  label = 'Code',
  filesLabel = 'File',
  copyLabel = 'Copy code',
  moreLabel = (lines) => `Show all ${lines} lines`,
  lessLabel = 'Show less',
  className = '',
  style,
  ...rest
}: GlassCodeBlockProps) {
  const id = useId()
  const [name, setName] = useValue(value, defaultValue ?? files?.[0]?.name ?? '', onValueChange)
  const file = files?.find((one) => one.name === name) ?? files?.[0]
  const shown = file ? file.code : code
  const language = file?.lang ?? lang
  const { lines, text } = useMemo(() => readCode(shown, language, diff, highlight), [shown, language, diff, highlight])
  const marked = useMemo(() => readMarks(marks), [marks])

  const root = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLPreElement>(null)
  const named = !!title
  const head = named || !!files?.length
  // (With nothing over the code, the button stands on it: a long line goes by before that, not under it.)
  const beside = copy && !head
  const scrolls = useSideFade(box, !wrap, beside ? BESIDE : 0)
  // Another file begins at its beginning.
  // (Not code that only grows: it is being written, and somebody may read on in it.)
  const was = useRef(shown)
  useLayoutEffect(() => {
    if (box.current && !shown.startsWith(was.current)) box.current.scrollLeft = box.current.scrollTop = 0
    // (A Markdown reader ends the code with a line break, which the next token pushes on.)
    was.current = shown.trimEnd()
  }, [shown])
  const [open, setOpen] = useState(false)
  // Another file is another height: the block goes there, and what stands under it with it.
  const { glide } = useGlide(() => root.current)
  const before = useRef(file?.name)
  useLayoutEffect(() => {
    if (before.current === file?.name) return
    before.current = file?.name
    const way = glide()
    // (The code keeps its own height meanwhile and is cut by the block, or it would scroll.)
    if (way) box.current?.parentElement?.animate({ flexShrink: [0, 0] }, 320)
  })
  const folds = !!maxLines && lines.length > maxLines

  const s = SIZE[size]
  const panel = variant === 'panel'
  const quiet = panel ? QUIET : 'opacity-70'
  const first = typeof lineNumbers === 'number' ? lineNumbers : 1
  const numbers = lineNumbers !== false
  const signs = diff || isPatch(language) || lines.some((line) => line.shell)
  // What stands before the code: the numbers, at the end of their column, and the signs.
  const digits = String(first + lines.length - 1).length
  const place = { '--numbers': numbers ? `calc(${digits}ch + 1.25rem)` : '0px', '--signs': signs ? '2ch' : '0px' } as CSSProperties

  const row = ({ tokens, sign, shell }: Line, i: number) => {
    const Tag = sign ? TAGS[sign] : 'span'
    const mark = marked.has(first + i)
    const wash = sign === '+' ? TONE.green.wash : sign === '-' ? TONE.red.wash : mark ? TONE.blue.wash : ''
    return (
      <Tag
        key={i}
        data-line={numbers ? first + i : undefined}
        data-sign={shell === 'command' ? '$' : sign === '-' ? '−' : sign}
        data-marked={mark ? '' : undefined}
        // (Drawn by CSS, the number and the sign are neither marked with the pointer nor copied. Where a line breaks, it goes on two letters in.)
        className={`relative block min-h-[1lh] no-underline ${beside ? 'pe-12' : 'pe-4'} ${wrap ? 'ps-[calc(1rem+var(--numbers)+var(--signs)+2ch)] -indent-[2ch] before:indent-0 after:indent-0' : 'ps-[calc(1rem+var(--numbers)+var(--signs))]'} ${mark ? 'shadow-[inset_3px_0_#0088ff] dark:shadow-[inset_3px_0_#0091ff]' : ''} ${numbers ? `before:absolute before:start-4 before:w-[calc(var(--numbers)-1.25rem)] before:text-end before:content-[attr(data-line)] ${shell === 'said' ? '' : 'before:opacity-70'}` : ''} ${sign || shell === 'command' ? `after:absolute after:start-[calc(1rem+var(--numbers))] after:top-0 after:content-[attr(data-sign)] ${sign ? SIGN[sign] : 'after:opacity-70'}` : ''} ${wash} ${shell === 'said' ? quiet : ''}`}
      >
        {tokens.map(({ text, kind, className: own, style }, k) =>
          kind || own || style ? (
            <span key={k} className={own ?? (kind && KIND[kind])} style={style}>
              {text}
            </span>
          ) : (
            text
          ),
        )}
        {'\n'}
      </Tag>
    )
  }

  const Ground = panel ? GlassPanel : 'div'
  const button = copy && (
    <GlassCopyButton variant="soft" size="sm" iconOnly value={text} label={copyLabel} disabled={!text} className="shrink-0" />
  )
  return (
    // (`not-prose`: a GlassProse around it leaves it alone. Its corners are the panel's own, or yours.)
    <Ground
      ref={root}
      className={`not-prose flex min-w-0 flex-col overflow-clip ${placed(className)} ${className}`}
      style={{ ...place, ...style }}
      {...rest}
    >
      {head && (
        <div className={`flex shrink-0 items-center gap-3 border-b border-current/15 pe-2 ${files?.length ? 'min-h-13 ps-2' : 'min-h-11 ps-4'}`}>
          {!!files?.length && <GlassTabs size="sm" aria-label={filesLabel} value={file?.name ?? null} onValueChange={setName} options={files.map((one) => ({ value: one.name, label: one.name }))} />}
          {named && (
            <span id={`${id}-title`} className={`min-w-0 flex-1 truncate font-medium ${s.head} ${files?.length ? 'text-end' : ''} ${quiet}`}>
              {title}
            </span>
          )}
          <span className="ms-auto flex">{button}</span>
        </div>
      )}
      <div className={`relative flex min-h-0 has-[>pre:focus-visible]:outline-2 has-[>pre:focus-visible]:-outline-offset-2 has-[>pre:focus-visible]:outline-[#3291FF] ${folds ? '' : 'rounded-b-[inherit]'} ${head ? '' : 'rounded-t-[inherit]'}`}>
        <pre
          ref={box}
          dir="ltr"
          {...(scrolls ? { tabIndex: 0, role: 'region', ...(named ? { 'aria-labelledby': `${id}-title` } : { 'aria-label': file?.name ?? label }) } : {})}
          className={`min-h-0 min-w-0 flex-1 overscroll-x-contain text-start font-mono outline-none [tab-size:2] ${NO_BARS} ${wrap ? 'overflow-y-auto whitespace-pre-wrap wrap-anywhere' : 'overflow-auto whitespace-pre'} ${s.text} ${s.room} ${folds ? 'pb-0' : ''}`}
        >
          <code className={`grid font-[inherit] ${wrap ? 'grid-cols-[minmax(0,1fr)]' : 'w-fit min-w-full'}`}>
            {folds ? (
              <>
                {/* (The last lines before the fold fade out: the mask is longer than they are, and slides off them. gradient-ok: a mask.) */}
                <span
                  className={`block mask-[linear-gradient(#000_calc(100%-3lh),transparent)] mask-size-[100%_calc(100%+3lh)] mask-no-repeat transition-[mask-position] ${EASE} ${open ? 'mask-position-[0_0]' : 'mask-position-[0_100%]'}`}
                >
                  {lines.slice(0, maxLines).map(row)}
                </span>
                <span id={`${id}-more`} inert={!open} className={`grid transition-[grid-template-rows] ${EASE} ${open ? 'grid-rows-[minmax(0,1fr)]' : 'grid-rows-[minmax(0,0fr)]'}`}>
                  <span className="block min-h-0 overflow-clip">{lines.slice(maxLines).map((line, i) => row(line, i + maxLines))}</span>
                </span>
              </>
            ) : (
              lines.map(row)
            )}
          </code>
        </pre>
        <GlassScrollBar />
        <GlassScrollBar axis="x" />
        {/* (At the end of the code's lines, whichever way the page runs.) */}
        {beside && <span className={`absolute right-3 flex ${s.button}`}>{button}</span>}
      </div>
      {folds && (
        <div className="flex shrink-0 justify-center py-2.5">
          <GlassSoftButton
            aria-expanded={open}
            aria-controls={`${id}-more`}
            onClick={() => {
              setOpen(!open)
              // (Its own glass grows with it, and what stands under it is pushed.)
              followGlass(document.body)
              // (Folded from far down in it: its head comes back into view, and not what stands after it.)
              const top = root.current?.getBoundingClientRect().top ?? 0
              if (open && top < 0) root.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
            }}
          >
            {open ? lessLabel : moreLabel(lines.length)}
            <Glyph name="chevron-down" className={`-me-1 opacity-60 ${TURNS} ${open ? 'rotate-180' : ''}`} />
          </GlassSoftButton>
        </div>
      )}
    </Ground>
  )
}

/** A word of code in a sentence, as the prose has it: a name, a key, a command. */
export function GlassInlineCode({ className = '', ...rest }: HTMLAttributes<HTMLElement>) {
  return (
    <>
      <ProseStyles />
      <code className={`glass-code ${className}`} {...rest} />
    </>
  )
}

export default GlassCodeBlock
