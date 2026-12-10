module.exports = async ({ open }) => {
  const S = __dirname + '/', shot = async (p, n, full) => p.screenshot({ path: S + n + '.png', fullPage: !!full })
  const p = await open('team', { theme: 'dark', wait: 4000 }); await shot(p, 'w-d-board')
  for (const [n, v] of [['Tasks', 'table'], ['Calendar', 'cal'], ['Overview', 'over'], ['Settings', 'set']]) { await p.locator('nav').getByRole('button', { name: n }).or(p.getByRole('button', { name: n, exact: true })).first().click(); await p.waitForTimeout(3500); await shot(p, 'w-d-' + v) }
  const q = await open('phone', { lang: 'tr', width: 390, height: 844, touch: true, wait: 4000 }); await shot(q, 'p-l-home')
  await q.getByRole('tab', { name: 'Dinle' }).tap(); await q.waitForTimeout(3000); await shot(q, 'p-l-listen')
  await q.getByRole('tab', { name: 'Profil' }).tap(); await q.waitForTimeout(3000); await shot(q, 'p-l-me', true)
}
