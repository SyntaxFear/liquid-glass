module.exports = async ({ open, count, rest, tree }) => {
  const [d] = [process.env.D ?? 'many']
  const p = await open('', { viewport: { width: 1200, height: 900 }, nogl: !!process.env.NOGL }); await p.waitForTimeout(1500)
  const w = async (n, f) => { const a = await count(p), t = Date.now(); await f(); const s = await p.cdp.send('Performance.getMetrics'); const m = Object.fromEntries(s.metrics.map((x) => [x.name, x.value])), b = await p.evaluate(() => probe()); console.log(tree, n, JSON.stringify({ cpu: +(m.TaskDuration - a.cpu).toFixed(2), script: +(m.ScriptDuration - a.script).toFixed(2), ms: Date.now() - t, raf: b.raf - a.raf, draws: b.draws - a.draws, uploads: b.uploads - a.uploads })) }
  await w('mount', async () => { await p.evaluate((d) => window.mount([d], true), d); await p.waitForTimeout(+process.env.M || 9000) })
  console.log(tree, 'count', JSON.stringify(await count(p)))
  await w('rest 4s', () => p.waitForTimeout(4000))
  await w('pointer over', async () => { for (let i = 0; i < 40; i++) { await p.mouse.move(100 + i * 25, 100 + i * 15); await p.waitForTimeout(30) } await p.waitForTimeout(1500) })
  await w('scroll 40 notches', async () => { for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 100); await p.waitForTimeout(40) } await p.waitForTimeout(1500) })
  if (/many/.test(d)) await w('parent renders x10', async () => { for (let i = 0; i < 10; i++) { await p.evaluate(() => bump()); await p.waitForTimeout(100) } await p.waitForTimeout(1000) })
  await w('theme x6', async () => { for (let i = 0; i < 6; i++) { await p.evaluate((i) => { document.documentElement.dataset.theme = i % 2 ? 'dark' : 'light' }, i); await p.waitForTimeout(200) } await p.waitForTimeout(2000) })
  await w('resize x10', async () => { for (let i = 0; i < 10; i++) { await p.setViewportSize({ width: 1200 - 10 * i, height: 900 }); await p.waitForTimeout(60) } await p.waitForTimeout(1500) })
  await p.screenshot({ path: `${__dirname}/bench-${tree}-${d}.png` })
}
