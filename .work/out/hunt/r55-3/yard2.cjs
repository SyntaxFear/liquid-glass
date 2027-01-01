const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('yard/App', { nogl: true, width: 1280, height: 860 }); const B = (n, o = {}) => p.getByRole('button', { name: n, exact: true, ...o })
  await B('Costs').click(); await settle(p, 800); await pic(p, 'y2a'); const C = () => p.locator('[data-chosen]').textContent(); const row = (n) => p.getByRole('row', { name: new RegExp(n) })
  await row('^(Select )?Skua|Skua').first().click(); await settle(p, 300); await pic(p, 'y2b'); await settle(p, 1000); await pic(p, 'y2c')
  console.log('rows', (await p.getByRole('row').allInnerTexts()).map((x) => x.replace(/\s+/g, ' ')))
  await p.getByText('Skua', { exact: true }).click(); await settle(p, 1400); await p.getByText('Dunlin', { exact: true }).click(); await settle(p, 1400); await pic(p, 'y2d')
  await p.getByRole('checkbox').nth(0).click(); await settle(p, 300); console.log('all', await C()); await p.getByRole('checkbox').nth(0).click(); console.log('none', await C())
  await p.getByRole('checkbox').nth(1).click(); console.log('petrel', await C()); await pic(p, 'y2e')
  await B('Write the bill').click(); await settle(p, 1000); await pic(p, 'y2f'); await B('Not yet').click(); await settle(p, 500); console.log('focus', await focus(p))
  // keys: shut petrel with the focus deep inside
  await p.getByText('Work', { exact: true }).click(); await settle(p, 500); const r = p.getByRole('row', { name: /Sanding/ }); await r.focus(); await p.keyboard.press('Space'); console.log('space', await C()); await p.keyboard.press('ArrowLeft'); console.log(await focus(p)); await p.keyboard.press('ArrowLeft'); await settle(p, 500); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await settle(p, 500); console.log(await focus(p)); await p.keyboard.type('s'); console.log(await focus(p)); await pic(p, 'y2g')
  await B('Write the bill').click(); await settle(p, 600); await B('Send it').click(); await settle(p, 800); console.log('sent', await C(), await focus(p)); await pic(p, 'y2h')
  await B('Who asked').click(); await settle(p, 1000); await pic(p, 'y2i'); const s = p.getByRole('slider', { name: /question/ }); await s.focus(); await p.keyboard.press('End'); await settle(p, 500); console.log(await s.getAttribute('aria-valuetext'), await p.locator('[data-step]').textContent())
  await p.getByText('Last winter').click(); await settle(p, 1200); console.log(await s.getAttribute('aria-valuetext'), await p.locator('[data-step]').textContent(), await focus(p)); await pic(p, 'y2j')
  const b = await s.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 30); await settle(p, 600); await pic(p, 'y2k'); console.log(await p.locator('[data-step]').textContent()); await p.getByText('This winter').click(); await settle(p, 900); await pic(p, 'y2l'); console.log(await p.locator('[data-step]').textContent())
  await p.done()
}
