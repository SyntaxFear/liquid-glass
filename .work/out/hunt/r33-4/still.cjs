// Fails in main, passes with PATCH=patches.cjs
const P = require('./probe.cjs')
module.exports = async ({ open, ok }) => {
  const p = await open('still/Kit', { nogl: true }); await P.put(p); await p.evaluate(() => window.put({ t: 'world-clock', on: true })); await p.waitForTimeout(1500)
  await P.zero(p); await p.waitForTimeout(3000); const v = await P.look(p); ok('in sight its seconds turn', v.raf > 60, JSON.stringify(v))
  await p.evaluate(() => scrollTo(0, 1400)); await p.waitForTimeout(1500); await P.zero(p); await p.waitForTimeout(3000); const l = await P.look(p); ok('world clock out of sight: no frames', l.raf < 10, JSON.stringify(l))
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1600)
  const s = await p.evaluate(() => [...document.querySelectorAll('.t-reel')].at(-1).parentElement.parentElement.textContent.length > 0); ok('back in sight', s); await p.done()
  const q = await open('still/Kit', { nogl: true }); await P.put(q); await q.evaluate(() => window.put({ t: 'lock-screen', on: true })); await q.waitForTimeout(9000); const h = await P.look(q); ok('lock screen: shows that it slides', h.raf > 20, JSON.stringify(h))
  await q.waitForTimeout(8500); await P.zero(q); await q.waitForTimeout(9000); const k = await P.look(q); ok('lock screen left alone: at rest', k.raf < 5, JSON.stringify(k)); await q.done()
  const h2 = await open('still/InTabs', { nogl: true }); await P.put(h2); await h2.evaluate(() => window.put({ t: 'world-clock', on: true })); await h2.waitForTimeout(1500); await h2.evaluate(() => window.put({ on: false })); await h2.waitForTimeout(1500); await P.zero(h2); await h2.waitForTimeout(3000); const m = await P.look(h2); ok('world clock in a panel that is shut: no frames', m.raf < 10, JSON.stringify(m)); await h2.done()
}
