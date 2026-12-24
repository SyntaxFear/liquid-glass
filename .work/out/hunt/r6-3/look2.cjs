module.exports = async ({ open }) => {
  const S = __dirname + '/', w = (p, m) => p.waitForTimeout(m), shot = (p, n) => p.screenshot({ path: S + 'look-' + n + '.png' })
  let p
  p = await open('team', { lang: 'tr', width: 800, height: 700, theme: 'dark', wait: 4000 }); await p.locator('nav').getByRole('button', { name: 'Ayarlar' }).or(p.getByRole('button', { name: 'Ayarlar', exact: true })).first().click(); await w(p, 4000); await shot(p, 'd-settings'); await p.keyboard.press('Escape'); await w(p, 2500); await p.getByRole('button', { name: 'Bildirimler', exact: true }).click(); await w(p, 4000); await shot(p, 'e-bell'); await p.context().close()
}
