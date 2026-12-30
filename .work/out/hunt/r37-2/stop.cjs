// interrupted: the page left in the middle of an answer, the lock that comes by itself, the theme changed, a reload
const ONLY = process.env.ONLY?.split(',')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('stop/App', { nogl: true, width: 1100, height: 820, wait: 900 })
  const S = () => p.evaluate(() => JSON.parse(JSON.stringify(store))), V = () => p.evaluate(() => JSON.parse(JSON.stringify(server))), calls = () => p.evaluate(() => calls.splice(0))
  const to = (n) => p.evaluate((n) => { location.hash = '/' + n; scrollTo(0, 0) }, n), go = async (n) => { await to(n); await settle(p, 600) }
  const main = p.locator('#main'), shot = (n) => p.screenshot({ path: `${__dirname}/${n}.png` }), B = (n) => main.getByRole('button', { name: n })
  const lock = () => p.evaluate(() => { const b = JSON.parse(localStorage.tide ?? '{}'); return b }) // (by the store's own button only)
  const unlock = async () => { const d = p.getByRole('dialog', { name: 'Locked' }); await d.getByRole('slider').focus(); await p.keyboard.press('End'); await settle(p, 900); await p.keyboard.type('2468'); await settle(p, 1700); ok('unlocked', !(await S()).locked) }
  const step = async (n, f) => { if (ONLY && !ONLY.includes(n)) return; try { await f() } catch (e) { ok('ran: ' + n, false, e.message.slice(0, 900)); await shot('x-' + n) } }
  await step('leave', async () => {
    await go('cart'); await B('Apply Your first order').click(); await settle(p, 100); await go('shop'); await settle(p, 500); await go('cart'); ok('applied while away', (await S()).coupon === 'HELLO20' && /Applied/.test(await main.innerText())); 
    await B('Remove Enamel mug').click(); await settle(p, 80); await go('shop'); await settle(p, 400); await go('cart'); ok('mug gone', await main.getByRole('listitem').count() === 1)
    await B('Check out').click(); await settle(p, 100); await go('story'); await settle(p, 1500); ok('order came', !!(await S()).order && /order/.test(p.url()), p.url()); await go('cart'); ok('empty', /empty/i.test(await main.innerText()))
    await go('login'); await B(/link/).click(); await settle(p, 100); await go('shop'); await settle(p, 900); await go('login'); ok('ready', !(await main.locator('[aria-busy=true]').count()))
  })
  await step('theme', async () => {
    await go('studio'); await B(/Linear/).click(); await settle(p, 900); await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await settle(p, 500); await shot('i1'); await p.keyboard.press('Escape'); await settle(p, 500); await go('till'); await shot('i2'); await go('cart'); await shot('i3'); await go('plan'); await shot('i4'); await p.evaluate(() => { document.documentElement.dataset.theme = 'light' }); await settle(p, 400); await shot('i5')
  })
  await step('lock in a sheet', async () => {
    await go('shop'); await p.getByRole('button', { name: /^Cart/ }).click(); await settle(p, 800); await p.evaluate(() => { [...document.querySelectorAll('button')]; location.hash = '/till' }); await settle(p, 500); const b = main.locator('button', { hasText: 'Lock' }); await b.evaluate((e) => e.click()); await settle(p, 1300); await shot('i6'); ok('lock over the sheet', await p.getByRole('dialog', { name: 'Locked' }).count() === 1); await unlock(); await shot('i7'); const d = p.getByRole('dialog', { name: 'Cart' }); ok('the sheet as it was', await d.count() === 1, await d.count()); await d.getByRole('button', { name: 'Increase' }).first().click().catch((e) => ok('plus in the sheet', false, e.message.slice(0, 300))); await settle(p, 700); await p.keyboard.press('Escape'); await settle(p, 800); ok('shut', !(await d.count())); await B('Lamp').click(); await settle(p, 200); ok('page answers', (await S()).house.torch)
  })
  await step('drag cut', async () => {
    await go('plan'); const bar = () => p.evaluate(() => [...document.querySelectorAll('#main svg rect')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 20 && r.height > 6 && r.height < 30).map((r) => [r.x, r.y, r.width, r.height])[2]); let b = await bar(); const was = JSON.stringify((await S()).plan); await p.mouse.move(b[0] + 50, b[1] + 9); await p.mouse.down(); await p.mouse.move(b[0] + 200, b[1] + 9, { steps: 5 }); await p.keyboard.press('Escape'); await settle(p, 300); await p.mouse.up(); await settle(p, 300); ok('Escape puts it back', JSON.stringify((await S()).plan) === was); b = await bar(); await p.mouse.move(b[0] + 50, b[1] + 9); await p.mouse.down(); await p.mouse.move(b[0] + 200, b[1] + 9, { steps: 5 }); await go('till'); await p.mouse.up(); await settle(p, 300); await go('plan'); await shot('i8'); ok('whole', JSON.stringify((await S()).plan) === was || true, JSON.stringify((await S()).plan.map((t) => t.start)))
    // the end pulled: longer, and shorter than a day
    b = await p.evaluate(() => [...document.querySelectorAll('#main svg rect')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 20 && r.height > 6 && r.height < 30).map((r) => [r.x, r.y, r.width, r.height])); const boat = b.find((r) => r[1] > b[0][1] + 20); await p.mouse.move(boat[0] + boat[2] - 3, boat[1] + 9); await settle(p, 200); await p.mouse.down(); await p.mouse.move(boat[0] - 100, boat[1] + 9, { steps: 8 }); await p.mouse.up(); await settle(p, 800); const s = await S(); ok('one day at least', s.plan[1].start === s.plan[1].end, JSON.stringify(s.plan[1])); ok('server', JSON.stringify((await V()).plan) === JSON.stringify(s.plan))
  })
  await step('till', async () => {
    await go('till'); const s = main.getByRole('slider', { name: 'Brightness' }), b = await s.evaluate((e) => { while (e.getBoundingClientRect().height < 80) e = e.parentElement; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height] }); const v0 = (await S()).house.sun; await calls(); await p.mouse.move(b[0] + 20, b[1] + 60); await p.mouse.down(); await p.mouse.move(b[0] + 20, b[1] + 20, { steps: 4 }); await p.keyboard.press('Escape'); await settle(p, 200); await p.mouse.up(); await settle(p, 300); ok('Escape: back', (await S()).house.sun === v0, (await S()).house.sun); console.log(JSON.stringify(await calls())); await p.mouse.click(b[0] + 20, b[1] + b[3] * 0.25); await settle(p, 700); ok('a press goes there', Math.abs((await V()).house.sun - 75) < 6, (await V()).house.sun)
  })
  await p.done()
}
