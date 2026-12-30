module.exports = async ({ open, ok }) => { const nogl = !!process.env.NOGL
  const p = await open('isl/Isl', { wait: 1500, width: 700, height: 500, nogl })
  const see = async (n, k = 5, ms = 700) => { const l = []; for (let i = 0; i < k; i++) { l.push(await p.evaluate(() => { const e = document.querySelector('h2')?.closest('[role=dialog],[data-slot=popover-content]') ?? document.querySelector('h2'); if (!e) return 'none'; const r = e.getBoundingClientRect(); const t = document.querySelector('h2').getBoundingClientRect(); return [r.y, r.height, t.y].map(Math.round).join('/') })); await p.waitForTimeout(ms) } console.log(n, l.join(' '), '| focus', await p.evaluate(() => document.activeElement.tagName + ' ' + (document.activeElement.getAttribute('aria-label') ?? '') + (document.activeElement.matches(':focus-visible') ? ' visible' : ''))) }
  const put = (x) => p.evaluate((x) => window.put(x), x)
  await p.getByRole('textbox').click(); await put({ expanded: 'timer' }); await see('open')
  await put({ long: 2 }); await see('longer', 9); await p.screenshot({ path: __dirname + '/tmp/i1.png' })
  await put({ long: 0 }); await see('shorter', 6); await put({ expanded: null }); await see('shut', 4); await put({ expanded: 'timer', long: 2 }); await see('open long', 5); await p.screenshot({ path: __dirname + '/tmp/i2.png' })
}
