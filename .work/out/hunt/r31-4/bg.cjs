module.exports = async ({ open, settle }) => { for (const theme of ['light', 'dark']) {
  let p = await open('bg/Glass', { theme, width: 640, height: 760 }); await settle(p, 1000); await p.getByRole('button', { name: /Icon of Water/ }).click(); await settle(p, 4000); await p.screenshot({ path: `/tmp/h4/i-${theme}.png` }); await p.done()
  p = await open('bg/Park', { theme, width: 390, height: 760 }); await p.getByRole('button', { name: /^Parking/ }).click(); await settle(p, 3500); await p.screenshot({ path: `/tmp/h4/p-${theme}.png` }); await p.done()
  p = await open('bg/Shell', { theme, width: 390, height: 760 }); await p.getByText('To four').click(); await settle(p, 3000); await p.screenshot({ path: `/tmp/h4/s-${theme}.png` }); await p.done()
} }
