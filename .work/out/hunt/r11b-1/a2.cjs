module.exports = async ({ open }) => {
  let p
  p = await open('Around', { nogl: true }); const b = p.locator('button').first(); await b.click(); for (const t of [200, 1200]) { await p.waitForTimeout(t); console.log('action under a tooltip', await b.getAttribute('data-state'), await p.locator('[role=status]').allTextContents()) } await p.context().close()
  p = await open('Soft', { nogl: true }); const T = {}
  for (const theme of ['light', 'dark']) { await p.evaluate((t) => { document.documentElement.dataset.theme = t }, theme); for (const b of await p.locator('[data-k]').all()) { await p.mouse.move(2, 700); await b.hover({ force: true }); await p.waitForTimeout(190); T[theme + ' ' + (await b.getAttribute('data-k'))] = await b.evaluate((e) => { const c = getComputedStyle(e); return [c.backgroundColor, c.opacity, c.filter, c.color].join(' ') }) } }
  require('fs').writeFileSync(`${__dirname}/soft-${process.argv[2]}.json`, JSON.stringify(T, null, 1)); await p.context().close()
}
