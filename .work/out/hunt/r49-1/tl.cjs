module.exports = async (x) => { const { ok, settle } = x, L = require('./lib.cjs')(x), J = JSON.stringify
 for (const S of ['TiltPage', 'TiltSheet', 'TiltDialog']) { const p = await L.phone('b/' + S), lay = S !== 'TiltPage', D = p.getByRole('dialog'), up = async () => !lay || (await D.count()) === 1; if (lay) { await p.getByRole('button', { name: 'Open', exact: true }).tap(); await settle(p, 1000) } await L.heard(p)
  const card = p.getByText('Tonight').locator('xpath=..'), m = () => p.getByText('Tonight').evaluate((e) => { let a = e; while (a) { const t = getComputedStyle(a).transform; if (/matrix3d/.test(t)) return t.slice(0, 60); a = a.parentElement } return 'flat' })
  const bk = p.getByRole('button', { name: 'Book' }), more = p.getByRole('link', { name: 'More' }), c = await L.mid(card)
  await bk.tap(); await settle(p, 300); await more.tap(); await settle(p, 300); ok(S + ' button and link', J(await L.heard(p)) === '["book","more"]')
  const y0 = await L.y(p); await L.drag(p, { x: c.x + 60, y: c.y }, 0, lay ? 40 : -200, { ms: 250, lift: false }); console.log(S, 'while drawn', await m()); await L.T(p, 'touchEnd'); await settle(p, 1200); ok(S + ' page scrolls, it lies flat again', (lay || (await L.y(p)) > y0 + 50) && /flat/.test(await m()), J([await L.y(p), await m(), await L.heard(p)])); if (!lay) { await p.evaluate((y) => scrollTo(0, y), y0); await settle(p, 200) }
  ok(S + ' up', await up()); if (!(await up())) { await p.getByRole('button', { name: 'Open', exact: true }).tap(); await settle(p, 900) }
  const e = await L.mid(card); await L.T(p, 'touchStart', e.b.x + 30, e.b.y + 30); await settle(p, 600); const held = await m(); await L.T(p, 'touchEnd'); await settle(p, 1200); ok(S + ' leans to a held finger, and back', /3d/.test(held) && (await m()) === 'flat' && (await up()), J([held, await m()]))
  await L.drag(p, { x: e.b.x + 40, y: e.y }, 200, 0, { ms: 500, lift: false }); const s = await m(); await L.T(p, 'touchEnd'); await settle(p, 1200); ok(S + ' follows sideways, and back', (await m()) === 'flat' && (await up()), J([s, await m()]))
  await L.hold(p, bk, 500); ok(S + ' held button', (await up())); await L.heard(p)
  await p.setViewportSize({ width: 760, height: 390 }); await settle(p, 500); ok(S + ' turned', (await up()) && (await L.wide(p)) <= 0); await p.done() }
}
