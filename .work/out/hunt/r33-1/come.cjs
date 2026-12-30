// S=slug,… : put in and taken away 30 times, each after some time to wake; then what is left of it
const { arm, task } = require('./count.cjs')
module.exports = async (x) => {
  arm(x); const jobs = process.env.S.split(',')
  const one = async (c) => {
    const p = await x.open(`kit1/Scene&c=${c}&off=1`, { nogl: !process.env.GL, timeout: 40000 })
    const snap = async () => { await p.waitForTimeout(1200); p.cdp ??= await p.context().newCDPSession(p); await p.cdp.send('HeapProfiler.collectGarbage'); await p.cdp.send('HeapProfiler.collectGarbage'); return { ...(await p.evaluate(() => ({ ...state(), y: scrollY, act: document.activeElement?.id || document.activeElement?.tagName, inert: document.querySelectorAll('[inert]').length, over: document.documentElement.style.cssText + document.body.style.cssText, ctx: document.querySelectorAll('canvas').length }))), ...(({ listeners, nodes }) => ({ jsl: listeners, all: nodes }))(await task(p)) } }
    const go = (n, ms) => p.evaluate(async ([n, ms]) => { for (let i = 0; i < n; i++) { on(true); await new Promise((r) => setTimeout(r, ms[i % ms.length])); on(false); await new Promise((r) => setTimeout(r, 20)) } }, [n, ms])
    await p.evaluate(() => { document.getElementById('other').focus(); scrollTo(0, 60) })
    await go(3, [300]); const a = await snap(); await go(30, [10, 60, 160, 5, 260]); const b = await snap()
    const d = {}; for (const k in b) if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) d[k] = k === 'lis' ? Object.fromEntries([...new Set([...Object.keys(a.lis), ...Object.keys(b.lis)])].filter((n) => a.lis[n] !== b.lis[n]).map((n) => [n, `${a.lis[n] ?? 0}→${b.lis[n] ?? 0}`])) : `${a[k]}→${b[k]}`
    console.log(`${c}: ${JSON.stringify(d)}`); await p.done()
  }
  await Promise.all(Array.from({ length: Number(process.env.P ?? 6) }, async () => { while (jobs.length) await one(jobs.shift()) }))
}
