const D = __dirname.replace(/run-.*$/, '')
module.exports = async ({ open, settle }) => { const p = await open('pots/App', { width: 1100, height: 760, theme: process.env.TH || 'light', wait: 3000 }); const t = process.env.TH || 'light'
 await p.evaluate(() => scrollTo(0, 700)); await settle(p, 1500); await p.screenshot({ path: D + `g-${t}1.png` })
 await p.evaluate(() => scrollTo(0, 99999)); await settle(p, 1500); await p.screenshot({ path: D + `g-${t}2.png` })
 await p.evaluate(() => scrollTo(0, 0)); await p.getByRole('button', { name: 'Glaze your own' }).click(); await settle(p, 1500); await p.locator('main [data-slot=color-picker] button').first().click(); await settle(p, 2500); await p.screenshot({ path: D + `g-${t}3.png` })
 await p.done() }
