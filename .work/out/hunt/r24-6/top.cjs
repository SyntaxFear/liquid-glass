const D = __dirname
module.exports = async ({ open, ok }) => {
  for (const [i, o] of [{ theme: 'dark', nogl: true }, { phone: true, nogl: true }, {}].entries()) for (const d of ['basic', 'progress']) { const p = await open('glass-back-to-top-' + d, o), b = p.getByRole('button', { name: 'Back to top' }), box = p.getByRole('region', { name: 'Log' })
    if (i == 2) await p.screenshot({ path: `${D}/tt${d}.png` })
    for (let k = 0; k < 2; k++) { await (o.phone ? b.tap() : b.click()); await p.waitForTimeout(900); ok(d + ' up', await box.evaluate((e) => e.scrollTop) === 0 && !await b.count()); await box.focus(); await p.keyboard.press('End'); await p.waitForTimeout(900); ok('back', await b.count() === 1) }
    await b.focus(); await p.keyboard.press('Space'); await p.waitForTimeout(900); ok('key', !await b.count()); if (i == 2) await p.screenshot({ path: `${D}/tu${d}.png` }); await p.context().close() }
}
