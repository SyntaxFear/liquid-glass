module.exports = async ({ open }) => {
  for (const toast of [true, false]) { const h = await open('shop', { width: 1280, height: 800 }), p = h.p
    for (const i of [0, 1, 2]) { await p.locator('[data-good]').nth(i).getByRole('button', { name: 'Add' }).click(); await h.wait(250) }
    await p.mouse.move(400, 600); if (!toast) await h.wait(9000)
    const n = await p.locator('[data-slot=toast]').count(); await (n ? p.getByRole('button', { name: 'View' }) : p.getByRole('button', { name: /^Cart/ })).first().click(); await h.wait(900)
    const dlg = p.locator('[role=dialog]').filter({ hasText: 'Your cart' }).first(), out = []
    for (const by of toast ? ['keys', 'keys'] : ['mouse', 'keys', 'mouse']) { const b = dlg.getByRole('button', { name: /^More/ }).first(); if (by === 'mouse') { await b.click(); await h.wait(600); await p.getByRole('menuitem', { name: 'Remove' }).click() } else { await b.focus(); await p.keyboard.press('Enter'); await h.wait(500); await p.keyboard.press('Enter') } await h.wait(1200); out.push(by + ': ' + await h.focus() + ' in dialog ' + await p.evaluate(() => !!document.activeElement.closest('[role=dialog]')?.textContent.includes('Your cart'))) }
    console.log('toasts', n, await p.locator('[data-slot=toast]').count(), out, h.errs.slice(0, 2)); await h.close() }
  { const h = await open('book', { width: 1280, height: 800, gl: true, theme: 'dark' }), p = h.p; await p.getByRole('button', { name: /Choose the dates/ }).click(); await h.wait(12000); await h.shot('f-cal'); console.log(await p.evaluate(() => { const d = document.querySelector('[role=dialog]'), r = d.getBoundingClientRect(), c = [...d.querySelectorAll('button')].map((b) => b.getBoundingClientRect().right); return [r.left, r.right, Math.max(...c)] })); await h.close() } }
