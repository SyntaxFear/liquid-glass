module.exports = async ({ open, ok }) => {
  for (const touch of [false, true]) {
    let p = await open('kinds/Steps', { nogl: true, width: touch ? 390 : 1000, height: 800, wait: 500, touch })
    const kb = p.getByRole('group', { name: 'Keyboard' })
    const hit = async (v) => { const b = kb.locator(`[data-glass-key="${v}"]`); await (touch ? b.tap() : b.click()); await p.waitForTimeout(80) }
    for (const c of 'anna') await hit(c); await hit('Enter'); await p.waitForTimeout(400)
    for (const c of 'rome') await hit(c); await hit('Enter'); await p.waitForTimeout(400)
    const at = await p.locator('#at').innerText(); ok('two steps ' + touch, at === '2 anna+rome', at); await hit('a'); await p.done()
    p = await open('kinds/Upper', { nogl: true, width: touch ? 390 : 1000, height: 800, wait: 500, touch })
    const kb2 = p.getByRole('group', { name: 'Keyboard' }); const hit2 = async (v) => { const b = kb2.locator(`[data-glass-key="${v}"]`); await (touch ? b.tap() : b.click()); await p.waitForTimeout(80) }
    await p.locator('input').first().click(); for (const c of 'sea') await hit2(c); await hit2('Enter'); for (const c of 'bay') await hit2(c)
    const v = await p.locator('input').first().inputValue(), t = await p.locator('main').last().innerText(); ok('rewritten ' + touch, v === 'BAY' && /SA/.test(t), v + t.slice(0, 40)); await p.done()
  }
}
