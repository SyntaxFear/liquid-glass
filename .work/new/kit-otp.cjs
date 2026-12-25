module.exports = async ({ open, ok, settle }) => {
  const said = (p) => p.locator('output').textContent()
  for (const where of [0, 1, 2, 3, 'tab', 'away', 'none']) {
    const p = await open('kit-otp/Wrong', { nogl: true }); await p.locator('input').focus(); await p.keyboard.type('1234', { delay: 40 }); await settle(p, 500); const at = await said(p)
    const cell = async (i) => { const b = await p.locator('[data-glass-host]').nth(i).boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2) }
    if (typeof where === 'number') await cell(where)
    if (where === 'tab') { await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab') }
    if (where === 'away') { await p.getByText('Elsewhere').click(); await cell(1) }
    await settle(p, 100); await p.keyboard.type('9876', { delay: 40 }); await settle(p, 300)
    ok(`wrong, then ${typeof where === 'number' ? `a press on cell ${where + 1}` : where}: the next code takes its place`, at === '1234 wrong' && (await said(p)) === '9876', `${at} → ${await said(p)}`); await p.done()
  }
}
