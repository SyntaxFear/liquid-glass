'use client'

// The editing under GlassRichTextEditor: a text as data, the same text as HTML, and the element it is
// written in. No React and no glass here.
//
// UI SDK has no editor of rich text, and the browser's own commands (`execCommand`) write other HTML
// in every browser. So the text is a list of lines (`Line`: a paragraph, a heading, an item of a
// list, a line of a quote) made of runs of letters with one format each. Every change is made to that
// list and drawn from it. Two things the browser does itself, because the keyboards of phones, input
// methods and spell checkers count on it: a letter typed in the middle of a run, and whatever an input
// method composes. The line is then read back from the page.
//
// HTML goes both ways through one reader that knows these lines and formats and nothing else: a script,
// a style, an attribute or an address that is not a link's is never kept, wherever the HTML is from.
// It needs no browser, so the server draws the same text.
//
// UI SDK owns the undo stack and the reading of shortcuts. Needs @ui-sdk/core.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { createUndoStack, isComposing, matchesShortcut } from '@ui-sdk/core'

// ── The text ────────────────────────────────────────────────────────────────

type Mark = 'bold' | 'italic' | 'underline' | 'strike' | 'code'
type Format = Partial<Record<Mark, boolean>> & { link?: string }
type Run = { text: string; format: Format }
type List = 'ul' | 'ol'
type Kind = 'p' | 'h1' | 'h2' | 'h3' | 'blockquote' | List
/** `depth` is how many lists an item is inside of, 0 in the first. */
type Line = { kind: Kind; depth: number; runs: Run[] }
type Doc = Line[]
type Point = { line: number; at: number }
type Selection = { anchor: Point; focus: Point }

/** What the tools do, by name. */
export type GlassEditorTool = Mark | 'h1' | 'h2' | 'h3' | 'bullets' | 'numbers' | 'quote' | 'indent' | 'outdent' | 'link' | 'undo' | 'redo'

const KINDS: Partial<Record<GlassEditorTool, Kind>> = { h1: 'h1', h2: 'h2', h3: 'h3', bullets: 'ul', numbers: 'ol', quote: 'blockquote' }
const isMark = (tool: GlassEditorTool): tool is Mark => tool in TAG

/** The keys of each tool, as UI SDK writes them (`mod` is Command on a Mac and Control elsewhere). */
export const EDITOR_KEYS: Record<GlassEditorTool, string> = {
  bold: 'mod+b',
  italic: 'mod+i',
  underline: 'mod+u',
  strike: 'mod+shift+x',
  code: 'mod+e',
  h1: 'mod+alt+1',
  h2: 'mod+alt+2',
  h3: 'mod+alt+3',
  numbers: 'mod+shift+7',
  bullets: 'mod+shift+8',
  quote: 'mod+shift+9',
  indent: 'mod+]',
  outdent: 'mod+[',
  link: 'mod+k',
  undo: 'mod+z',
  redo: 'mod+shift+z',
}

/** The formats, from the outermost element to the innermost, and the element of each. */
const TAG = { link: 'a', bold: 'strong', italic: 'em', underline: 'u', strike: 's', code: 'code' } as const
const FORMATS = Object.keys(TAG) as (keyof typeof TAG)[]
/** A list in a list in a list: past this, there is no room left for words on a phone. */
const DEEPEST = 4

const EMPTY: Line = { kind: 'p', depth: 0, runs: [] }
const isList = (kind: Kind): kind is List => kind === 'ul' || kind === 'ol'
const textOf = (line: Line) => line.runs.map((run) => run.text).join('')
const long = (line: Line) => line.runs.reduce((sum, run) => sum + run.text.length, 0)
const plain = (doc: Doc) => doc.map(textOf).join('\n')
/** As a textarea counts: every letter, and one for each new line. */
const count = (doc: Doc) => doc.reduce((sum, line) => sum + long(line), doc.length - 1)
const isEmpty = (doc: Doc) => doc.length === 1 && doc[0].kind === 'p' && !doc[0].runs.length
const same = (a: Format, b: Format) => FORMATS.every((name) => (a[name] || undefined) === (b[name] || undefined))
const before = (a: Point, b: Point) => a.line < b.line || (a.line === b.line && a.at < b.at)
const equal = (a: Point, b: Point) => a.line === b.line && a.at === b.at

/** The same place in another text: behind the same letters while what comes before it is the same, else before the same letters. */
function moved(point: Point, was: Doc, now: Doc): Point {
  const [a, b] = [plain(was), plain(now)]
  let at = was.slice(0, point.line).reduce((sum, line) => sum + long(line) + 1, point.at)
  let begin = 0
  while (begin < at && a[begin] === b[begin]) begin++
  if (begin < at) {
    const most = Math.min(a.length - at, b.length - begin)
    let end = 0
    while (end < most && a[a.length - 1 - end] === b[b.length - 1 - end]) end++
    at = b.length - end
  }
  let line = 0
  while (line < now.length - 1 && at > long(now[line])) at -= long(now[line++]) + 1
  return { line, at }
}

/** The last one that is so, or -1. */
function lastOf<T>(list: T[], is: (one: T) => boolean) {
  let i = list.length - 1
  while (i >= 0 && !is(list[i])) i--
  return i
}

const tidy = (runs: Run[]) =>
  runs.reduce<Run[]>((all, run) => {
    const last = all.at(-1)
    if (last && same(last.format, run.format)) all[all.length - 1] = { text: last.text + run.text, format: last.format }
    else if (run.text) all.push(run)
    return all
  }, [])

function cut(runs: Run[], from: number, to = Infinity) {
  let at = 0
  const out: Run[] = []
  for (const run of runs) {
    const text = run.text.slice(Math.max(0, from - at), Math.max(0, to - at))
    if (text) out.push({ text, format: run.format })
    at += run.text.length
  }
  return out
}

/** The lines between two points; a piece out of the middle of one line is only words, not that line. */
function slice(doc: Doc, from: Point, to: Point): Doc {
  const lines = doc.slice(from.line, to.line + 1)
  if (lines.length === 1 && to.at - from.at < long(lines[0])) return [{ ...EMPTY, runs: cut(lines[0].runs, from.at, to.at) }]
  return settle(lines.map((line, i) => ({ ...line, runs: cut(line.runs, i ? 0 : from.at, i === lines.length - 1 ? to.at : undefined) })))
}

/** Other lines in place of what is between two points. The first goes on in the line it is put in, and what was left of the last goes on after the last. */
function replace(doc: Doc, from: Point, to: Point, put: Doc) {
  const head = doc[from.line]
  const start = cut(head.runs, 0, from.at)
  const rest = cut(doc[to.line].runs, to.at)
  const holds = isList(head.kind) || head.kind === 'blockquote'
  const words = start.length > 0 || (put.length === 1 && rest.length > 0)
  const lines = put.map((line, i): Line => {
    // (Paragraphs that come into a list or a quote are its items or its lines.)
    const as = line.kind === 'p' ? (i === 0 || holds ? head : line) : i === 0 && words ? head : line
    return { kind: as.kind, depth: as.depth, runs: tidy([...(i ? [] : start), ...line.runs, ...(i === put.length - 1 ? rest : [])]) }
  })
  const end = { line: from.line + put.length - 1, at: (put.length === 1 ? from.at : 0) + long(put[put.length - 1]) }
  return { doc: [...doc.slice(0, from.line), ...lines, ...doc.slice(to.line + 1)], end }
}

const reformat = (doc: Doc, from: Point, to: Point, change: (format: Format) => Format): Doc =>
  doc.map((line, i) => {
    if (i < from.line || i > to.line) return line
    const a = i === from.line ? from.at : 0
    const b = i === to.line ? to.at : Infinity
    return { ...line, runs: tidy([...cut(line.runs, 0, a), ...cut(line.runs, a, b).map((run) => ({ text: run.text, format: change(run.format) })), ...cut(line.runs, b)]) }
  })

/** An item is at most one list deeper than the one before it, and none is past the deepest. (A line with nothing to change stays the same object: that is how its HTML is kept.) */
function settle(doc: Doc): Doc {
  let last: Line | undefined
  return doc.map((line) => {
    const most = isList(line.kind) && last && isList(last.kind) ? Math.min(DEEPEST, last.depth + 1) : 0
    last = line.depth > most ? { ...line, depth: most } : line
    return last
  })
}

/** As much of it as there is room for. */
function fit(doc: Doc, room: number): Doc {
  const out: Doc = []
  for (const line of doc) {
    if (room < 0) break
    out.push(long(line) > room ? { ...line, runs: cut(line.runs, 0, room) } : line)
    room -= long(line) + 1
  }
  // (Not half of an emoji.)
  const last = out.at(-1)
  if (last && /[\ud800-\udbff]$/.test(textOf(last))) out[out.length - 1] = { ...last, runs: cut(last.runs, 0, long(last) - 1) }
  return out.length ? out : [EMPTY]
}

// ── Links ───────────────────────────────────────────────────────────────────

/** An address that may be a link's: of the web, mail or a telephone, or within the site. `null` for `javascript:` and the like. */
export function safeLink(address: string): string | null {
  // (A browser reads past spaces and control characters in the name of a scheme.)
  const link = address.trim()
  const scheme = /^([a-z][a-z\d+.-]*):/i.exec(link.replace(/[\u0000-\u0020]/g, ''))?.[1].toLowerCase()
  if (!link || (scheme && !['http', 'https', 'mailto', 'tel', 'sms'].includes(scheme))) return null
  return link
}

/** What somebody wrote as an address: `acme.co` is `https://acme.co`, `ana@acme.co` is a mail. */
export function readLink(written: string): string | null {
  const text = written.trim()
  if (/^[^\s@/:]+@[^\s@/:]+\.[^\s@/:]+$/.test(text)) return `mailto:${text}`
  if (/^[\p{L}\p{M}\p{N}_-]+(\.[\p{L}\p{M}\p{N}_-]+)+(:\d+)?([/?#]\S*)?$/u.test(text) || /^localhost(:\d+)?(\/\S*)?$/.test(text)) return `https://${text}`
  return /^\S+$/.test(text) && /^([a-z]+:|\/|#|\?)/i.test(text) ? safeLink(text) : null
}

// ── HTML, written ───────────────────────────────────────────────────────────

const escape = (text: string) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string)
/** A page draws several spaces as one, and none at a line's ends: these are spaces it does draw. */
const spaced = (text: string) => text.replace(/^ |(?<=[ \n]) | $| (?=\n)/g, '\u00a0')

const kept = [new WeakMap<Line, string>(), new WeakMap<Line, string>()]
/** The words of a line. `live`: for the editor itself, which draws every space as it stands. */
function words(line: Line, live: boolean) {
  const cache = kept[live ? 1 : 0]
  const known = cache.get(line)
  if (known !== undefined) return known
  const text = live ? textOf(line) : spaced(textOf(line))
  const open: string[] = []
  let out = ''
  let at = 0
  const turn = (tags: string[]) => {
    let keep = 0
    while (keep < open.length && open[keep] === tags[keep]) keep++
    for (const tag of open.splice(keep).reverse()) out += `</${tag.split(' ')[0]}>`
    for (const tag of tags.slice(keep)) {
      out += `<${tag}>`
      open.push(tag)
    }
  }
  for (const { text: own, format } of line.runs) {
    turn(FORMATS.filter((name) => format[name]).map((name) => (name === 'link' ? `a href="${escape(format.link as string)}"` : TAG[name])))
    out += escape(text.slice(at, at + own.length)).replaceAll('\n', '<br>')
    at += own.length
  }
  turn([])
  // (A line that is empty, or ends in a break, needs one more to be seen.)
  if (!text || text.endsWith('\n')) out += '<br>'
  cache.set(line, out)
  return out
}

function lists(items: Doc, depth: number, live: boolean): string {
  let out = ''
  for (let i = 0; i < items.length; ) {
    const { kind } = items[i]
    out += `<${kind}>`
    while (i < items.length && items[i].kind === kind) {
      let end = i + 1
      while (end < items.length && items[end].depth > depth) end++
      out += `<li>${words(items[i], live)}${lists(items.slice(i + 1, end), depth + 1, live)}</li>`
      i = end
    }
    out += `</${kind}>`
  }
  return out
}

/** The text as HTML, an element at a time: a list is one, and so is a quote. */
function write(doc: Doc, live = false): string[] {
  const out: string[] = []
  for (let i = 0, end = 0; i < doc.length; i = end) {
    const { kind } = doc[i]
    end = i + 1
    if (isList(kind)) {
      while (end < doc.length && isList(doc[end].kind) && (doc[end].depth > 0 || doc[end].kind === kind)) end++
      out.push(lists(doc.slice(i, end), 0, live))
    } else if (kind === 'blockquote') {
      while (end < doc.length && doc[end].kind === kind) end++
      out.push(`<blockquote>${doc.slice(i, end).map((line) => `<p>${words(line, live)}</p>`).join('')}</blockquote>`)
    } else out.push(`<${kind}>${words(doc[i], live)}</${kind}>`)
  }
  return out
}

/** HTML of anybody's as this editor would write it: its lines and formats, and nothing else. */
export const cleanHtml = (html: string) => {
  const doc = read(html)
  return isEmpty(doc) ? '' : write(doc).join('')
}

// ── HTML, read ──────────────────────────────────────────────────────────────

const MARKS: Record<string, Mark> = { b: 'bold', strong: 'bold', i: 'italic', em: 'italic', cite: 'italic', u: 'underline', ins: 'underline', s: 'strike', del: 'strike', strike: 'strike', code: 'code', kbd: 'code', samp: 'code', tt: 'code' }
const SKIP = 'script|style|template|head|title|noscript|svg|math|iframe|object|select|textarea|button|audio|video|canvas'
const isSkipped = new RegExp(`^(?:${SKIP})$`)
const isVoid = /^(?:area|base|col|embed|hr|img|input|link|meta|source|track|wbr)$/
const isBlock = /^(?:p|h[1-6]|li|ul|ol|dl|dt|dd|blockquote|pre|div|section|article|aside|header|footer|main|nav|figure|figcaption|address|details|summary|table|caption|thead|tbody|tfoot|tr|form|fieldset|body|html)$/
/** What is a line of its own even with nothing in it. */
const isLine = /^(?:p|h[1-6]|li)$/

type Read = (name: string) => string | null | undefined
type Frame = { tag: string; format: Format; kind: Kind; list: List | null; depth: number; item: object | null; pre: boolean; skip: boolean; mark: boolean; from: number }
/** Elements in elements in elements: a page has no more than this, and a hostile text would take seconds. (A browser stops here too.) */
const INMOST = 500

/** Takes elements and words in the order they come and makes lines of them. `live`: every space is meant (the editor's own element). */
function reader(live = false) {
  const doc: Doc = []
  const stack: Frame[] = [{ tag: '', format: {}, kind: 'p', list: null, depth: 0, item: null, pre: live, skip: false, mark: false, from: 0 }]
  let line: Line | null = null
  let item: object | null = null
  const top = () => stack[stack.length - 1]

  function begin() {
    if (line) return line
    const { kind, depth, item: own } = top()
    const last = doc.at(-1)
    // (A second paragraph in one item is one more line of that item.)
    if (own && own === item && last) {
      line = last
      line.runs.push({ text: '\n', format: {} })
    } else doc.push((line = { kind, depth, runs: [] }))
    item = own
    return line
  }
  function end() {
    if (!line) return
    line.runs = tidy(line.runs)
    // The last break of a line only holds it open, and a space at its end is not drawn.
    if (/\n$/.test(textOf(line)) || (!top().pre && / $/.test(textOf(line)))) line.runs = cut(line.runs, 0, long(line) - 1)
    line = null
  }
  function text(words: string) {
    const { skip, mark, pre, format } = top()
    // (Word's mark before an item is a number, `1.` or `b)`, or a dot of some kind.)
    if (mark && /^\s*\(?[^\s.)]{1,9}[.)]/.test(words)) for (const frame of stack.slice(lastOf(stack, ({ tag }) => tag === 'p'))) frame.kind = 'ol'
    if (skip) return
    const said = pre ? words.replace(/\r\n?/g, '\n') : words.replace(/[\t\n\f\r ]+/g, ' ').replace(/^ /, !line?.runs.length || /[ \n]$/.test(line.runs[line.runs.length - 1].text) ? '' : ' ')
    if (said) begin().runs.push({ text: said, format })
  }
  function open(tag: string, read: Read) {
    if (tag === 'br') {
      // (A browser puts one with this name after what is copied.)
      if (!top().skip && read('class') !== 'Apple-interchange-newline') begin().runs.push({ text: '\n', format: top().format })
      return
    }
    if (isVoid.test(tag)) return
    const block = isBlock.test(tag)
    if (block) {
      // (One that was never closed ends where the next begins.)
      const last = lastOf(stack, (frame) => frame.tag === tag)
      if (isLine.test(tag) && last > lastOf(stack, (frame) => frame.tag === 'ul' || frame.tag === 'ol')) close(tag)
      end()
    } else if ((tag === 'td' || tag === 'th') && line) text(' ')
    const next: Frame = { ...top(), tag, from: doc.length, skip: top().skip || isSkipped.test(tag) || tag === 'o:p' }
    const format: Format = { ...next.format }
    if (tag === 'ul' || tag === 'ol') Object.assign(next, { depth: next.list ? next.depth + 1 : 0, list: tag })
    else if (tag === 'li') Object.assign(next, { kind: next.list ?? 'ul', item: {} })
    else if (!next.item && tag === 'blockquote') next.kind = tag
    else if (!next.item && /^h[1-6]$/.test(tag)) next.kind = tag < 'h3' ? (tag as Kind) : 'h3'
    else if (tag === 'pre') Object.assign(next, { pre: true }), (format.code = true)
    else if (tag === 'a') format.link = safeLink(read('href') ?? '') ?? undefined
    if (MARKS[tag]) format[MARKS[tag]] = true
    // Other editors say it in a style. (A block's own weight is the look of that page, a heading's say.)
    const said = read('style') ?? ''
    const style = block ? '' : said
    const weight = /font-weight:\s*(\w+)/i.exec(style)?.[1]
    if (weight) format.bold = /^(bold|[6-9]\d\d)/i.test(weight)
    if (/font-style:\s*italic/i.test(style)) format.italic = true
    if (/text-decoration[^;]{0,99}line-through/i.test(style)) format.strike = true
    if (/text-decoration[^;]{0,99}underline/i.test(style) && !format.link) format.underline = true
    // Word's items are paragraphs that say so in a style, each with its dot or its number written before it. (And its `o:p` is a space that holds an empty line open.)
    const level = tag === 'p' && !next.item && /mso-list:[^;]{0,99}level([1-9])/i.exec(said)
    if (level) Object.assign(next, { kind: 'ul', depth: Number(level[1]) - 1, item: {} })
    if (/mso-list:\s*ignore/i.test(said)) Object.assign(next, { mark: true, skip: true })
    next.format = format
    if (stack.length < INMOST) stack.push(next)
  }
  function close(tag: string) {
    const at = lastOf(stack, (frame) => frame.tag === tag)
    if (at < 1) return
    if (isLine.test(tag) && !line && doc.length === stack[at].from && !top().skip) begin()
    if (isBlock.test(tag)) end()
    stack.length = at
  }
  return {
    text,
    open,
    close,
    done() {
      end()
      return doc.length ? settle(doc) : [EMPTY]
    },
  }
}

// The entities a page may write by name: those of Latin letters in their order from 160 on, and a few more.
const LATIN =
  'nbsp iexcl cent pound curren yen brvbar sect uml copy ordf laquo not shy reg macr deg plusmn sup2 sup3 acute micro para middot cedil sup1 ordm raquo frac14 frac12 frac34 iquest Agrave Aacute Acirc Atilde Auml Aring AElig Ccedil Egrave Eacute Ecirc Euml Igrave Iacute Icirc Iuml ETH Ntilde Ograve Oacute Ocirc Otilde Ouml times Oslash Ugrave Uacute Ucirc Uuml Yacute THORN szlig agrave aacute acirc atilde auml aring aelig ccedil egrave eacute ecirc euml igrave iacute icirc iuml eth ntilde ograve oacute ocirc otilde ouml divide oslash ugrave uacute ucirc uuml yacute thorn yuml'
const NAMED = new Map<string, string>([
  ...LATIN.split(' ').map((name, i) => [name, String.fromCharCode(160 + i)] as const),
  ...Object.entries({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", hellip: '…', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', bull: '•', euro: '€', trade: '™' }),
])
const decode = (text: string) =>
  text.replace(/&(?:#(\d{1,7})|#[xX]([\da-fA-F]{1,6})|(\w+));/g, (all, ten, sixteen, name) => {
    if (name) return NAMED.get(name) ?? all
    const code = ten ? Number(ten) : parseInt(sixteen, 16)
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '\ufffd'
  })

// (A tag that is never closed is only words. No part of this looks further than the next `<`, or a hostile text would take seconds.)
const TOKEN = new RegExp(`<!--[\\s\\S]*?(?:-->|$)|<[!?][^<>]*>|<(${SKIP})\\b[\\s\\S]*?(?:</\\1\\s*>|$)|<(/?)([a-z][^\\s/<>]*)([^'"<>]*(?:(?:"[^"]*"|'[^']*')[^'"<>]*){0,60})>|([^<]+|<)`, 'gi')

/** HTML as lines, without a browser. */
function read(html: string): Doc {
  const to = reader()
  for (const [, , end, name, attributes, text] of html.matchAll(TOKEN)) {
    if (text !== undefined) to.text(decode(text))
    else if (!name) continue
    else if (end) to.close(name.toLowerCase())
    else {
      to.open(name.toLowerCase(), (attribute) => {
        const found = new RegExp(`(?:^|\\s)${attribute}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i').exec(attributes)
        return found && decode(found[1] ?? found[2] ?? found[3])
      })
    }
  }
  return to.done()
}

/** The same from elements: what is pasted, and a line that was typed in. */
function readNodes(nodes: Iterable<Node>, live = false): Doc {
  const to = reader(live)
  const walk = (list: Iterable<Node>) => {
    for (const node of list) {
      if (node.nodeType === Node.TEXT_NODE) to.text((node as Text).data)
      if (node.nodeType !== Node.ELEMENT_NODE) continue
      const tag = (node as Element).localName
      to.open(tag, (name) => (node as Element).getAttribute(name))
      walk(node.childNodes)
      to.close(tag)
    }
  }
  walk(nodes)
  return to.done()
}

// ── Markdown, as it is typed ────────────────────────────────────────────────

/** At the start of a paragraph, with the space after it. */
const STARTS: [RegExp, Kind][] = [
  [/^# $/, 'h1'],
  [/^## $/, 'h2'],
  [/^### $/, 'h3'],
  [/^[-*+] $/, 'ul'],
  [/^1[.)] $/, 'ol'],
  [/^> $/, 'blockquote'],
]
/** Round some words, once the second mark is there. The first group is what comes before, the second the words. */
const ROUND: [RegExp, Mark][] = [
  [/(^|[^*])\*\*([^\s*](?:[^*]*[^\s*])?)\*\*$/, 'bold'],
  [/(^|[^\p{L}\p{N}_])__([^\s_](?:[^_]*[^\s_])?)__$/u, 'bold'],
  [/(^|[^*])\*([^\s*](?:[^*]*[^\s*])?)\*$/, 'italic'],
  [/(^|[^\p{L}\p{N}_])_([^\s_](?:[^_]*[^\s_])?)_$/u, 'italic'],
  [/(^|[^~])~~([^\s~](?:[^~]*[^\s~])?)~~$/, 'strike'],
  [/(^|[^`])`([^`]+)`$/, 'code'],
]
const LINKED = /\[([^\]\n]+)\]\(([^()\s]+)\)$/

// ── The editor ──────────────────────────────────────────────────────────────

/** What the tools show: what is on where the caret is, and what can be done there. */
export type GlassEditorState = {
  /** The formats the next letter gets, or that all of the selection has. */
  format: Format
  /** The kind of the selected lines, where they have one kind. */
  kind: Kind | null
  /** Nothing is written, and nothing is chosen for what will be. */
  empty: boolean
  /** How long the text is, a new line counted as one. */
  length: number
  /** Which words are selected, as a name for them: `''` for only a place between two. */
  selected: string
  /** The caret is in the text. */
  focused: boolean
  can: { undo: boolean; redo: boolean; indent: boolean; outdent: boolean }
}

type Step = { doc: Doc; selection: Selection | null; before: Selection | null }

type Options = {
  /** Read on every key: whether it can be changed now. */
  editable: () => boolean
  maxLength: () => number | undefined
  onChange: (html: string) => void
  /** Mod+K. */
  onLink: () => void
}

export type GlassEditor = ReturnType<typeof createEditor>

export function createEditor(first: string, options: Options) {
  let doc = read(first)
  let source = first
  let made = ''
  let selection: Selection | null = null
  // What a mark that was pressed with nothing selected does to the next letter.
  let pending: Format | null = null
  let el: HTMLElement | null = null
  let shown: string[] | null = null
  let composing: { from: Point; pending: Format | null } | null = null
  let dragged: { from: Point; to: Point } | null = null
  let pressed = false
  let fresh = true
  // A step has the caret as it was before it and after it: an undo goes back to the first, a redo to the second.
  let step: Step = { doc, selection, before: null }
  /** An undo has selected these words, not the visitor: no tools come up over them, where the button for the next undo may be. */
  let stepped = false
  const stack = createUndoStack(step)
  const listeners = new Set<() => void>()

  // Where things are ─────────────────────────────────────────

  const last = (): Point => ({ line: doc.length - 1, at: long(doc[doc.length - 1]) })
  const inside = (point: Point): Point => (point.line >= doc.length ? last() : { line: point.line, at: Math.min(point.at, long(doc[point.line])) })
  const caret = (point: Point): Selection => ({ anchor: point, focus: point })

  /** The two ends of the selection, the first one first. Three clicks on a line select from its start to the start of the next, which is not meant. */
  function ends(): { from: Point; to: Point } {
    const { anchor, focus } = selection ?? caret(last())
    const [from, to] = before(focus, anchor) ? [focus, anchor] : [anchor, focus]
    const past = !from.at && !to.at && to.line > from.line && !(from.line === to.line - 1 && !long(doc[from.line]))
    return { from, to: past ? { line: to.line - 1, at: long(doc[to.line - 1]) } : to }
  }
  /** The first and the last of the lines that are selected, for what is done to whole lines: not one that is only reached. */
  function rows(): [number, number] {
    const { from, to } = ends()
    return [from.line, to.at || to.line === from.line ? to.line : to.line - 1]
  }

  /** The format at a place: that of the letter before it, so words go on as they were. After a link they are no longer the link. */
  function formatAt({ line, at }: Point): Format {
    const { runs } = doc[line]
    const [left] = at ? cut(runs, at - 1, at) : []
    const [right] = cut(runs, at, at + 1)
    const format = (left ?? right)?.format ?? {}
    return format.link && !(left && right && right.format.link === format.link) ? { ...format, link: undefined } : format
  }

  /** The format of what is written over some words: that of the first of them. A link goes on only where it goes on after them. */
  function formatOver({ from, to }: { from: Point; to: Point }): Format {
    const [first] = equal(from, to) ? [] : cut(doc[from.line].runs, from.at, from.at + 1)
    if (!first) return formatAt(from)
    const [next] = cut(doc[to.line].runs, to.at, to.at + 1)
    return { ...first.format, link: next?.format.link === first.format.link ? first.format.link : undefined }
  }

  /** The words round a place that are one link. */
  function linkAround({ line, at }: Point) {
    let start = 0
    let found: { from: Point; to: Point; link: string } | null = null
    for (const run of doc[line].runs) {
      const end = start + run.text.length
      const link = run.format.link
      if (link && found?.link === link && found.to.at === start) found.to.at = end
      else if (link && !(found && found.from.at <= at && at <= found.to.at)) found = { from: { line, at: start }, to: { line, at: end }, link }
      start = end
    }
    return found && found.from.at <= at && at <= found.to.at ? found : null
  }

  const html = () => (isEmpty(doc) ? '' : write(doc).join(''))
  made = html()

  function snapshot(): GlassEditorState {
    const { from, to } = ends()
    const runs = doc.slice(from.line, to.line + 1).flatMap((line, i) => cut(line.runs, i ? 0 : from.at, from.line + i === to.line ? to.at : undefined))
    const [first, last] = rows()
    const lines = doc.slice(first, last + 1)
    const format: Format = {}
    // (Before anybody has been in the text there is no caret to speak of.)
    if (!selection) return { format, kind: null, empty: isEmpty(doc), length: count(doc), selected: '', focused: false, can: { undo: stack.canUndo(), redo: stack.canRedo(), indent: false, outdent: false } }
    if (equal(from, to)) Object.assign(format, pending ?? formatAt(from), { link: linkAround(from)?.link })
    else for (const name of FORMATS) if (runs.length && runs.every((run) => run.format[name] === runs[0].format[name])) Object.assign(format, { [name]: runs[0].format[name] })
    return {
      format,
      kind: lines.every((line) => line.kind === lines[0].kind) ? lines[0].kind : null,
      empty: isEmpty(doc),
      length: count(doc),
      selected: stepped || equal(from, to) ? '' : `${from.line}.${from.at}-${to.line}.${to.at}`,
      focused: !!el && document.activeElement === el,
      can: { undo: stack.canUndo(), redo: stack.canRedo(), indent: nested(1) !== doc, outdent: nested(-1) !== doc },
    }
  }
  let state = snapshot()
  function tell() {
    state = snapshot()
    listeners.forEach((listener) => listener())
  }

  // The element ──────────────────────────────────────────────

  const LINE = 'p,h1,h2,h3,li'
  const lines = () => [...(el as HTMLElement).querySelectorAll<HTMLElement>(LINE)]
  /** What a line's words are drawn with: texts, and breaks, which count as one letter. (Not those of a list inside an item.) */
  function leaves(line: HTMLElement) {
    const found: (Text | HTMLBRElement)[] = []
    const walk = (node: Node) =>
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) found.push(child as Text)
        else if ((child as Element).localName === 'br') found.push(child as HTMLBRElement)
        else if (!/^[uo]l$/.test((child as Element).localName)) walk(child)
      })
    walk(line)
    return found
  }
  const isText = (leaf: Text | HTMLBRElement): leaf is Text => leaf.nodeType === Node.TEXT_NODE
  const indexOf = (node: Node) => [...(node.parentNode as Node).childNodes].indexOf(node as ChildNode)

  /** A place in the page as one in the text. */
  function pointOf(node: Node, offset: number): Point {
    const place = document.createRange()
    place.setStart(node, offset)
    const all = lines()
    const own = (node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement)?.closest<HTMLElement>(LINE)
    const line = own && all.includes(own) ? all.indexOf(own) : lastOf(all, (one) => place.comparePoint(one, 0) < 0)
    if (line < 0) return { line: 0, at: 0 }
    let at = 0
    for (const leaf of leaves(all[line])) {
      if (leaf === node) {
        at += offset
        break
      }
      const passed = isText(leaf) ? place.comparePoint(leaf, leaf.length) <= 0 : place.comparePoint(leaf.parentNode as Node, indexOf(leaf) + 1) <= 0
      if (!passed) break
      at += isText(leaf) ? leaf.length : 1
    }
    return inside({ line, at })
  }
  /** And back. */
  function nodeAt({ line, at }: Point): [Node, number] {
    const host = lines()[line]
    if (!host) return [el as HTMLElement, 0]
    for (const leaf of leaves(host)) {
      if (isText(leaf) ? at <= leaf.length : at === 0) return isText(leaf) ? [leaf, at] : [leaf.parentNode as Node, indexOf(leaf)]
      at -= isText(leaf) ? leaf.length : 1
    }
    return [host, 0]
  }

  /** Reads the selection of the page, where it is in here. */
  function look() {
    const now = document.getSelection()
    if (!el || !now?.anchorNode || !now.focusNode || !el.contains(now.anchorNode) || !el.contains(now.focusNode)) return
    const next = { anchor: pointOf(now.anchorNode, now.anchorOffset), focus: pointOf(now.focusNode, now.focusOffset) }
    if (selection && equal(next.anchor, selection.anchor) && equal(next.focus, selection.focus)) return
    selection = next
    stepped = false
    pending = null
    stack.seal()
    tell()
  }
  /** Writes it. Only while the editor has the focus: some browsers would give it to it. */
  function place() {
    if (!el || !selection || document.activeElement !== el) return
    document.getSelection()?.setBaseAndExtent(...nodeAt(selection.anchor), ...nodeAt(selection.focus))
  }
  function rangeOf(from: Point, to: Point) {
    const range = document.createRange()
    range.setStart(...nodeAt(from))
    range.setEnd(...nodeAt(to))
    return range
  }
  function rectOf(from: Point, to: Point) {
    const range = rangeOf(from, to)
    let box = range.getBoundingClientRect()
    if (box.height) return box
    // (Safari gives a caret no box: the letter beside it has one.)
    const { startContainer: node, startOffset: at } = range
    if (node.nodeType === Node.TEXT_NODE && (node as Text).length) {
      range.setStart(node, Math.max(0, at - 1))
      range.setEnd(node, Math.max(1, at))
      box = range.getBoundingClientRect()
      return new DOMRect(at ? box.right : box.left, box.top, 0, box.height)
    }
    // (On an empty line there is none: it stands at the line's start.)
    const line = (node as Element).getBoundingClientRect()
    return new DOMRect(getComputedStyle(el as HTMLElement).direction === 'rtl' ? line.right : line.left, line.top, 0, line.height)
  }
  /** Brings the caret into sight, as the browser does for what it typed itself. */
  function reveal() {
    if (!el || !selection || document.activeElement !== el) return
    const room = 8
    const at = rectOf(selection.focus, selection.focus)
    let { top, bottom } = at
    for (let box: HTMLElement | null = el; box; box = box.parentElement) {
      const page = box === document.scrollingElement
      if (!page && (box.scrollHeight <= box.clientHeight || !/auto|scroll/.test(getComputedStyle(box).overflowY))) continue
      const view = page ? { top: 0, bottom: innerHeight } : box.getBoundingClientRect()
      const by = top < view.top + room ? top - view.top - room : bottom > view.bottom - room ? bottom - view.bottom + room : 0
      if (!by) continue
      const was = box.scrollTop
      box.scrollTop += by
      top -= box.scrollTop - was
      bottom -= box.scrollTop - was
    }
  }

  /** Draws what is not on the page yet: the elements that are the same at both ends stay. */
  function draw() {
    if (!el) return
    const next = write(doc, true)
    // (Something of the browser's is in there: all of it again.)
    const was = shown && shown.length === el.children.length ? shown : []
    if (was !== shown) el.replaceChildren()
    let from = 0
    let to = next.length
    let end = was.length
    while (from < to && from < end && next[from] === was[from]) from++
    while (to > from && end > from && next[to - 1] === was[end - 1]) {
      to--
      end--
    }
    const holder = document.createElement('template')
    holder.innerHTML = next.slice(from, to).join('')
    for (const gone of [...el.children].slice(from, end)) gone.remove()
    el.insertBefore(holder.content, el.children[from] ?? null)
    shown = next
  }

  // Changes ──────────────────────────────────────────────────

  /** `drawn`: the browser has drawn it already. `group`: changes of one name that follow each other are undone as one. */
  function commit(next: Doc, after: Selection, { group, drawn = false, record = true }: { group?: string; drawn?: boolean; record?: boolean } = {}) {
    doc = settle(next)
    const now = html()
    const changed = now !== made
    const was = selection
    made = now
    stepped = !record
    selection = after
    pending = null
    if (drawn) shown = write(doc, true)
    else {
      draw()
      place()
      reveal()
    }
    if (changed && record) {
      const last = step
      step = { doc, selection, before: was }
      stack.record(step, { group })
      // (One that joins the step before it begins where that one began.)
      let joined = true
      stack.map((one) => {
        if (one === last) joined = false
        return one
      })
      if (joined) step.before = last.before
    }
    tell()
    if (!changed) return
    source = made
    options.onChange(made)
  }

  /** Puts lines in place of the selection, as many as there is room for. */
  function put(content: Doc, at: { from: Point; to: Point } = ends(), group?: string) {
    const most = options.maxLength()
    const fits = most === undefined ? content : fit(content, Math.max(0, most - count(doc) + count(slice(doc, at.from, at.to))))
    if (!count(fits) && equal(at.from, at.to)) return false
    const { doc: next, end } = replace(doc, at.from, at.to, fits)
    commit(next, caret(end), { group })
    return true
  }
  const letters = (text: string, format: Format): Doc => [{ ...EMPTY, runs: tidy([{ text, format }]) }]
  /** The lines of a plain text. In a list they are its items. */
  const paragraphs = (text: string, format: Format): Doc => text.replace(/[\r\n]+$/, '').split(/[\r\n]+/).map((line) => ({ ...EMPTY, runs: tidy([{ text: line, format }]) }))

  function type(text: string, at: { from: Point; to: Point }) {
    if (put(letters(text, pending ?? formatOver(at)), at, 'type')) typed(text)
  }
  /** A word that a spelling checker puts in place of another: it is what that one was, a link too, and the caret stays where the visitor is by now. */
  function correct(text: string, at: { from: Point; to: Point }) {
    const { focus } = selection as Selection
    const [first] = cut(doc[at.from.line].runs, at.from.at, at.from.at + 1)
    const { doc: next, end } = replace(doc, at.from, at.to, letters(text, first?.format ?? formatAt(at.from)))
    const most = options.maxLength()
    if (most !== undefined && count(next) > Math.max(most, count(doc))) return
    const beyond = before(at.to, focus) && focus.line === at.to.line
    commit(next, caret(beyond ? { line: end.line, at: focus.at + end.at - at.to.at } : end))
  }
  /** After what was typed: a word is undone at a time, and Markdown takes shape. The marks as they were written are one step back. */
  function typed(text: string) {
    if (/\s$/.test(text)) stack.seal()
    if (!selection || !/[ *_~`)]$/.test(text)) return
    const { line, at } = selection.focus
    const now = doc[line]
    if (formatAt(selection.focus).code) return
    const written = textOf(now).slice(0, at)
    const start = now.kind === 'p' && text === ' ' && STARTS.find(([mark]) => mark.test(written))
    if (start) {
      const next = doc.map((one, i) => (i === line ? { kind: start[1], depth: 0, runs: cut(one.runs, at) } : one))
      return commit(next, caret({ line, at: 0 }))
    }
    const linked = LINKED.exec(written)
    const link = linked && readLink(linked[2])
    const [found, mark] = (!linked && ROUND.map(([test, name]) => [test.exec(written), name] as const).find(([hit]) => hit)) || []
    if (!(linked && link) && !(found && mark)) return
    const [all, , inner] = linked ? [linked[0], '', linked[1]] : (found as RegExpExecArray)
    const from = at - all.length + (found ? found[1].length : 0)
    const begins = from + (written.slice(from, at).length - inner.length) / 2
    const own = cut(now.runs, linked ? from + 1 : begins, (linked ? from + 1 : begins) + inner.length)
    const runs = own.map((run) => ({ text: run.text, format: link ? { ...run.format, link } : { ...run.format, [mark as Mark]: true } }))
    const after = formatAt({ line, at: from })
    commit(
      doc.map((one, i) => (i === line ? { ...one, runs: tidy([...cut(one.runs, 0, from), ...runs, ...cut(one.runs, at)]) } : one)),
      caret({ line, at: from + inner.length }),
    )
    // (What comes next is plain again.)
    pending = after
    tell()
  }

  /** One step out: a list inside a list, then the list, the quote or the heading itself. */
  const lift = (line: number) =>
    commit(
      doc.map((one, i) => (i !== line ? one : one.depth ? { ...one, depth: one.depth - 1 } : { ...one, kind: 'p' as Kind })),
      caret((selection as Selection).focus),
    )

  function enter() {
    const { from, to } = ends()
    const now = doc[to.line]
    if (equal(from, to) && !long(now) && now.kind !== 'p') return lift(to.line)
    // (After a heading comes a paragraph.)
    const kind = /^h/.test(now.kind) && to.at === long(now) ? 'p' : now.kind
    const { link: _, code: __, ...format } = pending ?? formatAt(from)
    const { doc: next } = replace(doc, from, to, [EMPTY, { kind, depth: now.depth, runs: [] }])
    const most = options.maxLength()
    if (most !== undefined && count(next) > most) return
    const point = { line: from.line + 1, at: 0 }
    commit(next, caret(point))
    if (long(doc[point.line]) || same(format, {})) return
    pending = format
    tell()
  }

  function erase(kind: string, target: { from: Point; to: Point } | null) {
    let { from, to } = ends()
    const back = /Backward/.test(kind)
    const single = equal(from, to)
    if (single) {
      const size = long(doc[from.line])
      if (back && from.at === 0) {
        if (doc[from.line].kind !== 'p') return lift(from.line)
        if (!from.line) return
        from = { line: from.line - 1, at: long(doc[from.line - 1]) }
      } else if (!back && to.at === size) {
        if (to.line === doc.length - 1) return
        to = { line: to.line + 1, at: 0 }
      } else if (target && !equal(target.from, target.to)) ({ from, to } = target)
      else if (back) from = { line: from.line, at: from.at - ([...textOf(doc[from.line]).slice(0, from.at)].pop() ?? '').length }
      else to = { line: to.line, at: to.at + ([...textOf(doc[to.line]).slice(to.at)][0] ?? '').length }
    }
    // Across a line's end the two become one, in the upper one's kind. With nothing in the upper one it goes, and the lower one stays what it is.
    if (single && from.line < to.line && !long(doc[from.line]) && !isList(doc[from.line].kind)) return commit(doc.filter((_, i) => i !== from.line), caret({ line: from.line, at: 0 }))
    // (With all of it gone, so is the heading or the list it was.)
    const far = selection && (before(selection.anchor, selection.focus) ? selection.focus : selection.anchor)
    const all = !single && !from.line && !from.at && !!far && equal(far, last())
    const { doc: next, end } = all ? { doc: [EMPTY], end: { line: 0, at: 0 } } : replace(doc, from, to, [EMPTY])
    commit(next, caret(end), { group: single ? 'erase' : undefined })
  }

  /** The selected items one list further in, or out. */
  function nested(by: 1 | -1): Doc {
    const [first, last] = rows()
    const next = settle(doc.map((line, i) => (i < first || i > last || !isList(line.kind) ? line : { ...line, depth: Math.min(DEEPEST, Math.max(0, line.depth + by)) })))
    return next.some((line, i) => line.depth !== doc[i].depth) ? next : doc
  }

  function run(tool: GlassEditorTool) {
    if (!options.editable()) return
    selection ??= caret(last())
    const { from, to } = ends()
    const { format, kind } = snapshot()
    const as = KINDS[tool]
    if (tool === 'link') return options.onLink()
    if (tool === 'undo' || tool === 'redo') {
      const entry = stack[tool]()
      if (!entry) return
      const at = tool === 'undo' ? step.before : entry.selection
      const was = selection.focus
      step = entry
      doc = entry.doc
      commit(doc, at ?? caret(inside(was)), { record: false })
    } else if (tool === 'indent' || tool === 'outdent') commit(nested(tool === 'indent' ? 1 : -1), selection)
    else if (as) {
      const next: Kind = kind === as ? 'p' : as
      const [first, last] = rows()
      commit(doc.map((line, i) => (i < first || i > last ? line : { ...line, kind: next, depth: isList(next) ? line.depth : 0 })), selection)
    } else if (isMark(tool)) {
      const on = !format[tool]
      if (!equal(from, to)) return commit(reformat(doc, from, to, (own) => ({ ...own, [tool]: on })), selection)
      pending = { ...(pending ?? formatAt(from)), [tool]: on }
      tell()
    }
  }

  /** Makes the selected words a link, or takes it off (`null`). With nothing selected it is the link round the caret, and with none there, the address itself. */
  function setLink(link: string | null) {
    if (!options.editable()) return
    selection ??= caret(last())
    let { from, to } = ends()
    if (equal(from, to)) {
      const around = linkAround(from)
      if (!around) {
        if (link) put(letters(link.replace(/^(mailto:|tel:|https:\/\/)/, ''), { ...formatAt(from), link }))
        return
      }
      ;({ from, to } = around)
    }
    commit(reformat(doc, from, to, (format) => ({ ...format, link: link ?? undefined })), caret(to))
  }

  // What the visitor does ────────────────────────────────────

  /** A letter in the middle of a run is the browser's to put there: corrections, capitals and spelling go on as in any field. */
  function isTheirs(text: string, { from, to }: { from: Point; to: Point }) {
    const line = doc[from.line]
    if (!equal(from, to) || pending || !text || !from.at || text === '\n') return false
    const most = options.maxLength()
    if (most !== undefined && count(doc) + text.length > most) return false
    const [left] = cut(line.runs, from.at - 1, from.at)
    const [right] = cut(line.runs, from.at, from.at + 1)
    return !/\n/.test(left.text) && (right ? same(left.format, right.format) : !left.format.link)
  }
  /** The line the browser has written in, read back. */
  function readBack(group?: string) {
    const now = document.getSelection()
    if (!el || !now?.focusNode) return
    const all = lines()
    const at = lastOf(all, (line) => line.contains(now.focusNode))
    const whole = all.length === doc.length && at >= 0
    let next = doc
    if (whole) {
      const runs = readNodes([...all[at].childNodes].filter((node) => !/^[UO]L$/.test(node.nodeName)), true).flatMap((line, i) => (i ? [{ text: '\n', format: {} }, ...line.runs] : line.runs))
      next = doc.map((line, i) => (i === at ? { ...line, runs: tidy(runs) } : line))
    } else {
      next = readNodes(el.childNodes, true)
      shown = null
    }
    const was = doc
    doc = next
    const after = { anchor: pointOf(now.anchorNode as Node, now.anchorOffset), focus: pointOf(now.focusNode, now.focusOffset) }
    doc = was
    commit(next, after, { group, drawn: whole })
  }

  const targetOf = (event: InputEvent) => {
    const [target] = event.getTargetRanges()
    return target ? { from: pointOf(target.startContainer, target.startOffset), to: pointOf(target.endContainer, target.endOffset) } : null
  }
  const BROWSER: Record<string, GlassEditorTool> = { formatBold: 'bold', formatItalic: 'italic', formatUnderline: 'underline', formatStrikeThrough: 'strike', historyUndo: 'undo', historyRedo: 'redo' }

  function onBeforeInput(event: InputEvent) {
    const kind = event.inputType
    if (!options.editable()) return event.preventDefault()
    if (composing || kind === 'insertCompositionText') return
    look()
    selection ??= caret(last())
    const target = targetOf(event)
    const text = event.data ?? event.dataTransfer?.getData('text/plain') ?? ''
    if (kind === 'insertText' && isTheirs(text, ends())) return
    event.preventDefault()
    if (kind === 'insertText') type(text, ends())
    // (A spelling that was corrected: the word is where the browser says.)
    else if (kind === 'insertReplacementText') correct(text, target ?? ends())
    else if (kind === 'insertParagraph') enter()
    else if (kind === 'insertLineBreak') put(letters('\n', formatAt(ends().from)))
    else if (kind.startsWith('delete')) erase(kind, target)
    else if (BROWSER[kind]) run(BROWSER[kind])
    // (Dictated, put back by Control+Y, two letters turned round by Control+T.)
    else if (text && kind.startsWith('insert')) type(text, target && !equal(target.from, target.to) ? target : ends())
  }
  function onInput(event: Event) {
    const { inputType, data } = event as InputEvent
    // (Only what the browser did itself: `tellForm` says it too, with no kind.)
    if (!inputType) return
    if (!options.editable()) return asItWas()
    readBack('type')
    if (!composing) typed(data ?? '')
  }
  /** What an input method writes cannot be stopped: where nothing may be written, it is taken out again. */
  function asItWas() {
    shown = null
    draw()
    place()
  }
  function onCompositionStart() {
    if (!options.editable()) return
    look()
    const { from, to } = ends()
    // (An input method cannot take out the lines between two others.)
    if (from.line !== to.line) erase('deleteContent', null)
    composing = { from: ends().from, pending }
  }
  function onCompositionEnd() {
    const began = composing
    composing = null
    if (!began || !el) return
    if (!options.editable()) return asItWas()
    readBack()
    const most = options.maxLength()
    const at = (selection as Selection).focus
    const over = most === undefined ? 0 : Math.min(count(doc) - most, at.line === began.from.line ? at.at - began.from.at : 0)
    if (over > 0) commit(replace(doc, { line: at.line, at: at.at - over }, at, [EMPTY]).doc, caret({ line: at.line, at: at.at - over }))
    const { pending: format } = began
    const end = (selection as Selection).focus
    if (format && before(began.from, end)) commit(reformat(doc, began.from, end, () => format), caret(end))
    typed(textOf(doc[end.line]).slice(end.at - 1, end.at))
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.defaultPrevented || isComposing(event)) return
    const tool = (Object.keys(EDITOR_KEYS) as GlassEditorTool[]).find((name) => matchesShortcut(event, EDITOR_KEYS[name])) ?? (event.ctrlKey && matchesShortcut(event, 'mod+y') ? 'redo' : null)
    if (tool) {
      event.preventDefault()
      look()
      return run(tool)
    }
    // Out of the code at a line's end: there is no letter after it to go to.
    const forward = el && getComputedStyle(el).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    if (event.key !== forward || event.shiftKey || event.altKey || event.metaKey || event.ctrlKey) return
    look()
    const { from, to } = ends()
    const format = pending ?? formatAt(from)
    if (!equal(from, to) || !format.code || from.at !== long(doc[from.line])) return
    event.preventDefault()
    pending = { ...format, code: false }
    tell()
  }

  function onCopy(event: ClipboardEvent) {
    look()
    const { from, to } = ends()
    if (!selection || equal(from, to) || !event.clipboardData) return
    const part = slice(doc, from, to)
    event.clipboardData.setData('text/html', write(part).join(''))
    event.clipboardData.setData('text/plain', plain(part))
    event.preventDefault()
    if (event.type === 'cut' && options.editable()) erase('deleteByCut', null)
  }
  function take(data: DataTransfer | null, at = ends()) {
    const text = data?.getData('text/plain') ?? ''
    const rich = data?.getData('text/html')
    const link = /^https?:\/\/\S+$/.test(text.trim()) ? safeLink(text) : null
    // (An address pasted over some words is what they lead to.)
    if (link && !equal(at.from, at.to) && at.from.line === at.to.line) return setLink(link)
    const format = pending ?? formatOver(at)
    const content = rich ? readNodes(new DOMParser().parseFromString(rich, 'text/html').body.childNodes) : [EMPTY]
    if (!isEmpty(content)) put(content, at)
    else if (text) put(link ? letters(text.trim(), { ...format, link }) : paragraphs(text, format), at)
  }
  function onPaste(event: ClipboardEvent) {
    event.preventDefault()
    look()
    if (options.editable()) take(event.clipboardData)
  }
  function onDragStart() {
    look()
    dragged = ends()
  }
  function onDragEnd() {
    dragged = null
  }
  function onDrop(event: DragEvent) {
    event.preventDefault()
    const from = dragged
    dragged = null
    if (!options.editable() || !el) return
    // (`caretRangeFromPoint` is Safari's name for it.)
    const place = document.caretPositionFromPoint?.(event.clientX, event.clientY)
    const range = place ? null : document.caretRangeFromPoint?.(event.clientX, event.clientY)
    const node = place?.offsetNode ?? range?.startContainer
    let at = node && el.contains(node) ? pointOf(node, place?.offset ?? range?.startOffset ?? 0) : last()
    el.focus({ preventScroll: true })
    if (!from) return take(event.dataTransfer, { from: at, to: at })
    const copies = event.ctrlKey || event.altKey
    if (!before(at, from.from) && !before(from.to, at) && !copies) return
    // Moved: out of where it was, and in where it was let go, as one step.
    const part = slice(doc, from.from, from.to)
    const was = doc
    if (!copies) {
      const { doc: without, end } = replace(doc, from.from, from.to, [EMPTY])
      if (before(from.to, at)) at = at.line === from.to.line ? { line: end.line, at: end.at + at.at - from.to.at } : { line: at.line - (was.length - without.length), at: at.at }
      doc = without
    }
    const { doc: next, end } = replace(doc, at, at, part)
    doc = was
    const most = options.maxLength()
    if (most === undefined || count(next) <= Math.max(most, count(was))) commit(next, { anchor: at, focus: end })
  }

  /** Listens to the element; its text is already drawn (by the server, or by the first render). */
  function bind(element: HTMLElement) {
    el = element
    // (Somebody may have written in what the server drew before any of this was there.)
    const early = fresh ? readNodes(element.childNodes, true) : doc
    fresh = false
    shown = null
    if (write(early, true).join('') === write(doc, true).join('')) draw()
    else {
      const was = doc
      const now = document.getSelection()
      doc = early
      const after = now?.anchorNode && now.focusNode && element.contains(now.anchorNode) && element.contains(now.focusNode) ? { anchor: pointOf(now.anchorNode, now.anchorOffset), focus: pointOf(now.focusNode, now.focusOffset) } : caret(last())
      doc = was
      commit(early, after)
    }
    const on = {
      beforeinput: onBeforeInput,
      input: onInput,
      compositionstart: onCompositionStart,
      compositionend: onCompositionEnd,
      keydown: onKeyDown,
      copy: onCopy,
      cut: onCopy,
      paste: onPaste,
      dragstart: onDragStart,
      dragend: onDragEnd,
      drop: onDrop,
      pointerdown: () => (pressed = true),
      pointerup: () => (pressed = false),
      // (By Tab, or from code, the caret is where it was left, as in any field; the browser would put it at the start.)
      focus: () => {
        if (selection && !pressed) place()
        else look()
        tell()
      },
      blur: () => {
        pressed = false
        // (Its place is kept here. Left on the page, Safari has the caret blink on in a field that no longer has the focus.)
        const now = document.getSelection()
        if (document.activeElement !== element && now?.isCollapsed && element.contains(now.anchorNode)) now.removeAllRanges()
        tell()
      },
    }
    const each = (act: 'addEventListener' | 'removeEventListener') => {
      for (const [name, listener] of Object.entries(on)) element[act](name, listener as EventListener)
      document[act]('selectionchange', onSelectionChange)
    }
    const onSelectionChange = () => {
      if (!composing && document.activeElement === element) look()
    }
    each('addEventListener')
    return () => {
      each('removeEventListener')
      composing = null
      dragged = null
      el = null
    }
  }

  return {
    bind,
    run,
    setLink,
    /** Writes at the caret, over what is selected. */
    insertText(text: string) {
      if (!options.editable()) return
      selection ??= caret(last())
      put(paragraphs(text, pending ?? formatOver(ends())))
    },
    /** Other HTML from outside: a value of yours. What was done before cannot be undone into it. */
    load(value: string) {
      const was = doc
      doc = read(value)
      source = value
      made = html()
      pending = null
      if (selection) selection = { anchor: moved(selection.anchor, was, doc), focus: moved(selection.focus, was, doc) }
      stack.reset((step = { doc, selection, before: null }))
      draw()
      place()
      tell()
    },
    /** The HTML it stands for: a value of yours as you gave it, until it is changed. */
    source: () => source,
    /** The HTML it writes. */
    html: () => made,
    /** What it was made of: for the first render, on the server too. */
    initial: write(doc, true).join(''),
    focus() {
      if (!el) return
      selection ??= caret(last())
      el.focus({ preventScroll: true })
      place()
      reveal()
      tell()
    },
    /** Where the selection is in the window, for what stands beside it. */
    rect() {
      const { from, to } = ends()
      return el ? rectOf(from, to) : new DOMRect()
    },
    /** What is selected (or the link round the caret), as a range of the page. */
    range() {
      const { from, to } = ends()
      const at = equal(from, to) ? (linkAround(from) ?? { from, to }) : { from, to }
      return el ? rangeOf(at.from, at.to) : null
    },
    getState: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}
