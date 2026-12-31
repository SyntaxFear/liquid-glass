const J = JSON.stringify
const slow = async (p, rate = 4) => { const c = await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate }); return c }
module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Own', 'Raf', 'Transition', 'Deferred', 'Late', 'Roll']) for (const rate of [4]) {
    const p = await open('a/Stop' + s, { nogl: true }); const c = await slow(p, rate)
    const B = (n) => p.getByRole('button', { name: n, exact: true })
    const [x, y] = await B('Start').boundingBox().then((b) => [b.x + b.width / 2, b.y + b.height / 2]); const [lx, ly] = await B('Lap').boundingBox().then((b) => [b.x + b.width / 2, b.y + b.height / 2])
    const t0 = Date.now(); await p.mouse.click(x, y); await settle(p, 400)
    if (s !== 'Roll') { for (let i = 0; i < 5; i++) { await p.mouse.click(lx, ly); await settle(p, [200, 30, 0, 100, 0][i]) } await settle(p, 500) }
    await p.mouse.click(x, y); const t1 = Date.now(); await settle(p, 700)
    const st = await p.evaluate(() => ({ told: (window.lapsTold ?? []).map((l) => l.length), laps: document.querySelectorAll('ul li').length, face: document.querySelector('[role=timer]').textContent, ran: window.ran, rows: [...document.querySelectorAll('ul li span[dir]')].map((e) => e.textContent) }))
    ok(`${s}: five laps all kept`, s === 'Roll' || (J(st.told) === '[1,2,3,4,5]' && st.laps === 6), J(st))
    ok(`${s}: stopped`, st.ran.length === 2 && await B('Start').count() === 1, J(st.ran) + (t1 - t0))
    const was = st.face; await settle(p, 500); ok(`${s}: stays`, was === await p.evaluate(() => document.querySelector('[role=timer]').textContent))
    // double quick start/stop/start
    for (let i = 0; i < 3; i++) { await p.mouse.click(x, y); await settle(p, 350) }
    ok(`${s}: runs after 3`, await B('Stop').count() === 1, J(await p.evaluate(() => window.ran)))
    await p.mouse.click(x, y); await settle(p, 400); await B('Reset').click(); await settle(p, 800)
    const e = await p.evaluate(() => ({ f: document.querySelector('[role=timer]').textContent, n: document.querySelectorAll('ul li').length })); ok(`${s}: reset`, /^00:00(\.00)?/.test(e.f) && !e.n, J(e))
    await p.done()
  }
  const p = await open('a/StopLazy', { nogl: true, wait: 2000 }); ok('lazy runs', /00:0[67]/.test(await p.locator('[role=timer]').textContent()), await p.locator('[role=timer]').textContent()); await p.evaluate(() => window.mount(false)); await settle(p, 200); await p.evaluate(() => window.mount(true)); await settle(p, 1500); await p.done()
}
