// Nino, by thumb, a phone of 390; turned once
const ONLY = process.env.ONLY?.split(',')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('thumb/App', { nogl: !process.env.GL, width: 390, height: 844, touch: true, theme: 'dark', wait: 1000 })
  const cdp = await p.context().newCDPSession(p)
  const pt = (x, y) => [{ x, y, id: 1, radiusX: 8, radiusY: 8, force: 1 }]
  const drag = async (a, b, n = 10, hold = 0, end = 0) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(...a) }); await settle(p, 16 + hold); for (let i = 1; i <= n; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n) }); await settle(p, 16) } await settle(p, end); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  const S = () => p.evaluate(() => JSON.parse(JSON.stringify(store))), V = () => p.evaluate(() => JSON.parse(JSON.stringify(server))), calls = () => p.evaluate(() => calls.splice(0))
  const fail = (x) => p.evaluate((x) => fail.push(x), x), go = async (n) => { await p.evaluate((n) => { location.hash = '/' + n; scrollTo(0, 0) }, n); await settle(p, 600) }
  const main = p.locator('#main'), shot = (n) => p.screenshot({ path: `${__dirname}/${n}.png` })
  const box = (l) => l.evaluate((e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })
  const step = async (n, f) => { if (ONLY && !ONLY.includes(n)) return; try { await f() } catch (e) { ok('ran: ' + n, false, e.message.slice(0, 900)); await shot('x-' + n) } }
  await step('login', async () => {
    await go('login'); await main.getByRole('textbox', { name: 'Email' }).fill('mara@tide.example'); await main.getByLabel('Password', { exact: true }).fill('wrong'); await main.getByRole('button', { name: 'Sign in' }).tap(); await settle(p, 1300); ok('says why', /not the password/.test(await main.innerText())); await main.getByLabel('Password', { exact: true }).fill('harbour'); await main.getByRole('button', { name: 'Sign in' }).tap(); await settle(p, 1400); ok('in', (await S()).user === 'Mara Lind', p.url())
  })
  await step('cart', async () => {
    await main.getByRole('button', { name: /Oilskin/ }).tap(); await settle(p, 900)
    await p.getByRole('button', { name: /^Cart/ }).tap(); await settle(p, 900); const d = p.getByRole('dialog', { name: 'Cart' }); await shot('m1'); ok('three things', await d.getByRole('listitem').count() === 3, await d.getByRole('listitem').count())
    const row = d.getByRole('listitem').filter({ hasText: 'Hemp rope' }), b = await box(row); await drag([b.x + b.w - 60, b.y + 14], [b.x + b.w - 170, b.y + 16]); await settle(p, 600); await shot('m2'); ok('sheet stays', await d.count() === 1)
    await row.getByRole('button', { name: 'Remove', exact: true }).last().tap(); await settle(p, 1400); ok('rope gone', (await S()).cart.map((c) => c.id).join() === 'mug,coat', JSON.stringify((await S()).cart)); await shot('m3')
    await d.getByRole('listitem').filter({ hasText: 'Enamel' }).getByRole('button', { name: 'Increase' }).tap(); await settle(p, 700); ok('3 mugs both', (await V()).cart[0].quantity === 3 && (await S()).cart[0].quantity === 3)
    await p.setViewportSize({ width: 844, height: 390 }); await settle(p, 700); await shot('m4'); await p.setViewportSize({ width: 390, height: 844 }); await settle(p, 500); await d.getByRole('button', { name: 'Check out' }).tap(); await settle(p, 2600); await shot('m5'); ok('order', /order/.test(p.url()) && !(await d.count()), p.url()); ok('cart empty', (await S()).cart.length === 0)
  })
  await step('order', async () => {
    const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok('not wider', w[0] <= 390, w.join())
    const f = main.locator('svg').last(); const r = main.getByRole('slider'); await r.last().scrollIntoViewIfNeeded(); await settle(p, 300); await main.getByText('Wait for the boat').last().tap({ force: true }).catch(() => {}); await settle(p, 500); await shot('m6'); ok('boat read', /It comes on Mondays/.test(await main.innerText()))
    await main.getByRole('button', { name: 'I have it' }).tap(); await settle(p, 600); await fail('used'); await p.getByRole('button', { name: 'Yes, all of it' }).tap(); await settle(p, 1000); ok('still valid', (await S()).order.status === 'valid'); await shot('m7'); await main.getByRole('button', { name: 'I have it' }).tap(); await settle(p, 600); await p.getByRole('button', { name: 'Yes, all of it' }).tap(); await settle(p, 1200); ok('used', (await S()).order.status === 'used')
  })
  await step('coupon', async () => {
    await go('shop'); await main.getByRole('button', { name: /Enamel/ }).tap(); await settle(p, 800); const c = main.getByRole('button', { name: 'Apply Winter storms' }); await c.tap(); await settle(p, 1000); ok('needs 40', (await S()).coupon === null && /Not valid/.test(await main.innerText())); await shot('m8'); const t = main.getByRole('button', { name: 'Follow Aiko Mori' }); await t.tap(); await settle(p, 900); ok('following', (await V()).follows.includes('aiko') && /Following/.test(await main.locator('li', { hasText: 'Aiko' }).innerText()))
  })
  await step('studio', async () => {
    await go('studio'); const L = main.getByRole('listbox'); await L.nth(0).getByRole('option').nth(0).tap(); await main.getByRole('button', { name: 'Add', exact: true }).tap(); await settle(p, 800); ok('three', await L.nth(1).getByRole('option').count() === 3)
    // scroll with a thumb that begins on a list
    const y0 = await p.evaluate(() => scrollY), b = await box(L.nth(0)); await drag([b.x + 100, b.y + 60], [b.x + 100, b.y - 200]); await settle(p, 600); ok('page scrolls from a list', (await p.evaluate(() => scrollY)) > y0 + 80, await p.evaluate(() => scrollY)); await shot('m9')
    await main.getByRole('button', { name: /Linear|Colours/ }).first().tap(); await settle(p, 1000); await shot('m10'); const st = p.getByRole('slider', { name: /Color stop/ }), k = await box(st.nth(0)); await drag([k.x + k.w / 2, k.y + k.h / 2], [k.x + 90, k.y + 20]); await settle(p, 300); ok('stop', !/ 0%/.test(await main.locator('[data-sky]').evaluate((e) => e.style.background)), await main.locator('[data-sky]').evaluate((e) => e.style.background))
    await p.touchscreen.tap(360, 830); await settle(p, 800); ok('shut', !(await st.count())); await main.getByRole('button', { name: 'Save' }).tap(); await settle(p, 1400); ok('same', JSON.stringify([(await V()).front, (await V()).sky]) === JSON.stringify([(await S()).front, (await S()).sky]) && (await S()).front.length === 3, JSON.stringify([(await V()).front, (await V()).sky])); await shot('m11')
  })
  await step('plan', async () => {
    await go('plan'); const bars = await p.evaluate(() => [...document.querySelectorAll('#main svg rect')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 20 && r.height > 6 && r.height < 30).map((r) => [r.x, r.y, r.width, r.height])); console.log(JSON.stringify(bars)); const c = bars.filter((r) => r[1] > bars[0][1] + 20)[0], x = c[0] + c[2] / 2, y = c[1] + c[3] / 2
    await drag([x, y], [x + 60, y], 10, 700, 100); await settle(p, 900); await shot('m12'); const s = await S(); ok('moved', s.plan[1].start > '2027-01-02', s.plan.map((t) => t.start).join()); ok('server', JSON.stringify((await V()).plan) === JSON.stringify(s.plan))
  })
  await step('till', async () => {
    await go('till'); const s = main.getByRole('slider', { name: 'Volume' }), b = await s.evaluate((e) => { while (e.getBoundingClientRect().height < 80) e = e.parentElement; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }); await drag([b.x + b.w / 2, b.y + 90], [b.x + b.w / 2, b.y + 30]); await settle(p, 800); ok('louder', (await V()).house.vol > 60 && (await V()).house.vol === (await S()).house.vol, (await V()).house.vol); ok('page still', (await p.evaluate(() => scrollY)) === 0)
    await main.getByRole('button', { name: /^Lock/ }).tap(); await settle(p, 1300); const d = p.getByRole('dialog', { name: 'Locked' }), t = await d.getByRole('slider').evaluate((e) => { const r = e.closest('[data-slot]').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }); await shot('m13'); await drag([t.x + 28, t.y + 28], [t.x + 150, t.y + 28]); await settle(p, 700); ok('half: still locked', await d.getByRole('slider').count() === 1); await drag([t.x + 28, t.y + 28], [t.x + t.w - 12, t.y + 28]); await settle(p, 1200); await p.setViewportSize({ width: 844, height: 390 }); await settle(p, 600); await shot('m14'); await p.setViewportSize({ width: 390, height: 844 }); await p.keyboard.type('2468'); await settle(p, 1700); ok('open', !(await S()).locked)
  })
  await step('story', async () => { await go('story'); const f = main.getByRole('button', { name: 'Follow Tomás Rivera' }); await f.tap(); await settle(p, 800); const was = await f.getAttribute('aria-pressed'); await drag([200, 700], [200, 200]); await settle(p, 700); await shot('m15'); await f.evaluate((e) => e.scrollIntoView({ block: 'center' })); await f.tap(); await settle(p, 900); ok('turned round', (await f.getAttribute('aria-pressed')) !== was && (await V()).follows.join() === (await S()).follows.join()) })
  await p.done()
}
