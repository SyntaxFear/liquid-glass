const K = require('./kit.cjs')
module.exports = async ({ open, ok, browser }) => {
  for (const [theme, phone] of JSON.parse(process.env.V)) { const p = await open('glass-call-controls-basic,glass-call-controls-incoming', { theme, phone }); const P = async (n) => { const b = p.getByRole('button', { name: n, exact: true }); await (phone ? b.tap() : b.click()) }; await K.shot(p, theme, 'main'); await P('Mute'); await P('Stop video'); await p.waitForTimeout(700); await K.shot(p, 'muted', '[data-stage]'); await P('Answer'); await p.waitForTimeout(500); await K.shot(p, 'waits', '[data-stage] >> nth=1'); await p.waitForTimeout(1500); console.log(await K.focus(p)); await K.shot(p, 'talks', '[data-stage] >> nth=1'); await p.getByRole('button', { name: 'Leave' }).nth(0).click(); await p.waitForTimeout(700); console.log(await K.focus(p)); await K.shot(p, 'ended', 'main'); await p.context().close() }
  await K.sheet(browser, 'd6' + process.env.N + '.png', 5, 380)
}
