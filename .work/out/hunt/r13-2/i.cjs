module.exports = async ({ open }) => { let n = 0
  const go = async (pg, fn) => { const h = await open('app', { gl: true, touch: true, theme: 'dark', notch: true, pg }); h.p.setDefaultTimeout(12000)
    const shot = async (w, ms = 1500) => { await h.wait(ms); await h.shot(`i${String(n++).padStart(2, '0')}-${w}`) }
    h.step = async (w, f, ms) => { try { await f(); await shot(w, ms) } catch (e) { console.log('!!', w, e.message.slice(0, 200)) } }
    h.at = async (l) => { await l.evaluate((e) => e.scrollIntoView({ block: 'center' })); await h.wait(700); await h.tap(l) }
    await h.wait(1000); await fn(h, h.p); console.log(pg, h.errs.slice(0, 4).join('\n')); await h.close() }
  await go('home', async (h, p) => {
    await h.step('heromenu', () => h.tap('#heromenu'), 2500); await p.keyboard.press('Escape'); await h.wait(800)
    await h.step('toast', () => h.tap(p.getByRole('button', { name: 'News' })), 2200)
    await h.step('search', async () => { await h.at(p.locator('input[placeholder="Search places"]')); await h.wait(800); await p.keyboard.type('an') }, 3000); await p.keyboard.press('Escape'); await h.wait(800); await p.evaluate(() => document.activeElement.blur())
    await h.step('filter', () => h.at(p.getByRole('button', { name: /Filter/ }).last()), 2500)
    await h.step('status', () => h.tap(p.getByRole('menuitem', { name: 'Status' })), 3000)
    await h.step('chart', async () => { await p.keyboard.press('Escape'); await h.wait(600); const c = p.locator('#numbers svg').last(); await c.evaluate((e) => e.scrollIntoView({ block: 'center' })); await h.wait(600); const q = await h.mid(c); await h.T('touchStart', [q]); await h.wait(500); for (let i = 1; i < 9; i++) { await h.T('touchMove', [{ x: q.x + i * 5, y: q.y }]); await h.wait(50) } }, 1500); await h.T('touchEnd', []) })
  await go('me', async (h, p) => {
    await h.step('reel', () => h.tap(p.getByText('Your birthday')), 3000)
    await h.step('reeled', async () => { const s = p.locator('[role=dialog] input, [role=dialog] [role=spinbutton]').first(); const q = await h.mid(s); await h.flick(q, 0, -90, 8, 16) }, 2500)
    await h.step('reelgone', () => h.tap(p.getByRole('button', { name: 'Done' })), 2000)
    await h.step('ques', () => h.tap(p.getByText('What you like')), 3000)
    await h.step('ques2', () => h.tap(p.getByText('Two of us')), 2500)
    await h.step('quesgone', () => h.flick({ x: 195, y: 330 }, 0, 400, 10, 16), 2500)
    await h.step('faq', () => h.at(p.getByText('Can I take my pictures')), 3000)
    await h.step('slide', async () => { const t = p.locator('#out [role=slider]').first(); await t.evaluate((e) => e.scrollIntoView({ block: 'center' })); await h.wait(600); const b = await p.locator('#out > *').first().boundingBox(); const q = { x: b.x + 25, y: b.y + b.height / 2 }; await h.T('touchStart', [q]); for (let i = 1; i < 12; i++) { await h.T('touchMove', [{ x: q.x + i * 15, y: q.y }]); await h.wait(40) } }, 900); await h.T('touchEnd', []); await h.wait(900)
    await h.step('delete', () => h.tap(p.getByText('Delete the account').last()), 3000) }) }
