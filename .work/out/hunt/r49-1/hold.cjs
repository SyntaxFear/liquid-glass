// A1: a hold is always still on the button as it is done. What the page then shuts or takes away lets the lift press what lies under it.
module.exports = async (x) => { const { ok, settle } = x, L = require('./lib.cjs')(x), J = JSON.stringify
 for (const S of ['Sheet', 'Dialog', 'Rows', 'Route']) for (const ms of [1350, 1900]) { const p = await L.phone('c/' + S), lay = S === 'Sheet' || S === 'Dialog'
  for (const again of [1, 2]) { if (S === 'Route' && again === 2) break; if (lay) { await p.getByRole('button', { name: 'Open', exact: true }).tap(); await settle(p, 900) } await L.heard(p)
   const b = (lay ? p.getByRole('dialog') : p.locator('main')).getByRole('button').filter({ hasText: 'Hold to delete' }).first(); await L.hold(p, b, ms, 700); const h = await L.heard(p); ok(`${S} ${ms} ms, ${again}: it is deleted, and nothing else is pressed`, h.length === 1 && h[0].startsWith('del'), J(h)); if (S === 'Rows') ok('and the next row does not ask', !/Press again/.test(await p.locator('main [role=status]').allInnerTexts().then((t) => t.join('')))) }
  await p.done() }
}
