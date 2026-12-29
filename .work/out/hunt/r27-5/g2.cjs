module.exports = async ({ open, settle, ok }) => {
  const TH = process.env.TH || 'dark', gl = { theme: TH, width: 390, height: 700, touch: true, timeout: 60000 }
  const shot = async (p, n) => { console.log(n, 'page', await p.evaluate(() => document.documentElement.scrollWidth)); await p.screenshot({ path: `${__dirname}/${n}.png` }); await p.done() }
  let p = await open('g2/Look', gl); await p.getByRole('button', { name: /One/ }).tap(); await settle(p, 1500); await shot(p, 'g-look')
  p = await open('g2/Grad', gl); await p.getByRole('button', { name: /Cover/ }).tap(); await settle(p, 1500); await shot(p, 'g-grad')
  p = await open('g2/Seats', { ...gl, height: 300 }); await p.getByRole('checkbox', { name: 'A 1' }).tap(); await settle(p, 300); await shot(p, 'g-seat')
  p = await open('g2/Tree', { ...gl, height: 420 }); await p.getByText('Travel').tap(); await settle(p, 700); await shot(p, 'g-tree')
  p = await open('g2/Addr', gl); await shot(p, 'g-addr')
}
