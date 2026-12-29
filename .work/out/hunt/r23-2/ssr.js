process.env.DIR = __dirname
const S = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
S.run('main', ['a'], async ({ open, ok, html }) => {
  for (const d of Object.keys(html)) {
    ok('server ' + d, !html[d].startsWith('ERROR'), html[d].slice(0, 300))
    const p = await open(d, { nogl: true, ssr: true, wait: 500, lang: process.env.L || 'en', zone: 'America/Los_Angeles' })
    const e = await p.evaluate(() => window.errs)
    ok('hydrated ' + d, !e.length, e.join('|'))
    await p.done()
  }
}, { ssr: true })
