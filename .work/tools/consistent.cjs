// node consistent.cjs <main|tree> [file-part …]   The rulebook (.work/STYLE.md), as far as a machine can read it. `// kit-ok: why` on the line or up to two above lets one pass.
const fs = require('fs'), path = require('path'), cp = require('child_process'), L = require('./lib.cjs')
const [t, ...asked] = process.argv.slice(2), root = L.tree(t), K = path.join(root, 'src/components/liquid-glass'), D = path.join(root, 'src/docs/demos')
const old = new Set(cp.execSync('git ls-tree -r --name-only 581f1af src/components/liquid-glass src/docs/demos', { cwd: root }).toString().trim().split('\n').map((x) => path.basename(x)))
const SHARED = new Set(['glass-parts.tsx', 'glass-soft-button.tsx', 'glass-panel.tsx'])
const RULES = [
  [/<button\b/, 'a raw <button>: GlassSoftButton, GlassButton, or softButton() classes with a reason'],
  [/hover:bg-current\/(?!10\b|15\b)\d+/, 'a hover grey that is not 10 or 15'],
  [/(?<!hover:|\[)\bbg-current\/(?!5\b|8\b|10\b|15\b)\d+/, 'a fill that is not 5, 8 (an icon\'s disc), 10 or 15 of current'],
  [/hover:bg-(black|white|neutral-\d+)\b/, 'a hover grey of its own: current/10 or /15'],
  [/<GlassPanel\b[^>]*\boverflow-(x-|y-)?(auto|scroll)\b/, 'a panel that scrolls: its glass goes with it. A box in it scrolls'],
  [/\bPANEL\b(?!_)/, 'the white PANEL: GlassPanel'],
  [/\bbg-white(?![\/\w])(?!.*size-)/, 'plain white'],
  [/\bduration-(?!picker\b|150\b|200\b|0\b|\[250ms\]|\[600ms\])[\w\[]+/, 'a duration that is not 150, 200, 250 or 600'],
  [/cubic-bezier\((?!0?\.2, ?0?\.8, ?0?\.2, ?1\)|0?\.23, ?1, ?0?\.32, ?1\))/, 'a curve that is not the kit\'s'],
  [/\brounded-(sm|md|lg|xl)\b/, 'a corner that is not in the rulebook'],
  [/\bopacity-(?!0\b|40\b|50\b|60\b|70\b|100\b)\d+/, 'an opacity that is not 0, 40, 50 (a shortcut), 60 (an icon, a placeholder), 70 or 100'],
  [/active:scale-(?!\[0\.97\])/, 'a press that is not 0.97'],
  [/name="close"(?=[^>]*strokeWidth)(?![^>]*size-2\.5)/, 'a cross with a pen of its own: the glyph\'s, 2 (Toast\'s 10 px one on its disc has 2.75)'],
  [/^(?!.*viewBox=).*transition-\[rotate[\],](?!.*duration-200 ease-\[cubic-bezier\(0\.2,0\.8,0\.2,1\)\])/, 'something that turns with a time of its own: TURNS, 200 ms on the kit\'s curve'],
  [/(has-checked|has-\[:checked\]|data-\[selected\]|aria-selected):bg-\[#/, 'a chosen row in a colour: current/10'],
  [/name="search"[^>]*\bsize-3(\.5)?\b/, 'a search glass that is not 16 px'],
  [/`(?=[^`]*\$\{className\})[^`]*(?<![\w:\]-])(relative|inline-(flex|grid|block))(?![\w-])/, 'a place or a display that wins over the one in `className`: `[:where(&)]:relative`, `[:where(&)]:inline-flex`'],
  [/\bbg-(blue-600|\[#007AFF\]) text-white/i, 'the meant button: #0088ff / #0091ff'],
]
// Also where a `kit-ok` says that the box is a page: that lets its white pass, not its corners.
const ALWAYS = [[/^(?=.*\bbg-white\b)(?=.*dark:bg-\[#1c1d20\])(?!.*rounded-\[20px\]).*\bborder\b/, 'a box that stands for a page: 20 px corners']]
const GLYPHS = [...fs.readFileSync(path.join(K, 'glass-parts.tsx'), 'utf8').matchAll(/^\s+'?[\w-]+'?: '([mM][^']{8,})',$/gm)].map((m) => m[1])
let bad = 0; const per = {}
const files = [...fs.readdirSync(K).filter((f) => f.endsWith('.tsx')).map((f) => path.join(K, f)), ...fs.readdirSync(K + '/controls').filter((f) => f.endsWith('.tsx')).map((f) => path.join(K, 'controls', f)), ...fs.readdirSync(D).map((f) => path.join(D, f))]
for (const f of files) {
  // (In every file, the shared ones too: Tailwind finds only names that are written out, and says nothing of the rest.)
  fs.readFileSync(f, 'utf8').split('\n').forEach((l, i) => { if (/(\]|\b(?:sm|md|lg|xl|dark|hover|rtl|ltr|print|motion-reduce)):\$\{(?!\w+\.)/.test(l) && !/^\s*(\/\/|\*)/.test(l)) { bad++; per[path.basename(f)] = (per[path.basename(f)] ?? 0) + 1; console.log(`${path.relative(root, f)}:${i + 1}  a class put together from parts: write each whole`) } })
  const b = path.basename(f); if (old.has(b) || SHARED.has(b) || (asked.length && !asked.some((a) => b.includes(a)))) continue
  const lines = fs.readFileSync(f, 'utf8').split('\n'); let block = false
  lines.forEach((l, i) => {
    if (/^\s*\/\*/.test(l) || /^\s*\{\/\*/.test(l)) block = true
    const comment = block || /^\s*(\/\/|\*)/.test(l); if (/\*\//.test(l)) block = false
    if (!comment) for (const [r, why] of ALWAYS) if (r.test(l)) { bad++; per[b] = (per[b] ?? 0) + 1; if (asked.length) console.log(`${path.relative(root, f)}:${i + 1}  ${why}`) }
    if (comment || [l, lines[i - 1] ?? '', lines[i - 2] ?? ''].some((x) => /kit-ok: \S+/.test(x))) return
    for (const [r, why] of RULES) if (r.test(l)) { bad++; per[b] = (per[b] ?? 0) + 1; if (asked.length) console.log(`${path.relative(root, f)}:${i + 1}  ${why}  ·  ${l.match(r)[0]}`) }
    if (GLYPHS.some((g) => l.includes(g))) { bad++; per[b] = (per[b] ?? 0) + 1; if (asked.length) console.log(`${path.relative(root, f)}:${i + 1}  a glyph the kit has: Glyph`) }
  })
}
if (!asked.length) for (const [b, n] of Object.entries(per).sort((a, b) => b[1] - a[1])) console.log(String(n).padStart(4), b)
console.log(bad ? `${bad} TO DO` : 'CONSISTENT'); process.exitCode = bad ? 1 : 0
