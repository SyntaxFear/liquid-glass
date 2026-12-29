// node demos-ssr.js : every demo of the list, rendered on a server elsewhere, then hydrated
const sc = require('/home/user/liquid-glass/.work/tools/scenes.cjs'), fs = require('fs')
process.env.DIR = __dirname
sc.run('main', ['demos'], async ({ open, ok, html }) => {
  for (const d of Object.keys(html)) {
    if (html[d].startsWith('ERROR')) { ok(d + ' on a server', false, html[d].slice(0, 300)); continue }
    const p = await open(d, { nogl: true, ssr: true, wait: 700 })
    const r = await p.evaluate(() => [window.errs, document.documentElement.scrollWidth - innerWidth])
    ok(d + ' hydrated', !r[0].length && r[1] <= 0, JSON.stringify(r)); await p.done()
  }
}, { ssr: true })
