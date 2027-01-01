module.exports = async (x) => {
  const { settle, ok } = x, { p, step, b, hit, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r58-7/lib.cjs').start(x, 'pot/App', 'g3', { width: 1000, height: 800 })
  const th = (q) => (q ?? p).evaluate(() => document.querySelector('#sign').dataset.theme)
  await settle(p, 1500); await step('accept', () => hit(b('Accept all')), 1500)
  await hit(p.getByRole('radio', { name: 'Dark' })); await settle(p, 300); await hit(p.getByRole('radio', { name: 'System' })); await settle(p, 300)
  ok('system light', (await th()) === 'light', await th()); await p.emulateMedia({ colorScheme: 'dark' }); await settle(p, 400); ok('follows dark', (await th()) === 'dark', await th()); await p.emulateMedia({ colorScheme: 'light' }); await settle(p, 400); ok('and light', (await th()) === 'light', await th())
  const q = await p.context().newPage(); await q.goto(p.url()); await settle(q, 2000); await q.getByRole('radio', { name: 'Dark' }).click(); await settle(p, 500); ok('the other tab goes along', (await th()) === 'dark', await th()); ok('no card in it', !(await q.getByRole('dialog').count())); await q.close()
  await step('fonts', () => hit(p.getByRole('combobox', { name: 'Font' })), 2500, 'fonts'); await p.keyboard.press('Escape')
  await step('kiln', () => hit(p.getByRole('tab', { name: 'Kiln' })), 3000, 'kiln')
  await step('drag', async () => { const r = await p.getByText('Celadon', { exact: true }).first().boundingBox(); await p.mouse.move(r.x + 30, r.y - 60); await p.mouse.down(); await p.mouse.move(r.x + 120, r.y - 50, { steps: 5 }); await pic('drag'); await p.mouse.move(r.x + 330, r.y - 50, { steps: 5 }); await p.mouse.up() }, 1800, 'dragged')
  await step('club', () => hit(p.getByRole('tab', { name: 'Club' })), 2000); await step('down', () => p.getByRole('region', { name: 'Club' }).evaluate((e) => e.scrollTo(0, 250)), 2500, 'club')
  await p.done()
}
