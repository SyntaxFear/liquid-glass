module.exports = async (x) => { const { ok, settle } = x, L = require('./lib.cjs')(x), J = JSON.stringify
 const key = (p, n) => p.locator('[data-k=it], [role=dialog]').last().getByRole('button', { name: n, exact: true })
 { const p = await L.phone('a/PinPage'); ok('not wider', (await L.wide(p)) <= 0, await L.wide(p))
  for (const n of '1234') await key(p, n).tap(); await settle(p, 100); let h = await L.heard(p); ok('four taps', J(h).includes('done 1234'), J(h))
  await settle(p, 900); await L.heard(p)
  await L.drag(p, key(p, '5'), 0, -200, { ms: 250 }); ok('scrolls from a key', (await L.y(p)) > 100, await L.y(p)); ok('and writes nothing', (await L.heard(p)).length === 0)
  await L.drag(p, key(p, '8'), 0, 150, { ms: 500 }); ok('scrolls back, nothing', (await L.heard(p)).length === 0, await L.y(p))
  await L.hold(p, key(p, '7'), 700); h = await L.heard(p); ok('a held digit writes one', h.length === 1, J(h)); await key(p, '7').tap(); await key(p, '7').tap(); await L.heard(p); await L.hold(p, key(p, 'Delete'), 1500); h = await L.heard(p); ok('held delete empties', h.at(-1) === 'v ', J(h))
  const m = await L.mid(key(p, '3')); for (let i = 0; i < 2; i++) await p.touchscreen.tap(m.x, m.y); await settle(p, 100); h = await L.heard(p); ok('double tap two', J(h) === '["v 3","v 33"]', J(h)); ok('no zoom', (await p.evaluate(() => visualViewport.scale)) === 1)
  await p.setViewportSize({ width: 760, height: 390 }); await settle(p, 400); ok('turned: not wider', (await L.wide(p)) <= 0); await key(p, '9').scrollIntoViewIfNeeded(); await key(p, '9').tap(); h = await L.heard(p); ok('turned: writes', h[0] === 'v 339', J(h)); await p.done() }
 for (const S of ['PinSheet', 'PinDialog', 'AmountSheet']) { const p = await L.phone('a/' + S); await p.getByRole('button', { name: 'Open' }).tap(); await settle(p, 1000); const D = p.getByRole('dialog'); await L.heard(p)
  for (const n of ['1', '2']) await key(p, n).tap(); for (const n of ['4', '6']) await L.hold(p, key(p, n), 500, 100); let h = await L.heard(p); ok(S + ' taps and holds', h.length >= (S[0] === 'A' ? 1 : 4), J(h)); await settle(p, 900); await L.heard(p)
  const b0 = await D.boundingBox(); await L.hold(p, key(p, 'Delete'), 800); ok(S + ' stays', (await D.count()) === 1 && (await D.boundingBox()).y === b0.y, J(await L.heard(p)))
  await L.drag(p, key(p, '5'), 0, 60, { ms: 300 }); ok(S + ' small pull on a key', (await D.count()) === 1, J(await L.heard(p)))
  await L.drag(p, key(p, '5'), 0, 200, { ms: 200, after: 900 }); console.log(S, 'after a long pull on a key: open', await D.count(), J(await L.heard(p)))
  if (await D.count()) { await p.setViewportSize({ width: 760, height: 390 }); await settle(p, 600); const k = key(p, '0'); await k.scrollIntoViewIfNeeded(); await settle(p, 200); console.log(S, 'turned', J(await L.top(k))); await k.tap(); h = await L.heard(p); ok(S + ' turned writes 0', h.length >= 1 || S[0] === 'A', J(h)); await p.setViewportSize({ width: 390, height: 760 }); await settle(p, 400); ok(S + ' back', (await L.top(key(p, '5'))).mine) }
  await p.done() }
 { const p = await L.phone('a/Form'); await p.getByRole('textbox', { name: 'Who' }).tap(); await p.setViewportSize({ width: 390, height: 400 }); await settle(p, 300); await key(p, '4').tap(); await settle(p, 200); console.log('focus after a key', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 100))); await p.getByRole('button', { name: 'Send' }).tap(); await settle(p, 200); const h = await L.heard(p); ok('sent', J(h).includes('pin'), J(h)); await p.done() }
}
