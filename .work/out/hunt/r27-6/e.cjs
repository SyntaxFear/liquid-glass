const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const P = async (d, o, f) => { try { const p = await open(d, { theme: 'dark', wait: 1500, timeout: 45000, width: 430, height: 480, quiet: true, ...o }); await f(p); await p.done() } catch (e) { ok(d, false, e.message.slice(0, 300)) } }
  const shot = (n) => async (p) => p.screenshot({ path: `${D}/h${n}.png` })
  await P('e/Money', {}, async (p) => { const b = await p.getByRole('slider').boundingBox(); await p.mouse.move(b.x + b.width * 0.45, b.y + 60); await settle(p, 1500); await shot(6)(p) }); await P('e/Heat', {}, async (p) => { const b = await p.getByRole('slider').first().boundingBox(); await p.mouse.move(b.x + 120, b.y + 60); await settle(p, 1500); await shot(7)(p) })
  await P('e/Head', {}, async (p) => { await p.mouse.move(200, 300); await p.mouse.wheel(0, 500); await settle(p, 2000); await shot(8)(p) }); await P('e/Pdf', { height: 600, wait: 3500 }, shot(9)); await P('e/Head', { theme: 'light' }, async (p) => { await p.mouse.move(200, 300); await p.mouse.wheel(0, 500); await settle(p, 2000); await shot(10)(p) })
}
