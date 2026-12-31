// S=<component,…>: the tests in t/. HOW=now,frame,…
const HOW = (process.env.HOW ?? 'now,frame,transition,deferred,late').split(',')
module.exports = async (x) => {
  const slow = async (p, rate) => { const c = p.cdp ??= await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate }); return c }
  const go = async (s, o = {}) => { const p = await x.open(`late/${s}`, { nogl: true, wait: 700, ...o }); if (o.rate !== 0) await slow(p, o.rate ?? 4); p.said = () => p.evaluate(() => window.said ?? []); p.v = () => p.evaluate(() => window.v); return p }
  for (const s of process.env.S.split(',')) { const t = Date.now(); try { await require(`./t/${s}.cjs`)({ ...x, go, slow, HOW }) } catch (e) { x.ok(`${s} ran to the end`, false, e.stack.slice(0, 900)) } console.log('—', s, Math.round((Date.now() - t) / 1000), 's') }
}
