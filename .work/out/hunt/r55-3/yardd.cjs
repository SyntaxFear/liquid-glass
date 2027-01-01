const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('yard/App', { nogl: true, width: 1100, height: 760, dir: 'rtl', lang: 'ar' }); const B = (n, o = {}) => p.getByRole('button', { name: n, exact: true, ...o })
  await p.getByRole('slider', { name: /winter/ }).focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Space'); await settle(p, 700); console.log(await p.locator('[data-float]').textContent()); await pic(p, 'yda')
  await B('Costs').click(); await settle(p, 500); await p.getByText('Dunlin', { exact: true }).click(); await settle(p, 1200); await p.getByRole('checkbox').nth(1).click(); await B('Write the bill').click(); await settle(p, 900); await pic(p, 'ydb'); await p.keyboard.press('Escape'); await settle(p, 400)
  await B('Who asked').click(); await settle(p, 500); await p.getByRole('slider').first().focus(); await p.keyboard.press('ArrowDown'); await settle(p, 400); await pic(p, 'ydc'); await B('Berths').click(); await settle(p, 700); await p.getByRole('button', { name: /^Crane at/ }).click(); await settle(p, 1200); await p.keyboard.press('ArrowLeft'); console.log(await focus(p)); await pic(p, 'ydd')
  await p.done()
}
