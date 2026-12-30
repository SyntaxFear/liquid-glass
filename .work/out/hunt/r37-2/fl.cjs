module.exports = async ({ open, ok, settle }) => {
  const p = await open('fl/App', { width: 1100, height: 1300, wait: 2200, nogl: !!process.env.NOGL }); const f = p.locator('[data-all] > *').nth(1)
  const go = async (...w) => { for (let i = 0; i < w.length; i += 2) { await p.evaluate((w) => show(w), w[i]); await settle(p, w[i + 1]) } }
  await f.screenshot({ path: __dirname + '/fa.png' }); await go('b', 150, '0', 200, 'a', 3000); await f.screenshot({ path: __dirname + '/fb.png' }); await go('b', 3000); await f.screenshot({ path: __dirname + '/fc.png' }); await go('a', 3000);  await f.screenshot({ path: __dirname + '/fd.png' }); await go('0', 1500, 'b', 3000);  await f.screenshot({ path: __dirname + '/fe.png' }); await p.done()
}
