// Left open: 300 jumps of a minute, then a sleep of eight hours; everything on the page. What grows, what runs, what is said?
module.exports = async ({ open, count, dir, tree }) => {
  const [a, n] = (process.env.PART ?? '0/1').split('/').map(Number)
  const p = await open('', { nogl: !process.env.GL, viewport: { width: 900, height: 900 }, before: undefined })
  const ids = (process.env.D ? process.env.D.split(',') : (await p.evaluate(() => window.ids)).filter((d) => /-basic$/.test(d) || !/-/.test(d.replace(/^glass-/, '')))).filter((_, i) => i % n === a)
  await p.clock.install({ time: new Date('2026-12-25T22:00:00') })
  const boxes = () => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-stage]')].map((s) => [s.dataset.stage, [Math.round(s.offsetHeight), s.querySelectorAll('*').length]])))
  await p.evaluate((d) => window.mount(d), ids); await p.clock.runFor(3000); await p.waitForTimeout(500)
  await p.screenshot({ path: `${dir}/clock-${tree}-${a}-0.png`, fullPage: true })
  const c0 = await count(p), b0 = await boxes()
  for (let i = 0; i < 300; i++) { await p.clock.fastForward(60000); if (i % 30 === 0) await p.clock.runFor(200) }
  await p.clock.runFor(1500); const c1 = await count(p)
  await p.clock.fastForward(8 * 3600e3); await p.clock.runFor(3000); await p.waitForTimeout(300)
  const c2 = await count(p), b2 = await boxes()
  const f = (c) => JSON.stringify({ nodes: c.nodes, lis: c.lis, heap: c.heap, win: c.win, ro: c.ro, mo: c.mo, io: c.io }); console.log(ids.length, 'demos'); console.log('start ', f(c0)); console.log('5 h   ', f(c1)); console.log('+8 h  ', f(c2))
  for (const k in b0) if (b0[k].join() !== b2[k].join()) console.log(' changed', k, b0[k].join('/'), '->', b2[k].join('/'))
  const r0 = await p.evaluate(() => probe()); await p.clock.runFor(2000); const r1 = await p.evaluate(() => probe()); console.log('in 2 s of rest: raf', r1.raf - r0.raf, 'timers', r1.timers - r0.timers)
  await p.screenshot({ path: `${dir}/clock-${tree}-${a}-1.png`, fullPage: true })
}
