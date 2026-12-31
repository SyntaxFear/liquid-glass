// writes the patched files into .lab/r44-8ty, where tsc can read them (npx tsc --noEmit -p there)
const fs = require('fs'), S = '/home/user/liquid-glass/src/components/liquid-glass/', D = '/home/user/liquid-glass/.lab/r44-8ty/'; fs.mkdirSync(D, { recursive: true }); const o = {}
for (const [f, a, b] of require('./patchesB.cjs')) { o[f] ??= fs.readFileSync(S + f, 'utf8'); if (o[f].split(a).length !== 2) console.log('not once', f, a.slice(0, 60), o[f].split(a).length - 1); o[f] = o[f].replace(a, () => b) }
for (const f of fs.readdirSync(S)) if (/^(engine|dom-snapshot|glass-(layer|popup|surface|adapt|parts))\.tsx?$/.test(f)) fs.writeFileSync(D + f, o[f] ?? fs.readFileSync(S + f, 'utf8'))
fs.writeFileSync(D + 'tsconfig.json', JSON.stringify({ extends: '../../tsconfig.json', compilerOptions: { noEmit: true, baseUrl: undefined }, include: ['./*.ts', './*.tsx'] }))
