const D = '/home/user/liquid-glass/.work/out/hunt/r38-6/'
module.exports = async (x) => { const L = require('./lib.js')('b', x), o = { width: 520, height: 440 }
  const look = (p) => p.evaluate(() => [...document.querySelectorAll('[data-mark]')].map((e) => { const n = e.querySelector('[data-name]'); return n && [n.textContent, e.hasAttribute('data-named'), n.offsetWidth, getComputedStyle(n).opacity, n.getAnimations().map((a) => a.playState + a.currentTime).join()].join(':') }).join(' | '))
  const q = await L.open('MP', { data: 'a', '@theme': 'dark' }, o)
  for (let i = 0; i < 8; i++) { console.log('alone', i, await look(q)); await q.waitForTimeout(700) }
  await q.screenshot({ path: D + 'x-q1.png' }); console.log(await look(q)); await q.done()
  const [p, r] = await Promise.all([L.open('MP', { data: 'none' }, o), L.open('MP', { data: 'a', '@theme': 'dark' }, o)])
  for (let i = 0; i < 5; i++) { console.log('two', i, await look(r)); await r.waitForTimeout(700) }
  await r.screenshot({ path: D + 'x-q2.png' }); await p.done(); await r.done()
}
