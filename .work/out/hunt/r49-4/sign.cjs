const { kit } = require('./lib.cjs')
module.exports = async (x) => { const { ok } = x
 for (const how of ['Page', 'Sheet', 'Dialog', 'Popover']) { const p = await kit(x, 'Sign', how); const B = (n) => p.inn.getByRole('button', { name: n })
  for (const [n, ms] of [['Google', 60], ['Apple', 600], ['GitHub', 60]]) { const [X, Y] = await p.mid(B(n)); await p.hold(X, Y, ms, 200); const [a, b] = await p.mid(B(/Apple/)); await p.hold(a, b, 60, 100); await p.hold(X, Y, 300, 1500); console.log(how, n, ms, await p.log(), '| shut:', await p.shut(), '|', (await p.inn.innerText()).replace(/\n+/g, ' / ')) }
  const [X, Y] = await p.mid(B(/Google/)); const y = await p.y(); await p.drag(X, Y, 0, -120); console.log(how, 'scrolled over:', y, await p.y(), await p.log() || 'nothing'); await p.pic('sign-' + how); await p.setViewportSize({ width: 760, height: 390 }); await p.w(400); await p.setViewportSize({ width: 390, height: 760 }); await p.w(300); console.log(await p.shut()); await p.done() } }
