// What still runs when nothing happens? Groups of demos, then the guilty alone.
module.exports = async ({ open, rest }) => {
  const [a, n] = (process.env.PART ?? '0/1').split('/').map(Number), G = 5
  const p = await open('', { nogl: !!process.env.NOGL, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' })
  const ids = (process.env.D ? process.env.D.split(',') : (await p.evaluate(() => window.ids)).filter((d) => /-basic$/.test(d) || !/-/.test(d.replace(/^glass-/, '')))).filter((_, i) => i % n === a)
  const T0 = Date.now()
  const look = async (g) => { await p.evaluate((g) => window.mount(g), g); await p.waitForTimeout(4000 + 300 * g.length); const r = await rest(p, 2000); await p.evaluate(() => window.unmount()); return r }
  for (let i = 0; i < ids.length; i += G) { const g = ids.slice(i, i + G); if (Date.now() - T0 > 80000) { console.log('STOP', ids.slice(i).join()); break } const r = await look(g); if (r.raf + r.timers > 6 || r.cpuPct > 6) for (const d of g) { const q = await look([d]); if (q.raf + q.timers > 6 || q.cpuPct > 6) console.log(d, JSON.stringify(q)) } }
}
