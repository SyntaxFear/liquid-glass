// every code block of the docs' Markdown, the skill's reference and the prompts, type-checked
const ts = require('/home/user/liquid-glass/.work/deps/lint/node_modules/typescript'), fs = require('fs'), path = require('path')
const root = '/home/user/liquid-glass', out = root + '/.lab/r23-8'
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true })
const all = [], where = {}
for (const [kind, dir] of [['docs', '.output/public/docs'], ['skill', 'skills/liquid-glass/references/components'], ['prompt', '.output/public/prompts']]) for (const f of fs.readdirSync(path.join(root, dir)).filter((x) => x.endsWith('.md'))) {
  const s = fs.readFileSync(path.join(root, dir, f), 'utf8'); let n = 0
  const at = s.indexOf('## API reference')
  for (const m of s.matchAll(/^ *```(?:tsx|ts|jsx)[^\n]*\n([\s\S]*?)```/gm)) { let code = m[1]; const pad = Math.min(...code.split('\n').filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length)); if (pad) code = code.split('\n').map((l) => l.slice(pad)).join('\n'); if (kind === 'docs' && /export default function/.test(code)) { n++; continue }
    // several imports, then bare JSX: wrap
    const imports = [...code.matchAll(/^import[\s\S]*?from '[^']+'\n?/gm)].map((x) => x[0]).join('\n'); let body = code.replace(/^import[\s\S]*?from '[^']+'\n?/gm, '').replace(/^'use client'\s*/, '')
    const name = `${kind}-${f.slice(0, -3)}-${n++}.tsx`; where[name] = body
    let src = imports + '\n', k = 0
    // a chunk begins at a line without indentation; JSX chunks become expressions
    const lines = body.split('\n'); let mode = null, buf = []
    const flush = () => { if (buf.length) src += mode === 'jsx' ? `export const _x${k++} = <>\n${buf.join('\n')}\n</>\n` : buf.join('\n') + '\n'; buf = [] }
    let depth = false
    for (const l of lines) { const top = /^\S/.test(l) && !depth; if (top) { const m = /^</.test(l) ? 'jsx' : 'code'; if (m !== mode && !(mode === 'jsx' && /^(\/>|>|\)|\}|[A-Z])/.test(l))) { flush(); mode = m } } buf.push(l) }
    flush(); if (!/export /.test(src)) src += 'export {}\n'
    fs.writeFileSync(path.join(out, name), src); all.push(path.join(out, name)) }
}
const conf = ts.parseJsonConfigFileContent(ts.readConfigFile(root + '/tsconfig.json', ts.sys.readFile).config, ts.sys, root)
const p = ts.createProgram([...all, root + '/src/docs/virtual.d.ts'], { ...conf.options, noEmit: true, noUnusedLocals: false, noUnusedParameters: false })
const seen = {}; console.log(all.length, 'blocks')
for (const f of all) { const sf = p.getSourceFile(f), d = [...p.getSyntacticDiagnostics(sf), ...p.getSemanticDiagnostics(sf)]; for (const e of d) { if ((e.code === 2304 || e.code === 2552) && /'(Glass|use|create|toast|type|[A-Z])/.test(String(e.messageText))) console.log('NAME', path.basename(f), String(e.messageText)); if ([2304, 2552, 7006, 7031, 2307, 18004, 7005, 7034, 2582, 2503].includes(e.code)) continue; const l = sf.getLineAndCharacterOfPosition(e.start); const t = ts.flattenDiagnosticMessageText(e.messageText, ' ').slice(0, 260), key = path.basename(f).replace(/^\w+-/, '') + e.code + t; if (seen[key]) continue; seen[key] = 1; console.log(path.basename(f), 'TS' + e.code, t, '|', sf.text.split('\n')[l.line].trim().slice(0, 110)) } }
// imports that do not exist
for (const f of all) for (const e of p.getSemanticDiagnostics(p.getSourceFile(f))) if (e.code === 2307) console.log('IMPORT', path.basename(f), ts.flattenDiagnosticMessageText(e.messageText, ' ').slice(0, 120))
fs.rmSync(out, { recursive: true, force: true })
