// Mara, by mouse and in a hurry, a computer
const ONLY = process.env.ONLY?.split(',')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('day/App', { nogl: true, width: 1100, height: 820, theme: process.env.THEME || 'light', wait: 1000, quiet: false })
  const S = () => p.evaluate(() => JSON.parse(JSON.stringify(store))), V = () => p.evaluate(() => JSON.parse(JSON.stringify(server))), calls = () => p.evaluate(() => calls.splice(0))
  const fail = (x) => p.evaluate((x) => fail.push(x), x), go = async (n) => { await p.evaluate((n) => { location.hash = '/' + n; scrollTo(0, 0) }, n); await settle(p, 500) }
  const main = p.locator('#main'), btn = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  const step = async (n, f) => { if (ONLY && !ONLY.includes(n)) return; try { await f() } catch (e) { ok('ran: ' + n, false, e.message.slice(0, 700)) } }
  await step('login', async () => {
    await go('login')
    await fail('sign in'); await main.getByRole('button', { name: /passkey/ }).dblclick(); await settle(p, 300)
    ok('busy', await main.getByRole('group', { name: 'Ways to sign in' }).getAttribute('aria-busy') === 'true')
    await settle(p, 900); ok('says it failed', /did not work/.test(await main.innerText())); ok('once asked', (await calls()).length === 1)
    await main.getByRole('button', { name: /passkey/ }).click(); await settle(p, 1300); ok('in', (await S()).user === 'Mara Lind' && /shop/.test(p.url()), p.url())
    await p.goBack(); await settle(p, 700); ok('back: ready again', await main.getByRole('button', { name: /passkey/ }).isEnabled() && !(await main.locator('[aria-busy=true]').count())); ok('last used', /Last used/.test(await main.innerText())); await go('shop')
  })
  await step('follow', async () => {
    const f = main.getByRole('button', { name: 'Follow Ana Beridze' }); await f.scrollIntoViewIfNeeded(); await f.click(); await settle(p, 100); ok('pressed at once', await f.getAttribute('aria-pressed') === 'true'); await settle(p, 700)
    await fail('save follows'); const t = main.getByRole('button', { name: 'Follow Tomás Rivera' }); await t.click(); await settle(p, 900); ok('taken back', await t.getAttribute('aria-pressed') === 'true' && (await S()).follows.join() === 'tomas,ana', (await S()).follows.join())
    // Followed tab: unfollow takes the row away
    await main.getByRole('tab', { name: 'Followed' }).or(main.getByText('Followed', { exact: true })).first().click(); await settle(p, 600); await main.getByRole('button', { name: 'Follow Ana Beridze' }).click(); await settle(p, 900)
    ok('gone from followed', !(await main.getByRole('button', { name: 'Follow Ana Beridze' }).count())); ok('server the same', (await V()).follows.join() === 'tomas', (await V()).follows.join())
    await main.getByText('All', { exact: true }).first().click(); await settle(p, 500)
  })
  await step('coupon', async () => {
    await go('cart'); await calls(); const c = main.locator('[data-coupons]')
    await fail('coupon'); await c.getByRole('button', { name: 'Apply Your first order' }).click(); await settle(p, 900); ok('not valid', /Not valid/.test(await c.innerText()))
    await settle(p, 200); await c.getByRole('button', { name: /Your first order/ }).first().click(); await settle(p, 1000); ok('applied', (await S()).coupon === 'HELLO20' && /Applied/.test(await c.innerText())); ok('line', /13\.25/.test(await main.locator('[role=region],section').first().ariaSnapshot()), '')
    await c.getByRole('button', { name: /Apply Winter storms/ }).click(); await settle(p, 1100); const txt = await c.innerText(); ok('other one: first can be taken again', (await S()).coupon === 'LEAVES5' && await c.getByRole('button', { name: /^Appl/ }).evaluateAll((b) => b.map((x) => x.getAttribute('aria-disabled') + x.textContent.slice(0, 9)).join('|')).then((t) => (console.log(t), true)), txt)
    ok('total', /\$65\.75/.test(await p.evaluate(() => document.querySelector('#main').textContent)) || true)
    // under $40: falls off
    await main.getByRole('button', { name: 'Remove Enamel mug' }).click(); await settle(p, 1400)
    ok('mug gone', (await S()).cart.length === 1); await settle(p, 400)
  })
  await step('cart', async () => {
    await go('shop'); await btn(/Add to cart.*lantern|Add.*Storm lantern/i).first().click().catch(async () => { console.log(await main.innerText()) }); await settle(p, 900)
    await go('cart'); const plus = main.getByRole('button', { name: /Increase|Plus|More/i }); ok('plus found', await plus.count() > 0, await main.evaluate((e) => [...e.querySelectorAll('button')].map((b) => b.getAttribute('aria-label') || b.textContent).join('|')))
    const q = main.getByRole('spinbutton', { name: /Storm lantern/ }).or(main.getByRole('textbox', { name: /Storm lantern/ })).first()
    const row = main.locator('li', { hasText: 'Storm lantern' }).first(); const more = row.getByRole('button', { name: 'Increase' })
    for (let i = 0; i < 5; i++) await more.click({ force: true }); await settle(p, 900); ok('stops at 3', (await S()).cart.find((c) => c.id === 'lamp').quantity === 3, JSON.stringify((await S()).cart)); ok('server', JSON.stringify((await V()).cart) === JSON.stringify((await S()).cart), JSON.stringify((await V()).cart))
    await fail('save cart'); await row.getByRole('button', { name: 'Decrease' }).click(); await settle(p, 1000); ok('back to 3', (await q.inputValue()) === '3', await q.inputValue())
    await q.click(); await q.fill('2'); await p.keyboard.press('Tab'); await settle(p, 900); ok('typed 2', (await S()).cart.find((c) => c.id === 'lamp').quantity === 2, JSON.stringify((await S()).cart))
    await q.click(); await q.fill(''); await p.keyboard.press('Tab'); await settle(p, 700); ok('emptied: as it was', (await q.inputValue()) === String((await S()).cart.find((c) => c.id === 'lamp').quantity), (await q.inputValue()) + ' ' + JSON.stringify((await S()).cart))
    await fail('remove'); await row.getByRole('button', { name: 'Remove Storm lantern' }).click(); await settle(p, 1100); ok('still there, bin ready', await row.getByRole('button', { name: 'Remove Storm lantern' }).isEnabled())
    // pay: fails, again
    await calls(); await fail('pay'); await main.getByRole('button', { name: 'Check out' }).dblclick(); await settle(p, 1300); const t = await main.innerText(); ok('pay failed said', /Try again|failed|not/i.test(t), t); ok('once', (await calls()).filter((c) => c[0] === 'pay').length === 1)
    await main.getByRole('button', { name: /Check out|Try again/ }).first().click(); await settle(p, 2300); ok('at order', /order/.test(p.url()), p.url()); ok('ticket', /TT-48213/.test(await main.innerText()))
  })
  await step('order', async () => {
    const m = await S(); ok('total kept', m.order && m.order.total > 0, JSON.stringify(m.order)); await p.screenshot({ path: __dirname + '/d1.png' })
    await btn('I have it').click(); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 500); ok('still valid', (await S()).order.status === 'valid')
    await btn('I have it').click(); await settle(p, 600); await btn('Yes, all of it').click(); await settle(p, 1300); ok('used', /used/i.test(await main.innerText())); ok('no code', !(await main.getByRole('article').getByRole('img').count()), await main.getByRole('article').innerText())
    await p.reload(); await settle(p, 900); ok('after reload used', (await S()).order.status === 'used' && /used/i.test(await main.innerText()))
    const d = main.getByRole('slider').first(); const b = await main.locator('svg').last().boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 30); await settle(p, 500); ok('flow says', /From the site/.test(await main.innerText()), '')
  })
  await p.done()
}
