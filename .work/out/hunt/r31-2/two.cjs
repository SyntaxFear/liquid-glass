const O = __dirname
module.exports = async ({ open, ok, settle }) => {
  const S = (n, f, o = {}) => (async () => { const p = await open('two/' + n, { nogl: true, ...o }); try { await f(p) } catch (e) { ok(n + ' ran', false, e.message.slice(0, 400)); await p.screenshot({ path: O + '/fail-' + n + '.png' }) } await p.done() })()
  await S('Many', async (p) => {
    const b = await p.locator('[data-transfer=from] [role=option]').nth(1).boundingBox(); for (let i = 0; i < 3; i++) { await p.mouse.click(b.x + 80, b.y + 15, { clickCount: 1 }); await p.mouse.down({ clickCount: 2 }); await p.mouse.up({ clickCount: 2 }); await settle(p, 260) }
    await settle(p, 500); console.log('   three double presses:', await p.locator('[data-out]').textContent(), 'ticked', await p.locator('[aria-selected=true]').allTextContents())
    const o = await p.locator('[data-transfer=from] [role=option]').nth(0).boundingBox(); await p.mouse.click(o.x + 50, o.y + 10); await p.keyboard.press('Control+a'); await settle(p, 100); console.log('   Ctrl+A ticks', await p.locator('[aria-selected=true]').count()); await p.keyboard.press('End'); await p.keyboard.press('Space'); await p.keyboard.press('Shift+ArrowUp'); console.log('   ', await p.locator('[aria-selected=true]').count())
  })
  for (const theme of ['light', 'dark']) await S('Board', async (p) => {
    await p.mouse.move(250, 160); await settle(p, 500); await p.screenshot({ path: O + `/board-${theme}.png` }); await p.getByRole('button', { name: /Last a|Range/ }).or(p.getByRole('combobox')).first().click(); await settle(p, 1500); await p.screenshot({ path: O + `/board2-${theme}.png` })
  }, { nogl: false, theme, wait: 2000 })
  await S('Night', async (p) => {
    const g = []; const shot = async (n) => { await settle(p, 1300); await p.screenshot({ path: O + `/night-${n}.png`, clip: { x: 0, y: 0, width: 760, height: 150 } }) }
    await shot(1); await p.getByText('little').click(); await shot(2); await p.getByText('full').click(); await shot(3); await p.getByText('dark').click(); await shot(4); await p.getByText('none').click(); await shot(5)
  }, { nogl: false, wait: 1500 })
  await S('Cookies', async (p) => {
    await p.getByRole('button', { name: 'Choose' }).tap(); await settle(p, 500); await p.screenshot({ path: O + '/ck1.png' }); const s = p.getByRole('switch', { name: 'Category 6' }); await s.scrollIntoViewIfNeeded(); await s.tap(); await p.getByRole('button', { name: 'Save choice' }).tap(); await settle(p, 500); ok('saved', /"c6":true/.test(await p.evaluate(() => localStorage['cookie-consent'])))
  }, { width: 340, height: 560, touch: true })
  await S('Cookies', async (p) => { await p.getByText('Buy').click(); await settle(p, 1500); await p.screenshot({ path: O + '/ck2.png' }) }, { nogl: false, theme: 'dark', wait: 1500 })
  await S('Folded', async (p) => { await p.getByRole('button', { name: 'Show receipt' }).click(); await settle(p, 1000); for (let i = 0; i < 3; i++) await p.getByText('More').click(); await settle(p, 500); await p.screenshot({ path: O + '/fold.png', fullPage: true }) }, {})
}
