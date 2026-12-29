const O = __dirname
module.exports = async ({ open, ok, settle }) => {
  for (const touch of [false, true]) {
    const p = await open('k/Kiosk', { width: touch ? 390 : 1000, height: 900, touch, nogl: true }); p.setDefaultTimeout(6000)
    const hit = async (k) => { const l = p.locator(`[data-glass-key="${k}"]`); touch ? await l.tap() : await l.click() }
    const f = p.getByLabel('Phone', { exact: true }).first(); await f.click(); await hit('to:signs'); for (const c of '555123') await hit(c); console.log(touch, 'phone', await f.inputValue()); await p.screenshot({ path: `${O}/k${touch}.png` })
    await hit('to:letters'); const t = p.getByRole('combobox', { name: 'Tags' }).or(p.getByRole('textbox', { name: 'Tags' })).first(); try { touch ? await t.tap() : await t.click() } catch (e) { console.log(e.message.slice(0, 900)) }
    for (const c of ['s', 'e', 'a', 'Enter', 's', 'u', 'n', 'Enter']) await hit(c).catch((e) => console.log(c, e.message.slice(0, 700))); await settle(p, 400); await p.screenshot({ path: `${O}/k2${touch}.png` }); await p.done()
  }
}
