// Every demo mounted and unmounted N times: what stays?
module.exports = async ({ open, count, tree }) => {
  const N = +(process.env.N ?? 12), part = (process.env.PART ?? '0/1').split('/').map(Number)
  let p = await open('', { nogl: !!process.env.NOGL })
  let ids = (await p.evaluate(() => window.ids)).filter((d) => process.env.D ? process.env.D.split(',').includes(d) : /-basic$/.test(d) || !/-/.test(d.replace(/^glass-/, ''))).filter((_, i) => i % part[1] === part[0])
  const T0 = Date.now(); let n = 0
  const cycle = (d, n, ms) => p.evaluate(async ([d, n, ms]) => { for (let i = 0; i < n; i++) { await window.mount([d]); await new Promise((r) => setTimeout(r, ms)); window.unmount(); await new Promise((r) => setTimeout(r, 10)) } await new Promise((r) => setTimeout(r, 350)) }, [d, n, ms])
  for (const d of ids) {
    if (Date.now() - T0 > (+process.env.MAX || 85000)) { console.log('STOPPED at', d, n, 'of', ids.length); break }
    n++
    try { await cycle(d, 3, 70); const a = await count(p); await cycle(d, N, 70); const b = await count(p)
      const diff = {}; for (const k of ['nodes', 'lis', 'heap', 'tex', 'gl', 'win', 'io', 'ro', 'mo', 'bodyKids', 'headKids', 'canv']) { const x = +(b[k] - a[k]).toFixed(2); if (k === 'heap' ? x > 0.25 : x >= N * 0.5) diff[k] = +(x / N).toFixed(2) }
      if (Object.keys(diff).length) console.log(d, 'per mount', JSON.stringify(diff))
    } catch (e) { console.log(d, 'ERR', e.message.slice(0, 200)); p = await open('') }
  }
  console.log('done', n, JSON.stringify(await count(p)))
}
