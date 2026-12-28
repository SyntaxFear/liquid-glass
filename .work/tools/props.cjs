// node props.cjs [main|tree] [slug …]   The props tables against the code, for every page: each documented name exists on the component it is said of,
// its default is the one the code has, its choices are the ones the type has, and nothing the kit adds itself is left out of the table.
// A line that is right although it reads differently is in props-known.txt beside this file.
const ts = require('/home/user/liquid-glass/.work/deps/lint/node_modules/typescript'), fs = require('fs'), path = require('path'), L = require('./lib.cjs')
const [t = 'main', ...only] = process.argv.slice(2), root = L.tree(t), KIT = path.join(root, 'src/components/liquid-glass') + '/'
const KNOWN = fs.existsSync(__dirname + '/props-known.txt') ? fs.readFileSync(__dirname + '/props-known.txt', 'utf8').split('\n') : []
const files = fs.readdirSync(KIT, { recursive: true }).filter((f) => /\.tsx?$/.test(f) && f !== 'index.ts').map((f) => KIT + f)
const conf = ts.parseJsonConfigFileContent(ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile).config, ts.sys, root)
const program = ts.createProgram(files, { ...conf.options, noEmit: true }), ck = program.getTypeChecker(), real = (f) => fs.realpathSync(f)
const kit = real(KIT), comps = {}
for (const sf of program.getSourceFiles()) { if (!real(sf.fileName).startsWith(kit)) continue; const mod = ck.getSymbolAtLocation(sf); if (!mod) continue
  for (let e of ck.getExportsOfModule(mod)) { const name = e.name; if (e.flags & ts.SymbolFlags.Alias) e = ck.getAliasedSymbol(e); const d = e.valueDeclaration; if (!d) continue
    const ty = ck.getTypeOfSymbolAtLocation(e, d), sig = ty.getCallSignatures()[0]; if (!sig || !/^[A-Z]/.test(name)) continue
    const p0 = sig.parameters[0], defs = {}
    let fn = ts.isFunctionDeclaration(d) ? d : null; if (ts.isVariableDeclaration(d) && d.initializer) { const seek = (n) => { if (!fn && (ts.isArrowFunction(n) || ts.isFunctionExpression(n))) fn = n; else ts.forEachChild(n, seek) }; seek(d.initializer) }
    const pat = fn?.parameters[0]?.name; if (pat && ts.isObjectBindingPattern(pat)) for (const el of pat.elements) if (el.initializer) defs[(el.propertyName ?? el.name).getText()] = el.initializer.getText()
    comps[name] ??= { name, file: path.relative(kit, real(d.getSourceFile().fileName)), defs, props: p0 ? ck.getTypeOfSymbolAtLocation(p0, d) : null } } }
// (Objects a prop takes: `GlassTourStep title`, or `column width` for the type that ends in Column.)
const types = {}; for (const sf of program.getSourceFiles()) { if (!real(sf.fileName).startsWith(kit)) continue; const mod = ck.getSymbolAtLocation(sf); if (mod) for (const e of ck.getExportsOfModule(mod)) if (e.flags & (ts.SymbolFlags.TypeAlias | ts.SymbolFlags.Interface)) { const props = ck.getDeclaredTypeOfSymbol(e); types[e.name] = { name: e.name, file: path.relative(kit, real(e.declarations[0].getSourceFile().fileName)), defs: {}, props } } }
const text = Object.fromEntries(files.map((f) => [path.relative(kit, real(f)), fs.readFileSync(f, 'utf8')])), esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// (A default the code takes further in: `name = X`, `name ?? X`, in this file or one it imports.)
const deep = (file, name, d) => { const near = [file, ...[...text[file].matchAll(/from '\.\/([\w/-]+)'/g)].flatMap(([, x]) => [x + '.tsx', x + '.ts'].filter((y) => text[y]))]; return near.some((f) => new RegExp(`\\b${esc(name)}\\b\\)?(\\s*=\\s*|\\s*\\?\\?\\s*|: )["'\`]?${esc(d)}\\b`).test(text[f])) }
const HOUSE = { tempo: 'default', surface: 'hybrid', material: 'clear', pull: 'true', shake: 'true', loop: 'true', size: 'md' }
const prop = (c, n) => { if (!c.props) return; const seen = []; for (const ty of c.props.isUnion() ? c.props.types : [c.props]) { const s = ck.getPropertyOfType(ty, n); if (s) seen.push(s) } return seen[0] && { s: seen[0], types: seen.map((s) => ck.getTypeOfSymbol(s)) } }
const all = (c) => [...new Map((c.props ? (c.props.isUnion() ? c.props.types : [c.props]) : []).flatMap((x) => ck.getPropertiesOfType(x)).map((s) => [s.name, s])).values()]
const lits = (types) => { const o = new Set(), go = (x) => { if (x.isUnion()) x.types.forEach(go); else if (x.isStringLiteral()) o.add(`'${x.value}'`); else if (x.isNumberLiteral()) o.add(String(x.value)); else if (x.flags & ts.TypeFlags.BooleanLiteral) o.add('boolean'); else if (x.flags & (ts.TypeFlags.Undefined)); else o.add(x.flags & ts.TypeFlags.Null ? 'null' : x.flags & ts.TypeFlags.String ? 'string' : x.flags & ts.TypeFlags.Number ? 'number' : '*') }; types.forEach(go); return o }
const cp = require('child_process'), read = cp.spawnSync('node', ['--experimental-strip-types', '--no-warnings', '-e', `import(${JSON.stringify(path.join(root, 'src/docs/content.ts'))}).then(m => process.stdout.write(JSON.stringify([m.PAGES, m.REGISTRY])))`], { encoding: 'utf8', maxBuffer: 1e9 })
const [PAGES, REG] = JSON.parse(read.stdout); let n = 0; const out = []
const no = (slug, m) => { const l = `${slug}: ${m}`; if (!KNOWN.includes(l)) out.push(l) }
for (const page of PAGES.filter((p) => p.group === 'components' && (!only.length || only.includes(p.slug)))) {
  const rows = page.blocks.filter((b) => b.type === 'props').flatMap((b) => b.rows), main = comps[page.name]
  if (!main) { no(page.slug, `no component ${page.name}`); continue }
  const mine = Object.values(comps).filter((c) => c.file === main.file), told = new Map()
  const find = (w, before) => comps[w] ?? mine.find((c) => c.name.endsWith(w) && c.name !== page.name) ?? (before && comps[before.name.replace(/[A-Z][a-z]+$/, w)])
  for (const r of rows) { if (/^use[A-Z]/.test(r.name)) continue // (What a hook takes.)
    let on = [], names = [], last
    for (const part of r.name.split(/ \/ |, /)) { const ws = part.trim().split(/\s+/); const kind = ws.length > 1 && /^[a-z]+$/.test(ws[0]) && Object.values(types).find((x) => x.file === main.file && x.name.toLowerCase().endsWith(ws[0])); if (kind) { on = [kind]; ws.shift() } else if (ws.length > 1 && types[ws[0]] && !comps[ws[0]]) { on = [types[ws[0]]]; ws.shift() } else if (/^[A-Z]/.test(ws[0])) { const c = find(ws[0], last); if (!c) no(page.slug, `\`${r.name}\`: no component ${ws[0]}`); else { on.push(c); last = c } ws.shift() } names.push(...ws) }
    if (!on.length) on = [main]
    const D = (r.default ?? '').split(' / ')
    names.forEach((name, i) => { for (const c of on) { n++; if (/[….[*{]/.test(name)) { const s = told.get(c.name) ?? new Set(); s.add('…'); told.set(c.name, s); continue } const s = told.get(c.name) ?? new Set(); s.add(name); told.set(c.name, s)
        const p = prop(c, name); if (!p) { no(page.slug, `\`${r.name}\`: ${c.name} has no \`${name}\``); continue }
        const dd = (names.length > 1 && D.length === names.length ? D[i] : names.length > 1 ? '' : r.default ?? '').trim(), cd = c.defs[name]
        const norm = (x) => x.replace(/["'`]/g, '').replace(/^\[|\]$/g, '').trim()
        if (dd && cd && norm(dd) !== norm(cd)) no(page.slug, `\`${name}\` of ${c.name}: default ${dd}, the code has ${cd.slice(0, 80)}`)
        if (dd && !cd && HOUSE[name] !== norm(dd) && !deep(c.file, name, norm(dd)) && !/^(undefined|false|none|—)$/.test(norm(dd))) no(page.slug, `\`${name}\` of ${c.name}: default ${dd}, the code names none`)
        if (!dd && cd && names.length === 1 && !/^(''|null|undefined|\{\}|\[\])$/.test(cd)) no(page.slug, `\`${name}\` of ${c.name}: no default told, the code has ${cd.slice(0, 80)}`)
        const has = lits(p.types); const T = names.length > 1 && r.type.split(' / ').length === names.length ? r.type.split(' / ')[i] : r.type
        if (/^[\s'\w|.-]+$/.test(T) && !has.has('*')) { const doc = new Set(T.split('|').map((x) => x.trim()).map((x) => (x === 'true' || x === 'false' ? 'boolean' : x))); const a = [...doc].filter((x) => !has.has(x)), b = [...has].filter((x) => !doc.has(x)); if (!/[A-Z]{2}|\b(as|props|Props)\b|^[A-Z]/.test(T) && (a.length || b.length)) no(page.slug, `\`${name}\` of ${c.name}: type ${T}; ${a.length ? `not in the code: ${a.join(', ')}` : ''} ${b.length ? `not in the docs: ${b.join(', ')}` : ''}`) } } }) }
  for (const c of mine) { const s = told.get(c.name) ?? new Set(); if (c !== main && !page.blocks.some((b) => JSON.stringify(b).includes(c.name))) continue
    const miss = all(c).filter((p) => !s.has(p.name) && !(s.has('…')) && !/^(children|className|style|ref|key|id|aria-.*|data-.*)$/.test(p.name) && p.declarations?.some((d) => real(d.getSourceFile().fileName).startsWith(kit) && ts.isPropertySignature(d)))
    const said = JSON.stringify(page.blocks); const m2 = miss.filter((p) => !said.includes('`' + p.name)); if (m2.length) no(page.slug, `${c.name}: not in the docs: ${m2.map((p) => p.name).join(', ')}`) }
}
out.forEach((l) => console.log('FAIL', l)); console.log(out.length ? `${out.length} FAILED of ${n}` : `ALL PASS ${n}`); process.exitCode = out.length ? 1 : 0
