module.exports = async ({ open }) => { const [a, n] = (process.env.PART ?? '0/3').split('/').map(Number)
  const p = await open('', { nogl: true, viewport: { width: 900, height: 900 } })
  const ids = (await p.evaluate(() => window.ids)).filter((d) => /-basic$/.test(d) || !/-/.test(d.replace(/^glass-/, ''))).filter((_, i) => i % n === a)
  if (process.env.CLOCK) await p.clock.install({ time: new Date('2026-12-25T22:00:00') })
  await p.evaluate((d) => window.mount(d), ids); process.env.CLOCK ? await p.clock.runFor(4000) : await p.waitForTimeout(12000)
  const w = () => p.evaluate(() => { window.st = {}; const R = window.requestAnimationFrame; window.requestAnimationFrame = (f) => { const s = new Error().stack.split('\n').slice(2, 5).map((x) => x.trim().replace(/http\S+assets\//, '')).join(' < ') + ' :: ' + String(f).slice(0, 160).replace(/\s+/g, ' '); st[s] = (st[s] ?? 0) + 1; return R.call(window, f) } })
  await w(); process.env.CLOCK ? await p.clock.runFor(1000) : await p.waitForTimeout(1500); console.log(JSON.stringify(await p.evaluate(() => st), null, 1)) }
