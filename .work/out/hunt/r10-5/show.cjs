// node show.cjs <mode> [base] : what the mode has that its base (en, same width) has not
const [m, b = /390|z400/.test(m) ? (/^en390/.test(m)?'':'en390') : 'en900'] = process.argv.slice(2), r = (x) => { try { return JSON.parse(require('fs').readFileSync(`${__dirname}/w/${x}.json`)) } catch { return {} } }
const A = r(m), B = r(b), k = (l) => l.replace(/[-\d.]+(\/[-\d.]+)*/g, '').replace(/«[^»]*»/g, '').replace(/@.*/, '')
for (const d in A) { const s = new Set((B[d] ?? []).map(k)), n = A[d].filter((l) => !s.has(k(l))); const g = {}; for (const l of n) (g[k(l)] ??= []).push(l); const L = Object.values(g); if (L.length) console.log(d + '\n' + L.slice(0, 8).map((x) => '   ' + x[0].slice(0, 190) + (x.length > 1 ? ` (x${x.length})` : '')).join('\n')) }
