module.exports = require('./drv.cjs')('choirg/App', 'h', async ({ p, w, btn, key, step }) => {
  const go = (n) => p.getByRole('tab', { name: n }).or(p.getByRole('navigation').getByRole('button', { name: n })).first().click()
  await step('eq', async () => { await p.getByRole('combobox', { name: /Hear/ }).click(); await w(1200); await p.getByRole('option', { name: 'The basses' }).click(); await p.evaluate(() => scrollTo(0, 300)); await w(500); await p.evaluate(() => scrollTo(0, 60)) }, 2500)
  await step('call', async () => { await go('Rehearse'); await w(1500); await btn('Join').click(); await w(1500); await btn('Join').click() }, 3500)
  await step('member', () => go('Member'), 2500)
  await step('month', () => p.getByRole('button', { name: /Member from/ }).click(), 2500)
  await step('sheet', async () => { await key('Escape'); await w(800); await btn('Choose Singer').click(); await w(2500); if (await btn('Choose Singer').count()) await btn('Choose Singer').click(); await w(2500); await go('Post'); await w(1500); await btn('Give an address').click() }, 3500)
})
