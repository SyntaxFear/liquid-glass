'use client'

// GlassTypography — text as it should read: an article out of Markdown or a CMS, and the single parts of
// a page that is written by hand.
//
//   <GlassProse>{markdown}</GlassProse>                     // plain h2, p, ul, table… inside it are set
//   <GlassProse asChild><article>…</article></GlassProse>
//
//   <GlassHeading level={1}>Three days in Lisbon</GlassHeading>
//   <GlassText tone="quiet" lines={2}>…</GlassText>
//   <GlassBlockquote by="Lena Fischer">Take the last ferry.</GlassBlockquote>
//   <GlassText>Leave <GlassMark>before noon</GlassMark>, says <GlassLink href="/map">the map</GlassLink>.</GlassText>
//
// GlassProse sets everything Markdown gives: h1 to h4, paragraphs, lists, tasks, quotes, code, tables,
// figures, links, rules and footnotes, on one step (`--glass-prose-gap`) that all the space in it is a
// share of. It is the prose of GlassRichText and its editor too, which stand a little closer. A line is
// 65 letters long at most. Your class on anything inside it wins. What is not text is left alone: all
// that is glass, and whatever is in an element with the class `not-prose` (GlassCodeBlock has it).
//
// GlassMark is a highlighter's stroke, drawn when it comes into view. GlassLink has a faint line under it
// at rest, and a full one that draws itself in from the start under the pointer or the keyboard's focus.
// The rest does not move. Everything is in the colour of the text around it, so it is right on the page,
// on a panel and on glass. No glass and no packages: React alone. Under reduced motion the stroke and the
// line are simply there. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Children, cloneElement, useEffect, useRef, useState, type AnchorHTMLAttributes, type CSSProperties, type HTMLAttributes, type ReactElement, type ReactNode } from 'react'

import { FOCUS, TONE, type GlassTone } from './glass-parts'

export type GlassProseSize = 'sm' | 'md' | 'lg'

export type GlassProseProps = {
  children?: ReactNode
  /** Text of 14, 16 or 18 px, and everything with it. Default `md`. */
  size?: GlassProseSize
  /** Set the text in the single child element (an `<article>`) instead of a `<div>` around it. Default false. */
  asChild?: boolean
  /** On the text: another measure than 65 letters (`max-w-*`), its margins. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassHeadingProps = {
  children?: ReactNode
  /** What it is on the page: `h1` to `h6`. Default 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** How large it is: 17, 20, 24, 32 or 44 px (36 on a phone). Default: by its level, `xl`, `lg`, `md` and `sm` from the fourth on. */
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  className?: string
} & Omit<HTMLAttributes<HTMLHeadingElement>, 'children' | 'className'>

export type GlassTextProps = {
  children?: ReactNode
  /** 13, 15 or 17 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `quiet` steps back; the others are the kit's colours. Default `neutral`, the colour of the text around it. */
  tone?: 'quiet' | GlassTone
  /** One line, cut at its end. Default false. */
  truncate?: boolean
  /** This many lines at most, cut at the end of the last. */
  lines?: number
  /** On the single child element (a `<span>`, a `<label>`) instead of a `<p>`. Default false. */
  asChild?: boolean
  className?: string
} & Omit<HTMLAttributes<HTMLParagraphElement>, 'children' | 'className'>

export type GlassBlockquoteProps = {
  children?: ReactNode
  /** Who said it, or where it stands: a quiet line under it. */
  by?: ReactNode
  /** The address it was taken from, for machines. */
  cite?: string
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassMarkProps = {
  children?: ReactNode
  /** The colour of the pen. Default `yellow`. */
  tone?: 'yellow' | GlassTone
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassLinkProps = {
  children?: ReactNode
  /** `blue`, or `neutral`: the colour of the text around it. Default `blue`. */
  tone?: 'blue' | 'neutral'
  /** On the single child element (a router's `<Link>`) instead of an `<a>`. Default false. */
  asChild?: boolean
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'>

// ── The prose ───────────────────────────────────────────────────────────────

// A sheet of its own, not classes: it is about elements nobody here has written, and hundreds of comments
// may wear it. It is a layer inside Tailwind's `utilities`, so it lies over the reset and under every class
// of yours (`components` would not do: React puts such a sheet before Tailwind's own, and whatever layer is
// named first is the lowest). None of its selectors weighs anything (`:where`): the later rule wins. All of
// it is in em, so it goes with whatever size the text has, and in the text's own colour; a link's is
// `--glass-prose-link`, a task's box `--glass-prose-well` and `--glass-prose-rim`, which `PROSE` sets.

/** What is not text, and keeps its own look. */
const kept = (prose: string) => `${prose} :is(.not-prose,[data-glass-host])`
/** All prose, and prose in one of those (a comment on a card in an article), which is text again. */
const IN = ['.glass-prose', `${kept('.glass-prose')} .glass-prose`]
const on = (...what: string[]) => what.flatMap((one) => IN.map((prose) => `:where(${prose} ${one}):not(:where(${kept(prose)},${kept(prose)} *))`)).join()
/** The step, and shares of it. */
const step = (share: number | string = 1) => `calc(var(--glass-prose-gap,.6em)*${share})`
const faint = (share: number) => `color-mix(in oklab,currentcolor ${share}%,transparent)`
const HEADS = ':is(h1,h2,h3,h4)'
/** (Read from left to right on every page, as Code Block's: or the dashes before `--port` would go behind it.) */
const CODE = ':is(code,kbd,samp)'
/** Blocks with an edge of their own: they have more room round them. */
const WIDE = ':is(figure,table,pre,.not-prose)'
/** Checkbox's look at rest (CheckboxPlain's), on the browser's own box: what Markdown gives cannot be a component. */
const CHECK = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M23 52 42 70 79 30"/></svg>')}")`
const PROSE_CSS = `@layer properties,theme,base,components,utilities;@layer utilities.glass-prose{
:where(.glass-prose){overflow-wrap:anywhere;max-width:100%}
:where(.glass-prose>*+*){margin-top:${step()}}
${on('blockquote>*+*', 'li>*+*', 'figure>*+*', 'dd>*+*')}{margin-top:${step()}}
${on('li>:is(ul,ol)', 'li>*+*', 'li+li')}{margin-top:.25em}
${on('li>p+p')}{margin-top:${step()}}
${on(HEADS)}{font-weight:600;text-wrap:balance}
:where(.glass-prose>*+${WIDE},.glass-prose>${WIDE}+*){margin-top:${step(1.5)}}
:where(.glass-prose>*+${HEADS}){margin-top:${step('5/3')}}
:where(.glass-prose>${HEADS}+*){margin-top:${step('2/3')}}
${on('h1')}{font-size:1.6em;line-height:1.25;letter-spacing:-.025em}
${on('h2')}{font-size:1.3em;line-height:1.3;letter-spacing:-.025em}
${on('h3')}{font-size:1.1em;line-height:1.4}
${on('h4')}{font-size:1em}
${on('strong', 'b')}{font-weight:700}
${on(':is(ul,ol)')}{padding-inline-start:1.6em}
${on('ul')}{list-style-type:disc}
${on('ul ul')}{list-style-type:circle}
${on('ol')}{list-style-type:decimal}
${on('ol ol')}{list-style-type:lower-alpha}
${on('.contains-task-list')}{list-style-type:none;padding-inline-start:0}
${on('li>input[type=checkbox]:first-child', 'li>p:first-child>input[type=checkbox]:first-child')}{-webkit-appearance:none;appearance:none;box-sizing:border-box;width:1.25em;height:1.25em;margin:0;margin-inline-end:.5em;border:0;border-radius:.35em;vertical-align:-.25em;background:var(--glass-prose-well) center/100% no-repeat;box-shadow:var(--glass-prose-rim);print-color-adjust:exact}
${on('li>input[type=checkbox]:first-child:checked', 'li>p:first-child>input[type=checkbox]:first-child:checked')}{background-color:#3291ff;background-image:${CHECK}}
${on('blockquote')},:where(.glass-quote){border-inline-start:3px solid ${faint(15)};padding-inline-start:.9em}
${on(CODE)},:where(.glass-code){direction:ltr;unicode-bidi:isolate;border-radius:.35em;background:${faint(10)};-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:.1em .35em;font-family:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace);font-size:.9em}
${on('a')}{color:var(--glass-prose-link);padding-block:2px;text-decoration:underline ${faint(40)};text-underline-offset:2px}
${on('pre')}{direction:ltr;overflow-x:auto;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,currentColor 50%,transparent) transparent;border-radius:14px;background:${faint(5)};padding:.9em 1.1em;font-size:.875em;line-height:1.7;overflow-wrap:normal}
${on(`pre ${CODE}`)}{border-radius:0;background:none;padding:0;font-size:1em}
${on('hr')}{height:1px;border:0;background:${faint(15)};margin-block:${step(2)}}
:where(.glass-prose>hr+*){margin-top:0}
${on(':is(img,video,svg,canvas,iframe)')}{max-width:100%}
${on(':is(img,video)')}{height:auto;border-radius:14px}
:where(.glass-prose>[data-glass-image],.glass-prose>figure>[data-glass-image]){border-radius:14px}
${on('figcaption', 'caption')}{font-size:.875em;line-height:1.5;opacity:.7;text-align:start}
${on('table')}{display:block;width:max-content;max-width:100%;overflow-x:auto;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,currentColor 50%,transparent) transparent;border-collapse:collapse;font-size:.875em;line-height:1.5;overflow-wrap:break-word;font-variant-numeric:tabular-nums}
${on(':is(th,td)')}{border-bottom:1px solid ${faint(15)};padding:.6em 1.6em .6em 0;text-align:start;vertical-align:top}
${on('th')}{font-weight:500;color:${faint(70)}}
${on(':is(th,td)[align=right]')}{text-align:end}
${on(':is(th,td)[align=center]')}{text-align:center}
${on(':is(th,td):last-child')}{padding-inline-end:0}
${on(':is(tbody,tfoot):last-child>tr:last-child>*')}{border-bottom:0}
${on(':is(sup,sub)')}{font-size:.75em;line-height:0}
${on('[data-footnotes]')}{border-top:1px solid ${faint(15)};margin-top:${step(2.5)};padding-top:${step()};font-size:.875em;line-height:1.6}
${on('[data-footnotes] :target')}{border-radius:.35em;background:${faint(10)}}
${on('sup>a', '[data-footnote-backref]')}{text-decoration:none;padding:.6em .7em;margin-inline:-.5em}
}`

/** The sheet. It goes into the head once, however many there are. */
export function ProseStyles() {
  return (
    <style href="glass-prose" precedence="default">
      {PROSE_CSS}
    </style>
  )
}

/** What wears it: on the element around plain HTML, with `ProseStyles` beside it. (GlassRichText and its editor too.) */
export const PROSE =
  'glass-prose [--glass-prose-link:var(--color-blue-700)] dark:[--glass-prose-link:var(--color-blue-400)] group-data-[glass-tone=dark]/glass:[--glass-prose-link:var(--color-blue-400)] group-data-[glass-tone=light]/glass:[--glass-prose-link:var(--color-blue-700)] [--glass-prose-well:#cdcdd2] dark:[--glass-prose-well:#1f2023] group-data-[glass-tone=dark]/glass:[--glass-prose-well:#1f2023] group-data-[glass-tone=light]/glass:[--glass-prose-well:#cdcdd2] [--glass-prose-rim:inset_0_1px_1px_rgb(0_0_0/0.2),inset_0_4px_4px_rgb(0_20_60/0.07),0_1px_2px_rgb(0_0_0/0.05)] dark:[--glass-prose-rim:inset_0_0_0_0.5px_rgb(255_255_255/0.22),inset_0_-1px_0.75px_rgb(255_255_255/0.3),inset_0_4px_4px_rgb(0_20_60/0.12)] group-data-[glass-tone=dark]/glass:[--glass-prose-rim:inset_0_0_0_0.5px_rgb(255_255_255/0.22),inset_0_-1px_0.75px_rgb(255_255_255/0.3),inset_0_4px_4px_rgb(0_20_60/0.12)] group-data-[glass-tone=light]/glass:[--glass-prose-rim:inset_0_1px_1px_rgb(0_0_0/0.2),inset_0_4px_4px_rgb(0_20_60/0.07),0_1px_2px_rgb(0_0_0/0.05)]'

/** For a page to read the step is wider than in a comment, and a line has the room its length asks for. */
const PROSE_SIZE: Record<GlassProseSize, string> = {
  sm: 'text-sm leading-6 [--glass-prose-gap:0.9em]',
  md: 'text-base leading-7 [--glass-prose-gap:1em]',
  lg: 'text-lg leading-8 [--glass-prose-gap:1em]',
}

/** Puts the look, and what else was given, on the one element of yours. */
function dress(children: ReactNode, className: string, rest: { style?: CSSProperties }) {
  const child = Children.only(children) as ReactElement<{ className?: string; style?: CSSProperties }>
  return cloneElement(child, { ...rest, style: { ...rest.style, ...child.props.style }, className: `${className} ${child.props.className ?? ''}` })
}

export function GlassProse({ children, size = 'md', asChild = false, className = '', ...rest }: GlassProseProps) {
  const look = `${PROSE} text-pretty ${PROSE_SIZE[size]} ${/(^|\s)!?max-w-/.test(className) ? '' : 'max-w-[min(65ch,100%)]'} ${className}`
  return (
    <>
      <ProseStyles />
      {asChild ? (
        dress(children, look, rest)
      ) : (
        <div className={look} {...rest}>
          {children}
        </div>
      )}
    </>
  )
}

/** The page is about all of it; the part one reaches for first is the prose. */
export const GlassTypography = GlassProse

// ── The single parts ────────────────────────────────────────────────────────

const HEADING = {
  sm: 'text-[17px] leading-6',
  md: 'text-xl leading-7 tracking-tight',
  lg: 'text-2xl leading-8 tracking-tight',
  xl: 'text-[32px] leading-10 tracking-tight',
  '2xl': 'text-4xl leading-10 tracking-tight sm:text-[44px] sm:leading-12',
}
const BY_LEVEL = ['xl', 'lg', 'md', 'sm', 'sm', 'sm'] as const

/** A heading: what it is (`level`) and how large it is (`size`) are two things. */
export function GlassHeading({ level = 2, size = BY_LEVEL[level - 1], className = '', ...rest }: GlassHeadingProps) {
  const Tag = `h${level}` as const
  return <Tag className={`font-semibold text-balance wrap-anywhere ${HEADING[size]} ${className}`} {...rest} />
}

const TEXT = { sm: 'text-[13px] leading-5', md: 'text-[15px] leading-6', lg: 'text-[17px] leading-7' }

export function GlassText({ children, size = 'md', tone = 'neutral', truncate = false, lines, asChild = false, className = '', style, ...rest }: GlassTextProps) {
  const ink = tone === 'quiet' ? 'text-current/70' : tone === 'neutral' ? '' : TONE[tone].text
  const look = `${TEXT[size]} ${ink} ${truncate ? 'min-w-0 truncate' : `text-pretty wrap-anywhere ${lines ? 'line-clamp-(--lines)' : ''}`} ${className}`
  const props = { ...rest, style: lines && !truncate ? ({ '--lines': lines, ...style } as CSSProperties) : style }
  if (asChild) return dress(children, look, props)
  return (
    <p className={look} {...props}>
      {children}
    </p>
  )
}

/** Someone else's words, with the line at their side that a quote has in the prose. */
export function GlassBlockquote({ children, by, cite, className = '', ...rest }: GlassBlockquoteProps) {
  const look = `glass-quote text-pretty ${className}`
  return (
    <>
      <ProseStyles />
      {!by ? (
        <blockquote cite={cite} className={look} {...rest}>
          {children}
        </blockquote>
      ) : (
        <figure className={look} {...rest}>
          <blockquote cite={cite} className="border-0 p-0">
            {children}
          </blockquote>
          <figcaption className="mt-1.5 text-[0.875em] leading-normal opacity-70">{by}</figcaption>
        </figure>
      )}
    </>
  )
}

/** The pens, light enough for the text to read through them. */
const PEN: Record<'yellow' | GlassTone, string> = {
  yellow: '[--pen:#ffd60a99] dark:[--pen:#ffd60a4d] [[data-glass-tone=light]_&]:[--pen:#ffd60a99] [[data-glass-tone=dark]_&]:[--pen:#ffd60a4d]',
  neutral: '[--pen:color-mix(in_srgb,currentColor_14%,transparent)]',
  blue: '[--pen:#0088ff33] dark:[--pen:#0091ff59] [[data-glass-tone=light]_&]:[--pen:#0088ff33] [[data-glass-tone=dark]_&]:[--pen:#0091ff59]',
  green: '[--pen:#34c75947] dark:[--pen:#30d15852] [[data-glass-tone=light]_&]:[--pen:#34c75947] [[data-glass-tone=dark]_&]:[--pen:#30d15852]',
  orange: '[--pen:#ff8d284d] dark:[--pen:#ff923059] [[data-glass-tone=light]_&]:[--pen:#ff8d284d] [[data-glass-tone=dark]_&]:[--pen:#ff923059]',
  red: '[--pen:#ff383c33] dark:[--pen:#ff424559] [[data-glass-tone=light]_&]:[--pen:#ff383c33] [[data-glass-tone=dark]_&]:[--pen:#ff424559]',
}
/** How long the pen takes (ms): so much, and more for every letter, up to the last. */
// The pen is this motion.
const STROKE = { least: 350, letter: 14, most: 1200 }

/** Words gone over with a highlighter: one stroke, from line to line, when they come into view. */
export function GlassMark({ children, tone = 'yellow', className = '', ...rest }: GlassMarkProps) {
  const mark = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = mark.current
    if (!el) return
    const view = new IntersectionObserver(
      (entries) => {
        // (Most of it, or three lines or so of one that is longer than what it scrolls in.)
        if (!entries.some((entry) => entry.isIntersecting && (entry.intersectionRatio >= 0.6 || entry.intersectionRect.height >= 72))) return
        el.style.transitionDuration = `${Math.min(STROKE.most, STROKE.least + (el.textContent?.length ?? 0) * STROKE.letter)}ms`
        setSeen(true)
        view.disconnect()
      },
      { threshold: [0.05, 0.1, 0.2, 0.4, 0.6] },
    )
    view.observe(el)
    return () => view.disconnect()
  }, [])
  return (
    <mark
      ref={mark}
      data-seen={seen ? '' : undefined}
      // (gradient-ok: one flat colour. A picture is the only ground whose length can be drawn, and over a
      // text of several lines it goes on from each into the next.)
      className={`-mx-[0.1em] rounded-[0.2em] bg-transparent bg-[linear-gradient(var(--pen),var(--pen))] bg-[length:0%_82%] bg-[position:0_70%] bg-no-repeat px-[0.1em] text-inherit transition-[background-size] ease-[cubic-bezier(0.2,0.8,0.2,1)] data-seen:bg-[length:100%_82%] motion-reduce:transition-none rtl:bg-[position:100%_70%] noscript:bg-[length:100%_82%] forced-colors:bg-[Mark]! ${PEN[tone]} ${className}`}
      {...rest}
    >
      {children}
    </mark>
  )
}

/** A link in a text. The line it has at rest says what it is; the one that is drawn over it, that it is this one. */
export function GlassLink({ children, tone = 'blue', asChild = false, className = '', ...rest }: GlassLinkProps) {
  // (gradient-ok: two flat colours, the full line over the faint one. It comes from the start, and goes on to
  // the end. The line hangs on the letters, and the room over and under them is for the finger.)
  const line =
    'bg-[linear-gradient(currentColor,currentColor),linear-gradient(color-mix(in_srgb,currentColor_35%,transparent),color-mix(in_srgb,currentColor_35%,transparent))] bg-origin-content bg-[length:0%_max(1px,0.07em),100%_max(1px,0.07em)] bg-[position:100%_calc(100%-0.06em),0_calc(100%-0.06em)] bg-no-repeat py-1 transition-[background-size] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:bg-[length:100%_max(1px,0.07em),100%_max(1px,0.07em)] hover:bg-[position:0_calc(100%-0.06em),0_calc(100%-0.06em)] focus-visible:bg-[length:100%_max(1px,0.07em),100%_max(1px,0.07em)] focus-visible:bg-[position:0_calc(100%-0.06em),0_calc(100%-0.06em)] motion-reduce:transition-none rtl:bg-[position:0_calc(100%-0.06em),0_calc(100%-0.06em)] rtl:hover:bg-[position:100%_calc(100%-0.06em),0_calc(100%-0.06em)] rtl:focus-visible:bg-[position:100%_calc(100%-0.06em),0_calc(100%-0.06em)]'
  const ink = tone === 'blue' ? `${TONE.blue.text} group-data-[glass-tone=dark]/glass:text-blue-400 group-data-[glass-tone=light]/glass:text-blue-700` : 'text-inherit'
  const look = `rounded-[2px] no-underline active:opacity-70 ${ink} ${line} ${FOCUS} ${className}`
  if (asChild) return dress(children, look, rest)
  return (
    <a className={look} {...rest}>
      {children}
    </a>
  )
}

export default GlassTypography
