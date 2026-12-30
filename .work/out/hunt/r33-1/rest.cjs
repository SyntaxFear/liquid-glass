// S=slug,… GL=1 M=rest|far|busy : what each does in 5 s with nobody near
const { arm, task } = require('./count.cjs')
module.exports = async (x) => {
  arm(x); const names = process.env.S.split(','), modes = (process.env.M ?? 'rest,far,busy').split(','), jobs = names.flatMap((c) => modes.map((m) => [c, m])); const wide = Number(process.env.P ?? 6)
  const one = async ([c, m]) => {
    const p = await x.open(`kit1/Scene&c=${c}${m === 'busy' ? '&busy=1' : ''}`, { nogl: !process.env.GL, theme: process.env.TH ?? 'light', timeout: 40000 })
    if (m === 'far') await p.evaluate(() => scrollTo(0, 1500))
    await p.waitForTimeout(process.env.GL ? Number(process.env.WAIT ?? 6000) : 2500); let reqs = 0; p.on('request', () => reqs++); await p.evaluate(() => zero()); const a = await task(p); await p.waitForTimeout(5000); const b = await task(p), t = await p.evaluate(() => told())
    console.log(`${c} ${m}: raf ${t.raf} timers ${t.fired} mut ${t.mut} calls ${t.calls} task ${Math.round(b.task - a.task)}ms style ${b.style - a.style} layout ${b.lay - a.lay} req ${reqs}${process.env.V || (m !== 'busy' && t.raf + t.mut > 0) ? ' ' + JSON.stringify(t.top).slice(0, 500) : ''}${t.calls ? ' ' + JSON.stringify(await p.evaluate(() => calls.slice(0, 4))) : ''}`)
    await p.done()
  }
  await Promise.all(Array.from({ length: wide }, async () => { while (jobs.length) await one(jobs.shift()) }))
}
