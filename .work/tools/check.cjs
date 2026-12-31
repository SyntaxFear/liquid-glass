// node check.cjs <main|tree> <slug …|all>   The rules a machine can read, for the components that were added, and their props tables; then the types of the whole tree.
const fs = require('fs'), path = require('path'), cp = require('child_process'), L = require('./lib.cjs'), SPEC = require('../spec.cjs'), { card } = require('./join.cjs')
const [t, ...asked] = process.argv.slice(2), slugs = asked[0] === 'all' ? SPEC.map((x) => x.slug) : asked, root = L.tree(t), NEW = path.join(root, '.work/new'), K = path.join(root, 'src/components/liquid-glass'), D = path.join(root, 'src/docs/demos'); let bad = 0
// (Those of the second hundred say it themselves, in their handoffs: .work/new/<slug>.md.)
const cards = {}; if (fs.existsSync(NEW)) for (const f of fs.readdirSync(NEW)) if (f.endsWith('.md')) { const c = card(f.slice(0, -3), NEW); cards[c.slug] = c; if (!SPEC.some((x) => x.slug === c.slug)) SPEC.push(c); if (asked[0] === 'all') slugs.push(c.slug) }
const no = (w, m) => { bad++; console.log('FAIL', w, m) }
const changed = cp.execSync('git status --short -uall && git diff --name-only $(git merge-base HEAD origin/consistency) HEAD', { cwd: root, maxBuffer: 1e8 }).toString()
for (const slug of slugs) {
  const s = SPEC.find((x) => x.slug === slug); if (!s) { console.log(slug, 'is not one of the 93: only the types are checked'); continue }
  const f = path.join(K, s.file); if (!fs.existsSync(f)) { no(slug, `no ${s.file}`); continue }
  const c = fs.readFileSync(f, 'utf8'), W = s.file
  if (!c.startsWith("'use client'")) no(W, "'use client' first")
  if (!/COPY VERBATIM/.test(c.slice(0, 5000))) no(W, 'the header comment ends in COPY VERBATIM. MIT, see LICENSE.')
  if (!new RegExp(`export (default )?function ${s.name}\\b|export const ${s.name}\\b`).test(c)) no(W, `exports ${s.name}`)
  if (!new RegExp(`export default ${s.name}\\b|export default function ${s.name}\\b`).test(c)) no(W, `export default ${s.name}`)
  for (const [, x] of c.matchAll(/(?:from\s+|import\s*\(\s*|import\s+)'([^']+)'/g)) if (!x.startsWith('./') && !x.startsWith('../') && !/^(react|react-dom|react\/.*|@ui-sdk\/(react|core)(\/.*)?)$/.test(x)) no(W, `imports ${x}`)
  const code = c.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  if (/requestAnimationFrame/.test(code) && !/raf-ok/.test(c)) no(W, 'requestAnimationFrame: use getGlassEngine().drive (or write "raf-ok: why" in a comment)')
  if (/(linear|radial|conic)-gradient/.test(code) && !/gradient-ok/.test(c)) no(W, 'a gradient (masks may: write "gradient-ok: why")')
  if (/\bany\b(?=[\s,;>)\]])/.test(code.replace(/'[^']*'|"[^"]*"|`[^`]*`/g, ''))) no(W, '`any`')
  if (/console\.(log|warn)|debugger|TODO|FIXME/.test(c)) no(W, 'left-overs')
  if (/dangerouslySetInnerHTML/.test(code) && !/html-ok/.test(c)) no(W, 'dangerouslySetInnerHTML (write "html-ok: why it is safe")')
  if (/animate-(spin|pulse|bounce|ping)/.test(code) && !/motion-safe:animate/.test(code)) no(W, 'animation without motion-safe:')
  if (/focus:(ring|outline)/.test(code)) no(W, 'focus: → focus-visible:')
  const demos = fs.readdirSync(D).filter((x) => x.startsWith(s.file.replace('.tsx', '-')) && (/^(r|main)$/.test(t) || process.env.CHECKER || changed.includes(x)) && !SPEC.some((o) => o.file.length > s.file.length && o.file.startsWith(s.file.replace('.tsx', '-')) && x.startsWith(o.file.replace('.tsx', '-')))); if (!demos.length) no(slug, `no demo named ${s.file.replace('.tsx', '-basic.tsx')}`)
  for (const x of demos) { const d = fs.readFileSync(path.join(D, x), 'utf8'); if (!/export default function Demo/.test(d)) no(x, 'export default function Demo()'); if (/gradient\(/.test(d) && !/gradient-ok/.test(d)) no(x, 'a gradient in a demo'); if (/from '\.\.?\//.test(d)) no(x, "imports from '@/components/liquid-glass/…'"); for (const [, i] of d.matchAll(/from '([^']+)'/g)) if (!/^(react|react-dom|@\/components\/liquid-glass.*|@ui-sdk\/react\/.*|@hugeicons\/(react|core-free-icons))$/.test(i)) no(x, `imports ${i}`) }
  const all = fs.readFileSync(path.join(root, 'src/docs/content.ts'), 'utf8'), at = all.indexOf(`\n    slug: '${slug}',`), p = at < 0 ? cards[slug]?.page ?? (no(slug, 'no page in content.ts'), '') : all.slice(at, all.indexOf("\n  {\n    slug: '", at + 1))
  if (p) {
    // The props table says what the file has: every documented name is in the source.
    for (const [, n] of p.matchAll(/\{ name: '([^']+)'/g)) { const w = n.split(' ').pop().replace(/[^\w-]/g, ''); if (w && !c.includes(w) && n.indexOf('…') < 0) no(`docs of ${slug}`, `documents \`${n}\`, which ${s.file} does not mention`) } }
}
const tsc = cp.spawnSync('npx', ['tsc', '--noEmit'], { cwd: root, encoding: 'utf8' }).stdout.split('\n').filter((l) => /error TS/.test(l) && !/dialog-lab|Property 'from'|^\.lab/.test(l)); tsc.slice(0, 20).forEach((l) => no('types', l.slice(0, 260)))
console.log(bad ? `${bad} FAILED` : 'CHECK PASS'); process.exitCode = bad ? 1 : 0
