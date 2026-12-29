module.exports = async ({ open, settle }) => {
  const TH = process.env.TH || 'light'
  const shot = async (p, n) => { await p.screenshot({ path: `${__dirname}/${n}.png` }); await p.done() }
  let p = await open('g1/Isle', { theme: TH, width: 390, height: 260, timeout: 60000 }); await p.getByRole('button', { name: /Pasta/ }).click(); await settle(p, 1500); await shot(p, 'g-isle')
  p = await open('g1/Watch', { theme: TH, width: 640, height: 400, timeout: 60000 }); await p.getByRole('button', { name: 'Start' }).first().click(); for (let i = 0; i < 3; i++) { await settle(p, 200 + 150 * i); await p.getByRole('button', { name: 'Lap', exact: true }).click() } await settle(p, 700); await shot(p, 'g-watch')
  p = await open('g1/Board', { theme: TH, width: 390, height: 620, timeout: 60000 }); await shot(p, 'g-board')
}
