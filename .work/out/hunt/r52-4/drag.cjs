const { act } = require('./lib.cjs')
module.exports = async ({ open, settle, ok }) => {
  for (const where of ['dialog', 'page']) {
    const p = await open(where === 'page' ? 'drag/Page' : 'drag/App', { nogl: true, width: 1280, height: 800 })
    if (where === 'dialog') { await p.getByRole('toolbar', { name: 'Apps' }).getByRole('button', { name: /^Pages/ }).click(); await settle(p, 1200) }
    const drag = async (name, dx) => { const r = await p.getByRole('tab', { name }).boundingBox(); await p.mouse.move(r.x + 30, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + 30 + dx, r.y + r.height / 2, { steps: 8 }); await settle(p, 200); await p.mouse.up(); await settle(p, 900) }
    await p.getByRole('tab', { name: /number 2/ }).click(); await settle(p, 400); console.log(where, 'click', await act(p))
    await drag(/number 2/, 130); console.log('right', (await act(p)).slice(-40).replace(/\n/g, ' ')); ok(where + ': the focus stays on the tab moved right', /number 2/.test(await p.evaluate(() => document.activeElement.innerText.slice(0, 40)))
    )
    await p.keyboard.press('ArrowRight'); await settle(p, 300); console.log('arrow', (await act(p)).slice(-40), await p.getByRole('tab', { selected: true }).innerText())
    await drag(/number 4/, -200); console.log('left', (await act(p)).slice(-40).replace(/\n/g, ' '))
    await p.keyboard.press('Tab'); await settle(p, 200); console.log('tab', await act(p)); 
    if (where === 'dialog') { await drag(/number 1/, 200); console.log((await act(p)).slice(-30).replace(/\n/g, ' ')); await p.mouse.move(100, 700); await settle(p, 600); await p.keyboard.press('Escape'); await settle(p, 900); ok('Escape shuts it after a drag', !(await p.getByRole('dialog').count())) }
    await p.done()
  }
}
const was = module.exports
module.exports = async (x) => {
  await was(x); const { open, ok, settle } = x
  const p = await open('drag/List', { nogl: true, width: 600, height: 500 }); const h = p.getByRole('button', { name: /Row 1/ }); const r = await h.boundingBox()
  await p.mouse.move(r.x + 10, r.y + 10); await p.mouse.down(); await p.mouse.move(r.x + 10, r.y + 100, { steps: 8 }); await settle(p, 200); await p.mouse.up(); await settle(p, 900)
  ok('list: the handle keeps the focus after a drag down', /Row 1/.test(await act(p)), (await act(p)).slice(0, 40)); await p.done()
  const q = await open('drag/Page', { width: 1280, height: 400, wait: 4000 }); const t = await q.getByRole('tab', { name: /number 2/ }).boundingBox(); await q.mouse.move(t.x + 30, t.y + 15); await q.mouse.down(); await q.mouse.move(t.x + 230, t.y + 15, { steps: 8 }); await settle(q, 400); await q.screenshot({ path: __dirname + '/held.png' }); await q.mouse.up(); await settle(q, 1500); await q.mouse.move(600, 300); await settle(q, 600); await q.screenshot({ path: __dirname + '/after.png' }); await q.done()
}
