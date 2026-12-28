// node join.cjs <slug …>   Puts new components into the shared files from their handoffs (.work/new/<slug>.md, see NEW.md section 6): content.ts (page, registry item, the open release), kinds.ts, prompts.ts, find.ts, index.ts, README, AGENTS.md, the skill. DATE=2026-12-28 VERSION=4.31.0 TITLE="…" say the release; one that is there is added to. Twice does nothing twice.
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..'), at = (f) => path.join(root, f), read = (f) => fs.readFileSync(at(f), 'utf8'), write = (f, s) => fs.writeFileSync(at(f), s)
const card = exports.card = (slug, dir = at('.work/new')) => {
  const s = fs.readFileSync(path.join(dir, slug + '.md'), 'utf8'), head = s.match(/^---\n([\s\S]*?)\n---\n/); if (!head) throw new Error(slug + ': no head')
  const o = Object.fromEntries(head[1].split('\n').filter(Boolean).map((l) => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()] }))
  for (const part of s.slice(head[0].length).split(/^## /m).slice(1)) { const i = part.indexOf('\n'), body = part.slice(i + 1).trim(), code = body.match(/^```\w*\n([\s\S]*?)\n```/); o[part.slice(0, i).trim()] = code ? code[1].trim() : body }
  return o
}
// (A line inside a template text is left as it stands: its spaces are part of the code that is shown.)
const outside = (s) => { let on = false; return s.split('\n').map((l) => { const was = on; if ((l.replace(/\\./g, '').match(/`/g)?.length ?? 0) % 2) on = !on; return [l, !was] }) }
const pad = (s, n) => outside(s).map(([l, free]) => (l && free ? ' '.repeat(n) + l : l)).join('\n'), flat = (s) => { const L = outside(s), k = L.length > 1 ? Math.min(...L.slice(1).filter(([l, free]) => free && l.trim()).map(([l]) => l.match(/^ */)[0].length)) : 0; return L.map(([l, free], i) => (!i ? l.trim() : free ? l.slice(k) : l)).join('\n') }
const comma = (s) => s.trim().replace(/,?$/, ',')
/** Where the object that holds `needle` ends: its closing line at this depth. */
const after = (s, needle, close) => { const i = s.indexOf(needle); if (i < 0) throw new Error('not found: ' + needle); const line = s.lastIndexOf('\n', i) + 1; if (s.slice(line, s.indexOf('\n', i)).trimEnd().endsWith('},') && s.slice(line).startsWith('  { ')) return s.indexOf('\n', i) + 1; const e = s.indexOf(close, i); if (e < 0) throw new Error('no end: ' + needle); return e + close.length }
if (require.main === module) for (const slug of process.argv.slice(2)) {
  const c = card(slug); for (const k of ['title', 'name', 'file', 'kind', 'after', 'page', 'item', 'change', 'task', 'also', 'skill', 'imports', 'agents', 'index']) if (!c[k]) throw new Error(`${slug}: no ${k}`)
  let s = read('src/docs/content.ts')
  // (There already: its page and its item are taken out first, and put in as the handoff has them now.)
  const out = (x, needle) => { const i = x.indexOf(needle); if (i < 0) return x; const from = x.lastIndexOf('\n  {\n', i) + 1, to = x.indexOf('\n  },\n', i) + 6; return x.slice(0, from) + x.slice(to) }
  c.page = c.page.replace(/(\{ name: '[^\n]*?), required: true(?=[, ])/g, '$1') // (The table has no such column.)
  if ((c.page.match(/type: 'props'/g) ?? []).length > 1) throw new Error(`${slug}: one props table a page (one-table.cjs)`)
  s = out(s, `\n    slug: '${slug}',`); { const a = s.indexOf('const ITEMS'), b = s.indexOf('const LIVE_ITEMS'); s = s.slice(0, a) + out(s.slice(a, b), `\n    name: '${slug}',`) + s.slice(b) }
  if (!s.includes(`\n    slug: '${slug}',`) && !s.includes(`{ slug: '${slug}',`)) { const p = after(s, `\n    slug: '${c.after}',`.slice(1), '\n  },\n'); s = s.slice(0, p) + pad(flat(comma(c.page)), 2) + '\n' + s.slice(p) }
  const items = s.indexOf('const ITEMS'), end = s.indexOf('const LIVE_ITEMS'); let I = s.slice(items, end)
  if (!I.includes(`name: '${slug}',`)) { const p = after(I, `name: '${c.after}',`, '\n  },\n'); I = I.slice(0, p) + pad(flat(comma(c.item)), 2) + '\n' + I.slice(p); s = s.slice(0, items) + I + s.slice(end) }
  const V = process.env.VERSION, D = process.env.DATE; if (!V || !D) throw new Error('VERSION and DATE')
  if (!s.includes(`version: '${V}'`)) s = s.replace('const EVERY_RELEASE: Release[] = [\n', (m) => `${m}  {\n    version: '${V}',\n    date: '${D}',\n    title: '${(process.env.TITLE ?? 'New components.').replace(/'/g, "\\'")}',\n    changes: [\n    ],\n  },\n`)
  if (!s.includes(`kind: 'new', page: '${slug}'`)) { const v = s.indexOf(`version: '${V}'`), p = s.indexOf('\n    ],\n', v) + 1; s = s.slice(0, p) + pad(flat(comma(c.change)), 6) + '\n' + s.slice(p) }
  write('src/docs/content.ts', s)
  const put = (f, has, near, line, before) => { let x = read(f); if (x.includes(has)) return; const i = x.indexOf(near); if (i < 0) throw new Error(`${f}: no ${near}`); const e = before ? x.lastIndexOf('\n', i) + 1 : x.indexOf('\n', i) + 1; write(f, x.slice(0, e) + line + '\n' + x.slice(e)) }
  let k = read('src/docs/kinds.ts'); if (!k.includes(`'${slug}'`)) { const a = `'${c.after}'`, i = k.indexOf(a, k.indexOf(`id: '${c.kind}'`)); if (i < 0) throw new Error(`${slug}: ${c.after} is not in ${c.kind}`); write('src/docs/kinds.ts', k.slice(0, i + a.length) + `, '${slug}'` + k.slice(i + a.length)) }
  const key = /^[a-z]+$/.test(slug) ? slug : `'${slug}'`, k2 = /^[a-z]+$/.test(c.after) ? c.after : `'${c.after}'`, q = (x) => `'${x.replace(/\s+/g, ' ').replace(/'/g, "\\'")}'`
  put('src/docs/prompts.ts', `\n  ${key}: `, `\n  ${k2}: `.slice(1), `  ${key}: ${q(c.task)},`); put('mcp/find.ts', `\n  ${key}: `, `\n  ${k2}: `.slice(1), `  ${key}: ${q(c.also)},`)
  { let x = read('README.md'); const site = x.match(/https:\/\/[\w.-]+(?=\/docs\/button\))/)[0], a = `${site}/docs/${c.after})`; if (!x.includes(`${site}/docs/${slug})`)) { const i = x.indexOf(a, x.indexOf('## What is in it')); write('README.md', x.slice(0, i + a.length) + ` · [${c.title}](${site}/docs/${slug})` + x.slice(i + a.length)) } }
  put('AGENTS.md', `- \`${c.file}\``, '\n## Rules\n', c.agents.replace(/^(?!- )/, '- ') + '\n', true)
  { let x = read('AGENTS.md'); write('AGENTS.md', x.replace(/\n\n(- `[^\n]*)\n(?=\n## Rules\n)/, (m, l) => `\n${l}\n`)) }
  const table = (f, has, col) => { let x = read(f); if (x.includes(has)) return; const rows = x.split('\n'), i = rows.findLastIndex((l) => l.startsWith('|') && l.includes(col)); if (i < 0) throw new Error(`${f}: no table with ${col}`); let e = i; while (rows[e + 1]?.startsWith('|')) e++; rows.splice(e + 1, 0, has.startsWith('`' + c.name) ? c.imports : c.skill); write(f, rows.join('\n')) }
  table('skills/liquid-glass/SKILL.md', `| \`${slug}\` |`, '`progress-circle`'); table('skills/liquid-glass/references/imports.md', `\`${c.name}\``, '`GlassProgressCircle`')
  put('src/components/liquid-glass/index.ts', `'./${c.file.replace(/\.tsx?$/, '')}'`, "// GlassCounter is a number", c.index, true)
  console.log('joined', slug)
}
