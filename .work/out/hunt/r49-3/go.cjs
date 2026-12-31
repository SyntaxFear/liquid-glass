// one build kept for all my runs as long as nothing in it changes
const fs = require('fs'), path = require('path'), crypto = require('crypto'), S = require('../../../tools/scenes.cjs'), lib = require('../../../tools/lib.cjs')
process.env.DIR = __dirname; const build = S.build
S.build = (t, slugs) => { const h = crypto.createHash('md5'); for (const f of ['a.tsx', 'own.tsx']) h.update(fs.readFileSync(path.join(__dirname, f))); h.update(process.env.PROD ?? ''); if (process.env.PATCH) h.update(fs.readFileSync(process.env.PATCH)); h.update(require('child_process').execSync('git status --short src | cat; git rev-parse HEAD', { cwd: lib.tree('main') })); const d = path.join(__dirname, 'built', h.digest('hex').slice(0, 10)); if (!fs.existsSync(d)) { const o = build(t, slugs); fs.cpSync(o, d + '.x', { recursive: true }); try { fs.renameSync(d + '.x', d) } catch {} } return d }
S.run('main', ['a', 'own'], (x) => require('./a.cjs')(x))
