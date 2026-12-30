process.env.DIR = __dirname; const lib = require('../../../tools/scenes.cjs')
lib.run('main', ['bdi'], async ({ open }) => { for (const lang of ['ar', 'fa', 'he']) { const p = await open('bdi/Ar', { nogl: true, dir: 'rtl', lang, width: 340, height: 330, shape: 2 }); await p.screenshot({ path: `${__dirname}/ar-${process.env.N ?? ""}${lang}.png` }); await p.done() } })
