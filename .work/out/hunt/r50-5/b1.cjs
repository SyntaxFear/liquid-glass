// node b1.cjs [fixed]: every item whose files import @ui-sdk says so in the registry (what the Install block and llms.txt go by).
const fs = require('fs'), path = require('path'), R = '/home/user/liquid-glass/', K = R + 'src/components/liquid-glass/'
let src = fs.readFileSync(R + 'src/docs/content.ts', 'utf8')
if (process.argv[2]) for (const [, from, to] of require('./patches.cjs')) if (src.split(from).length === 2) src = src.replace(from, to)
const uses = (f, seen = new Set()) => { if (seen.has(f)) return false; seen.add(f); const t = fs.readFileSync(f, 'utf8'); if (/from '@ui-sdk/.test(t)) return true; return [...t.matchAll(/from '(\.[^']+)'/g)].some(([, m]) => ['.tsx', '.ts'].some((e) => { const p = path.resolve(path.dirname(f), m) + e; return fs.existsSync(p) && uses(p, seen) })) }
let bad = []
for (const m of src.matchAll(/name: '([a-z0-9-]+)',\s*title: 'Glass[\s\S]*?entries: \[([^\]]*)\](?=([\s\S]{0,140}))/g)) { const files = [...m[2].matchAll(/liquid\('([^']+)'\)/g)].map((x) => K + x[1]); if (files.some((f) => fs.existsSync(f) && uses(f)) && !/^,?\s*dependencies: \['@ui-sdk/.test(m[3])) bad.push(m[1]) }
console.log(bad.length ? 'FAIL says "No dependencies", but needs @ui-sdk: ' + bad : 'PASS'); process.exit(bad.length ? 1 : 0)
