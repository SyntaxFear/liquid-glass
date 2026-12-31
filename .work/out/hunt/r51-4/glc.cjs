module.exports = async ({ open, ok, settle }) => {
  const p = await open('glc/Bank', { theme: 'dark', width: 390, height: 844, touch: true, wait: 1500 }); const b = (x) => p.getByRole('button', { name: x, exact: true })
  await b('Continue with email').tap(); await settle(p, 1500); await p.locator('input').first().focus(); await p.keyboard.type('2580'); await settle(p, 1500)
  await p.getByRole('tab', { name: 'Pay' }).tap(); await settle(p, 900); await b('4').tap(); await b('Split').tap(); for (const t of [600, 1500, 2500, 5000]) { await settle(p, t); await p.screenshot({ path: `${__dirname}/v${t}.png` }) }
  await p.getByRole('dialog').getByRole('button', { name: '7', exact: true }).tap(); await settle(p, 4000); await p.screenshot({ path: `${__dirname}/v9.png` }); await p.done()
}
