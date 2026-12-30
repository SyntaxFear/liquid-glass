const R = require('./rig.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('still/Shop', { width: 390, height: 844, touch: !process.env.MOUSE, theme: process.env.LIGHT ? 'light' : 'dark', wait: 200 })
  await p.evaluate(() => { localStorage.step = '"done"'; localStorage.tries = '2' }); await p.reload(); await settle(p, 3000)
  await p.evaluate(() => { window.draws = 0; window.fr = 0; const t = () => { window.fr++; requestAnimationFrame(t) }; t(); const C = WebGL2RenderingContext.prototype, f = C.drawArrays; C.drawArrays = function (...a) { window.draws++; return f.apply(this, a) } })
  const per = async (n, name) => { for (let i = 0; i < n; i++) { const d = await R.draws(p, 1000); console.log(name, 'draws', d, 'frames', await p.evaluate(() => { const f = window.fr; window.fr = 0; return f }), await p.evaluate(() => { const by = {}; for (const a of document.getAnimations()) { const e = a.effect, k = [a.animationName ?? a.transitionProperty ?? 'waapi', a.playState, Math.round(a.currentTime ?? -1), Math.round(e.getComputedTiming().endTime), e.target?.tagName, String(e.target?.className?.baseVal ?? e.target?.className).slice(0, 30), e.pseudoElement ?? ''].join('|'); by[k] = (by[k] ?? 0) + 1 } return JSON.stringify(by).slice(0, 900) })) } }
  await per(1, 'loaded'); const b = p.getByRole('button', { name: 'Use it' }); await (process.env.MOUSE ? b.click() : b.tap()); await per(20, 'used')
  await p.screenshot({ path: R.D + '/still.png' }); await p.done()
}
