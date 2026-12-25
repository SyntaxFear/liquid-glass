const O='/home/user/liquid-glass/.work/out/nav/'
module.exports = async ({ open, ok }) => {
  const shot = (p, n) => p.screenshot({ path: O + n + '.png' })
  { const p = await open('glass-sidebar-basic', { width: 1000 })
    const side = p.locator('[data-glass-sidebar]'), w = () => side.evaluate((e) => e.offsetWidth)
    const icon = () => p.locator('[data-glass-sidebar] nav a svg').first().evaluate((e) => e.getBoundingClientRect().left)
    const x0 = await icon(); ok('open 240', (await w()) === 240)
    const trig = p.locator('#harbour').getByRole('button', { name: 'Toggle sidebar' })
    await trig.click(); const seen = []; for (let i = 0; i < 8; i++) { seen.push(+(await icon()).toFixed(1)); await p.waitForTimeout(40) }
    await p.waitForTimeout(900)
    ok('folded 64', (await w()) === 64, await w()); ok('icons stand still', seen.every((x) => Math.abs(x - x0) < 0.6) && Math.abs((await icon()) - x0) < 0.6, `${x0}: ${seen}`)
    ok('focus stays on trigger', await trig.evaluate((e) => e === document.activeElement)); ok('expanded false', (await trig.getAttribute('aria-expanded')) === 'false')
    const row = p.getByRole('link', { name: /Calendar/ }).first(); await row.hover(); await p.waitForTimeout(1500); await shot(p, 'side-folded')
    const box = await row.evaluate((e) => [e.offsetWidth, e.offsetHeight]); ok('folded row 40x40', box.join() === '40,40', box)
    ok('chevron gone when folded', !(await p.locator('[data-glass-sidebar] li button[aria-expanded]').first().isVisible()))
    await p.keyboard.press('Control+b'); await p.waitForTimeout(900); ok('Ctrl+B opens', (await w()) === 240, await w())
    const more = p.locator('[data-glass-sidebar] li button[aria-expanded]').first()
    const mb = await more.boundingBox(), rb = await more.locator('xpath=..').locator('a').first().boundingBox()
    ok('chevron at the end, in the middle', Math.abs(mb.y + mb.height / 2 - rb.y - rb.height / 2) < 1 && mb.x > rb.x + 150, JSON.stringify([mb, rb]))
    await more.click(); await p.waitForTimeout(500); ok('item folds', (await more.getAttribute('aria-expanded')) === 'false')
    await more.press('Enter'); await p.waitForTimeout(500); ok('item opens by key', (await more.getAttribute('aria-expanded')) === 'true')
    const v = p.getByRole('link', { name: 'Batumi to Varna' }).first(); await v.click(); await p.waitForTimeout(900); ok('current', (await v.getAttribute('aria-current')) === 'page')
    const off = p.getByRole('button', { name: 'Office' }); await p.getByRole('link', { name: 'Crew' }).hover(); await p.waitForTimeout(200); await shot(p, 'side-hover'); await off.press('Space'); await p.waitForTimeout(500); ok('group folds', (await off.getAttribute('aria-expanded')) === 'false'); await off.press('Space'); await p.waitForTimeout(400)
    const r = await p.locator('[data-glass-sidebar] > * button[title], [data-glass-sidebar] button[title]').first().boundingBox()
    await p.mouse.move(r.x + r.width / 2, r.y + 300); await p.mouse.down(); await p.mouse.move(r.x - 120, r.y + 300, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(700)
    ok('drag folds', (await w()) === 64, await w())
    await p.reload(); await p.waitForTimeout(2000); ok('remembered', (await w()) === 64); ok('glass drawn', (await p.locator('[data-glass-panel] canvas').count()) > 0)
    await p.context().close() }
  { const p = await open('glass-sidebar-basic', { phone: true, reduced: true }); const t = p.locator('#harbour').getByRole('button', { name: 'Toggle sidebar' }); await t.tap(); await p.waitForTimeout(1200); await shot(p, 'side-sheet')
    const d = p.getByRole('dialog'); ok('sheet open', await d.isVisible()); const b = await d.locator('li button[aria-expanded]').first().boundingBox(); ok('sheet chevron 32', b.width === 32, JSON.stringify(b)); await p.keyboard.press('Escape'); await p.waitForTimeout(900); ok('focus back on trigger', await t.evaluate((e) => e === document.activeElement)); await p.context().close() }
  { const p = await open('glass-sidebar-glass', { theme: 'dark', width: 1000 }); const b = p.getByRole('button', { name: 'Aiko Tanaka' }); await b.click(); await p.waitForTimeout(1200); await shot(p, 'side-glass-menu'); ok('menu', (await p.getByRole('menuitem').count()) === 2); await p.keyboard.press('Escape'); await p.waitForTimeout(700); ok('focus back on row', await b.evaluate((e) => e === document.activeElement)); await p.context().close() }
}
