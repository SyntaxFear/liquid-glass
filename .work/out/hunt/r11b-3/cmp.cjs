const fs = require('fs'), rd = (b) => JSON.parse(fs.readFileSync(`u-${b}.json`)), P = rd('plain')
const kind = (o) => o && o.replace(/ \d+x\d+/g, '').replace(/gap \d+/g, '')
for (const b of process.argv.slice(2)) { const R = rd(b), out = []; let cells = 0
  for (const [n, t] of Object.entries(R)) { const p = P[n] ?? {}; cells++; if (t.err) out.push(`${n} ERR ${t.err.slice(0, 120)}`); if (t.errs) out.push(`${n} ERRS ${t.errs[0].slice(0, 200)}`)
    for (const [i, q] of Object.entries(t)) { if (!/^\d+$/.test(i)) continue; const w = p[i] ?? {}, say = []
      if (w.name !== q.name) say.push(`other element (${w.name})`)
      if (w.ring !== q.ring) say.push(`ring ${w.ring} -> ${q.ring}`)
      if (q.gone) say.push('GONE at' + q.gone + (w.gone ? ' [plain too]' : ''))
      if (q.lifted && !w.lifted) say.push('LIFTED')
      for (const k in q) { if (/ring|name|gone|lifted/.test(k)) continue; const a = q[k], c = w[k]
        if (/open$/.test(k)) { if (kind(a) !== kind(c)) say.push(`${k}: ${c} -> ${a}`); else for (const m of String(a).matchAll(/gap (\d+)/g)) if (+m[1] > 24) say.push(`${k}: ${a}`); continue }
        if (/left$/.test(k)) { if (a !== c) say.push(`${k} ${c}->${a}`); continue }
        if (a === 'GONE') { if (c !== 'GONE') say.push(k + ': gone'); continue } if (!a || !c || c === 'GONE') continue
        if (a.hits && a.hits !== '') say.push(`${k} HIT ${a.hits.slice(0, 40)}`)
        if (String(a.f).slice(0, 14) !== String(c.f).slice(0, 14)) say.push(`${k} focus ${c.f} -> ${a.f}`); if (a.a !== c.a) say.push(`${k} state ${c.a.slice(0, 60)} -> ${a.a.slice(0, 60)}`) }
      if (say.length) out.push(`${n}[${i}] ${q.name}: ` + say.slice(0, 5).join(' | ') + (say.length > 5 ? ` (+${say.length - 5})` : '')) } }
  console.log(`== ${b}: ${cells} components, ${out.length} differ\n` + out.join('\n')) }
