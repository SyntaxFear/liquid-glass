// [NOALL=0] node lab.cjs <tree> <script>: r4-7's lab (DEVELOPMENT build, StrictMode) with my scenes only
const fs = require('fs'), path = require('path')
process.env.EXTRA = '../r5-3/extra.tsx'
const w = fs.writeFileSync, c = fs.copyFileSync
if (process.env.ALL !== '1') fs.writeFileSync = (f, d, ...a) => { if (/\.lab\/\d+\/demos\.ts$/.test(f)) d = d.replace("...import.meta.glob('../../src/docs/demos/*.tsx')", "...import.meta.glob('../../src/docs/demos/glass-{search,date,time,input,tags,multi,combobox,sheet,dialog,form,field}*.tsx')"); return w(f, d, ...a) }
if (process.env.PATCH) { const w2 = fs.writeFileSync; fs.writeFileSync = (f, d, ...a) => w2(f, /vite\.config\.ts$/.test(f) ? d.replace('plugins: [', `plugins: [{ name: 'mine', enforce: 'pre' as const, transform(c: string, id: string) { for (const [n, a, b] of ${JSON.stringify(require('./patches.cjs'))}) if (id.split('?')[0].endsWith('/' + n)) { if (!c.includes(a)) throw new Error('no place ' + n + a); c = c.replace(a, () => b) } return c } }, `) : d, ...a) }
fs.copyFileSync = (a, b, ...r) => { c(a, b, ...r); c(__dirname + '/parts.tsx', path.join(path.dirname(b), 'parts.tsx')) }
const lib = require('../r4-7/lab.cjs')
lib.run(process.argv[2], require(path.resolve(process.argv[3])))
