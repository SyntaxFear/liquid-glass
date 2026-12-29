const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  for (const phone of process.env.ONLY ? [] : [false, true]) { const T = phone ? 'phone ' : 'desk ', p = await open('e/Finder', { width: phone ? 390 : 1000, height: 820, touch: phone, nogl: !!process.env.NOGL, timeout: 40000, theme: phone ? 'dark' : 'light' }), press = (l) => phone ? l.tap() : l.click()
    const map = p.getByRole('group', { name: 'Our shops' }).or(p.getByRole('region', { name: 'Our shops' })).first(), at = () => p.locator('[data-at]').textContent()
    await K.shot(p, T + 'all'); await press(p.getByRole('option', { name: 'Vake Park' })); await p.waitForTimeout(2500); await K.shot(p, T + 'Vake'); let r = await K.audit(p); ok(T + 'words', !r.length, r.join('|'))
    await press(p.getByRole('button', { name: 'Collect here' })); ok(T + 'booked', await p.locator('[data-book]').textContent() === 'vake')
    const f = p.getByRole('textbox', { name: 'Search shops' }).or(p.getByRole('searchbox')).first(); await f.fill('bat'); await p.waitForTimeout(700); await K.shot(p, T + 'filtered'); await press(p.getByRole('option', { name: 'Batumi' })); await p.waitForTimeout(3000); await K.shot(p, T + 'Batumi'); ok(T + 'card', await p.getByText('By the sea').isVisible())
    await f.fill(''); await p.waitForTimeout(500); await press(p.getByRole('button', { name: 'Show all' })); await p.waitForTimeout(3000); await K.shot(p, T + 'show all')
    const kept = await p.evaluate(() => localStorage.view); await p.reload(); await p.waitForTimeout(1500); await K.shot(p, T + 'again'); ok(T + 'kept view', !!kept, kept); ok(T + 'reload tells nothing', kept === await p.evaluate(() => localStorage.view)); await p.done() }
  for (const phone of [false, true]) { const T = phone ? 'phone ' : 'desk ', p = await open('e/Budget', { width: phone ? 390 : 1000, height: 820, touch: phone, lang: 'de', theme: phone ? 'light' : 'dark' }); const b = await p.getByRole('slider').first().boundingBox()
    if (phone) await p.touchscreen.tap(b.x + b.width * .3, b.y + b.height * .5); else await p.mouse.move(b.x + b.width * .3, b.y + b.height * .5, { steps: 5 }); await p.waitForTimeout(1200); await K.shot(p, T + 'tree'); const r = await K.audit(p); ok(T + 'tree words', !r.length, r.join('|'))
    await p.getByText('2026').last().click({ force: true }); await p.waitForTimeout(1500); await K.shot(p, T + '2026'); if (!phone) { await p.getByRole('slider').first().focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900); await K.shot(p, T + 'keys'); ok('said', true, await p.getByRole('slider').first().getAttribute('aria-valuetext')) } await p.done() }
  await K.sheet(browser, process.env.ONLY ? 'e2.png' : 'e.png', 6, 420)
}
