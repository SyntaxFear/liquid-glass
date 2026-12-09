const S=__dirname+'/'
module.exports = async ({ open, ok }) => {
  for (const [n, o, d] of [['a', { phone: true }, 'glass-table-columns'], ['b', { phone: true, theme: 'dark' }, 'glass-table-columns'], ['c', { phone: true, nogl: true }, 'glass-table-columns'], ['e', { deviceScaleFactor: 2 }, 'glass-table-basic'], ['f', { theme: 'dark', deviceScaleFactor: 2 }, 'glass-data-table-long'], ['d', { nogl: true, deviceScaleFactor: 2 }, 'glass-table-basic']]) {
    const p = await open(d, o); await p.locator('table >> xpath=../..').evaluate((e) => e.scrollTo(120, 70)); await p.waitForTimeout(2500)
    if (n === 'a') console.log(await p.evaluate(() => { const c = document.querySelector('tbody th'), a = getComputedStyle(c, '::after'); const up = []; for (let e = c; e; e = e.parentElement) { const s = getComputedStyle(e); up.push([e.tagName, s.maskImage.slice(0, 30), s.opacity, s.filter, s.backdropFilter, s.transform].join('|')) } return JSON.stringify([a.backdropFilter, a.opacity, a.visibility, a.backgroundColor, up]) }))
    await p.locator('main').screenshot({ path: S + `c-${n}.png` }); await p.context().close() }
}
