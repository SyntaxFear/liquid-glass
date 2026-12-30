module.exports = async ({ open, ok, settle }) => {
  const nogl = true, W = process.env.ONLY, on = (x) => !W || W.split(',').includes(x), J = (p, e, a) => p.evaluate(e, a), L = (p, n) => J(p, (n) => JSON.stringify(window['L_' + n] ?? []), n)
  if (on('w')) {
    let p = await open('four/Clocks', { nogl, width: 1200, height: 700 }); for (const i of [1, 2, 3, 4, 5]) console.log(i, await p.locator('#c' + i).ariaSnapshot())
    console.log(await J(p, () => [1, 2, 3].map((i) => { const li = document.querySelector(`#c${i} li`), b = li.getBoundingClientRect(); return b.height + ' ' + getComputedStyle(li.querySelector('time [class*=tabular]')).fontSize }).join(' / ')), await J(p, () => { const e = document.getElementById('c1'); return e.dataset.x + e.title }))
    await p.getByRole('button', { name: 'Mehr' }).nth(1).click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Weg' }).click(); await settle(p, 700); console.log('removed', await L(p, 'rm'), await J(p, () => document.activeElement.getAttribute('aria-label') ?? document.activeElement.outerHTML.slice(0, 80))); await p.screenshot({ path: __dirname + '/w.png' }); await p.done()
    p = await open('four/Clocks', { width: 390, touch: true, theme: 'dark', in: 'Card', wait: 2000 }); await p.screenshot({ path: __dirname + '/w2.png' }); await p.done()
  }
  if (on('k')) {
    let p = await open('four/Look', { nogl, height: 700 }); const pane = p.getByRole('dialog'); const snap = async (t) => console.log(t, (await pane.ariaSnapshot()).replace(/\s*\n\s*/g, ' ').slice(0, 420))
    await J(p, () => void window.ctl.open()); await settle(p, 700); await snap('controller'); console.log(await J(p, () => { const d = document.querySelector('[role=dialog]').getBoundingClientRect(); return d.width + 'x' + d.height }), await L(p, 'open')); await p.screenshot({ path: __dirname + '/k.png' })
    for (let i = 0; i < 7; i++) { await p.keyboard.press('ArrowRight'); await settle(p, 600); await snap('→') } await J(p, () => document.querySelector('[role=dialog]').textContent.length); console.log('ran?', await J(p, () => window.ran)); await p.keyboard.press('Space'); await settle(p, 600); console.log('closed', await pane.count(), 'focus', await J(p, () => document.activeElement.dataset.k), await L(p, 'i'), await L(p, 'open'))
    await p.keyboard.press('Enter'); await settle(p, 600); ok('enter opens', (await pane.count()) === 1); await p.keyboard.press('Escape'); await settle(p, 500); await p.locator('[data-k="7"]').focus(); await p.keyboard.press('Space'); await settle(p, 600); await snap('space'); await p.getByRole('button', { name: 'Del 7' }).click(); await settle(p, 500); await snap('taken out'); await J(p, () => window.files([])); await settle(p, 600); console.log('none left', await pane.count()); await p.done()
    p = await open('four/Plain', { width: 390, height: 600, touch: true, wait: 2200, theme: 'dark' }); await snap2(p); await p.screenshot({ path: __dirname + '/k2.png' }); await p.keyboard.press('Escape'); await settle(p, 700); console.log('focus', await J(p, () => document.activeElement.textContent)); await p.done()
    async function snap2(p) { console.log((await p.getByRole('dialog').ariaSnapshot()).slice(0, 500), await J(p, () => { const d = document.querySelector('[role=dialog]').getBoundingClientRect(); return [d.x, d.y, d.width, d.height].join() })) }
  }
}
