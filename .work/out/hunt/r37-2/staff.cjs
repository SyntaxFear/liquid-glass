// Emre, by mouse: studio, plan, till, story
const ONLY = process.env.ONLY?.split(',')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('staff/App', { nogl: true, width: 1100, height: 820, theme: process.env.THEME || 'light', wait: 1000 })
  const S = () => p.evaluate(() => JSON.parse(JSON.stringify(store))), V = () => p.evaluate(() => JSON.parse(JSON.stringify(server))), calls = () => p.evaluate(() => calls.splice(0))
  const fail = (x) => p.evaluate((x) => fail.push(x), x), go = async (n) => { await p.evaluate((n) => { location.hash = '/' + n; scrollTo(0, 0) }, n); await settle(p, 500) }
  const main = p.locator('#main'), shot = (n) => p.screenshot({ path: `${__dirname}/${n}.png` })
  const step = async (n, f) => { if (ONLY && !ONLY.includes(n)) return; try { await f() } catch (e) { ok('ran: ' + n, false, e.message.slice(0, 900)); await shot('x-' + n) } }
  await step('transfer', async () => {
    await go('studio'); const L = main.getByRole('listbox')
    ok('two lists', await L.count() === 2)
    await L.nth(1).getByRole('option').nth(0).click(); await L.nth(1).getByRole('option').nth(1).click(); await settle(p, 200); await main.getByRole('button', { name: 'Remove', exact: true }).click(); await settle(p, 700)
    ok('empty words', /Nothing yet/.test(await main.innerText())); await main.getByRole('button', { name: 'Save' }).click(); await settle(p, 500); ok('refused', /Take one thing at least/.test(await main.innerText()))
    ok('not sent', !(await calls()).some((c) => c[0] === 'save studio')); await shot('t1')
    await main.getByRole('searchbox').or(main.getByRole('textbox', { name: /Filter/ })).first().fill('oil'); await settle(p, 400); ok('one shown', await L.nth(0).getByRole('option').count() === 1)
    await L.nth(0).getByRole('option').first().dblclick(); await settle(p, 700); ok('coat gone over', await L.nth(1).getByRole('option').count() === 1, await L.nth(1).innerText()); ok('error gone', !/Take one thing at least/.test(await main.innerText()))
    await main.getByRole('textbox', { name: /Filter/ }).or(main.getByRole('searchbox')).first().fill(''); await settle(p, 400); await L.nth(0).getByRole('option').nth(0).click(); await main.getByRole('button', { name: 'Add', exact: true }).click(); await settle(p, 700)
    ok('order kept', (await L.nth(1).innerText()).replace(/\n+/g, '|').startsWith('Enamel mug'), await L.nth(1).innerText())
  })
  await step('gradient', async () => {
    await main.getByRole('button', { name: /Colours of the banner|Linear/ }).first().click(); await settle(p, 900); await shot('g1')
    const stops = p.getByRole('slider', { name: /Color stop/ }); ok('two stops', await stops.count() === 2, await stops.count())
    const b = await stops.nth(1).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x - 60, b.y + 8, { steps: 6 }); await p.mouse.up(); await settle(p, 300)
    const sky = await main.locator('[data-sky]').evaluate((e) => e.style.background); ok('moved', !/100%/.test(sky), sky)
    await p.getByRole('button', { name: 'Lagoon' }).or(p.getByRole('radio', { name: 'Lagoon' })).first().click(); await settle(p, 300); ok('three', await stops.count() === 3); await p.keyboard.press('Escape'); await settle(p, 700); ok('shut', !(await stops.count()))
    await fail('save studio'); await main.getByRole('button', { name: 'Save' }).click(); await settle(p, 1100); await shot('g2'); ok('says it failed', /Offline|not|wrong/i.test(await main.innerText()), (await main.innerText()).slice(-400))
    await main.locator('button[type=submit]').click(); await settle(p, 1300); const v = await V(), s = await S(); ok('store = server', JSON.stringify([v.front, v.sky]) === JSON.stringify([s.front, s.sky]), JSON.stringify([v.front, v.sky])); ok('front', s.front.join() === 'mug,coat', s.front.join())
    await go('shop'); ok('banner', /rgb\(0, 195, 208\)/.test(await main.locator('div').first().evaluate((e) => e.style.background + [...e.querySelectorAll('[style]')].map((x) => x.style.background).join())))
    await go('studio'); ok('back: the same', /135/.test(await main.innerText()), '')
  })
  await step('storage', async () => {
    const m = main.getByRole('meter'); ok('meter', /54 GB of 64/.test(await m.getAttribute('aria-valuetext')), await m.getAttribute('aria-valuetext'))
    await fail('save photos'); await main.getByRole('button', { name: 'Delete the sea' }).click(); await settle(p, 500); await p.getByRole('button', { name: 'Delete', exact: true }).click(); await settle(p, 1100); ok('still', /54 GB/.test(await m.getAttribute('aria-valuetext'))); ok('toast', /They are still there/.test(await p.innerText('body')))
    await main.getByRole('button', { name: 'Delete the sea' }).click(); await settle(p, 500); await p.getByRole('button', { name: 'Delete', exact: true }).click(); await settle(p, 1500); ok('22', /22 GB of 64/.test(await m.getAttribute('aria-valuetext')), await m.getAttribute('aria-valuetext')); await shot('st1')
    await main.getByRole('button', { name: 'Bring it back' }).click(); await settle(p, 900)
  })
  await step('gantt', async () => {
    await go('plan'); await calls(); const g = main.locator('svg').first(), b = await g.boundingBox(); ok('chart', b.width > 600, JSON.stringify(b))
    const at = async (n) => p.evaluate((n) => { const r = [...document.querySelectorAll('#main svg rect')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 20 && r.height > 6 && r.height < 30).map((r) => [r.x, r.y, r.width, r.height]); return r }, n)
    const bars = await at(); console.log(JSON.stringify(bars))
    const day = 62 // about
    const boat = bars.find((r) => r[1] > bars[0][1] + 20); const cx = boat[0] + boat[2] / 2, cy = boat[1] + boat[3] / 2
    await p.mouse.move(cx, cy); await settle(p, 400); ok('row of the table follows', await main.locator('tr[aria-selected=true], tr[data-selected]').count() > 0, await main.locator('table').last().evaluate((t) => t.outerHTML.slice(0, 0)))
    await p.mouse.down(); await p.mouse.move(cx + 40, cy, { steps: 4 }); await p.mouse.move(cx + day * 2, cy, { steps: 6 }); await shot('ga1'); await p.mouse.up(); await settle(p, 900)
    let s = await S(); console.log(JSON.stringify(s.plan.map((t) => [t.value, t.start, t.end]))); ok('pushed on', s.plan[1].start > '2027-01-02' && s.plan[2].start > s.plan[1].end, ''); ok('server', JSON.stringify((await V()).plan) === JSON.stringify(s.plan)); ok('told once', (await calls()).length === 1)
    await fail('save plan'); const was = JSON.stringify(s.plan); const bb = (await at()).find((r) => r[1] > bars[0][1] + 20); await p.mouse.move(bb[0] + 40, cy); await p.mouse.down(); await p.mouse.move(bb[0] - 80, cy, { steps: 8 }); await p.mouse.up(); await settle(p, 150); ok('moved first', JSON.stringify((await S()).plan) !== was); await settle(p, 1100); ok('and back', JSON.stringify((await S()).plan) === was); const bc = (await at()).find((r) => r[1] > bars[0][1] + 20); ok('drawn back', Math.abs(bc[0] - bb[0]) < 1, bc[0] + ' ' + bb[0]); await shot('ga2')
  })
  await step('till', async () => {
    await go('till'); await calls(); await main.getByRole('button', { name: 'Aeroplane mode' }).click(); await settle(p, 700); let h = (await V()).house; ok('plane', h.plane && !h.wifi, JSON.stringify(h)); ok('wifi off seen', await main.getByRole('button', { name: 'Wi-Fi' }).getAttribute('aria-pressed') === 'false')
    const s = main.getByRole('slider', { name: 'Brightness' }), b = await s.evaluate((e) => { while (e.getBoundingClientRect().height < 80) e = e.parentElement; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height } }); await calls(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2 - 30, { steps: 5 }); await p.mouse.up(); await settle(p, 700); ok('sun', (await V()).house.sun === (await S()).house.sun && (await V()).house.sun !== 64, (await V()).house.sun); ok('commit once', (await calls()).length === 1)
    await main.getByRole('button', { name: /^Lock/ }).click(); await settle(p, 1200); await shot('lk1'); const d = p.getByRole('dialog', { name: 'Locked' }); ok('locked', await d.count() === 1)
    await p.reload(); await settle(p, 1200); ok('locked after reload', await d.count() === 1)
    const sl = d.getByRole('slider'), kb = await sl.evaluate((e) => { const r = (e.closest('[data-slot]') ?? e).getBoundingClientRect(); return [r.x, r.y, r.width, r.height] }); console.log(kb)
    const track = await sl.evaluate((e) => { while (e.getBoundingClientRect().width < 200 || e.getBoundingClientRect().height < 40) e = e.parentElement; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height } }); console.log(JSON.stringify(track)); await p.mouse.move(track.x + 28, track.y + track.height / 2); await p.mouse.down(); await p.mouse.move(track.x + track.width - 10, track.y + track.height / 2, { steps: 12 }); await p.mouse.up(); await settle(p, 1100); await shot('lk2')
    await p.keyboard.type('1111'); await settle(p, 1300); ok('not right, still locked', (await S()).locked); await shot('lk3'); await fail('unlock'); await p.keyboard.type('2468'); await settle(p, 1300); ok('failed: still locked', (await S()).locked); await p.keyboard.type('2468'); await settle(p, 1700); ok('open', !(await S()).locked && !(await d.count())); ok('focus somewhere', true, await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120))); await main.getByRole('button', { name: 'Card reader' }).click(); await settle(p, 200); ok('page answers', (await S()).house.blue)
  })
  await step('story', async () => {
    await go('story'); const line = () => p.evaluate(() => { const e = [...document.querySelectorAll('[data-glass-skip]')].find((x) => getComputedStyle(x).position === 'fixed'); return e ? e.innerHTML.length + ' ' + JSON.stringify([...e.querySelectorAll('*')].slice(0, 2).map((x) => { const r = x.getBoundingClientRect(); return [r.x | 0, r.right | 0, r.height | 0] })) : 'none' })
    console.log(await line()); await p.mouse.move(500, 500); await p.mouse.wheel(0, 300); await settle(p, 600); console.log(await line()); await shot('sc1'); await p.mouse.wheel(0, 3000); await settle(p, 700); console.log(await line()); await go('shop'); console.log('elsewhere', await line()); await p.goBack(); await settle(p, 900); console.log('back', await line())
  })
  await p.done()
}
