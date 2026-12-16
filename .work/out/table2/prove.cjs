const S=__dirname+'/'
module.exports = async ({ open, ok }) => {
  const B = 'table >> xpath=../..'
  for (const [d, o] of [['glass-table-columns', {}], ['glass-table-stack', {}], ['glass-table-basic', { theme: 'dark' }]]) {
    const p = await open(d, { deviceScaleFactor: 2, ...o }), b = p.locator(B)
    if (d.endsWith('stack')) { ok('stack has nothing to scroll: no stop', (await b.getAttribute('tabindex')) === null); await p.context().close(); continue }
    for (let i = 0; i < 4 && !(await b.evaluate((e) => e === document.activeElement)); i++) await p.keyboard.press('Tab')
    const r = await b.evaluate((e) => { const l = e.parentElement.parentElement, a = getComputedStyle(l, '::after'), x = l.getBoundingClientRect(); return { f: e.matches(':focus-visible'), s: a.outlineStyle, w: a.outlineWidth, c: a.outlineColor, whole: Math.abs(parseFloat(a.width) + 2 - x.width) < 1 && Math.abs(parseFloat(a.height) + 2 - x.height) < 1 } })
    ok(d + ': ring, whole, inside', r.f && r.s === 'solid' && r.w === '2px' && r.whole, JSON.stringify(r))
    await p.locator('main').screenshot({ path: S + `r-${d}.png` })
    await p.mouse.click(5, 5); ok('gone with the focus', (await b.evaluate((e) => getComputedStyle(e.parentElement.parentElement, '::after').outlineStyle)) !== 'solid'); await p.context().close()
  }
  for (const theme of ['light', 'dark']) for (const d of ['glass-table-basic', 'glass-event-calendar-basic', 'glass-data-table-long']) {
    const p = await open(d, { nogl: true, theme, deviceScaleFactor: 2 }), cal = d.includes('event')
    const e = cal ? p.locator('[data-event-scroll]') : p.locator(B)
    await e.evaluate((x, cal) => x.scrollTo(cal ? 0 : 90, cal ? 330 : 70), cal); await p.waitForTimeout(700)
    const g = await e.evaluate((x, cal) => { const f = cal ? x.querySelector('[data-event-top] > span > span') : x.querySelector('table + span > span:last-child'); return [getComputedStyle(f).backgroundColor, getComputedStyle(f.parentElement).visibility, !!x.closest('[data-glass-ready]')].join('|') }, cal)
    ok(`${d} ${theme}, no WebGL: solid ground`, /visible\|false$/.test(g) && !/\/ 0?\.\d/.test(g), g); await p.locator('main').screenshot({ path: S + `n-${d}-${theme}.png` }); await p.context().close()
  }
  const p = await open('glass-table-basic', {}); const v = await p.locator(B).evaluate(async (e) => { e.scrollTop = 40; await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); const f = e.querySelector('table + span > span:last-child'); return [getComputedStyle(f.parentElement).visibility, getComputedStyle(f).opacity, e.scrollHeight] })
  ok('header covered on the first frame', v[0] === 'visible' && v[1] === '1', v.join()); await p.context().close()
  const q = await open('glass-data-table-detail', {}), s = q.getByRole('separator').first(); const c = () => s.evaluate((x) => getComputedStyle(x, '::after').backgroundColor), rest = await c(); await s.hover(); await q.waitForTimeout(300); ok('divider: same grey under the hand', (await c()) === rest, rest); await q.context().close()
}
