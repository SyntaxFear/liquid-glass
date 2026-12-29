module.exports = async ({ open, ok, settle }) => {
  const p = await open('jump/Far', { nogl: true, width: 1280, height: 800 })
  await p.getByRole('button', { name: 'Top' }).click(); await p.evaluate(() => scrollTo(0, 1000)); await settle(p, 300)
  for (let i = 0; i < 2; i++) { const y = await p.evaluate(() => scrollY); await p.getByRole('button', { name: /More/ }).nth(1).click(); await settle(p, 400); await p.getByRole('menuitem', { name: 'Remove' }).click(); await settle(p, 1200); const z = await p.evaluate(() => scrollY); ok('the page stands still', Math.abs(y - z) < 3, `${y} ${z} ${await p.evaluate(() => document.activeElement.textContent.slice(0, 30))}`) }
  await p.done()
}
