// r.cjs <tree> <built name> <slug …>   builds once into .built/<name> (BUILD=1), else runs <slug>.cjs on what is built
const s = require('/home/user/liquid-glass/.work/tools/scenes.cjs'), lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path')
const [t, name, ...a] = process.argv.slice(2), at = path.join(__dirname, '.built', name)
if (process.env.BUILD) { const out = s.build(t, a); fs.rmSync(at, { recursive: true, force: true }); fs.cpSync(out, at, { recursive: true }); console.log('built', name) }
else { s.build = () => at; exports.x = s.run(t, a, async (x) => { for (const k of a) { try { await require(path.join(__dirname, k + '.cjs'))(x) } catch (e) { x.ok(k + ' ran', false, e.message.slice(0, 300)) } } }) }
