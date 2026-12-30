// 1. At rest. MODE=page|open|off|tick|tickopen, GL=1 with the real glass, ONLY=<slug,…>
const { wrap, reset, read } = require('./watch.cjs')
const ALL = ['equalizer', 'coupon', 'flip-card', 'activity-feed', 'viewer-360', 'viewer-auto', 'page-header', 'tree-table', 'map', 'bento-grid', 'radial-menu', 'cookie-consent', 'dock', 'footer', 'seat-picker']
module.exports = async ({ open, browser }) => {
  wrap(browser)
  for (const mode of (process.env.MODE ?? 'page').split(',')) {
    const list = process.env.ONLY?.split(',') ?? ALL
    for (let i = 0; i < list.length; i += 5) await Promise.all(list.slice(i, i + 5).map(async (what) => {
      const p = await open('kit/Rig', { nogl: !process.env.GL, wait: 100 })
      await p.evaluate(([what, mode]) => rig({ what, more: /open/.test(mode) ? OPENS[what] ?? {} : {}, tick: /tick/.test(mode), top: mode === 'off' ? 100 : 0 }), [what, mode])
      if (/off/.test(mode)) await p.evaluate(() => scrollTo(0, 1100))
      if (/half/.test(mode)) await p.evaluate(() => scrollTo(0, 140))
      await p.waitForTimeout(3000); await reset(p); await p.waitForTimeout(5000); const r = await read(p)
      console.log(`${mode.padEnd(8)} ${what.padEnd(15)} raf ${r.raf} timers ${r.timers} muts ${r.muts} task ${r.ms}ms req ${r.req} calls ${r.log.length}`, r.raf + r.timers + r.muts > 6 ? '\n      ' + r.by.filter(Boolean).join('\n      ') : '', r.log.slice(0, 3).join(' '))
      await p.done()
    }))
  }
}
