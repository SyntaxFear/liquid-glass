const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('roast/App', { nogl: true, width: 390, height: 844, touch: true })
  const tab = async (n) => { await p.getByRole('tab', { name: n }).tap(); await settle(p, 700) }
  await pic(p, 'o1a'); ok('no wider', (await wide(p)) <= 0)
  const ch = p.getByRole('slider', { name: 'Santos, price' }); const b = await ch.boundingBox(); await p.touchscreen.tap(b.x + 150, b.y + 100); await settle(p, 700); await pic(p, 'o1b'); console.log(await p.locator('[data-limit]').textContent())
  await p.getByRole('button', { name: 'Next trade' }).tap(); await settle(p, 700); await p.getByRole('radio', { name: 'Weeks' }).tap(); await settle(p, 1700); await pic(p, 'o1c'); console.log(await ch.getAttribute('aria-valuetext'))
  await p.getByRole('button', { name: 'Buy' }).tap(); await settle(p, 900); await pic(p, 'o1d'); await p.getByRole('dialog').getByRole('button', { name: 'Buy' }).tap(); await settle(p, 600); await pic(p, 'o1e'); console.log(await focus(p)); await settle(p, 1200); await pic(p, 'o1f'); console.log(await focus(p)); await p.getByRole('button', { name: 'Try again' }).tap(); await settle(p, 300); console.log(await focus(p)); await settle(p, 1600); await pic(p, 'o1g'); console.log(await focus(p)); await p.getByRole('button', { name: 'Good' }).tap(); await settle(p, 800)
  await tab('Stock'); await pic(p, 'o1h'); await p.getByRole('button', { name: 'Start the camera' }).tap(); await settle(p, 700); await p.evaluate(() => (window.codes = ['4006381333931'])); await settle(p, 900); await pic(p, 'o1i'); await p.evaluate(() => (window.codes = [])); await settle(p, 1700); await p.evaluate(() => (window.codes = ['9780201379624'])); await settle(p, 900); await p.evaluate(() => (window.codes = [])); await pic(p, 'o1j')
  await p.getByRole('button', { name: 'Undo' }).first().tap(); await settle(p, 900); await pic(p, 'o1k'); console.log(await p.getByText('kg in the house').textContent())
  await tab('Blends'); console.log('scanner', await p.evaluate(() => document.querySelectorAll('video').length)); await pic(p, 'o1l'); await tab('Stock'); await settle(p, 500); await pic(p, 'o1m'); ok('no wider', (await wide(p)) <= 0)
  await p.done()
}
