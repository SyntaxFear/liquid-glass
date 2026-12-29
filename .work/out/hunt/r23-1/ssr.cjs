const S = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
S.run('main', ['data'], async ({ open, ok, html }) => {
  for (const k in html) {
    if (html[k].startsWith('ERROR')) { ok('server ' + k, false, html[k].slice(0, 500)); continue }
    const p = await open(k, { ssr: true, nogl: true, width: 800, height: 1000 })
    const e = await p.evaluate(() => window.errs); ok('woke up ' + k, !e.length, JSON.stringify(e))
    await p.screenshot({ path: `${__dirname}/p-${k.split('/')[1]}.png`, fullPage: true }); await p.done()
  }
}, { ssr: true })
