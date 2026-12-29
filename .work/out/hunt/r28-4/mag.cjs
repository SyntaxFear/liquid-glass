const only = process.env.ONLY
module.exports = async ({ open, ok, settle }) => {
  const run = async (n, f) => { if (!only || only.split(',').includes(n)) try { await f() } catch (e) { ok(n + ' ran', false, e.message.slice(0, 400)) } }
  const line = (p, i = 0) => p.evaluate((i) => { const l = [...document.querySelectorAll('[aria-hidden][data-glass-skip].h-\\[3px\\]')][i]; return l && [l.hasAttribute('data-shown'), +l.style.getPropertyValue('--glass-scroll-progress')] }, i)
  const wide = (p) => p.evaluate(() => Math.max(document.documentElement.scrollWidth, innerWidth) - screen.width)
  const laid = (p) => p.evaluate(() => { const f = [...document.querySelectorAll('figure[data-shot]')].map((e) => ({ id: e.dataset.shot, r: e.getBoundingClientRect() })); let over = 0; for (const a of f) for (const b of f) if (a !== b && a.r.left < b.r.right - 1 && b.r.left < a.r.right - 1 && a.r.top < b.r.bottom - 1 && b.r.top < a.r.bottom - 1) over++; return { n: f.length, over, cols: new Set(f.map((x) => Math.round(x.r.left))).size, where: f.map((x) => x.id + ':' + Math.round(x.r.left)).join(' ') } })
  await run('pic', async () => { for (const [theme, width] of [['light', 1280], ['dark', 390]]) { const p = await open('mag/Magazine', { theme, width, height: 900, touch: width < 500, wait: 3000 })
    await p.locator('#pictures').scrollIntoViewIfNeeded(); await settle(p, 600); await p.screenshot({ path: __dirname + `/mag-${theme}-1.png` }); await p.locator('#plans').scrollIntoViewIfNeeded(); const b = await p.getByRole('button', { name: 'Take it' }).first().boundingBox(); if (width > 500) await p.mouse.move(b.x + 40, b.y - 30); await settle(p, 900); await p.screenshot({ path: __dirname + `/mag-${theme}-2.png` })
    await p.evaluate(() => scrollTo(0, 1e6)); await settle(p, 900); await p.getByRole('button', { name: /^Language/ }).last().click(); await settle(p, 900); await p.screenshot({ path: __dirname + `/mag-${theme}-3.png` }); ok('no wider', (await wide(p)) <= 0, await wide(p)); await p.done() } })
  await run('mouse', async () => {
    const p = await open('mag/Magazine', { nogl: true, width: 1280, height: 800 }); await settle(p, 600)
    ok('late article: at zero', (await line(p))[1] === 0, String(await line(p)))
    await p.locator('#last').evaluate((e) => scrollTo(0, e.getBoundingClientRect().bottom + scrollY - innerHeight)); await settle(p, 300); ok('full at its last line', (await line(p))[1] > 0.995, String(await line(p)))
    const more = p.getByRole('button', { name: 'Read more' }); await more.click(); await settle(p, 900); ok('unfolded: less again', (await line(p))[1] < 0.95, String(await line(p)))
    let l = await laid(p); ok('masonry', l.over === 0 && l.cols === 4, JSON.stringify(l)); const w0 = l.where
    await p.getByRole('button', { name: 'Keep Picture 1' }).click(); await p.getByRole('button', { name: 'Keep Picture 3' }).click(); await settle(p, 300); ok('kept in place', (await laid(p)).where === w0)
    await p.getByRole('button', { name: 'More', exact: true }).click(); await settle(p, 1000); l = await laid(p); ok('ten, old where they were', l.n === 10 && l.over === 0 && l.where.startsWith(w0), l.where)
    await p.getByRole('radio', { name: 'Kept' }).or(p.getByRole('tab', { name: 'Kept' })).first().click(); await settle(p, 500); l = await laid(p); ok('two', l.n === 2 && l.over === 0, l.where)
    await p.getByRole('button', { name: 'Keep Picture 1' }).click(); await settle(p, 500); l = await laid(p); console.log('one gone', l.where, await p.evaluate(() => document.activeElement.tagName))
    await p.getByRole('radio', { name: 'All' }).or(p.getByRole('tab', { name: 'All' })).first().click(); await settle(p, 500); l = await laid(p); ok('all again', l.n === 10 && l.over === 0, l.where)
    await p.locator('[data-shot="4"] button, [data-shot="4"] img').first().click(); await settle(p, 1200); await p.keyboard.press('ArrowRight'); await settle(p, 900); await p.screenshot({ path: __dirname + '/mag-light.png' }); await p.keyboard.press('Escape'); await settle(p, 1000); ok('lightbox shut, layout as before', (await laid(p)).where === l.where && !(await p.getByRole('dialog').count()))
    await p.getByRole('button', { name: 'By the year' }).click(); await p.getByRole('button', { name: 'Take it' }).nth(1).click(); await settle(p, 300); ok('plan', (await p.evaluate(() => state.plan)) === 'Friend')
    const lit = await p.locator('[data-spotlight-card]').evaluateAll((c) => c.map((e) => e.hasAttribute('data-lit') + '/' + e.hasAttribute('data-under'))); console.log('lit', lit.join())
    await p.evaluate(() => scrollTo(0, 0)); await settle(p, 500); await p.getByRole('button', { name: 'Reading' }).click(); await settle(p, 1200)
    await p.locator('#terms').evaluate((e) => (e.scrollTop = 1e5)); await settle(p, 300); ok('line of the box in the sheet', (await line(p, 1))?.[1] > 0.99 && (await line(p, 0))[1] === 0, String(await line(p, 1)) + ' page ' + String(await line(p, 0)))
    await p.getByRole('dialog').getByRole('button', { name: /^Language/ }).click(); await settle(p, 600); await p.keyboard.type('fr'); await settle(p, 200); await p.keyboard.press('Enter'); await settle(p, 600); ok('French, sheet open', (await p.evaluate(() => state.lang)) === 'fr' && (await p.getByRole('dialog').count()) === 1, await p.evaluate(() => state.lang + ' ' + document.activeElement.innerText))
    await p.getByRole('dialog').getByRole('button', { name: /^Language/ }).click(); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 500); ok('Escape shuts the menu alone', (await p.getByRole('dialog').count()) === 1 && !(await p.getByRole('menu').count())); await p.keyboard.press('Escape'); await settle(p, 900); ok('then the sheet', !(await p.getByRole('dialog').count()))
    await p.done()
  })
  await run('touch', async () => {
    const p = await open('mag/Magazine', { nogl: true, width: 390, height: 844, touch: true }); await settle(p, 600)
    let l = await laid(p); ok('two columns', l.cols === 2 && l.over === 0, l.where); ok('no wider', (await wide(p)) <= 0)
    await p.getByRole('button', { name: 'Keep Picture 2' }).tap(); await p.getByRole('button', { name: 'More', exact: true }).tap(); await settle(p, 900); await p.getByRole('button', { name: 'More', exact: true }).tap(); await settle(p, 900); l = await laid(p); ok('15', l.n === 15 && l.over === 0 && l.cols === 2, l.where)
    await p.setViewportSize({ width: 844, height: 390 }); await settle(p, 600); l = await laid(p); ok('turned: four', l.over === 0 && l.cols === 4, l.where); await p.setViewportSize({ width: 390, height: 844 }); await settle(p, 600); l = await laid(p); ok('and back', l.over === 0 && l.cols === 2)
    await p.evaluate(() => scrollTo(0, 1e6)); await settle(p, 600); const b = p.getByRole('button', { name: /^Language/ }).last(); await b.tap(); await settle(p, 700); const box = await p.getByRole('menu').boundingBox(); ok('menu in sight', box.y >= 0 && box.y + box.height <= 844 && box.x >= 0 && box.x + box.width <= 390, JSON.stringify(box))
    await p.screenshot({ path: __dirname + '/mag-touch.png' }); await p.getByRole('menuitem', { name: /Deutsch/ }).tap(); await settle(p, 600); console.log(p.url().slice(-12), await b.innerText(), await p.evaluate(() => String(Llang))); await p.goBack(); await settle(p, 500); console.log('back', await b.innerText())
    await p.done()
  })
}
