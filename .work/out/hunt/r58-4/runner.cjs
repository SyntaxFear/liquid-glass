// node runner.cjs build <name…> | run <name…>: builds once into .built/<name>, runs from there. PATCH, PROD, DIR as scenes.cjs
process.env.DIR ??= '.work/out/hunt/r58-4'
const S = require('/home/user/liquid-glass/.work/tools/scenes.cjs'), fs = require('fs'), path = require('path'); const [w, ...a] = process.argv.slice(2), at = (n) => `${__dirname}/.built/${n}${process.env.PROD ? '-prod' : ''}${process.env.PATCH ? '-p' : ''}`
if (w === 'build') { for (const n of a) { const o = S.build('main', [n]); fs.rmSync(at(n), { recursive: true, force: true }); fs.cpSync(o, at(n), { recursive: true }) } process.exit(0) }
else { S.build = () => at(a[0]); S.run('main', a, async (x) => { console.log('—', a[0]); try { await require(`${__dirname}/${process.env.TEST ?? a[0]}.cjs`)(x) } catch (e) { x.ok('ran to the end', false, e.message.slice(0, 400)) } }) }
