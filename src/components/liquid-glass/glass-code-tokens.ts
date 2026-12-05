// The words of a piece of code and what each is, for GlassCodeBlock: a small reader of the languages one
// shows in docs. It knows what a word looks like, not what the program means, and gives back every letter
// it was given, whatever that is. For more languages or a theme of yours, give GlassCodeBlock a `highlight`.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

/** What a word is. `title` is the name of something that is called or made, `name` one of an attribute, a key or a flag. */
export type GlassCodeKind = 'comment' | 'string' | 'number' | 'keyword' | 'title' | 'tag' | 'name'
/** A run of letters that look alike. `kind` is the kit's colour for it; a `highlight` of yours may say `className` or `style`. */
export type GlassCodeToken = { text: string; kind?: GlassCodeKind; className?: string; style?: Record<string, string | number> }
/** The languages it reads. (By their other names too: `typescript`, `sh`, `patch`…) */
export type GlassCodeLang = 'ts' | 'tsx' | 'js' | 'jsx' | 'json' | 'css' | 'html' | 'bash' | 'diff' | 'text'

const OTHER: Record<string, GlassCodeLang> = {
  typescript: 'ts', mts: 'ts', cts: 'ts', javascript: 'js', mjs: 'js', cjs: 'js', jsonc: 'json', json5: 'json', webmanifest: 'json', scss: 'css', less: 'css', postcss: 'css',
  htm: 'html', xml: 'html', svg: 'html', sh: 'bash', shell: 'bash', zsh: 'bash', console: 'bash', terminal: 'bash', patch: 'diff',
}

const KEYWORDS = new Set(
  'abstract as asserts async await break case catch class const continue debugger declare default delete do else enum export extends finally for from function get if implements import in infer instanceof interface is keyof let namespace new of override private protected public readonly return satisfies set static super switch this throw try type typeof using var void while with yield'.split(' '),
)
const VALUES = new Set('true false null undefined NaN Infinity'.split(' '))
/** Words of the language that are names too: `type`, `from`, `get`… They are keywords only where a name or a string follows. */
const SOFT = new Set('abstract as asserts async declare from get infer is namespace of override readonly satisfies set static type using'.split(' '))
/** After one of these, or a sign, comes a value: a `/` begins a pattern there, and a `<` an element. */
const BEFORE_VALUE = /^(return|typeof|case|in|of|default|await|yield|delete|void|throw|new|else|do|=>|[([{,;=:?!&|+\-*%^~<>])$/
/** This deep in templates and elements it reads no further. */
const DEEP = 60

function read(code: string) {
  const out: GlassCodeToken[] = []
  let at = 0
  /** The last word or sign that was not a space or a comment. */
  let last = ''
  const put = (text: string, kind?: GlassCodeKind) => {
    if (!text) return text
    at += text.length
    const before = out[out.length - 1]
    if (before && before.kind === kind) before.text += text
    else out.push({ text, kind })
    if (kind !== 'comment' && text.trim()) last = text.trim()
    return text
  }
  /** What the pattern (a sticky one) finds here, or this many letters on. */
  const find = (pattern: RegExp, on = 0) => {
    pattern.lastIndex = at + on
    return pattern.exec(code)?.[0] ?? ''
  }
  return {
    out,
    put,
    find,
    /** Takes what the pattern finds here. */
    eat: (pattern: RegExp, kind?: GlassCodeKind) => put(find(pattern), kind),
    more: () => at < code.length,
    char: () => code[at] ?? '',
    last: () => last,
    rest: () => void put(code.slice(at)),
  }
}
type Reader = ReturnType<typeof read>

const STRING = /"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?/y
const COMMENT = /\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/y
const NUMBER = /(?:0[xob][\da-f_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:e[+-]?\d+)?)n?/iy
const NAME = /[\p{L}\p{Nl}$_][\p{L}\p{N}\p{M}$_]*/uy

// ── JavaScript, TypeScript and JSX ──────────────────────────────────────────

/** `closes`: only up to the brace that ends this part, which is left for who asked. */
function script(r: Reader, jsx: boolean, closes = false, depth = 0) {
  if (depth > DEEP) return r.rest()
  for (let braces = 0; r.more(); ) {
    if (r.eat(/\s+/y) || r.eat(COMMENT, 'comment') || r.eat(STRING, 'string')) continue
    const char = r.char()
    const value = !r.last() || BEFORE_VALUE.test(r.last())
    if (char === '`') template(r, jsx, depth + 1)
    else if (jsx && value && r.find(/<(?:>|[\p{L}_$][\p{L}\p{N}_$.:-]*(?![\p{L}\p{N}_$.:-]|\s*,|\s+extends\b))/uy)) element(r, depth + 1)
    else if (value && r.eat(/\/(?![*/])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n[])+\/[a-z]*/y, 'string')) continue
    else if (r.eat(NUMBER, 'number')) continue
    else if (r.find(NAME)) word(r)
    else {
      if (char === '{') braces++
      if (char === '}' && !braces-- && closes) return
      if (!r.eat(/=>|\.\.\.|\?\./y)) r.put(char)
    }
  }
}

function word(r: Reader) {
  const name = r.find(NAME)
  const before = r.last()
  const follows = (pattern: RegExp) => !!r.find(pattern, name.length)
  const calls = follows(/\s*(?:<[^()<>]*>)?\(/y)
  if (/^\??\.$/.test(before)) r.put(name, calls ? 'title' : undefined)
  else if (/^[{,;(]$/.test(before) && follows(/\s*\??:(?!:)/y)) r.put(name)
  else if (VALUES.has(name)) r.put(name, 'number')
  else if (KEYWORDS.has(name) && (!SOFT.has(name) || follows(/\s+[\p{L}_$"'{*[(]/uy))) r.put(name, 'keyword')
  else r.put(name, calls || /^\p{Lu}[\p{L}\d]*\p{Ll}/u.test(name) || /^(class|interface|enum|type|function|new|extends|implements)$/.test(before) ? 'title' : undefined)
}

function template(r: Reader, jsx: boolean, depth: number) {
  r.put('`', 'string')
  while (r.more()) {
    r.eat(/(?:\\[\s\S]|\$(?!\{)|[^`\\$])+/y, 'string')
    if (!r.eat(/\$\{/y)) return void r.eat(/`/y, 'string')
    script(r, jsx, true, depth)
    r.eat(/\}/y)
  }
}

/** One element with all that is in it, from its `<`. */
function element(r: Reader, depth: number) {
  if (depth > DEEP) return r.rest()
  r.put('<')
  r.eat(/[\p{L}\p{N}_$.:-]+/uy, 'tag')
  if (attributes(r, true, depth)) return
  while (r.more()) {
    r.eat(/[^<{]+/y)
    if (r.eat(/<\//y)) {
      r.eat(/[\p{L}\p{N}_$.:-]+/uy, 'tag')
      r.eat(/\s*>/y)
      return
    }
    if (r.char() === '<') element(r, depth + 1)
    else if (r.eat(/\{/y)) {
      script(r, true, true, depth + 1)
      r.eat(/\}/y)
    }
  }
}

/** Up to the `>`, and with it. Says whether the element is over with that. */
function attributes(r: Reader, jsx: boolean, depth: number) {
  while (r.more()) {
    if (r.eat(/\s+/y) || (jsx && r.eat(COMMENT, 'comment'))) continue
    if (r.eat(/\/>/y)) return true
    if (r.eat(/>/y)) return false
    if (r.eat(/=\s*/y)) {
      if (r.eat(/"[^"]*"?|'[^']*'?/y, 'string') || (!jsx && r.eat(/[^\s>{]+/y, 'string'))) continue
      if (jsx && r.char() === '<') element(r, depth + 1)
    } else if (jsx && r.eat(/\{/y)) {
      script(r, true, true, depth + 1)
      r.eat(/\}/y)
    } else if (!r.eat(/[^\s=>/{]+/y, 'name')) r.put(r.char())
  }
  return true
}

// ── The others ──────────────────────────────────────────────────────────────

function html(r: Reader) {
  while (r.more()) {
    if (r.eat(/[^<&]+/y) || r.eat(/<!--[\s\S]*?(?:-->|$)/y, 'comment') || r.eat(/<[!?][^>]*>?/y, 'comment') || r.eat(/&#?\w+;/y, 'number')) continue
    if (!r.find(/<\/?[\p{L}]/uy)) {
      r.put(r.char())
      continue
    }
    const open = r.eat(/<\/?/y) === '<'
    const name = r.eat(/[^\s/>]+/y, 'tag').toLowerCase()
    // (What is in these two is another language.)
    if (attributes(r, false, 0) || !open || !/^(script|style)$/.test(name)) continue
    const inside = r.find(name === 'style' ? /[\s\S]*?(?=<\/style|$)/iy : /[\s\S]*?(?=<\/script|$)/iy)
    for (const token of tokensOf(inside, name === 'style' ? 'css' : 'js')) r.put(token.text, token.kind)
  }
}

function css(r: Reader) {
  while (r.more()) {
    if (r.eat(/\s+|[{};]/y) || r.eat(/\/\*[\s\S]*?(?:\*\/|$)|\/\/ .*/y, 'comment')) continue
    if (r.eat(/@[\w-]+/y, 'keyword')) {
      while (r.more() && !/[{;]/.test(r.char())) if (!r.eat(STRING, 'string') && !r.eat(/\(|\)|[^"'(){;]+/y)) r.put(r.char())
    } else if (r.find(/(?:"[^"]*"|'[^']*'|[^{};"'])*\{/y)) r.eat(/(?:"[^"]*"|'[^']*'|[^{};"'])*?(?=\s*\{)/y, 'tag')
    else {
      r.eat(/[\w-]+(?=\s*:)/y, 'name')
      while (r.more() && !/[;}]/.test(r.char())) {
        if (r.eat(STRING, 'string') || r.eat(/\/\*[\s\S]*?(?:\*\/|$)/y, 'comment') || r.eat(/#[\da-f]{3,8}\b|[+-]?(?:\d*\.)?\d+(?:%|[a-z]+)?/iy, 'number') || r.eat(/!important/y, 'keyword') || r.eat(/[\w-]+(?=\()/y, 'title') || r.eat(/[\w-]+/y)) continue
        r.put(r.char())
      }
    }
  }
}

function json(r: Reader) {
  while (r.more()) {
    if (r.eat(/[\s{}[\],:]+/y) || r.eat(COMMENT, 'comment') || r.eat(/"(?:\\.|[^"\\\n])*"(?=\s*:)/y, 'name') || r.eat(STRING, 'string') || r.eat(/-?(?:\d+\.?\d*(?:e[+-]?\d+)?)|true|false|null/iy, 'number') || r.eat(/[\w$]+/y)) continue
    r.put(r.char())
  }
}

const SHELL = /(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|set|unset|source|exit)(?![\w-])/y
/** (A text in quotes may go on over the end of its line here.) */
const QUOTED = /"(?:\\[\s\S]|[^"\\])*"?|'[^']*'?/y
function bash(r: Reader) {
  // (The first word of a command is what is run.)
  for (let first = true; r.more(); ) {
    if (r.eat(/[^\S\n]+|\\\n/y)) continue
    if (r.eat(/\n|&&|\|\|?|;+|[({]/y)) first = true
    else if (r.eat(/#.*/y, 'comment')) continue
    else if (r.eat(QUOTED, 'string') || r.eat(/\$(?:\w+|\{[^}]*\}|[?!#@*$])/y, 'number') || r.eat(/[<>]+&?\d?|&/y)) first = false
    else if (first && r.eat(/\w+(?==)/y, 'name')) {
      r.eat(/=/y)
      if (!r.eat(QUOTED, 'string')) r.eat(/[^\s;|&$]+/y)
    } else if (first && r.eat(SHELL, 'keyword')) continue
    else if (first && r.eat(/[^\s;|&()<>"'$=]+/y, 'title')) first = false
    else if (r.eat(/--?[\w-]+/y, 'name') || r.eat(/[^\s;|&()<>"'$]+/y)) first = false
    else r.put(r.char())
  }
}

/** The words of a piece of code, each with what it is. In a language it does not know, all of it is one. */
export function tokensOf(code: string, lang = 'text'): GlassCodeToken[] {
  const name = lang.toLowerCase()
  const known = OTHER[name] ?? name
  const r = read(code)
  if (known === 'html') html(r)
  else if (known === 'css') css(r)
  else if (known === 'json') json(r)
  else if (known === 'bash') bash(r)
  else if (/^[jt]sx?$/.test(known)) script(r, known !== 'ts')
  r.rest()
  return r.out
}

/** The same, line by line. */
export function linesOf(tokens: readonly GlassCodeToken[]): GlassCodeToken[][] {
  const lines: GlassCodeToken[][] = [[]]
  for (const token of tokens) {
    token.text.split('\n').forEach((text, i) => {
      if (i) lines.push([])
      if (text) lines[lines.length - 1].push({ ...token, text })
    })
  }
  return lines
}

/** Whether a language's name is that of a patch: its lines begin with what became of them. */
export const isPatch = (lang = '') => /^(diff|patch)$/i.test(lang)
