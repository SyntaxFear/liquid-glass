module.exports = async ({ open, ok, settle }) => {
  const p = await open('shop/Shop', { theme: 'light', width: 1100, height: 900 }); await settle(p, 1000)
  for (const sc of [0, 500]) { await p.evaluate((y) => scrollTo(0, y), 0); await p.getByRole('button', { name: /^Ana/ }).first().click(); await settle(p, 700); await p.keyboard.press('Space'); await settle(p, 2500); await p.screenshot({ path: `${process.env.DIR}/w-a${sc}.png` }); await p.evaluate(() => dispatchEvent(new Event('resize'))); await settle(p, 1500); await p.screenshot({ path: `${process.env.DIR}/w-b${sc}.png` }); await p.keyboard.press('Escape'); await settle(p, 900); break }
  await p.done()
}
