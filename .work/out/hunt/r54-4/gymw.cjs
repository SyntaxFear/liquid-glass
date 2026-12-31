const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => { const p = await open('gymw/App', { width: 1100, height: 760, wait: 3000 }), w = (n) => settle(p, n)
  await p.getByRole('tab', { name: 'Log' }).click(); await w(500); await p.getByRole('button', { name: 'Log a set' }).click(); await w(1500); await p.getByRole('menuitem', { name: 'Row' }).click()
  const seen = () => p.evaluate(() => [...document.querySelectorAll('[data-wheel]')].map((e) => { const b = e.getBoundingClientRect(), m = b.top + b.height / 2; return [...e.querySelectorAll('[data-wheel-window] span')].map((s) => [s.textContent, Math.round(s.getBoundingClientRect().top + 18 - m), +(+getComputedStyle(s).opacity).toFixed(2)]).filter((x) => x[2] > 0 && Math.abs(x[1]) < 30).join(' ') }).join(' | '))
  for (let i = 0; i < 9; i++) { await w(700); console.log(i, await seen()) }
  await L.shot(p, 'gymw'); await p.done() }
