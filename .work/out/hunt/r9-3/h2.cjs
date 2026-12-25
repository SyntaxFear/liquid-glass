// the sheet away, then a tab at once: how long is the page deaf?
const K = require('./K.cjs')
module.exports = async ({ open, wait }) => { for (const slow of [6]) for (const gl of [false]) for (const ms of [500, 900, 1500]) { const h = await open('habit', { touch: true, width: 390, height: 844, notch: true, init: K.init, slow, gl }), p = h.p
  await h.tap(h.role('button', 'Share')); await wait(1500); await h.tap(h.role('button', 'Done')); await wait(ms); const t = p.getByRole('tab', { name: 'Charts' }); await h.tap(t); await wait(1500); console.log('slow', slow, 'gl', gl, 'tapped after', ms, await p.evaluate(() => location.hash || 'NOTHING'), (await h.menus()).join()); await h.close() } }
