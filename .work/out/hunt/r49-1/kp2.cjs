module.exports = async (x) => { const { ok, settle } = x, L = require('./lib.cjs')(x), J = JSON.stringify
 const key = (p, n) => p.locator('[data-k=it], [role=dialog]').last().getByRole('button', { name: n, exact: true })
 { const p = await L.phone('a/AmountSheet'); await p.getByRole('button', { name: 'Open' }).tap(); await settle(p, 1000); const D = p.getByRole('dialog')
  await key(p, '1').tap(); await L.hold(p, key(p, 'Delete'), 1400); await key(p, 'Decimal point').tap(); await key(p, '5').tap(); const h = await L.heard(p); ok('amount', h.at(-1) === 'v 0.5', J(h))
  await key(p, 'Send').tap(); await settle(p, 200); await key(p, '7').tap(); await settle(p, 1200); ok('sends, stays', (await D.count()) === 1); 
  await L.drag(p, p.locator('[data-k=amount]'), 0, 300, { ms: 200, after: 1000 }); ok('a pull beside the keys shuts it', (await D.count()) === 0, J(await L.heard(p))); await p.done() }
 { const p = await L.phone('a/Form'); await p.getByRole('textbox', { name: 'Who' }).tap(); await p.setViewportSize({ width: 390, height: 400 }); await settle(p, 300); await key(p, '4').tap(); await settle(p, 200); console.log('focus after a key', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 100))); await p.getByRole('button', { name: 'Send' }).tap(); await settle(p, 300); const h = await L.heard(p); ok('sent', J(h).includes('pin'), J(h)); await p.done() }
 for (const w of [360, 320]) { const p = await L.phone('a/PinSheet', { width: w, height: 640 }); await p.getByRole('button', { name: 'Open' }).tap(); await settle(p, 1000); ok(w + ' fits', (await L.wide(p)) <= 0 && (await L.top(key(p, '0'))).mine, J(await L.top(key(p, '0')))); await p.done() }
}
