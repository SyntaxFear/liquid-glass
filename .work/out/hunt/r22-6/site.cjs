module.exports = async ({ open, ok, settle }) => {
  const says = (p) => p.evaluate(() => (window.said ?? []).splice(0).join())
  const B = (p, n) => p.getByRole('button', { name: n, exact: true })
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a?.getAttribute('aria-label') || a?.textContent?.slice(0, 40) || a?.tagName })
  const C = '[data-glass-cookies]', wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  for (const [width, dir, height] of [[320, 'rtl', 480]]) {
    const t = `${width} ${dir}:`, p = await open('site/Site', { nogl: true, width, height, dir, touch: width < 500 })
    ok(t + ' card there, page not wider', await p.locator(C).count() === 1 && await wide(p) <= 0, await wide(p))
    await B(p, 'Edit').click(); await settle(p, 600); ok(t + ' dialog over the card', await p.getByRole('dialog', { name: 'Edit' }).count() === 1); await B(p, 'Done').click(); await settle(p, 600)
    await B(p, 'Choose').click(); await settle(p, 500); const sw = await p.locator(C + ' [role=switch]').count(); const box = await p.locator(C).boundingBox(); ok(t + ' choose: in the window', sw === 3 && box.y >= 0 && box.y + box.height <= height, JSON.stringify(box))
    await p.locator(C + ' label', { hasText: 'Maps' }).click(); await settle(p, 200); await B(p, 'Save choice').click(); await settle(p, 500); ok(t + ' saved', /"statistics":false,"maps":true/.test(await p.locator('[data-choice]').textContent()) && await p.locator(C).count() === 0, await says(p))
    await p.reload(); await settle(p, 900); ok(t + ' remembered', await p.locator(C).count() === 0 && /"maps":true/.test(await p.locator('[data-choice]').textContent()))
    // footer
    await p.evaluate(() => scrollTo(0, 1e6)); await settle(p, 500)
    if (width < 672) { await B(p, 'Trips').click(); await settle(p, 500) }
    await p.getByRole('button', { name: 'Cookies Trips' }).click(); await settle(p, 700); ok(t + ' asked again from the footer, focus in it', await p.evaluate(() => !!document.activeElement.closest('[data-glass-cookies]')), await foc(p)); await p.keyboard.press('Escape'); await settle(p, 500); ok(t + ' focus back', /Cookies Trips/.test(await foc(p)) && /"maps":true/.test(await p.locator('[data-choice]').textContent()), await foc(p))
    await p.getByRole('link', { name: 'Jobs Trips' }).click(); ok(t + ' link', /go \/jobs/.test(await says(p))); await B(p, 'English').click(); await settle(p, 500); const m = await p.getByRole('menuitem', { name: 'Deutsch' }).boundingBox(); ok(t + ' menu in the window', m && m.y > 0 && m.y + m.height <= height, JSON.stringify(m)); await p.keyboard.press('Escape'); await settle(p, 400)
    ok(t + ' progress is full at the end', await p.evaluate(() => { const l = document.querySelector('.fixed.pointer-events-none'); return l.hasAttribute('data-shown') && +l.style.getPropertyValue('--glass-scroll-progress') > 0.99 }))
    // header
    await p.evaluate(() => scrollTo(0, 600)); await settle(p, 500); ok(t + ' bar', await p.locator('header[data-small]').count() === 1); await p.getByRole('button', { name: 'More' }).click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Duplicate' }).click(); await settle(p, 500); await B(p, 'Share').click(); await p.getByRole('link', { name: 'Trips', exact: true }).click(); ok(t + ' actions in the bar', (await says(p)) === 'dup,share,go /trips')
    const bar = () => p.evaluate(() => { const h = document.querySelector('header'), r = h.firstElementChild.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)].join() })
    const a = await bar(); await p.evaluate(() => { setLong(12); setTitle('A much longer name of a trip, on two lines') }); await settle(p, 400); ok(t + ' bar stays with other words', (await bar()) === a && await p.locator('header[data-small]').count() === 1, a + ' ' + await bar()); await p.evaluate(() => scrollTo(0, 0)); await settle(p, 400); ok(t + ' back at top', await p.locator('header[data-small]').count() === 0 && await wide(p) <= 0)
    await p.done()
  }
  let p = await open('site/Kept', { nogl: true }); await B(p, 'Accept all').click(); await settle(p, 300); console.log('kept, waiting: buttons', await p.locator(C + ' button').count()); await settle(p, 900); ok('kept: gone', await p.locator(C).count() === 0, await says(p)); await B(p, 'Cookies').click(); await settle(p, 500); ok('kept: asked', await p.locator(C).count() === 1); await B(p, 'Only necessary').click(); await settle(p, 1200); ok('kept: changed', /"maps":false/.test(await p.locator('i').textContent()) && await p.locator(C).count() === 0); await p.done()
  for (const [n, sel] of [['App', '[data-box]'], ['Article', null]]) {
    p = await open('site/' + n, { nogl: true }); const v = () => p.evaluate(() => { const l = document.querySelector('[data-glass-skip].pointer-events-none[class*="h-[3px]"]'); return `${l.hasAttribute('data-shown')} ${l.style.getPropertyValue('--glass-scroll-progress')} ${Math.round(l.getBoundingClientRect().top)}` }), out = [await v()]
    for (const y of [100, 600, 1200, 1e6]) { await p.evaluate(([s, y]) => (s ? document.querySelector(s) : document.scrollingElement).scrollTo(0, y), [sel, y]); await settle(p, 150); out.push(await v()) } ok(n, true, out.join(' | ')); await p.done()
  }
}
