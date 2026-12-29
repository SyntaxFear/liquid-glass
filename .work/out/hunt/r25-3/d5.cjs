const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  for (const [theme, phone] of JSON.parse(process.env.V)) { const p = await open('glass-result-page-basic', { theme, phone }); const B = (n) => { const b = p.getByRole('button', { name: n }); return phone ? b.tap() : b.click() }; await K.shot(p, theme, '[data-stage]'); await p.waitForTimeout(3200); await p.waitForTimeout(150); await K.shot(p, 'mid', '[data-stage]'); await p.waitForTimeout(900); await K.shot(p, 'done', '[data-stage]'); console.log(await K.focus(p), await K.audit(p)); await B('Once more'); await p.waitForTimeout(500); console.log(await K.focus(p)); await p.context().close()
    const q = await open('glass-result-page-panel', { theme, phone, nogl: theme === 'light' }); await K.shot(q, 'panel', '[data-stage]'); const b = q.getByRole('button', { name: 'Use another card' }); await (phone ? b.tap() : (await b.focus(), q.keyboard.press('Enter'))); await q.waitForTimeout(800); console.log(await K.focus(q)); await K.shot(q, 'paid', '[data-stage]'); await q.context().close() }
  await K.sheet(browser, 'd5'+process.env.N+'.png', 10, 200)
}
