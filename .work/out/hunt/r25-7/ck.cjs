module.exports = async ({ open, ok }) => {
  for (const touch of [true, false]) {
    const p = await open('ck/Shop', { nogl: true, width: touch ? 390 : 1100, height: 780, touch, theme: 'dark' }); const go = (l) => touch ? l.tap({ timeout: 4000 }) : l.click({ timeout: 4000 })
    await p.waitForTimeout(600)
    await go(p.getByText('Menu', { exact: true })); await p.waitForTimeout(1000); await p.screenshot({ path: __dirname + `/ck-sheet${+touch}.png` })
    try { await go(p.getByText('Cart')); ok('sheet button pressed under unanswered card ' + touch, (await p.locator('[data-log]').textContent()).includes('cart')) } catch (e) { ok('sheet reachable ' + touch, false, e.message.slice(0, 600)) }
    await p.keyboard.press('Escape'); await p.waitForTimeout(800)
    await go(p.getByText('Dialog', { exact: true })); await p.waitForTimeout(900); await p.screenshot({ path: __dirname + `/ck-dialog${+touch}.png` })
    await p.keyboard.press('Escape'); await p.waitForTimeout(700)
    await go(p.getByRole('button', { name: 'Only necessary' })); await p.waitForTimeout(800)
    console.log(await p.locator('[data-log]').textContent(), await p.locator('[data-choice]').textContent())
    await go(p.getByText('More', { exact: true })); await p.waitForTimeout(600); await go(p.getByText('Cookie settings')); await p.waitForTimeout(900)
    ok('asked from menu', await p.getByText('Save choice').isVisible()); 
    await go(p.getByRole('switch', { name: 'Adverts' })); await go(p.getByText('Save choice')); await p.waitForTimeout(800); console.log(await p.locator('[data-choice]').textContent())
    await go(p.getByText('Dialog', { exact: true })); await p.waitForTimeout(900); await go(p.getByText('Cookies in dialog')); await p.waitForTimeout(900); await p.screenshot({ path: __dirname + `/ck-ask${+touch}.png` })
    const hit = await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Accept all')); if (!b) return 'no card'; const r = b.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('button')?.textContent ?? 'covered' }); console.log('asked in dialog: hit', hit)
    await p.reload(); await p.waitForTimeout(1500); console.log('after reload', await p.locator('[data-choice]').textContent(), await p.getByText('Accept all').count()); await p.done()
  }
  const p = await open('ck/Server', { nogl: true }); await p.waitForTimeout(900); await p.getByText('Accept all').click(); await p.waitForTimeout(100); await p.getByText('Accept all').click({ timeout: 800 }).catch(() => {}); await p.waitForTimeout(900); console.log('server', await p.locator('[data-log]').textContent(), await p.getByText('Accept all').count()); await p.done()
}
