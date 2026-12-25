module.exports = async ({ page }) => { for (const n of [100, 1000]) { const p = await page(); const c = await p.context().newCDPSession(p); await c.send('Performance.enable')
  const M = async () => Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]))
  const D = async (name, f, per = 1) => { const a = await M(); const t = Date.now(); await f(); const z = await M(); const ms = (k) => ((z[k] - a[k]) * 1000 / per).toFixed(1); console.log(`${n} messages, ${name}: script ${ms('ScriptDuration')} ms, style ${ms('RecalcStyleDuration')}, layout ${ms('LayoutDuration')}, tasks ${ms('TaskDuration')}${per > 1 ? ' each' : ` in ${Date.now() - t} ms`}`) }
  await p.evaluate(() => { const r = requestAnimationFrame; window.RAF = 0; window.requestAnimationFrame = (f) => (RAF++, r(f)) })
  await D('mounted', async () => { await p.evaluate((n) => mount({ n }), n); await p.waitForTimeout(2500) })
  await p.evaluate(() => (RAF = 0)); await D('at rest for 3 s', () => p.waitForTimeout(3000)); console.log('  frames asked for at rest:', await p.evaluate(() => RAF))
  await p.mouse.move(500, 250); await D('60 turns of the wheel up', async () => { for (let i = 0; i < 60; i++) { await p.mouse.wheel(0, -100); await p.waitForTimeout(16) } await p.waitForTimeout(400) }, 60)
  await D('scrollTop set 60 times, a frame each', () => p.evaluate(async () => { for (let i = 0; i < 60; i++) { b().scrollTop -= 40; await new Promise(requestAnimationFrame) } }), 60)
  await D('a message comes (10), read above', () => p.evaluate(async () => { for (let i = 0; i < 10; i++) { A.say('Hello ' + i); await w(120) } }), 10)
  await p.evaluate(() => { b().scrollTop = 1e9 }); await p.waitForTimeout(800)
  await D('a message comes (10), at the end', () => p.evaluate(async () => { for (let i = 0; i < 10; i++) { A.say('Hello ' + i); await w(300) } }), 10)
  await D('an answer written, 4 s', () => p.evaluate(async () => { A.answer(LONG, { trace: false }); await w(4000); A.stop() }))
  await p.context().close() } }
