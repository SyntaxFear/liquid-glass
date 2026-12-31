const L = require('./lib.cjs')
exports.start = async ({ open, settle }, scene, pre, o = {}) => {
  const M = !!process.env.TOUCH, G = process.env.GL, p = await open(scene, { nogl: !G, theme: process.env.DARK ? 'dark' : 'light', dir: process.env.RTL ? 'rtl' : 'ltr', ...(M ? { width: 390, height: 780, touch: true } : { width: 1280, height: 860 }), ...o }); let n = 0
  const get = (r, name, q = {}) => (q.in ?? p).getByRole(r, { name, exact: q.exact }).nth(q.nth ?? 0)
  const press = async (r, name, q = {}) => { try { const l = get(r, name, q); if (M) await l.tap(); else await l.click(); await settle(p, q.t ?? 900) } catch (e) { console.log('!! could not press', r, String(name), e.message.slice(0, 3000).replace(/\n/g, ' / ')); await L.shot(p, 'stuck') } }
  const shot = async () => L.shot(p, `${pre}${++n}`), log = async (s) => console.log(s, '|', await L.said(p), '|', await L.foc(p), '| wide', await L.wide(p))
  const step = async (s) => { await log(s); await shot() }
  const keys = async (...k) => { for (const x of k) { if (typeof x === 'number') await settle(p, x); else if (x[0] === '"') await p.keyboard.type(x.slice(1), { delay: 30 }); else await p.keyboard.press(x); await settle(p, 120) } }
  return { p, M, get, press, shot, log, step, keys, L, n: () => n }
}
