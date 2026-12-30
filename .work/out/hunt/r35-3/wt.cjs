const W = process.env.ONLY
module.exports = async ({ open, ok, settle }) => {
  const said = (p) => p.evaluate(() => { const s = window.said ?? []; window.said = []; return s.join('|') })
  if (W === 'work') for (const touch of [false, true]) {
    const p = await open('wt/Work', { nogl: true, touch, width: 390, height: 700 }), hit = async (x, y) => { touch ? await p.touchscreen.tap(x, y) : await p.mouse.click(x, y); await settle(p, 450) }
    for (const name of ['Workspace: Harbour', 'Compact: North Studio', 'Choose a workspace', 'Own trigger', 'Nothing yet']) { const b = p.getByRole('button', { name }).first(), r = await b.boundingBox(), out = []; for (const [x, y] of [[6, r.height / 2], [r.width - 6, r.height / 2], [r.width / 2, 2], [r.width / 2, r.height - 2]]) { await hit(r.x + x, r.y + y); out.push(await p.getByRole('menu').count()); await p.keyboard.press('Escape'); await settle(p, 350) } console.log(touch, name, JSON.stringify(r), out.join()) }
    const b = p.getByRole('button', { name: /^Workspace:/ }).first(), pick = async (n, fx, fy) => { await p.keyboard.press('Escape'); await settle(p, 350); await b.click(); await settle(p, 500); const r = await p.locator('[role^=menuitem]').filter({ hasText: n }).first().boundingBox(); await hit(r.x + (fx < 0.5 ? 10 : r.width - 10), r.y + (fy < 0.5 ? 5 : r.height - 5)); return `${n}:${await said(p)} open ${await p.getByRole('menu').count()}` }
    if (!touch) { await b.click(); await settle(p, 700); await p.screenshot({ path: __dirname + '/work.png' }); await p.keyboard.press('Escape'); await settle(p, 300) }
    for (const [n, x, y] of [['North', 0, 0], ['Harbour', 1, 1], ['North', 1, 0], ['Harbour', 0, 1], ['A workspace', 1, 1]]) { console.log(await pick(n, x, y)); if (n === 'A workspace') { await p.keyboard.press('Escape'); await settle(p, 300) } }
    for (const n of ['New one', 'Manage']) console.log(await pick(n, 1, 1)); await p.done()
  }
  if (W === 'tabs') for (const touch of [false, true]) {
    let p = await open('wt/Bar', { nogl: true, touch, width: 800, height: 300 }); const hit = async (x, y) => { touch ? await p.touchscreen.tap(x, y) : await p.mouse.click(x, y); await settle(p, 250) }
    const y0 = 16, out = []; await said(p)
    for (const y of touch ? [36, 66] : [66]) { const row = []; for (let x = 20; x < 784; x += 24) { await hit(x, y); const s = await said(p); row.push(s || '.'); if (/i|add/.test(s)) { await p.done(); p = await open('wt/Bar', { nogl: true, touch, width: 800, height: 300 }) } } console.log(touch, y, row.join(' ')) }
    await p.done()
  }
  if (W === 'rows') { const p = await open('wt/Rows', { width: 700, height: 420, theme: 'dark' }); await p.screenshot({ path: __dirname + '/rows.png' }); await p.done() }
}
