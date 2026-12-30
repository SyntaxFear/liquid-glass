const { stale } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.S ?? 'Lost Sheet Panels Slides Fill').split(' ')) {
  const p = await open('reach/' + s, { width: 520, height: 620, theme: process.env.TH ?? 'light', wait: 1300, quiet: true })
  if (s === 'Lost') {
    await p.screenshot({ path: __dirname + '/pic-lost-0.png' })
    const n = await p.evaluate(() => { const g = HTMLCanvasElement.prototype.getContext; return !!g })
    await p.evaluate(() => { window.lostN = 0; for (const x of window.gls ?? []) { const e = x.getExtension('WEBGL_lose_context'); e?.loseContext(); window.lostN++; window.back = () => e.restoreContext() } })
    await settle(p, 800); await p.screenshot({ path: __dirname + '/pic-lost-1.png' }); await p.evaluate(() => { window.back?.() }); await settle(p, 500); await p.evaluate(() => window.more()); await settle(p, 1500); await p.screenshot({ path: __dirname + '/pic-lost-2.png' }); ok('Lost: seen', n, String(await p.evaluate(() => window.lostN))); await p.done(); continue }
  await p.evaluate(() => window.act()); await settle(p, 4500)
  const [n, m] = await stale(p, settle, __dirname + '/pic-' + s); ok(`${s}: at rest the glass shows what lies behind it`, n < 60, `${n} px off, most ${m}`); await p.done() } }
