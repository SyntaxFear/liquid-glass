// A walk through an app: step(name, fn) does it, takes a picture, and tells the focus, what the app was told, what is wider than the window.
const L = require('./lib.cjs')
module.exports = (scene, tag, body) => async ({ open, ok, settle }) => { 
  const phone = !!process.env.PHONE, T = tag + (phone ? 'p' : process.env.KEYS ? 'k' : 'm'); let i = 0
  const p = await open(scene, { width: phone ? 390 : 1280, height: phone ? 844 : 860, touch: phone, wait: 1500, nogl: !process.env.GL, theme: process.env.THEME ?? 'light' }), f = phone ? await L.finger(p) : null
  const w = (ms) => settle(p, ms), btn = (name, exact) => p.getByRole('button', { name, exact }), press = (l) => (phone ? f.on(l) : l.click()), key = async (...k) => { for (const x of k) { await p.keyboard.press(x); await w(60) } }
  const step = async (n, fn, ms = 700) => { try { await fn() } catch (e) { ok('step ' + n, false, e.message.slice(0, 300)) } await w(ms); await L.shot(p, T + ++i); const live = await p.evaluate(() => [...document.querySelectorAll('[aria-live],[role=status],[role=alert],output')].map((e) => e.textContent.trim()).filter(Boolean).join(' ¦ ').slice(0, 200)); console.log(`#${i} ${n} | ${await L.foc(p)} | said ${await L.said(p)} | wide ${await L.wide(p)} | live ${live}`) }
  const tree = async (q) => console.log(await L.tree(p, q))
  try { await body({ p, f, w, btn, press, key, step, phone, tree, ok, mid: async (l) => { await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2, b] }, dark: () => p.evaluate(() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }) }) } finally { await p.done() }
}
