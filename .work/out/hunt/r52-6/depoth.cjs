const { shot, said, foc } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
    const p = await open('depoth/App', { width: 1100, height: 760, wait: 2500, quiet: true, theme: 'dark' })
    await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.type('2580', { delay: 30 }); await settle(p, 1800); await shot(p, 'Gd1')
    const watch = async () => { const r = []; for (let i = 0; i < 12; i++) { r.push(await p.evaluate(() => { const e = [...document.querySelectorAll('[role=dialog] span')].find((x) => x.textContent === 'Shelves'); if (!e) return '-'; const b = e.getBoundingClientRect(); return b.x.toFixed(2) + ',' + b.y.toFixed(2) })); await settle(p, 250) } return r.join(' ') }
    await p.getByRole('button', { name: /^Apps/ }).click(); console.log(await watch()); await shot(p, 'Gd2'); console.log(await p.evaluate(() => new Promise((d) => { let n = 0; const t = performance.now(), f = () => { n++; performance.now() - t > 2000 ? d('frames ' + n) : requestAnimationFrame(f) }; f() })))
    await p.getByRole('dialog').getByText('Shelves').click(); await settle(p, 2200); await p.getByRole('button', { name: /^Look at/ }).click(); await settle(p, 2500); await shot(p, 'Gd3')
    await p.keyboard.press('Escape'); await settle(p, 700); await p.getByRole('button', { name: /^Apps/ }).click(); await settle(p, 1500); await p.getByRole('dialog').getByText('Records').click(); await settle(p, 1200); await p.getByPlaceholder('Search the record').click(); await p.keyboard.type('gat'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('End'); await settle(p, 900); console.log(await foc(p)); await shot(p, 'Gd4'); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Escape'); await settle(p, 600); console.log(await foc(p), await p.getByRole('treeitem').allInnerTexts())
    await p.done()
}
