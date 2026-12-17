const [m, b, x=''] = process.argv.slice(2), r = (n) => { try { return JSON.parse(require('fs').readFileSync(`${__dirname}/w/${n}${x}.json`)) } catch { return {} } }
const A = r(m), B = b ? r(b) : {}, k = (l) => l.replace(/«[^»]*»/g, '').replace(/[-\d.]+/g, '')
for (const d in A) { const s = new Set((B[d] ?? []).map(k)), g = {}; for (const l of A[d]) if (!s.has(k(l))) (g[k(l)] ??= []).push(l); const L = Object.values(g); if (L.length) console.log(d + ' | ' + L.slice(0, 7).map((x) => x[0].slice(0, 120) + (x.length > 1 ? ` x${x.length}` : '')).join(' | ')) }
