const S=__dirname+'/'
module.exports = async ({ open, ok }) => {
  for (const [n, o] of [['light', {}], ['dark', { theme: 'dark' }], ['rtl', { dir: 'rtl', phone: true }]]) {
    const p = await open('zz-data-fixture', { deviceScaleFactor: 2, ...o }), s = o.dir ? -110 : 110
    await p.locator('table >> xpath=../..').first().evaluate((e, s) => e.scrollTo(s, 60), s); await p.waitForTimeout(500); await p.locator('main').screenshot({ path: S + `d-card-${n}.png` })
    await p.getByRole('button', { name: 'Open' }).click(); await p.waitForTimeout(1500)
    const d = p.getByRole('dialog'); await d.locator('table >> xpath=../..').evaluate((e, s) => e.scrollTo(s, 60), s); await p.waitForTimeout(500)
    ok(n + ': no glass on glass', (await d.locator('[data-glass-panel] [data-glass-host], [data-glass-panel][data-glass-host]').count()) === 0)
    await p.screenshot({ path: S + `d-dialog-${n}.png` })
    const more = p.getByRole('button', { name: 'More Two' }); if (n !== 'rtl') { await more.click(); await p.waitForTimeout(900); ok('menu in the dialog', await p.getByRole('menuitem', { name: 'Delete' }).isVisible()); await p.keyboard.press('Escape'); await p.waitForTimeout(600); ok('dialog still open, focus back', (await d.isVisible()) && (await more.evaluate((e) => e === document.activeElement))) }
    await p.context().close() }
  const p = await open('glass-table-columns', {}); ok('no height to scroll', await p.locator('table >> xpath=../..').evaluate((e) => { e.scrollLeft = 99; return e.scrollHeight === e.clientHeight })); await p.context().close()
}
