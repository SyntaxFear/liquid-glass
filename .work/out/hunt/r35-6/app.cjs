module.exports = async ({ open, ok, settle }) => {
  const pick = async (p, name) => { await p.getByRole('button', { name: 'Apps' }).click(); await settle(p, 700); await p.locator('[data-glass-app]', { hasText: name }).click(); await settle(p, 700) }
  for (const s of ['Hash', 'Fixed']) {
    const p = await open('app/' + s, { nogl: true })
    await pick(p, 'Docs'); ok(s + ': Docs is gone to', p.url().endsWith('#docs'), p.url().slice(-8))
    await p.goBack(); await settle(p, 600)
    await pick(p, 'Docs'); ok(s + ': after Back it can be gone to again', p.url().endsWith('#docs'), p.url().slice(-8))
    await p.done()
  }
  let p = await open('app/Links', { nogl: true }); await p.evaluate(() => { window.here = 1 }); await pick(p, 'Mail'); ok('the open app only closes the pane', await p.evaluate(() => window.here === 1)); await pick(p, 'Docs').catch(() => {}); ok('Docs', /page=docs/.test(p.url())); await p.done()
  p = await open('app/Slots', { nogl: true }); await p.getByRole('button', { name: 'Apps' }).click(); await settle(p, 800); await p.screenshot({ path: __dirname + '/app1.png' })
  const f = await p.locator('[data-glass-app]').nth(3).boundingBox(); await p.mouse.click(f.x + 6, f.y + 6); await settle(p, 600); ok('corner picks', (await p.locator('output').textContent()) === '1 d', await p.locator('output').textContent())
  await p.getByRole('button', { name: 'None' }).click(); await settle(p, 800); await p.screenshot({ path: __dirname + '/app2.png' }); await p.getByText('Get apps').click(); ok('link in empty', p.url().endsWith('#get')); await p.keyboard.press('Escape'); await settle(p, 500); await p.getByRole('button', { name: 'Zero' }).click(); await settle(p, 800); await p.screenshot({ path: __dirname + '/app3.png' }); await p.done()
}
