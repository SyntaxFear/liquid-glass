const { slow, mode, frames, told } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const m of ['raf', 'transition', 'deferred']) {
    const p = await open('g1/Call', { nogl: true }); await mode(p, m); await slow(p, 4); const b = (n) => p.getByRole('button', { name: n, exact: true })
    for (const [n, c] of [['Mute', 1], ['Stop video', 2], ['Raise hand', 3]]) for (let i = 0; i < c; i++) { await b(n).click({ noWaitAfter: true }); await settle(p, 170) } await settle(p, 700)
    const s = await p.evaluate(() => [window.mute, window.cam, ...[...document.querySelectorAll('button[aria-pressed]')].map((e) => e.getAttribute('aria-pressed'))].join()); ok(`call ${m}: once, twice, three times`, s === 'true,false,true,false,true', s + ' ' + (await told(p, 'cam')))
    const c0 = await p.locator('[role=timer]').textContent(); await settle(p, 1500); const c1 = await p.locator('[role=timer]').textContent(); ok(`call ${m}: the clock goes`, c0 !== c1, c0 + ' ' + c1)
    await p.evaluate(() => { window.fail = 1 }); await b('Leave').click({ noWaitAfter: true }); await settle(p, 60); await b('Leave').click({ noWaitAfter: true, force: true }); await settle(p, 1100); ok(`call ${m}: asked once, failed`, await p.evaluate(() => window.calls === 1 && window.failed === 1 && !document.querySelector('[aria-busy]')), await p.evaluate(() => window.calls + ' ' + window.failed))
    await p.evaluate(() => { window.fail = 0 }); await b('Leave').click(); await settle(p, 1300); ok(`call ${m}: left`, (await p.getByText('Left').count()) === 1 && (await p.locator('[role=tooltip]').count()) === 0, (await p.locator('[role=tooltip]').count()) + ''); await p.done()
  }
}
