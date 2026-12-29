module.exports = async ({ open, ok }) => {
  const names = require('fs').readFileSync(__dirname + '/demos.tsx', 'utf8').match(/as (\w+)/g).map((x) => x.slice(3))
  for (const n of names) {
    const p = await open('demos/' + n, { nogl: true, width: 400, height: 800, shape: 2, wait: 300, dir: process.env.RTL ? 'rtl' : 'ltr' })
    await p.addStyleTag({ content: 'html{font-size:32px}' }); await p.waitForTimeout(500)
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    ok(n + ' 200% at 400', over <= 0, over)
    if (process.env.SHOT) await p.screenshot({ path: __dirname + '/big-' + n + '.png' })
    await p.done()
  }
}
