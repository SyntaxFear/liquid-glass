// go.cjs: as scenes.cjs, but keeps what was built (REBUILD=1 builds anew)
const fs = require('fs'), path = require('path'), S = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
const slug = process.env.SL ?? 's', keep = path.join(__dirname, 'built-' + slug + (process.env.PATCH ? '-p' : '')), real = S.build
process.env.DIR = __dirname
S.build = (t, a, b) => { if (process.env.REBUILD || !fs.existsSync(keep) || fs.statSync(keep).mtimeMs < fs.statSync(path.join(__dirname, slug + '.tsx')).mtimeMs) { const o = real(t, a, b); fs.rmSync(keep, { recursive: true, force: true }); fs.cpSync(o, keep, { recursive: true }); fs.utimesSync(keep, new Date(), new Date()) } return keep }
S.run('main', [slug], async (x) => { console.log('started', new Date().toISOString().slice(11, 19)); try { await require(path.join(__dirname, slug + '.cjs'))(x) } catch (e) { x.ok('ran to the end', false, e.message.slice(0, 600)) } })
