// The end is kept while an answer of real Markdown is written.
module.exports = async ({ page, ok }) => {
  const p = await page({ phone: !!process.env.PHONE })
  for (const how of (process.env.HOW ?? 'md,marked,text').split(',')) for (const [rate, burst, len] of [[2000, 120, 9e9], [400, 40, 2600], [120, 12, 1300], [20, 4, 200]]) for (const trace of [false, true]) {
    if (trace && rate < 400) continue
    await p.evaluate((o) => mount(o), { how, trace }); await p.waitForTimeout(500)
    const r = await p.evaluate(async ([rate, burst, len]) => {
      const t = watch(() => gap()), a = watch(away), st = watch(() => b().scrollTop); const t0 = performance.now()
      await A.send('And then?', [], { rate, burst, text: LONG.slice(0, len) }); const ms = performance.now() - t0; await w(1500)
      const g = t(), aw = a(), s = st().all; let back = 0; for (let i = 1; i < s.length; i++) back = Math.max(back, s[i - 1] - s[i])
      return { ms: Math.round(ms), gapmax: g.max + g.y0, end: Math.round(gap()), button: aw.all.filter(Boolean).length + '/' + aw.all.length, back }
    }, [rate, burst, len])
    ok(`${how} ${rate}/s ${trace ? 'trace' : ''} ::`, r.end < 2 && r.button.startsWith('0/'), JSON.stringify(r))
    if (rate === 400 && !trace) await p.screenshot({ path: `${__dirname}/t1-${how}${process.env.PHONE ? '-phone' : ''}.png` })
  }
  ok('errors ::', !p.errors.length, p.errors.slice(0, 4).join(' / '))
}
