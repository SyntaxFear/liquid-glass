process.env.DIR = __dirname; const lib = require('../../../tools/scenes.cjs')
lib.run('main', ['hand'], async ({ open, settle }) => { const p = await open('hand/Wrapped', { nogl: true, dir: 'rtl', width: 1400, height: 1150 }); await p.evaluate(() => window.put({ cls: 'text-center' })); await settle(p, 900); await p.screenshot({ path: `${__dirname}/w-rtl.png` }); await p.done() })
