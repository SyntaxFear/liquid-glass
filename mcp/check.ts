// Reads code that uses the kit. It says what is surely wrong (an import that is not there), what is
// usually a mistake, and what the code needs installed. It parses nothing: it looks for the few things
// it knows, so its silence is no proof, and the project's own type check comes after it.
import type { Data } from './data.ts'

export type Problem = { level: 'error' | 'hint'; line: number; text: string }

const KIT = /(?:^|\/)liquid-glass(?:\/(.*))?$/

/** Comments become spaces: what stands in one is no code, and the lines keep their numbers. */
const bare = (code: string) => code.replace(/\/\*[\s\S]*?\*\/|(?<=^|[\s;{}(),])\/\/[^\n]*/g, (c) => c.replace(/[^\n]/g, ' '))

/** An element's opening tag from its `<` to its `>`: an arrow or a comparison in braces or quotes does not end it. */
function openingTag(code: string, from: number) {
  let depth = 0
  let quote = ''
  for (let i = from; i < code.length; i++) {
    const c = code[i]
    if (quote) {
      if (c === '\\') i++
      else if (c === quote) quote = ''
    } else if (c === '"' || c === '`' || c === "'") quote = c
    else if (c === '{') depth++
    else if (c === '}') depth--
    else if (c === '>' && depth === 0) return code.slice(from, i + 1)
  }
  return code.slice(from)
}

export function checker(data: Data) {
  const files = Object.keys(data.exports)
  const homes = new Map<string, string[]>()
  // (A component's own file before one that hands it on.)
  for (const c of data.components) homes.set(c.name, [c.file])
  for (const f of files) if (f !== 'index') for (const name of data.exports[f]) homes.set(name, [...new Set([...(homes.get(name) ?? []), f])])
  const home = (name: string) => homes.get(name)?.[0]
  const pathOf = (file: string) => [`src/components/liquid-glass/${file}.tsx`, `src/components/liquid-glass/${file}.ts`].find((p) => p in data.files)
  const singles = data.items.filter((i) => i.name !== 'liquid-glass')

  /** The item that brings a file: the one of the component that lives in it, or the smallest that has it. */
  const itemOf = (file: string) => {
    const own = data.components.find((c) => c.file === file)
    if (own) return own.item
    const path = pathOf(file)
    return singles.filter((i) => i.json.files.some((f) => f.path === path)).sort((a, b) => a.json.files.length - b.json.files.length)[0]?.name
  }

  return (source: string) => {
    const code = bare(source)
    const problems: Problem[] = []
    const lineOf = (at: number) => code.slice(0, at).split('\n').length
    const say = (level: Problem['level'], at: number, text: string) => problems.push({ level, line: lineOf(at), text })
    const imported = new Set<string>()
    const items = new Set<string>()

    for (const m of code.matchAll(/^[ \t]*import\s+(?:type\s+)?([^'"]*?)\s*from\s*['"]([^'"]+)['"]/gm)) {
      const [, what, spec] = m
      const at = m.index + m[0].length - m[0].trimStart().length
      const names = (/\{([\s\S]*)\}/.exec(what)?.[1] ?? '')
        .split(',')
        .map((n) => n.trim().replace(/^type\s+/, ''))
        .filter(Boolean)
        .map((n) => ({ name: n.split(/\s+as\s+/)[0], local: n.split(/\s+as\s+/).at(-1)! }))
      for (const n of names) imported.add(n.local)
      const bareName = /^(\w+)/.exec(what)?.[1]
      if (bareName) imported.add(bareName)
      const kit = KIT.exec(spec)
      if (!kit) {
        for (const n of names) if (/^Glass[A-Z]/.test(n.name) && home(n.name) && !spec.startsWith('.')) say('hint', at, `\`${n.name}\` comes from '${spec}'. The kit's own is in '@/components/liquid-glass/${home(n.name)}'.`)
        continue
      }
      const file = kit[1]?.replace(/\.tsx?$/, '')
      if (bareName) say('error', at, `The kit has no default exports: import { … } from '${spec}'.`)
      if (!file || file === 'index') {
        const own = names.map((n) => (home(n.name) ? `import { ${n.name} } from '@/components/liquid-glass/${home(n.name)}'` : `(there is no ${n.name})`))
        say('error', at, `The index is there only when the whole kit is installed. Import each from its own file: ${own.join('; ')}`)
        for (const n of names) if (home(n.name)) items.add(itemOf(home(n.name)!)!)
        continue
      }
      if (!data.exports[file]) {
        const likely = names.map((n) => home(n.name)).find(Boolean)
        say('error', at, `There is no file '${file}' in the kit.${likely ? ` It is '@/components/liquid-glass/${likely}'.` : ' Ask find_component for the right one.'}`)
        if (likely) items.add(itemOf(likely)!)
        continue
      }
      const item = itemOf(file)
      if (item) items.add(item)
      for (const n of names) {
        if (data.exports[file].includes(n.name)) continue
        say('error', at, `'${file}' has no \`${n.name}\`.${home(n.name) ? ` It is in '@/components/liquid-glass/${home(n.name)}'.` : ` It has: ${data.exports[file].filter((x) => /^[A-Z]|^use/.test(x)).join(', ')}.`}`)
      }
    }

    // What is used and never imported. (Only names of the kit: anything else is the project's.)
    const here = new Set([...code.matchAll(/(?:function|const|class)\s+([A-Z]\w*)/g)].map((m) => m[1]))
    const told = new Set<string>()
    for (const m of code.matchAll(/<(Glass[A-Z]\w*)/g)) {
      if (imported.has(m[1]) || here.has(m[1]) || told.has(m[1])) continue
      told.add(m[1])
      if (home(m[1])) {
        say('error', m.index, `\`${m[1]}\` is not imported: import { ${m[1]} } from '@/components/liquid-glass/${home(m[1])}'`)
        items.add(itemOf(home(m[1])!)!)
      } else say('error', m.index, `There is no \`${m[1]}\` in the kit. Ask find_component for the right one.`)
    }

    // The usual mistakes.
    const tags = [...code.matchAll(/<([A-Z]\w*)\b(?!\s*,)/g)].map((m) => ({ name: m[1], at: m.index, tag: openingTag(code, m.index) }))
    const names = (tag: string) => /\saria-label(?:ledby)?\s*=|\{\s*\.\.\./.test(tag)
    const inside = (t: (typeof tags)[number]) => {
      if (/\/>$/.test(t.tag)) return ''
      const end = code.indexOf(`</${t.name}>`, t.at)
      return code.slice(t.at + t.tag.length, end < 0 ? undefined : end)
    }
    for (const t of tags) {
      if (t.name === 'GlassButtonGroup') {
        const nested = /<GlassButton\b/.exec(inside(t))
        if (nested) say('error', t.at + t.tag.length + nested.index, 'A `GlassButton` in a `GlassButtonGroup` is glass on glass: use `GlassButtonGroupItem`.')
        if (!names(t.tag)) say('hint', t.at, 'A `GlassButtonGroup` is a toolbar: give it an `aria-label`. (A group inside another needs none.)')
      }
      if (t.name === 'GlassButton' && /\sicon=/.test(t.tag) && !names(t.tag) && !/\sasChild\b/.test(t.tag) && !inside(t).trim()) say('error', t.at, 'An icon alone says nothing to a screen reader: give the button an `aria-label`.')
      // (An element of the project's own may bring the title.)
      if (t.name === 'GlassDialogContent' && !/<GlassDialogTitle\b/.test(inside(t)) && !names(t.tag) && [...inside(t).matchAll(/<([A-Z]\w*)/g)].every((m) => home(m[1]))) say('error', t.at, 'A dialog needs a name: put a `GlassDialogTitle` in it.')
      if (/\s(?:onAction|onConfirm)=\{[^}]*setTimeout/.test(t.tag)) say('hint', t.at, 'Return the promise of the work itself, not of a timer: the glass shows the real work.')
      if (/^Glass(?:Date|Time|Calendar|EventCal)/.test(t.name) && /\s(?:value|defaultValue|min|max)=\{\s*new Date\b/.test(t.tag)) say('error', t.at, 'Dates are strings here ("2026-10-16", "2026-10-16T09:00", "09:00"), never a `Date`.')
      const component = data.components.find((c) => c.name === t.name)
      if (component?.valueChange && /\sonChange=/.test(t.tag)) say('error', t.at, `\`${t.name}\` says \`onValueChange\`, not \`onChange\`.`)
      if (/^(?:RangeSlider|Switch|Checkbox|RadioGroup)$/.test(t.name) && imported.has(t.name) && [...code.matchAll(/import[^'"]*\b(?:RangeSlider|Switch|Checkbox|RadioGroup)\b[^'"]*from\s*['"][^'"]*liquid-glass\/controls/g)].length && /\s(?:onValueChange|onCheckedChange)=/.test(t.tag)) say('error', t.at, `\`${t.name}\` says \`onChange\`, and hands over the value itself.`)
    }
    for (const m of code.matchAll(/backdrop-blur|backdropFilter|backdrop-filter/g)) say('hint', m.index, 'A blur of your own beside the kit\'s glass looks like another material. Use a component, or a `GlassPanel` under content.')

    problems.sort((a, b) => (a.level === b.level ? a.line - b.line : a.level === 'error' ? -1 : 1))
    return { problems, items: [...items].filter(Boolean).sort() }
  }
}
