const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  for (const theme of ['dark', 'light']) for (const phone of [false, true]) { const p = await open('glass-ticket-basic,glass-ticket-glass,glass-ticket-status', { theme, phone, height: 1300 }); await K.shot(p, theme + phone, 'main'); const b = p.getByRole('button', { name: 'Read at the gate' }); await (phone ? b.tap() : b.click()); await p.waitForTimeout(120); await K.shot(p, 'used mid', '[data-stage] >> nth=2'); await p.waitForTimeout(700); await K.shot(p, 'used', '[data-stage] >> nth=2'); if (!phone) { await b.press('Space'); await p.waitForTimeout(500); console.log(await b.getAttribute('aria-pressed'), await p.locator('[data-stage] >> nth=2').ariaSnapshot()) } console.log(await K.audit(p)); await p.context().close() }
  await K.sheet(browser, 'd2.png', 6, 330)
}
