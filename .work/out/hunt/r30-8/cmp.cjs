const fs = require('fs'), [k] = process.argv.slice(2), A = JSON.parse(fs.readFileSync(`${__dirname}/docs3-${k}.json`)), B = JSON.parse(fs.readFileSync(`${__dirname}/main-${k}.json`))
let n = 0, same = 0
for (const j in A) { const a = A[j], b = B[j]; if (!b) continue; n++
  if (a.err || b.err) { console.log(j, 'ERR', a.err?.slice(0, 80), '|', b.err?.slice(0, 80)); continue }
  const out = []; if (a.a !== b.a) out.push('bars differ'); if (b.moved) out.push(`bars moved on reading (before: ${a.moved})`); if (a.side !== b.side) out.push(`sideways ${a.side}→${b.side}`)
  a.rs.forEach((r, i) => { const q = b.rs[i]; if (!r !== !q) return out.push(`read ${i}: ${!!r}→${!!q}`); if (!r) return; for (const w of ['lens', 'card']) if (JSON.stringify(r[w]) !== JSON.stringify(q[w])) out.push(`${i} ${w} ${r.reach}→${q.reach} full ${r[w]?.full}→${q[w]?.full} seen ${r[w]?.seen}→${q[w]?.seen}`) })
  if (b.rs.every((r) => !r)) out.push('NEVER READ')
  if (out.length) console.log(j, '\n   ' + out.join('\n   ')); else same++ }
console.log(n, 'compared,', same, 'the same')
