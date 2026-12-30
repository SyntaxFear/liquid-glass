// What a minute of it costs the processor (scripting, layout), and the longest task.
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'Ticks Slide Watch').split(' ')) {
    const p = await open(`phone/${s}`, { wait: 5000 }); const c = await p.context().newCDPSession(p); await c.send('Performance.enable'); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    const m = async () => Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]))
    await p.evaluate(() => { window.long = []; new PerformanceObserver((l) => window.long.push(...l.getEntries().map((e) => Math.round(e.duration)))).observe({ entryTypes: ['longtask'] }) })
    await p.evaluate(() => { WebGL2RenderingContext.prototype.drawArrays = function () {} ; window.fr = 0; const f = () => { window.fr++; requestAnimationFrame(f) }; f() })
    const a = await m()
    if (s === 'Slide') { const t = await p.locator('[role=slider],input[type=range]').first().boundingBox(); await p.mouse.move(t.x + t.width / 2, t.y + t.height / 2); await p.mouse.down(); for (let i = 0; i < 25; i++) { await p.mouse.move(t.x + t.width / 2 + i * 3, t.y + t.height / 2); await settle(p, 60) } await p.mouse.up() }
    else if (s === 'Watch') { await p.getByRole('button', { name: /start/i }).click(); await settle(p, 5000) }
    else for (let i = 0; i < 5; i++) { await p.evaluate(() => window.tick()); await settle(p, 1000) }
    const b = await m(), long = await p.evaluate(() => window.long)
    ok(`${s} costs, a phone's processor`, true, JSON.stringify({ script: +(b.ScriptDuration - a.ScriptDuration).toFixed(2), task: +(b.TaskDuration - a.TaskDuration).toFixed(2), frames: await p.evaluate(() => window.fr), wall: +(b.Timestamp - a.Timestamp).toFixed(1), long: long.length, max: Math.max(0, ...long) })); await p.done()
  }
}
