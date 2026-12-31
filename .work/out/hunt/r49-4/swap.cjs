const { kit } = require('./lib.cjs')
module.exports = async (x) => { const { ok } = x
 for (const how of ['Sheet', 'Dialog']) for (const at of [500, 750]) for (const city of ['Atlantis', 'Bristol']) { const p = await kit(x, 'glass-address-input-form', how); const f = (n) => p.inn.locator(`[data-address=${n}] input`).first(); const S = p.inn.locator('button[type=submit]')
  for (const [k, v] of [['line1', '1 Quay'], ['city', city], ['postalCode', 'BS1 5TR']]) await f(k).fill(v)
  await S.scrollIntoViewIfNeeded(); const [a, b] = await p.mid(S); await p.hold(a, b, 60, at)
  await p.evaluate(() => { window.ev = []; for (const t of ['touchstart', 'touchend', 'pointerdown', 'pointerup', 'pointercancel', 'click']) document.addEventListener(t, (e) => ev.push(t + '@' + e.target.tagName + (e.target.isConnected ? '' : '(gone)')), true) })
  await p.T('touchStart', a, b); const t0 = await p.at(a, b); await p.w(600); const t1 = await p.at(a, b); await p.T('touchEnd'); await p.w(900); const s = await p.shut(); ok(`${how}, ${city}: pressed again ${at + 60} ms after, held 600`, !s, `${t0} -> ${t1} | ${await p.evaluate(() => ev.join(' '))} | shut ${s}`); await p.done() } }
