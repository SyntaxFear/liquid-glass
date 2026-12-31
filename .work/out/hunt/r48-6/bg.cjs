module.exports = async (x) => { process.env.GL='1'; const { settle, open, keys, M, T, D, mk } = require('./head.cjs')(x), S = process.env.G.split(','); let p
 for (const n of S) { const [who, k] = n.split('-'); const o = { ...(k === 't' ? T : M), timeout: 60000 }
  p = await open('bg/' + { fold: 'Folders', end: 'End', call: 'Call', party: 'Party', visit: 'Visit' }[who], o); const { hit, B } = mk(p, o, 1500)
  if (who === 'fold') { await hit(B('Edit folder'), 2000); await hit(B(/^Icon/).first(), 3000) }
  if (who === 'end') { await p.evaluate(() => scrollTo(0, 9e4)); await settle(p, 2000); await hit(B('Trips'), 2500) }
  if (who === 'call') { await hit(B('Answer'), 1500); await hit(B('Answer'), 2500); await hit(B('Mute'), 1500); await hit(B('Devices'), 2500) }
  if (who === 'party') { await hit(B('Play'), 2500); await hit(p.getByText('Baikal').first(), 1500); await hit(p.getByRole('dialog').getByRole('button').last(), 900) }
  if (who === 'visit') { await hit(p.getByRole('option', { name: '9:30 AM' }), 2000) }
  await p.screenshot({ path: D + 'g-' + n + '.png', timeout: 60000 }); await p.done() } }
