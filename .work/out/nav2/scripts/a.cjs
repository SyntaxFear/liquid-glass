const O='/home/user/liquid-glass/.work/out/nav2/'
module.exports = async ({ open, ok }) => {
  const shot = (p, n) => p.screenshot({ path: O + n + '.png' }), focused = (l) => l.evaluate((e) => e === document.activeElement)
  for (const [n, o] of [['light', {}], ['dark', { theme: 'dark' }], ['reduced', { reduced: true }]]) {
    const p = await open('glass-breadcrumb-glass', { width: 1000, ...o }); const d = p.getByRole('button', { name: 'Show more' }), nav = p.getByRole('navigation', { name: 'Folder, folded' })
    const seen = () => nav.evaluate((e) => { const h = e.querySelector('[data-glass-host]'), f = [...e.querySelectorAll('[data-crumb-name]')].find((x) => x.textContent === 'Files'), r = h.getBoundingClientRect(); return { body: [Math.round(r.width), Math.round(r.height)].join(), glass: !!h.querySelector('canvas'), files: f.checkVisibility({ opacityProperty: true, visibilityProperty: true }) } })
    const before = await seen(); await shot(p, `bc-${n}-0`); await d.click(); await p.waitForTimeout(60); await shot(p, `bc-${n}-1`); await p.waitForTimeout(1200); await p.mouse.move(5, 5); await p.waitForTimeout(500); const during = await seen(); await shot(p, `bc-${n}-2`)
    ok(`${n}: the trail stays`, during.files && during.glass && during.body === before.body, JSON.stringify([before, during])); ok(`${n}: three rows`, (await p.getByRole('menuitem').count()) === 3)
    const [m, b] = [await p.getByRole('menu').boundingBox(), await nav.locator('[data-glass-host]').first().boundingBox()]; ok(`${n}: 8 px under the body`, Math.abs(m.y - b.y - b.height - 8) <= 1.5, m.y - b.y - b.height)
    await p.keyboard.press('Escape'); await p.waitForTimeout(1000); ok(`${n}: closed, focus back`, !(await p.getByRole('menuitem').count()) && await focused(d)); await shot(p, `bc-${n}-3`)
    await p.keyboard.press('Enter'); await p.waitForTimeout(700); await p.keyboard.press('ArrowDown'); ok(`${n}: arrows`, (await p.evaluate(() => document.querySelector('[role=menuitem][data-highlighted]')?.textContent)) === '2027'); await p.keyboard.press('Escape'); await p.waitForTimeout(800); ok(`${n}: by key, focus back`, await focused(d)); await p.context().close() }
}
