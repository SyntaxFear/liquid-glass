module.exports = async ({ open, ok, settle }) => {
  for (const [n, o] of [['dark', { theme: 'dark', dir: 'rtl' }], ['light', { reduced: true }]]) {
    const p = await open('last/All', { ...o, height: 1150 }); await settle(p, 1200)
    ok(n + ' no wider than the window', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await p.screenshot({ path: `${__dirname}/last-${n}.png` }); await p.done()
  }
}
