module.exports = async (x) => { const L = require('./lib.js')('b', x), o = { width: 520, height: 440 }
  for (const st of [{ data: 'a' }, {}]) { const q = await L.open('MP', st, o); await q.waitForTimeout(500); console.log(JSON.stringify(st), JSON.stringify(await q.evaluate(() => [window.nl, [...document.querySelectorAll('[data-mark]')].map((e) => e.hasAttribute('data-named')).join()]), null, 1)); await q.done() }
}
