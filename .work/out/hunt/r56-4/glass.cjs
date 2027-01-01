const L = require('./lib.cjs')
module.exports = async ({ open }) => { const app = process.env.APP, D = !!process.env.DARK; const p = await open(app + '/App', { theme: D ? 'dark' : 'light', width: +process.env.W || 1280, height: 860, wait: 2500 }); let n = 0
  const B = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }), A = (n) => p.getByRole('link', { name: n, exact: true })
  const S = require('./glass-' + app + '.cjs')({ p, B, A, w: (ms) => p.waitForTimeout(ms) })
  for (const f of S) { try { await f() } catch (e) { console.log(e.message.slice(0, 300)) } await p.waitForTimeout(1800); await L.shot(p, `gl${app.slice(0, 2)}${D ? 'd' : 'l'}${++n}`) }
  await p.done() }
