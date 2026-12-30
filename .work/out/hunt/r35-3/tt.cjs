module.exports = async ({ open, ok, settle }) => {
  for (const touch of [false, true]) {
    let p = await open('tt/Plain', { nogl: true, touch, width: 390, height: 500 }); const hit = async (x, y) => { touch ? await p.touchscreen.tap(x, y) : await p.mouse.click(x, y); await settle(p, 330) }, said = () => p.evaluate(() => { const s = window.said ?? []; window.said = []; return s.join('|') })
    const row = await p.locator('tr[data-glass-row="a"]').boundingBox(); let out = []
    for (const y of [2, row.height / 2, row.height - 2]) for (const x of [4, 12, 20, 40, 120, 200, 330]) { await hit(row.x + x, row.y + y); out.push(`${x},${Math.round(y)}:${await said() || '-'}`) } console.log(touch, 'plain', out.join(' ')); await p.done()
    p = await open('tt/Tick', { nogl: true, touch, width: 390, height: 500 }); out = []; const r2 = await p.locator('tr[data-glass-row="a"]').boundingBox(), box = await p.locator('tr[data-glass-row="a"] [data-glass-tree-box]').boundingBox(); console.log('box', JSON.stringify(box), 'row', JSON.stringify(r2))
    for (const y of [2, r2.height / 2, r2.height - 2]) for (const x of [4, 10, 16, 24, 32, 38, 44, 50, 60, 120, 330]) { await hit(r2.x + x, r2.y + y); out.push(`${x},${Math.round(y)}:${await said() || '-'}`) } console.log(touch, 'tick', out.join(' ')); await p.done()
  }
  const p = await open('tt/Rich', { nogl: true, width: 700, height: 600 }), said = () => p.evaluate(() => { const s = window.said ?? []; window.said = []; return s.join('|') })
  await p.getByRole('switch', { name: 'On a' }).click(); console.log('switch', await said()); await p.locator('tr[data-glass-row="a"]').getByRole('button', { name: 'Edit' }).click(); console.log('edit', await said()); await p.locator('tr[data-glass-row="a"]').getByRole('link').click(); console.log('link', await said(), p.url().slice(-2))
  await p.getByRole('button', { name: 'Add one' }).click(); console.log('add', await said()); await p.getByRole('button', { name: 'Add first' }).click(); console.log('add first', await said())
  await p.getByRole('switch', { name: 'On c' }).focus(); await p.keyboard.press('Space'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 200); console.log('switch by keys', await said(), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 80))); await p.screenshot({ path: __dirname + '/tt.png' }); await p.done()
}
