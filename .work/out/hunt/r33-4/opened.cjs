const P = require('./probe.cjs')
module.exports = async ({ open }) => {
  const go = async (t, what, act) => { if (process.env.ONLY && !process.env.ONLY.split(',').includes(t)) return; const p = await open('opened/Kit', { nogl: !process.env.GL }); await P.put(p); await p.evaluate((t) => window.put({ t, on: true }), t); await p.waitForTimeout(900); await act(p); await p.waitForTimeout(+process.env.SET || 2600); await P.zero(p); const a = await P.metrics(p); await p.waitForTimeout(2500); const b = await P.metrics(p), l = await P.look(p); console.log(t, '|', what, `task ${((b.task - a.task) / 2.5).toFixed(0)}ms/s raf ${l.raf / 2.5} timeout ${l.timeout / 2.5} mut ${l.mut / 2.5} calls ${l.calls} anims ${l.anims}`); await p.done() }
  for (let i = 0; i < 4; i++) await go('quick-look', 'open ' + i, (p) => p.locator('[data-one] button').nth(i).click())
  const lit = (n) => async (p) => { const b = await p.locator(`[aria-label="${n}"][tabindex]`).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }) }
  await go('word-cloud', 'read', lit('Words')); await go('sankey-chart', 'read', lit('Money'))
  const play = (p) => p.getByText('Song b').click()
  await go('playlist', 'plays', play); await go('playlist', 'plays, out of sight', async (p) => { await play(p); await p.evaluate(() => scrollTo(0, 1400)) })
  await go('playlist', 'paused', async (p) => { await play(p); await p.waitForTimeout(300); await p.evaluate(() => document.querySelector('audio').pause()) })
  await go('stopwatch', 'stopped with a lap', async (p) => { await p.getByRole('button', { name: 'Start' }).click(); await p.getByRole('button', { name: 'Lap' }).click(); await p.getByRole('button', { name: 'Stop' }).click() })
  await go('onboarding-checklist', 'all done', async (p) => { for (let i = 0; i < 3; i++) await p.locator('[data-one] input').nth(i).click() })
}
