const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const P = async (d, o, f) => { try { const p = await open(d, { theme: 'dark', wait: 1500, timeout: 45000, width: 430, height: 560, quiet: true, ...o }); await f(p); await p.done() } catch (e) { ok(d, false, e.message.slice(0, 300)) } }
  const shot = (n) => async (p) => p.screenshot({ path: `${D}/h${n}.png` })
  await P('d/Cart', { height: 420 }, shot(1)); await P('d/Spaces', { height: 420 }, async (p) => { await p.getByRole('button', { name: /^Workspace/ }).click(); await settle(p, 2500); await shot(2)(p) }); await P('d/Clocks', { height: 360 }, shot(3)); await P('d/Json', { height: 480 }, async (p) => { await p.getByRole('treeitem', { name: /address/ }).click(); await settle(p, 1200); await shot(4)(p) })
  await P('d/Langs', { height: 360 }, async (p) => { await p.getByRole('button', { name: /^Language/ }).click(); await settle(p, 2500); await shot(5)(p) })
}
