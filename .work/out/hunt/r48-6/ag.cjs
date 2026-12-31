module.exports = async (x) => { process.env.GL='1'; const { settle, open, keys, M, T, D, mk } = require('./head.cjs')(x), S = process.env.G.split(','); let p
 for (const n of S) { const [who, k] = n.split('-'); const o = { ...(k === 't' ? T : M), timeout: 60000 }
  p = await open('ag/' + { art: 'Article', desk: 'Desk', money: 'Money', ride: 'Ride' }[who], o); const { hit, B } = mk(p, o, 1500)
  if (who === 'art') { await hit(B('Reply Kwame')); await keys(p, ['"Then the lake']); await hit(B('More Mina').first()); await settle(p, 1500) }
  if (who === 'desk') { await hit(p.getByRole('checkbox', { name: 'One' })); await hit(B('Delete'), 2500); if (k !== 't') { const r = await B('Notes').boundingBox(); await p.mouse.move(r.x + 20, r.y + 20); await p.mouse.move(r.x + 24, r.y + 20); await settle(p, 2500) } }
  if (who === 'money') { await hit(p.getByRole('row', { name: /Budget to Food/ }).last(), 2500) }
  if (who === 'ride') { await B('News').waitFor({ timeout: 50000 }); await hit(B('News')); await hit(B('Ride')); await hit(B('Send file')); await p.screenshot({ path: D + n + '-pill.png' }); await hit(B(/^Ride.*min/), 3000) }
  await p.screenshot({ path: D + n + '.png', timeout: 60000 }); await p.done() } }
