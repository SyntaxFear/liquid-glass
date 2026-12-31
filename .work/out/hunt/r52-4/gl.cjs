module.exports = async ({ open, settle }) => {
  const T = process.env.THEME || 'light'
  const p = await open('gl/App', { width: 1280, height: 1000, theme: T, wait: 5000 }); await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${__dirname}/gl${T}1.png` })
  await p.getByRole('toolbar', { name: 'Apps' }).getByRole('button', { name: /^Map/ }).click(); await settle(p, 2500); await p.getByRole('list', { name: 'All chargers' }).getByRole('button', { name: /Charger 9/ }).click(); await settle(p, 3000); await p.screenshot({ path: `${__dirname}/gl${T}2.png` }); await p.keyboard.press('Escape'); await settle(p, 1200)
  await p.getByRole('toolbar', { name: 'Apps' }).getByRole('button', { name: /^Parking/ }).click(); await settle(p, 1500); await p.getByRole('listbox', { name: 'hours' }).focus(); await p.keyboard.press('Enter'); await p.keyboard.press('ArrowDown'); await settle(p, 900); await p.getByRole('button', { name: 'Pay', exact: true }).click(); await settle(p, 1500); await p.evaluate(() => scrollTo(0, 1e5)); await settle(p, 2500); await p.screenshot({ path: `${__dirname}/gl${T}3.png` }); await p.done()
}
