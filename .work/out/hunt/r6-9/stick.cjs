// Nobody touches it: send, the answer is written, its Trace folds. Does it stay with the end?
module.exports = async ({ ok, page }) => {
  for (const phone of (process.env.PH ?? '0,1').split(',').map(Number)) for (const cpu of [1, 4]) {
    const p = await page({ phone: !!phone }); const cdp = await p.context().newCDPSession(p); if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu })
    const N = +process.env.N || 5
    for (const [name, how] of Object.entries({ 'trace, 14 chars/40ms': {}, 'trace, 5 chars/25ms': { by: 5, every: 25 }, 'trace, 60 chars/200ms': { by: 60, every: 200 }, 'no trace': { trace: false } })) {
      let lost = [], log = ''
      for (let i = 0; i < N; i++) {
        await p.evaluate(() => mount({ n: 30 })); await p.waitForTimeout(700)
        const r = await p.evaluate(async (how) => {
          A.send('Which way is best?'); await w(300); const t0 = performance.now(); let at = 0, max = 0, h = []
          const done = A.answer(LONG, how); let on = true; done.then(() => (on = false))
          while (on && performance.now() - t0 < 5000) { await w(30); const g = gap(); h.push([Math.round(performance.now() - t0), Math.round(b().scrollTop), Math.round(g), away()]); if (away() && !at) at = performance.now() - t0 }
          A.stop(); await w(1500); return { at: Math.round(at), end: Math.round(gap()), h }
        }, how)
        if (r.end > 2) { lost.push(`${r.at}ms: ${r.end}px left`); if (!log) { const k = r.h.findIndex((x) => x[3]); log = r.h.slice(Math.max(0, k - 14), k + 3).map((x) => x.join('/')).join('  ') } }
      }
      ok(`[${phone ? 'phone' : 'desktop'} x${cpu}] ${name}: lost ${lost.length} of ${N}`, !lost.length, lost.join(', ') + (log ? '\n      ' + log : ''))
    }
    if (p.errors.length) ok('no errors', false, p.errors.slice(0, 2).join(' / ')); await p.context().close()
  }
}
