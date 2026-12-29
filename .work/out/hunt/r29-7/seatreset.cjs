module.exports = async ({ open, ok, settle: s }) => {
  for (const f of ['Both', 'Alone']) { const p = await open('seatreset/' + f, { nogl: true, width: 700, height: 900 }), o = async () => JSON.parse(await p.locator('output').innerText()), on = () => p.locator('[data-seat][aria-checked=true]').evaluateAll((l) => l.map((e) => e.dataset.seat).join())
    await p.locator('[data-seat=B2]').click(); await p.locator('[data-seat=xB2]').click(); await p.locator('#g').click(); await s(p, 300); await p.getByRole('button', { name: 'Reset' }).click(); await s(p, 500); const v = await o()
    if (f === 'Both') { ok('gradient goes back', v.grad === 'first', v.grad); ok('seats go back to defaultValue', v.seats.join() === 'A1', JSON.stringify(v.seats)) } else ok('a value alone is the page’s', v.seats.join() === 'A1,B2', JSON.stringify(v.seats))
    ok(f + ': its own goes back', /xA1$/.test(await on()), await on()); await p.done() }
}
