// (For install.sh.) node install-check.cjs <tree dir> <registry dir> <project> <item …>: the files and versions the CLI left, and the page that is built.
const fs = require('fs'), path = require('path')
const [, , T, R, P, ...items] = process.argv, HEADER = '/* eslint-disable */\n// @ts-nocheck\n', wrong = [], seen = new Map()
const src = fs.existsSync(path.join(P, 'src')) ? path.join(P, 'src') : P, pkg = JSON.parse(fs.readFileSync(path.join(P, 'package.json'), 'utf8'))
for (const n of items) {
  const item = JSON.parse(fs.readFileSync(path.join(R, `${n}.json`), 'utf8'))
  for (const f of item.files) seen.set(f.path.replace(/^src\//, ''), path.join(T, f.path))
  for (const d of item.dependencies) { const name = d.replace(/(.)@.*$/, '$1'), want = JSON.parse(fs.readFileSync(path.join(T, 'package.json'), 'utf8')).dependencies[name], has = pkg.dependencies[name]; if (/^\d/.test(want ?? '') && !(has === want || has === `<=${want}`)) wrong.push(`${name} is written down as ${has}, not ${want}`) }
}
for (const [to, own] of seen) { const at = path.join(src, to); if (!fs.existsSync(at)) wrong.push(`${to} is not there`); else if (fs.readFileSync(at, 'utf8') !== (to.endsWith('LICENSE') ? '' : HEADER) + fs.readFileSync(own, 'utf8')) wrong.push(`${to} is not ours`) }
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
for (const f of walk(path.join(src, 'components/liquid-glass'))) if (!seen.has(path.relative(src, f))) wrong.push(`${path.relative(src, f)} is no file of the item`)

// The demos all of whose files are there, on a page: the first of each component.
const isThere = (s) => (s.startsWith('@/') ? ['.tsx', '.ts'].some((e) => seen.has(s.slice(2) + e)) : /^(react|@hugeicons\/|@ui-sdk\/)/.test(s))
const demos = path.join(T, 'src/docs/demos'), to = path.join(src, 'demos'); fs.mkdirSync(to, { recursive: true }); const list = []
for (const f of fs.readdirSync(demos).filter((f) => /-basic\.tsx$|^glass-button-|^(checkbox|switch|progress|radio-group|range-slider)\.tsx$/.test(f))) {
  const code = fs.readFileSync(path.join(demos, f), 'utf8'), specs = [...code.matchAll(/from '([^']+)'/g)].map((m) => m[1])
  if (!specs.every(isThere)) continue
  fs.writeFileSync(path.join(to, f), `'use client'\n${code}`); list.push(f.replace('.tsx', ''))
}
// (What today is, is only known as somebody asks: Next.js wants a boundary around these three, as their pages say.)
const late = /date-picker|date-range-picker|date-reel|month-picker/
const page = `${list.map((d, i) => `import D${i} from '@/demos/${d}'`).join('\n')}${list.some((d) => late.test(d)) ? `\nimport { Suspense } from 'react'` : ''}\nexport default function Page() {\n  return <main className="flex flex-col gap-8 p-8">\n${list.map((d, i) => `    <section data-demo="${d}">${late.test(d) ? `<Suspense>` : ''}<D${i} />${late.test(d) ? '</Suspense>' : ''}</section>`).join('\n')}\n  </main>\n}\n`
fs.writeFileSync(path.join(src, pkg.dependencies.next ? 'app/page.tsx' : 'App.tsx'), page)

// Next.js with the whole kit: every example, as its page shows it, on pages of the SERVER's (install-open.cjs opens them); and on one more every part that takes `asChild`, on elements a server component wrote.
const onServer = async () => {
  const { shownDemo } = await import(path.join(T, 'scripts/shown.ts')), at = path.join(src, 'examples'); fs.mkdirSync(at, { recursive: true })
  const all = fs.readdirSync(demos).map((f) => f.replace('.tsx', '')).filter((id) => [...shownDemo(id).matchAll(/from '([^']+)'/g)].every((m) => isThere(m[1]))), put = (n, code) => { fs.mkdirSync(path.join(src, 'app/t', n), { recursive: true }); fs.writeFileSync(path.join(src, 'app/t', n, 'page.tsx'), code) }
  for (const id of all) fs.writeFileSync(path.join(at, `${id}.tsx`), `${shownDemo(id)}\n`)
  // (The clock is read as these are drawn: their pages say `<Suspense>`.)
  const late = /date-picker|date-range-picker|date-reel|number-ticker-until|month-picker|time-zone-picker-meeting/
  for (let i = 0, n = 0; i < all.length; i += 12, n++) { const ids = all.slice(i, i + 12); put(String(n).padStart(2, '0'), `import { Suspense } from 'react'\n${ids.map((d, k) => `import D${k} from '@/examples/${d}'`).join('\n')}\nexport default function Page() {\n  return <main>\n${ids.map((d, k) => `    <section data-demo="${d}">${late.test(d) ? `<Suspense><D${k} /></Suspense>` : `<D${k} />`}</section>`).join('\n')}\n  </main>\n}\n`) }
  const own = fs.readFileSync(path.join(__dirname, 'aschild-page.tsx'), 'utf8'); put('aschild', own)
  for (const [to, file] of seen) if (/\bonlyChild(<[^(]*>)?\(/.test(fs.readFileSync(file, 'utf8')) && !/glass-parts/.test(to) && !own.includes(`'@/${to.replace('.tsx', '')}'`)) wrong.push(`${to} takes asChild and is not on tools/aschild-page.tsx`)
  return all.length
}
;(async () => {
  const examples = process.env.PAGES ? await onServer() : 0
  console.log(`${seen.size} files, ${list.length} demos${examples ? `, ${examples} examples on server pages` : ''}`)
  if (wrong.length) { console.log(wrong.join('\n')); console.log(`${wrong.length} wrong: ${wrong[0]}`); process.exit(1) }
})().catch((e) => { console.log(`the examples: ${e.message}`); process.exit(1) })
