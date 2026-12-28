// node copy.cjs <main|tree> [slug …]: what a visitor copies from each page of the docs, compiled after the page's own commands alone.
// The flags are those of a new Vite react-ts project (create-vite's template), and then those of a new Next.js one (create-next-app's). Per page: every import of the shown code (hero, usage,
// examples) has to be in the registry items and packages its commands name; an example may also use what stands in the line under it.
// The files of all pages are one program (the kit is read once, not 120 times): tsc says what is wrong in the code and in the kit's
// files, and an item's own files are looked through for an import that does not come with it.
// The registry and the Markdown are generated into a copy: the tree is not touched. LIST=1 prints every error; KEEP=1 keeps the projects.
// SITE=1 takes the pages' extra commands from the built site's HTML instead (.output/public of the tree) for the hero and the usage.
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os')
const lib = require('./lib.cjs')
const [, , tree, ...only] = process.argv
const T = lib.tree(tree), W = fs.mkdtempSync(path.join(process.env.TMPDIR || os.tmpdir(), `copy-${tree}-`)), G = path.join(W, 'tree'), t0 = Date.now()
if (!process.env.KEEP) process.on('exit', () => fs.rmSync(W, { recursive: true, force: true })); else console.log('projects in', W)

// ── The registry and the Markdown of the tree ──
fs.mkdirSync(G)
for (const f of ['src', 'scripts', 'skills', 'README.md', 'package.json', 'tsconfig.json']) fs.cpSync(path.join(T, f), path.join(G, f), { recursive: true })
fs.symlinkSync(fs.realpathSync(path.join(T, 'node_modules')), path.join(W, 'node_modules')); fs.symlinkSync('../node_modules', path.join(G, 'node_modules'))
fs.writeFileSync(path.join(G, 'gen.mjs'), `import { createServer } from 'vite'\nconst s = await createServer({ configFile: false, server: { middlewareMode: true, watch: null }, appType: 'custom', logLevel: 'error', resolve: { tsconfigPaths: true }, optimizeDeps: { noDiscovery: true } })\n;(await s.ssrLoadModule('/scripts/ai-files.ts')).generateAiFiles()\nawait s.close()\n`)
cp.execFileSync('node', ['gen.mjs'], { cwd: G, stdio: ['ignore', 'ignore', 'inherit'] })
const P = path.join(G, 'public'), read1 = new Map(), item = (n) => read1.get(n) ?? read1.set(n, plain(JSON.parse(fs.readFileSync(`${P}/r/${n}.json`, 'utf8')))).get(n)
// (Without the header the registry puts over the kit's files: here they are looked at too.)
const plain = (x) => ({ ...x, files: x.files.map((f) => ({ ...f, target: f.target.replace(/^@/, ''), content: f.content.replace(/^\/\* eslint-disable \*\/\n\/\/ @ts-nocheck\n/, '') })) })
/** Every name the kit exports: one of these with no import on the page is a fault of the page. */
const kit = new Set(item('liquid-glass').files.flatMap((f) => [...f.content.matchAll(/^export (?:default )?(?:async )?(?:function|const|class|type)\s+(\w+)/gm)].map((m) => m[1]).filter((n) => !/^[a-z]+$/.test(n)))) // (A single small word, `share`, is a helper between two files of the kit, and as likely the visitor's own.)

// ── A page: its code, and the commands that go with each piece ──
const read = (bash) => ({ items: [...bash.matchAll(/\/r\/([\w-]+)\.json/g)].map((m) => m[1]), packages: [...bash.matchAll(/^npm install (.+)$/gm)].flatMap((m) => m[1].split(/\s+/)).map((p) => p.replace(/(.)@.*$/, '$1')) })
function pageOf(slug) {
  const md = fs.readFileSync(`${P}/docs/${slug}.md`, 'utf8'), pieces = []; let examples = false, base = { items: [], packages: [] }
  for (const m of md.matchAll(/^## (.*)$|^```(tsx|bash)\n([\s\S]*?)\n```$/gm)) {
    if (m[1]) { examples = m[1] === 'Examples'; continue }
    if (m[2] === 'tsx') { pieces.push({ code: m[3], example: examples, own: { items: [], packages: [] } }); continue }
    const c = read(m[3]), to = examples ? pieces.at(-1).own : base
    to.items.push(...c.items); to.packages.push(...c.packages)
  }
  if (process.env.SITE) {
    const html = fs.readFileSync(path.join(T, '.output/public', slug === 'introduction' ? 'docs.html' : `docs/${slug}.html`), 'utf8').replace(/<[^>]+>/g, '\n').replace(/&amp;/g, '&')
    const body = html.split('\n'); base = read(body.filter((l) => /^(npx shadcn@|npm install )/.test(l)).join('\n'))
  }
  if (!base.items.length) base.items.push('liquid-glass'), (base.none = true)
  return { slug, base, pieces }
}

// ── A piece as a file ──
const HOOKS = 'useState useRef useEffect useMemo useCallback useId useLayoutEffect useTransition useActionState useOptimistic'.split(' ')
const IMPORT = /^import (?:type )?(?:[\w*{][^'"]*? from )?['"][^'"]+['"];?$/gm
/** Lines of a snippet that stand for themselves are put into a component: its JSX is returned, the rest goes before it. */
function asFile(code, extra = '') {
  if (/^export default/m.test(code)) return code
  const imports = code.match(IMPORT) ?? [], body = code.replace(IMPORT, '').replace(/^((?:const|let|use[A-Z]).*)\n(?=<)/gm, '$1\n\n').trim(), hooks = HOOKS.filter((h) => new RegExp(`\\b${h}[(<]`).test(body) && !imports.some((i) => i.includes(h)))
  const tops = [], before = [], jsx = []; let last = null
  for (const part of body.split(/\n\s*\n/)) {
    const bare = part.replace(/^\s*(\/\/.*\n?)+/, '').replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '')
    if (!bare.trim() && last) { last.push(part); continue }
    const to = /^(<|\{)/.test(bare) || (last === jsx && /^[ \t}<]/.test(part)) ? jsx : /^(export |async function|function|type|interface|declare )/.test(bare) || (last === tops && /^[ \t}]/.test(part)) ? tops : last === before || !/^[ \t}]/.test(part) ? before : last ?? before
    to.push(part); last = to
  }
  const view = jsx.join('\n\n').replace(/^\/\/.*$/gm, '').replace(/^(\/\*[\s\S]*?\*\/)$/gm, '{$1}')
  return `${imports.join('\n')}\n${hooks.length ? `import { ${hooks.join(', ')} } from 'react'\n` : ''}${extra}\n${tops.join('\n\n')}\n${before.length || jsx.length ? `export async function Snippet() {\n${before.join('\n\n')}\nreturn <>\n${view}\n</>\n}` : ''}\nexport {}\n`
}
const FLAGS = { target: 'es2023', lib: ['ES2023', 'DOM', 'DOM.Iterable'], module: 'esnext', types: ['vite/client'], skipLibCheck: true, moduleResolution: 'bundler', allowImportingTsExtensions: true, verbatimModuleSyntax: true, moduleDetection: 'force', noEmit: true, jsx: 'react-jsx', strict: true, noUnusedLocals: true, noUnusedParameters: true, erasableSyntaxOnly: true, noFallthroughCasesInSwitch: true, noUncheckedSideEffectImports: true }
const NEXT = { target: 'ES2017', lib: ['dom', 'dom.iterable', 'esnext'], allowJs: true, skipLibCheck: true, strict: true, noEmit: true, esModuleInterop: true, module: 'esnext', moduleResolution: 'bundler', resolveJsonModule: true, isolatedModules: true, jsx: 'react-jsx', types: ['node'] }

const slugs = only.length ? only : fs.readdirSync(`${P}/docs`).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort()
const pages = slugs.map(pageOf)
const S = path.join(W, 'src'); fs.mkdirSync(S)
for (const f of item('liquid-glass').files) { const to = path.join(S, f.target); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, f.content) }
const flags = (f) => fs.writeFileSync(path.join(W, 'tsconfig.json'), JSON.stringify({ compilerOptions: { ...f, paths: { '@/*': ['./src/*'] } }, include: ['src'] }))
flags(FLAGS)
for (const p of pages) {
  p.errors = []
  const files = (names) => new Set(names.flatMap((n) => item(n).files.map((f) => f.target)))
  const packages = (c) => new Set([...c.packages, ...c.items.flatMap((n) => item(n).dependencies.map((x) => x.replace(/(.)@.*$/, '$1')))])
  p.pieces.forEach((x, i) => {
    x.name = `${p.slug}.${x.example ? 'example' : 'page'}${i}.tsx`
    const all = { items: [...p.base.items, ...x.own.items], packages: [...p.base.packages, ...x.own.packages] }, has = files(all.items), pk = packages(all)
    for (const [, spec] of x.code.matchAll(/(?:from\s+|import\s+)'([^']+)'/g)) {
      if (spec.startsWith('@/')) { if (!['.tsx', '.ts', '/index.ts'].some((e) => has.has(spec.slice(2) + e))) p.errors.push([x, `no ${spec.replace('@/components/', '')}`]) }
      else if (!/^(\.|react($|\/)|react-dom)/.test(spec)) { const n = spec.split('/', spec[0] === '@' ? 2 : 1).join('/'); if (!pk.has(n)) p.errors.push([x, `package ${n} not named`]) }
    }
    // (Next.js: a whole file with a hook of React's in it.)
    if (/^export default/m.test(x.code) && !/^'use client'/.test(x.code) && /\buse[A-Z]\w*[(<]/.test(x.code)) p.errors.push([x, `a hook and no 'use client'`])
    fs.writeFileSync(path.join(S, x.name), asFile(x.code))
  })
  // An item is whole when what its files import from each other comes with it.
  for (const n of new Set([...p.base.items, ...p.pieces.flatMap((x) => x.own.items)])) {
    const has = files([n])
    for (const f of item(n).files) for (const [, spec] of f.content.matchAll(/(?:from\s+|import\s*\(\s*|import\s+)'(\.[^']+)'/g)) { const at = path.join(path.dirname(f.target), spec); if (!['', '.ts', '.tsx', '/index.ts'].some((e) => has.has(at + e))) p.errors.push([null, `${n}: ${f.target} imports ${spec}, which does not come along`]) }
  }
}
/** What tsc says, by page: the kit's own files count for every page whose items bring them. */
const tsc = () => {
  const o = cp.spawnSync(path.join(W, 'node_modules/.bin/tsc'), ['-p', W, '--pretty', 'false'], { cwd: W, encoding: 'utf8', maxBuffer: 1e9 }), by = new Map(), kitSays = []
  for (const l of (o.stdout + o.stderr).split('\n')) {
    const m = /^src\/(.+?)\((\d+),\d+\): error (TS\d+): (.*)$/.exec(l); if (!m) { if (/error/.test(l)) console.log('?', l.slice(0, 200)); continue }
    const e = { file: m[1], line: +m[2], code: m[3], text: m[4] }
    if (m[1].includes('/')) kitSays.push(e); else { const s = m[1].split('.')[0]; by.set(s, [...(by.get(s) ?? []), e]) }
  }
  for (const p of kitSays.length ? pages : []) { const has = new Set([...p.base.items, ...p.pieces.flatMap((x) => x.own.items)].flatMap((n) => item(n).files.map((f) => f.target))); by.set(p.slug, [...(by.get(p.slug) ?? []), ...kitSays.filter((e) => has.has(e.file))]) }
  return by
}
let found = tsc()
// A snippet speaks of things of the visitor's own (`archive`, `<Ellipsis />`): they are declared for it. A name of the kit's has to be imported by code on the page.
const again = pages.filter((p) => {
  let changed = false
  for (const x of p.pieces) {
    if (/^export default|^\/\/ Bad/m.test(x.code)) continue
    const names = [...new Set((found.get(p.slug) ?? []).filter((e) => e.file === x.name && /^TS(2304|2552|18004|2503)$/.test(e.code)).map((e) => /'(\w+)'/.exec(e.text)[1]))]
    if (/\bnavigation\.state/.test(x.code)) names.push('navigation') // (The browser has one too, and this is a router's.)
    if (!names.length) continue
    const extra = names.map((n) => {
      if (!kit.has(n)) return `declare const ${n}: any\ntype ${n} = any\n`
      for (const y of p.pieces) for (const i of y.code.match(IMPORT) ?? []) if (new RegExp(`[{,]\\s*(type )?${n}\\s*[,}]`).test(i)) { const type = new RegExp(`\\btype ${n}\\b`).test(i) ? 'type ' : ''; return `import { ${type}${n} } ${/from .*$/.exec(i)[0]}\n` }
      p.errors.push([x, `${n} is imported nowhere on the page`]); return ''
    }).join('')
    fs.writeFileSync(path.join(S, x.name), asFile(x.code, extra)); changed = true
  }
  return changed
})
if (again.length) found = tsc()
// The same files with a Next.js project's flags: what only those find.
flags(NEXT)
for (const [slug, list] of tsc()) { const had = found.get(slug) ?? []; found.set(slug, [...had, ...list.filter((e) => !had.some((x) => x.file === e.file && x.line === e.line && x.code === e.code)).map((e) => ({ ...e, text: `(Next.js) ${e.text}` }))]) }
let bad = 0
if ([...found.values()].flat().some((e) => /^TS1\d{3}$/.test(e.code) && e.code !== 'TS1294')) console.log('(A piece does not even parse: tsc looks at no types before that is mended.)')
console.log(`${'page'.padEnd(22)} installs${' '.repeat(22)} hero+usage  examples  kit`)
for (const p of pages) {
  for (const e of found.get(p.slug) ?? []) {
    const x = p.pieces.find((y) => y.name === e.file)
    // (What an import that is not there leaves behind, and what is `any` for want of the visitor's own type.)
    if (x && (/^TS(2307|7006|7031|7016)$/.test(e.code) || (e.code === 'TS2304' && p.errors.some(([y]) => y === x)))) { if (e.code !== 'TS2307' && /^export default/m.test(x.code) && !p.errors.some(([y]) => y === x)) p.errors.push([x, `${e.code} ${e.text}`]); continue }
    if (x && e.code === 'TS6198') continue // (A list of what there is to take.)
    if (x && e.code === 'TS6133' && !/^export default/m.test(x.code) && !new RegExp(`^import .*\\b${/'(\w+)'/.exec(e.text)?.[1]}\\b`, 'm').test(x.code)) continue
    p.errors.push([x, `${x ? '' : e.file + ' '}${e.code} ${e.text}`])
  }
  const of = (f) => p.errors.filter(([x]) => f(x)).length, n = [of((x) => x && !x.example), of((x) => x?.example), of((x) => !x)], say = (k, any) => (k ? `FAIL ${k}` : any ? 'PASS' : '-').padEnd(10)
  p.errors = p.errors.filter(([x]) => !x || !/^\/\/ Bad/.test(x.code)) // (Nobody copies what a page calls bad.)
  if (p.errors.length) bad++
  console.log(`${p.slug.padEnd(22)} ${(p.base.none ? '(names none: the whole kit)' : [...p.base.items, ...p.base.packages.map((x) => x.replace('@hugeicons/', 'hi/'))].join(' ')).slice(0, 29).padEnd(30)} ${say(n[0], p.pieces.some((x) => !x.example))}  ${say(n[1], p.pieces.some((x) => x.example))}${say(n[2], true)}${p.errors.length ? 'FAIL' : 'PASS'}`)
  if (process.env.LIST) for (const [x, e] of p.errors) console.log(`    ${x?.name.split('.')[1] ?? 'kit'}: ${e.slice(0, 260)}`)
}
console.log(`${tree}: ${pages.length - bad} pages PASS, ${bad} FAIL, ${pages.reduce((n, p) => n + p.pieces.length, 0)} pieces of code, ${Math.round((Date.now() - t0) / 1000)} s`)
process.exitCode = bad ? 1 : 0
