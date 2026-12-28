// What the keys of GlassCodeEditor do to a text: indent, close a bracket, comment, move a line. Each looks at
// the text and at what is marked in it, and says what to put where; none of them touches the page.
//
//   enter('if (a) {}', 8, 8, options)   →   { from: 8, to: 8, insert: '\n  \n', at: [11, 11] }
//
// `null`: it is not theirs, and the field does what it always does. COPY VERBATIM. MIT, see LICENSE.

/** Put `insert` in place of what is between `from` and `to`, and mark what is between the two of `at` afterwards. */
export type GlassCodeEdit = { from: number; to: number; insert: string; at: [number, number] }
export type GlassCodeKeyOptions = { lang: string; /** One step of the indent: spaces or a tab. */ indent: string }

const PAIRS: Record<string, string> = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'", '`': '`' }
const CLOSERS = new Set([')', ']', '}', '"', "'", '`'])
const isQuote = (char: string) => char === '"' || char === "'" || char === '`'

const lineStart = (text: string, at: number) => text.lastIndexOf('\n', at - 1) + 1
const lineEnd = (text: string, at: number) => {
  const end = text.indexOf('\n', at)
  return end < 0 ? text.length : end
}
/** The lines that are marked, whole. (One that is marked up to its first letter only is not meant.) */
function rows(text: string, start: number, end: number) {
  const last = end > start && text[end - 1] === '\n' ? end - 1 : end
  const from = lineStart(text, start)
  const to = lineEnd(text, last)
  return { from, to, lines: text.slice(from, to).split('\n') }
}

/** The lines are other ones: what was marked in them stays marked, however long they have become. `tail`: so much more there is at the end of each. */
function rewrite(text: string, start: number, end: number, change: (line: string) => string, tail = 0): GlassCodeEdit | null {
  const { from, to, lines } = rows(text, start, end)
  const next = lines.map((line) => change(line))
  const insert = next.join('\n')
  if (insert === text.slice(from, to)) return null
  /** Where a place in the old lines is in the new ones: as far from its line's end as it was. */
  const moved = (at: number) => {
    if (at > to) return at + insert.length - (to - from)
    let [was, is] = [from, from]
    for (let i = 0; i < lines.length; i++) {
      if (at <= was + lines[i].length) {
        const gone = lines[i].length - (at - was)
        return is + Math.min(next[i].length, Math.max(0, next[i].length - gone - (next[i] === lines[i] ? 0 : tail)))
      }
      was += lines[i].length + 1
      is += next[i].length + 1
    }
    return from + insert.length
  }
  return { from, to, insert, at: [start === end ? moved(start) : start === from ? from : moved(start), moved(end)] }
}

/** Tab: a step further to the right, or with a whole line or more of them marked, all of these. */
export function indent(text: string, start: number, end: number, { indent: step }: GlassCodeKeyOptions): GlassCodeEdit | null {
  const whole = end > start && start === lineStart(text, start) && (end === text.length || text[end] === '\n')
  if (!whole && !text.slice(start, end).includes('\n')) {
    // (Up to the next column that is a whole number of steps.)
    const column = start - lineStart(text, start)
    const insert = step === '\t' ? step : ' '.repeat(step.length - (column % step.length))
    return { from: start, to: end, insert, at: [start + insert.length, start + insert.length] }
  }
  return rewrite(text, start, end, (line) => (line.trim() ? step + line : line))
}

/** Shift and Tab: a step back, or as much of one as there is. */
export const outdent = (text: string, start: number, end: number, { indent: step }: GlassCodeKeyOptions) =>
  rewrite(text, start, end, (line) => (line.startsWith('\t') ? line.slice(1) : line.slice(Math.min(line.length - line.trimStart().length, step.length || 1))))

/** Enter: the new line begins under the last one, one step in after an open bracket. */
export function enter(text: string, start: number, end: number, { lang, indent: step }: GlassCodeKeyOptions): GlassCodeEdit | null {
  const before = text.slice(lineStart(text, start), start)
  const own = /^[^\S\n]*/.exec(before)![0]
  const last = before.trimEnd().at(-1) ?? ''
  const opens = '([{'.includes(last) && last !== ''
  // (In these two a colon opens a block.)
  const deeper = opens || (/^(py|python|ya?ml)$/i.test(lang) && last === ':')
  if (!own && !deeper) return null
  const inside = `\n${own}${deeper ? step : ''}`
  // The bracket that closes it goes to a line of its own.
  const closes = opens && text.slice(end).trimStart()[0] === PAIRS[last] && !text.slice(end, end + text.slice(end).search(/\S/)).includes('\n')
  const at = start + inside.length
  return { from: start, to: end, insert: closes ? `${inside}\n${own}` : inside, at: [at, at] }
}

/** A bracket or a quote is typed: its other half comes with it, or goes round what is marked; one that is there already is stepped over. */
export function pair(text: string, start: number, end: number, char: string): GlassCodeEdit | null {
  const [before, after] = [text[start - 1] ?? '', text[end] ?? '']
  if (start === end && CLOSERS.has(char) && after === char && before !== '\\') return { from: start, to: start, insert: '', at: [start + 1, start + 1] }
  const other = PAIRS[char]
  if (!other) return null
  if (start !== end) {
    // (A quote over a whole line of prose is meant to replace it as rarely as a bracket is: both go round.)
    return { from: start, to: end, insert: char + text.slice(start, end) + other, at: [start + 1, end + 1] }
  }
  // Before a word it is meant for that word, and an apostrophe is no quote.
  if (/[\p{L}\p{N}_$"'`([{]/u.test(after)) return null
  if (isQuote(char) && (/[\p{L}\p{N}_\\]/u.test(before) || before === char)) return null
  return { from: start, to: end, insert: char + other, at: [start + 1, start + 1] }
}

/** Backspace between the two halves of an empty pair takes both; in the indent it goes back a step. */
export function backspace(text: string, start: number, end: number, { indent: step }: GlassCodeKeyOptions, pairs: boolean): GlassCodeEdit | null {
  if (start !== end || !start) return null
  if (pairs && PAIRS[text[start - 1]] !== undefined && PAIRS[text[start - 1]] === text[start]) return { from: start - 1, to: start + 1, insert: '', at: [start - 1, start - 1] }
  const before = text.slice(lineStart(text, start), start)
  if (step === '\t' || before.length < 2 || /[^ ]/.test(before)) return null
  const back = before.length % step.length || step.length
  return { from: start - back, to: start, insert: '', at: [start - back, start - back] }
}

/** How a language writes what is not read. */
function commentOf(lang: string): [string, string] | null {
  if (/^([jt]sx?|typescript|javascript|[mc][jt]s|jsonc|json5|scss|less|rust|rs|go|c|cpp|java|kotlin|swift|php)$/i.test(lang)) return ['//', '']
  if (/^(bash|sh|shell|zsh|py|python|rb|ruby|ya?ml|toml|dockerfile)$/i.test(lang)) return ['#', '']
  if (/^sql$/i.test(lang)) return ['--', '']
  if (/^(css|postcss)$/i.test(lang)) return ['/*', '*/']
  if (/^(html?|xml|svg|md|markdown)$/i.test(lang)) return ['<!--', '-->']
  return null
}

/** The marked lines become comments, or, if all of them are, code again. */
export function comment(text: string, start: number, end: number, { lang }: GlassCodeKeyOptions): GlassCodeEdit | null {
  const signs = commentOf(lang)
  if (!signs) return null
  const [open, close] = signs
  const { lines } = rows(text, start, end)
  const full = lines.filter((line) => line.trim())
  const are = full.length > 0 && full.every((line) => line.trim().startsWith(open) && line.trim().endsWith(close))
  const depth = Math.min(...full.map((line) => line.length - line.trimStart().length))
  const tail = close && ` ${close}`
  const change = (line: string) => {
    if (!line.trim()) return lines.length > 1 ? line : `${line}${open} ${tail}`
    if (!are) return `${line.slice(0, depth)}${open} ${line.slice(depth)}${tail}`
    const [, space, inside] = /^(\s*)([\s\S]*?)\s*$/.exec(line)!
    const words = inside.slice(open.length, close ? -close.length : undefined).replace(/^ /, '')
    return space + (close ? words.replace(/ $/, '') : words)
  }
  return rewrite(text, start, end, change, are ? -tail.length : tail.length)
}

/** The marked lines change places with the one over or under them, or with `copy` stand there twice. */
export function moveLines(text: string, start: number, end: number, way: -1 | 1, copy = false): GlassCodeEdit | null {
  const { from, to } = rows(text, start, end)
  const block = text.slice(from, to)
  if (copy) {
    const on = way > 0 ? block.length + 1 : 0
    return { from: to, to, insert: `\n${block}`, at: [start + on, end + on] }
  }
  if (way < 0) {
    if (!from) return null
    const over = lineStart(text, from - 1)
    const on = over - from
    return { from: over, to, insert: `${block}\n${text.slice(over, from - 1)}`, at: [start + on, end + on] }
  }
  if (to === text.length) return null
  const under = lineEnd(text, to + 1)
  const on = under - to
  return { from, to: under, insert: `${text.slice(to + 1, under)}\n${block}`, at: [start + on, end + on] }
}

/** The bracket beside the caret and its other half, by their places; those in a text or a comment (`plain` says no) do not count. */
export function matching(text: string, at: number, plain: (index: number) => boolean): [number, number] | null {
  const all = '()[]{}'
  const here = [at - 1, at].find((i) => i >= 0 && text[i] && all.includes(text[i]) && plain(i))
  if (here === undefined) return null
  const which = all.indexOf(text[here])
  const way = which % 2 ? -1 : 1
  const other = all[which + way]
  // (So far and no further: it is asked at every step of the caret.)
  for (let i = here + way, depth = 0, left = 20_000; i >= 0 && i < text.length && left--; i += way) {
    if (text[i] !== text[here] && text[i] !== other) continue
    if (!plain(i)) continue
    if (text[i] === text[here]) depth++
    else if (!depth--) return way > 0 ? [here, i] : [i, here]
  }
  return null
}
