// The code the docs show, and what it needs besides the component its page installs. Both are read off
// the code itself, at this one place: the site, the Markdown and the skill say the same, and a new
// example says it without anybody writing it down.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'

import { REGISTRY, pageBySlug } from '../src/docs/content.ts'
import type { Locale } from '../src/site/i18n.ts'

export const ROOT = join(import.meta.dirname, '..')
export const read = (p: string) => readFileSync(join(ROOT, p), 'utf8')

/** What `file` imports from other files. */
const IMPORT_RE = /(?:from\s+|import\s*\(\s*)'([^']+)'/g

const packageOf = (spec: string) => spec.split('/', spec.startsWith('@') ? 2 : 1).join('/')
/** React is there already. */
const isReact = (spec: string) => /^react(-dom)?(\/|$)/.test(spec)

/** Entry files + every file they reach through relative imports. */
export function closure(entries: string[]) {
  const files = new Set<string>()
  const packages = new Set<string>()
  const visit = (file: string) => {
    if (files.has(file)) return
    if (!existsSync(join(ROOT, file))) throw new Error(`[ai-files] missing file ${file}`)
    files.add(file)
    for (const [, spec] of read(file).matchAll(IMPORT_RE)) {
      if (spec.startsWith('.')) {
        const base = normalize(join(dirname(file), spec))
        const hit = ['', '.ts', '.tsx', '/index.ts'].map((ext) => base + ext).find((f) => existsSync(join(ROOT, f)) && !f.endsWith('/'))
        if (!hit) throw new Error(`[ai-files] ${file}: cannot resolve ${spec}`)
        visit(hit)
      } else if (spec.startsWith('#/') || spec.startsWith('@/')) {
        throw new Error(`[ai-files] ${file}: alias import ${spec} would break after copying; use a relative import`)
      } else if (!isReact(spec)) packages.add(packageOf(spec))
    }
  }
  entries.forEach(visit)
  return { files: [...files].sort(), packages: [...packages].sort() }
}

// ── What a page shows ──

/** A hook, a function of the example's own or a File, which it may hand to a component: Next.js takes none of them in a file of the server's. */
const CLIENT = /\bnew File\(|\buse[A-Z]\w*[(<]|[=:]\s*\{?(?:async )?(?:\w+|\((?:[^()]|\([^()]*\))*\)) =>|^\s*(?:async )?function (?!Demo\b)[a-z]\w*\(/m
/** What a file of the kit exports besides components (`TONE`, `parseColor`): from a file with `"use client"` the server gets a mere reference. */
const VALUE = /^(?![A-Z][A-Za-z0-9]*[a-z])/
const takesValues = (source: string) => [...source.matchAll(/^import \{([^}]*)\} from '@\//gm)].some((m) => m[1].split(',').map((n) => n.trim()).some((n) => n && !n.startsWith('type ') && VALUE.test(n)))

/** A demo as a page shows it: the file, and `"use client"` over it where a project of Next.js needs that. */
export function shownDemo(id: string) {
  const source = read(`src/docs/demos/${id}.tsx`).trimEnd()
  return CLIENT.test(source) || takesValues(source) ? `'use client'\n\n${source}` : source
}

/** What code needs that is not installed yet: further items of the registry, and packages. */
export type Needs = { items: string[]; packages: string[] }

const shipped = new Map(REGISTRY.map((item) => [item.name, closure(item.entries)]))
const packagesOf = (name: string) => [...shipped.get(name)!.packages, ...(REGISTRY.find((i) => i.name === name)!.dependencies ?? [])]

/** What `code` needs besides the items (and packages) that are `there`. */
export function needsOf(code: string[], there: Needs): Needs {
  const specs = [...new Set(code.flatMap((c) => [...c.matchAll(IMPORT_RE)].map((m) => m[1])))]
  const has = (name: string, file: string) => shipped.get(name)!.files.includes(file)
  const missing: string[] = []
  for (const spec of specs) {
    if (!spec.startsWith('@/')) continue
    const base = spec.replace('@/', 'src/')
    const file = [`${base}.tsx`, `${base}.ts`].find((f) => existsSync(join(ROOT, f)))
    // (The index comes with the whole kit alone: who has one component has not got it.)
    if (!file) throw new Error(`[docs] shown code imports ${spec}: import from the component's own file`)
    if (!there.items.some((name) => has(name, file))) missing.push(file)
  }
  // The item a file is the component of, or the smallest that brings it along.
  const singles = REGISTRY.slice(1)
  const items = new Set(
    missing.map((file) => {
      const own = singles.find((i) => i.entries[0] === file) ?? singles.find((i) => i.entries.includes(file))
      const item = own ?? singles.filter((i) => has(i.name, file)).sort((a, b) => shipped.get(a.name)!.files.length - shipped.get(b.name)!.files.length)[0]
      if (!item) throw new Error(`[docs] shown code imports ${file}, which no item of the registry brings`)
      return item.name
    }),
  )
  // (One that comes with another of them is not named: `file`s of its own are all that count here.)
  for (const name of [...items]) if (missing.filter((f) => has(name, f)).every((f) => [...items].some((other) => other !== name && has(other, f)))) items.delete(name)
  const brought = new Set([...there.packages, ...[...there.items, ...items].flatMap(packagesOf)])
  const packages = [...new Set(specs.filter((s) => !/^[.#]|^@\//.test(s) && !isReact(s)).map(packageOf))].filter((p) => !brought.has(p))
  return { items: [...items].sort(), packages: packages.sort() }
}

export const nothing = (n: Needs) => !n.items.length && !n.packages.length

/** Their names in a sentence, in the page's language: "Button, Avatar and Hugeicons". */
export function namesOf({ items, packages }: Needs, locale: Locale) {
  const names = [...items.map((name) => pageBySlug(REGISTRY.find((i) => i.name === name)!.docs ?? name)!.title[locale]), ...packages.map((p) => (p.startsWith('@hugeicons/') ? 'Hugeicons' : p))]
  // (British English: "Avatar, Menu and Hugeicons", as the docs write a list.)
  return new Intl.ListFormat(locale === 'en' ? 'en-GB' : locale).format([...new Set(names)])
}
