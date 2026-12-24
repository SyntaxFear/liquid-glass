const S=__dirname+'/'
module.exports = async ({ open, ok }) => {
  const B = 'table >> xpath=../..'
  let p = await open('zz-data-fixture', { deviceScaleFactor: 2 }); await p.locator(B).evaluate((e) => e.scrollTo(110, 60)); await p.waitForTimeout(600)
  console.log(await p.evaluate(() => { const o = []; for (let e = document.querySelector('table'); e && o.length < 7; e = e.parentElement) o.push([getComputedStyle(e).borderRadius, getComputedStyle(e).overflow, e.className.slice(0, 40)].join('|')); return o.join('\n') }))
  await p.locator('main').screenshot({ path: S + 'j-bare.png' }); await p.context().close()
  for (const theme of ['light', 'dark']) {
    p = await open('glass-table-basic', { theme, deviceScaleFactor: 2 }); await p.locator(B).evaluate((e) => e.scrollTo(0, 70)); await p.waitForTimeout(600); await p.locator('main').screenshot({ path: S + `j-head-${theme}.png` }); await p.context().close()
    p = await open('glass-table-columns', { theme, phone: true }); await p.locator('main').screenshot({ path: S + `j-rest-${theme}.png` }); await p.locator(B).evaluate((e) => e.scrollTo(120, 0)); await p.waitForTimeout(600); await p.locator('main').screenshot({ path: S + `j-col-${theme}.png` }); await p.context().close() }
  p = await open('glass-table-stack', { deviceScaleFactor: 2 })
  const g = await p.evaluate(() => { const a = document.querySelector('[data-glass-panel]').getBoundingClientRect(), r = [...document.querySelectorAll('tbody tr')].map((e) => e.getBoundingClientRect()); return [r[0].top - a.top, r[0].left - a.left, r[1].top - r[0].bottom, a.bottom - r[2].bottom] }); ok('stack: one room all round', g.every((x) => Math.abs(x - g[2]) < 2), g.join()); await p.locator('main').screenshot({ path: S + 'j-stack.png' }); await p.context().close()
  p = await open('glass-stat-basic', { deviceScaleFactor: 3 }); const o = await p.evaluate(() => [...document.querySelectorAll('dd + dd')].map((d) => { const n = d.lastElementChild.getBoundingClientRect(), c = d.firstElementChild.getBoundingClientRect(); return (c.top + c.height / 2 - n.top - n.height / 2).toFixed(2) })); ok('percentage on the line of the words', o.every((x) => Math.abs(x) < 0.3), o.join()); await p.locator('main').screenshot({ path: S + 'j-stat.png' }); await p.context().close()
  p = await open('glass-stat-glass', { deviceScaleFactor: 2 }); await p.locator('main').screenshot({ path: S + 'j-statglass.png' }); await p.context().close()
  p = await open('glass-timeline-row', { theme: 'dark', width: 760, deviceScaleFactor: 2 }); await p.waitForTimeout(900); await p.locator('main').screenshot({ path: S + 'j-time.png' }); await p.context().close()
  p = await open('glass-data-table-detail', {}); const e = p.getByRole('separator').first(); await e.hover(); await p.waitForTimeout(300); const c = () => e.evaluate((x) => getComputedStyle(x, '::after').backgroundColor); const h = await c(); await e.focus(); await p.keyboard.press('ArrowRight'); await p.mouse.move(5, 5); await p.waitForTimeout(300); const f = await c(); ok('divider: grey under the hand, blue in focus', !/50, 145, 255/.test(h) && /50, 145, 255/.test(f), `${h} ${f}`); await p.context().close()
}
