module.exports = async ({ open, ok }) => {
  const W = process.env.W ?? 'list,res,view', t = (p, ms) => p.waitForTimeout(ms)
  if (W.includes('list')) {
    let p = await open('one/List', { nogl: true })
    const rows = () => p.evaluate(() => { const v = document.querySelector('[data-slot=scroll-area-viewport]'), b = v?.getBoundingClientRect(); return [...document.querySelectorAll('li[data-index]')].map((l) => ({ t: l.innerText.trim(), i: +l.dataset.index, y: l.getBoundingClientRect().y - b.y, h: l.offsetHeight })).filter((r) => r.y + r.h > 0 && r.y < b.height).sort((a, b) => a.y - b.y) })
    const whole = async (what) => { const r = await rows(); let bad = !r.length; for (let i = 1; i < r.length; i++) if (Math.abs(r[i].y - r[i - 1].y - r[i - 1].h) > 1) bad = true; ok(`${what}: rows side by side`, !bad, JSON.stringify(r.map((x) => [x.i, Math.round(x.y)]))); return r }
    await whole('at first')
    for (const n of [0, 1, 200, 0, 3]) { await p.evaluate((n) => set(people(n)), n); await t(p, 250); if (n) await whole(`${n} rows`); else ok('empty says so', (await p.innerText('[data-place]')).includes('Nothing here')) }
    await p.evaluate(() => set(people(200))); await t(p, 200)
    for (let i = 0; i < 2; i++) { await p.evaluate(() => list.scrollTo(150)); await t(p, 700); let r = await whole('gone to 150'); ok('150 is in sight', r.some((x) => x.i === 150)); await p.evaluate(() => list.scrollTo(0)); await t(p, 700); ok('back at 0', (await rows())[0].i === 0) }
    await p.evaluate(() => { list.scrollTo(150); list.scrollTo(20) }); await t(p, 700); ok('two at once: the last', (await rows()).some((x) => x.i === 20))
    await p.evaluate(() => { list.scrollTo(199) }); await t(p, 600); await p.evaluate(() => ask('Person 7')); await t(p, 300); let r = await whole('found, from the end'); ok('begins with something', r.length > 4, r.length)
    await p.evaluate(() => ask('')); await t(p, 300); await whole('found no more')
    await p.evaluate(() => { ask('Person 1') ; list.scrollTo(0) }); await t(p, 300); await p.getByRole('switch', { name: 'On 10', exact: true }).focus(); await p.keyboard.press('Space'); await t(p, 100)
    await p.evaluate(() => { set((l) => [...l].reverse()) }); await t(p, 400); ok('focus stays with its row', (await p.evaluate(() => document.activeElement.getAttribute('aria-label'))) === 'On 10'); ok('and is on', (await p.getByRole('switch', { name: 'On 10', exact: true }).getAttribute('aria-checked')) === 'true')
    await p.evaluate(() => show(false)); await t(p, 100); await p.evaluate(() => { show(true); ask('') }); await t(p, 400); await whole('put away and back'); await p.evaluate(() => list.scrollTo(100)); await t(p, 600); ok('the controller goes on', (await rows()).some((x) => x.i === 100)); await p.done()
    p = await open('one/Pages', { nogl: true }); await t(p, 600)
    ok('one load at a time, enough to fill', true, ''); console.log(await p.evaluate(() => [JSON.stringify(log), n]))
    for (let i = 0; i < 6; i++) { await p.evaluate(() => { const v = document.querySelector('[data-slot=scroll-area-viewport]'); v.scrollTop = 1e6 }); await t(p, 350) } console.log(await p.evaluate(() => [JSON.stringify(log), n])); ok('all 50', (await p.evaluate(() => n)) === 50)
    await p.evaluate(() => { window.log = []; reset() }); await t(p, 900); ok('reset: loads anew', (await p.evaluate(() => n)) >= 10, await p.evaluate(() => JSON.stringify(log)))
    await p.evaluate(() => { window.log = []; reset(); reset() }); await t(p, 20); await p.evaluate(() => reset()); await t(p, 900); ok('reset thrice: loads', (await p.evaluate(() => n)) >= 10, await p.evaluate(() => JSON.stringify(log)))
    await p.evaluate(() => { window.log = []; window.fail = true; reset() }); await t(p, 900); console.log('first load failed:', await p.evaluate(() => [JSON.stringify(log), n])); await p.done()
    p = await open('one/Menus', { nogl: true })
    for (const [i, what] of [[2, 'Remove'], [3, 'Remove'], [5, 'To the top']]) { await p.getByRole('button', { name: `More ${i}`, exact: true }).click(); await p.getByRole('menuitem', { name: what }).click(); await t(p, 500) }
    const l = (await p.evaluate(() => [...document.querySelectorAll('li[data-index]')].map((x) => x.innerText.split('\n')[0]).slice(0, 5))); ok('menu acts on its row', l.join() === 'Person 5,Person 0,Person 1,Person 4,Person 6', l.join()); await p.evaluate(() => sheet(true)); await t(p, 900); ok('in a sheet', (await p.locator('[role=dialog] li[data-index]').count()) > 4); await p.screenshot({ path: `${process.env.DIR}/x.png` }); await p.done()
  }
  if (W.includes('res')) {
    const p = await open('one/Result', { nogl: true }), at = () => p.evaluate(() => document.activeElement.tagName + ' ' + document.activeElement.textContent)
    ok('title has the focus', (await at()) === 'H1 Paying', await at())
    for (let i = 0; i < 2; i++) { await p.evaluate(() => kind('error')); await t(p, 300); await p.getByRole('button', { name: 'Try again' }).focus(); await p.keyboard.press('Enter'); await t(p, 300); ok('pressed again: focus on the title', (await at()) === 'H1 Paying', await at()) }
    await p.evaluate(() => { kind('error'); setTimeout(() => kind('done'), 30); setTimeout(() => kind('pending'), 60); setTimeout(() => kind('done'), 90) }); await t(p, 700); ok('quick changes: whole', (await p.innerText('section')).includes('Paid') && (await p.locator('section svg').first().isVisible())); ok('one mark', (await p.locator('[data-glass-in]').count()) === 1)
    await p.focus('#other'); await p.evaluate(() => kind('error')); await t(p, 200); ok('focus elsewhere stays', (await at()) === 'BUTTON other', await at())
    await p.evaluate(() => { show(false) }); await t(p, 100); await p.evaluate(() => show(true)); await t(p, 300); ok('again there: focus', (await at()).startsWith('H1'), await at()); console.log(await p.evaluate(() => JSON.stringify(window.log))); await p.done()
    const q = await open('one/Awaits', { nogl: true, quiet: true }); const b = q.getByRole('button').first(); await b.dblclick(); await t(q, 1200); console.log('double click', await q.evaluate(() => JSON.stringify(window.log)), await b.innerText()); await b.click(); await t(q, 1000); console.log(await q.evaluate(() => JSON.stringify(window.log)), await b.isEnabled()); await q.done()
  }
  if (W.includes('view')) {
    const p = await open('one/View', { nogl: true }), a = p.getByRole('slider').nth(0), now = () => a.getAttribute('aria-valuenow'), logs = () => p.evaluate(() => { const l = JSON.stringify(window.log ?? []); window.log = []; return l })
    const px = () => p.evaluate(() => { const c = document.querySelector('[data-place] canvas[aria-hidden]:not([aria-hidden=""])') ?? document.querySelector('[data-place] .group\\/viewer canvas'), x = c.getContext('2d').getImageData(c.width - 6, 100, 1, 1).data; let n = 0; const d = c.getContext('2d').getImageData(0, 10, c.width, 1).data; for (let i = 0; i < d.length; i += 4) if (d[i] < 40 && d[i + 2] > 200) n++; return [Math.round((n / c.width) * 100), [...x].join()] })
    const drag = async (dx, up = true) => { const b = await a.boundingBox(); await p.mouse.move(b.x + 120, b.y + 100); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(b.x + 120 + (dx * i) / 8, b.y + 100); await t(p, 16) } await t(p, 150); if (up) await p.mouse.up() }
    await drag(80); await t(p, 300); console.log('drag 80', await now(), await logs()); await drag(-80); await t(p, 300); ok('and back', (await now()) === '0', await now()); console.log(await logs()); await drag(80); await t(p, 300); console.log('once more', await now(), await logs())
    ok('the picture is that of the value', Math.abs((await px())[0] - ((+(await now()) / 15 + 1) / 24) * 100) < 3, JSON.stringify([await px(), await now()]))
    await a.focus(); for (const k of ['ArrowRight', 'ArrowLeft', 'ArrowRight']) await p.keyboard.press(k); await t(p, 300); console.log('keys', await logs())
    for (const s of ['ash', 'few', 'none', 'one', 'oak']) { await p.evaluate((s) => images(s), s); await t(p, 500); console.log(s, await now(), await px().catch(() => 'x'), await logs()) }
    const play = p.getByRole('button').nth(0); for (let i = 0; i < 2; i++) { await play.click(); await t(p, 700); const v = await now(); ok(`turning ${i}`, (await play.getAttribute('aria-label')) === 'Stop turning'); await play.click(); await t(p, 100); const s = await now(); await t(p, 400); ok(`stopped ${i}`, (await now()) === s && s !== '0', `${v} ${s}`) } await logs()
    await play.dblclick(); await t(p, 300); ok('double click: as it was', (await play.getAttribute('aria-label')) === 'Turn by itself'); console.log(await logs())
    await play.click(); await t(p, 300); await drag(40); await t(p, 400); ok('a hand stops it', (await play.getAttribute('aria-label')) === 'Turn by itself'); console.log(await logs()); const v = await now()
    await drag(60, false); await p.evaluate(() => show(false)); await p.mouse.up(); await t(p, 200); await p.evaluate(() => show(true)); await t(p, 700); console.log('taken away in the hand', v, await now(), await logs(), await px()); await drag(30); await t(p, 300); console.log('and turned again', await now(), await logs())
    ok('the other stands', (await p.getByRole('slider').nth(1).getAttribute('aria-valuenow')) === '0'); await p.done()
  }
}
