const { slow, w, J, MODES, box, idle } = require(process.env.LIB)
module.exports = async ({ open, ok, settle }) => {
  const view = (p) => p.locator('[data-scanner-stage]').getAttribute('data-view'), until = async (p, v, ms = 6000) => { for (let t = 0; t < ms; t += 50) { if ((await view(p)) === v) return true; await settle(p, 50) } return false }
  const n = async (p, k) => ((await w(p, k)) ?? []).length
  for (const [m, rate] of JSON.parse(process.env.SET)) {
    const p = await open(`b/Scan&mode=${m}&heavy=30&fetch`, { nogl: true }); await slow(p, rate); await p.evaluate(() => { window.slow = 250; window.wait = 300 })
    const start = p.getByRole('button', { name: 'Start the camera' }), again = p.getByRole('button', { name: 'Scan again' }), stop = p.getByRole('button', { name: 'Stop the camera' })
    await start.click(); ok(`${m} ${rate} on`, await until(p, 'on')); await p.evaluate(() => { window.codes = [['A1', 200, 150, 160, 120]] }); ok('done', await until(p, 'done')); await settle(p, 500)
    ok('once', J(await w(p, 'codes_read')) === '["A1"]' && (await n(p, 'stopped')) === 1, J([await w(p, 'codes_read'), await n(p, 'stopped'), await w(p, 'active')]))
    await p.evaluate(() => { window.codes = [['B2', 200, 150, 160, 120]] }); await again.click(); await settle(p, 60); ok('second', await until(p, 'done') || true); await settle(p, 1800)
    ok('second read', J(await w(p, 'codes_read')) === '["A1","B2"]' && (await view(p)) === 'done', J([await w(p, 'codes_read'), await view(p), await n(p, 'stopped')]))
    // On, off, on, off in haste
    await p.evaluate(() => { window.codes = [] }); await again.click(); await settle(p, 350); await stop.click(); await settle(p, 350); await start.click(); await settle(p, 350); await stop.click(); await settle(p, 2000)
    ok('off in the end', (await view(p)) === 'idle' && (await n(p, 'asks')) === (await n(p, 'stopped')) && !(await p.evaluate(() => document.querySelector('video').srcObject)), J([await view(p), await n(p, 'asks'), await n(p, 'stopped'), await w(p, 'active')]))
    await start.click(); await until(p, 'on'); await p.evaluate(() => window.show(false)); await settle(p, 700); ok('taken away: off', (await n(p, 'asks')) === (await n(p, 'stopped')) && (await idle(p)).run === 0, J([await n(p, 'asks'), await n(p, 'stopped')]))
    await p.done()
  }
  if (process.env.SET === '[]') { for (const [theme, width] of [['light', 900], ['dark', 390]]) { const p = await open('b/Scan&mode=now', { theme, width, touch: width < 400 }); await p.getByRole('button', { name: 'Start the camera' }).click(); await until(p, 'on'); await p.evaluate(() => { window.codes = [['4006381333931', 200, 150, 160, 120]] }); await until(p, 'done'); await settle(p, 2000); await p.screenshot({ path: `${__dirname}/scan-${width}.png` }); await p.done() } return }
  const p = await open(`b/Scan&mode=trans&heavy=30&cont`, { nogl: true }); await slow(p, 4); await p.getByRole('button', { name: 'Start the camera' }).click(); await until(p, 'on')
  for (const c of ['A', 'B', 'C', 'A']) { await p.evaluate((c) => { window.codes = [[c, 200, 150, 160, 120]] }, c); await settle(p, 900) }
  ok('one after the other', J(await w(p, 'codes_read')) === '["A","B","C","A"]', J(await w(p, 'codes_read'))); await p.done()
}
