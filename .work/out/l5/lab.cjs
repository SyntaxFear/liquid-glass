// node lab.cjs <tree> <script>: development build, StrictMode, my scenes and those of r5-3, r5-4
const fs = require('fs'), path = require('path')
process.env.EXTRA = '../../l5/extra.tsx'
const w = fs.writeFileSync, c = fs.copyFileSync, D = process.env.DEMOS
fs.writeFileSync = (f, d, ...a) => { if (/\.lab\/\d+\/demos\.ts$/.test(f)) d = d.replace("...import.meta.glob('../../src/docs/demos/*.tsx')", `...import.meta.glob('../../src/docs/demos/${D ?? 'glass-{item,filters}*'}.tsx')`); return w(f, d, ...a) }
fs.copyFileSync = (a, b, ...r) => { c(a, b, ...r); const d = path.dirname(b); c(__dirname + '/../hunt/r5-3/parts.tsx', d + '/parts.tsx'); c(__dirname + '/../hunt/r5-3/extra.tsx', d + '/r3.tsx'); for (const n of [1, 2, 3]) c(__dirname + `/../hunt/r5-4/scenes${n}.tsx`, d + `/scenes${n}.tsx`) }
const lib = require('../hunt/r4-7/lab.cjs')
lib.run(process.argv[2], require(path.resolve(process.argv[3])))
