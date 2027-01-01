const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('recipes/App', { width: 1280, height: 860, theme: 'dark' }); const B = (n, o = {}) => p.getByRole('button', { name: n, exact: true, ...o })
  await B('Only necessary').click(); await settle(p, 500); const buy = p.getByRole('button', { name: /Buy it all|Try again/ })
  for (const r of ['Barley soup', 'Plum cake']) {
    await B('Cook ' + r).click(); await settle(p, 900)
    await p.getByRole('listbox').nth(1).focus(); await p.keyboard.press('ArrowDown'); await settle(p, 500)
    await buy.click(); await settle(p, 1500); await buy.click(); await p.getByRole('dialog').waitFor(); await settle(p, 1500); if (r[0] === 'B') await pic(p, 'c4a')
    await B('All my shopping').click(); await settle(p, 900); console.log('orders', await focus(p)); await pic(p, 'c4b'); if (r[0] === 'B') { await p.getByRole('link', { name: 'Recipes' }).first().click(); await settle(p, 800) }
  }
  await p.getByRole('button', { name: /^Account/ }).click(); await p.getByRole('menuitem', { name: 'Light or dark' }).click(); await settle(p, 1500); await pic(p, 'c4c')
  await p.getByRole('link', { name: 'Recipes' }).first().click(); await settle(p, 1200); await pic(p, 'c4d')
  await p.done()
}
