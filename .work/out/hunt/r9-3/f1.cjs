// filters by finger; Back that takes the screen away under what is open; swipes; the timeline seen again; the keyboard still up as the sheet goes
const K = require('./K.cjs')
module.exports = async ({ open, wait }) => { const W = +(process.env.W || 390), H = W === 390 ? 844 : 640, k = K.KB[H], T = `f1-${W}-`, slow = 3
  const run = async (d, at, f) => { const h = await open(d, { touch: true, width: W, height: H, notch: true, init: K.init, slow, at, theme: process.env.THEME }); const S = async (n) => console.log(' ', n, (await K.state(h)).slice(0, 260), '|', (await h.log()).join(' ; ')); const step = async (n, g) => { try { await g() } catch (e) { console.log('  NOT', n, e.message.slice(0, 160).replace(/\n/g, ' ')); await h.shot(T + 'not-' + n) } await S(n) }; console.log('==', d, at); await f(h, h.p, step); console.log('ERR', h.errs); await h.close() }
  await run('bank', 'history', async (h, p, step) => {
    await step('add', async () => { await h.tap(p.getByRole('button', { name: 'Filter', exact: true })); await wait(900); await h.tap(p.getByRole('menuitem', { name: 'Amount' })); await wait(1100); await K.up(h, k, T + 'amount'); await p.keyboard.type('200'); await wait(300); await K.down(h); await h.tap({ x: 200, y: H - 200 }); await wait(900); await h.shot(T + 'one') })
    await step('second', async () => { await h.tap(p.getByRole('button', { name: /^(Filter|Add filter)$/ }).last()); await wait(900); await h.tap(p.getByRole('menuitem', { name: 'Kind' })); await wait(1100); await h.shot(T + 'kind'); await h.tap(p.getByRole('option', { name: 'Bill' })); await wait(200); await h.tap(p.getByRole('option', { name: 'Shop' })); await wait(500); await h.tap({ x: 200, y: H - 160 }); await wait(900); await h.shot(T + 'two') })
    await step('chip', async () => { await h.tap(p.getByRole('button', { name: 'Shop', exact: true }).first()); await wait(700); await h.shot(T + 'chip') })
  })
  await run('bank', 'history', async (h, p, step) => {
    const row = async (n) => { const b = await p.locator('li:visible').nth(n).boundingBox(); return { x: W - 70, y: b.y + b.height / 2 } }
    await p.evaluate(() => scrollTo(0, 150)); await wait(300)
    await step('swipe', async () => { await h.flick(await row(4), -130, 4, 10, 12); await wait(700) }); await step('tap elsewhere shuts it and opens nothing or the row', async () => { await h.tap(await row(6)); await wait(1000) }); if ((await h.menus()).length) { await p.keyboard.press('Escape'); await wait(700) }
    await step('swipe and press Delete', async () => { await h.flick(await row(4), -130, 4, 10, 12); await wait(700); const b = await p.getByRole('button', { name: 'Delete' }).last().boundingBox(); await h.tap({ x: b.x + b.width / 2, y: b.y + b.height / 2 }); await wait(1200) })
    await step('three thrown away fast', async () => { for (let i = 0; i < 3; i++) { await h.flick(await row(5 + i), -300, 6, 8, 10); await wait(120) } await wait(1500); await h.shot(T + 'thrown') })
    await step('slanted scroll over rows', async () => { const y = await p.evaluate(() => scrollY); await h.flick(await row(6), -50, -200, 12, 12); await wait(900); console.log('  page', y, await p.evaluate(() => scrollY)) })
  })
  await run('delivery', 'chat', async (h, p, step) => {
    await step('Back to shop', async () => { await p.evaluate(() => { location.hash = 'shop' }); await wait(900) })
    await step('cart, address, Back to the chat (the screen goes)', async () => { const c = p.getByRole('button', { name: /^Cart/ }); await c.evaluate((e) => e.scrollIntoView({ block: 'center' })); await wait(400); await h.tap(c); await wait(900); await h.tap(h.role('button', 'Add the address')); await wait(900); await h.tap(p.getByLabel('Name', { exact: true }).last()); await K.up(h, k); await p.goBack(); await K.down(h); await wait(1200); await h.shot(T + 'gone') })
    await step('chat scrolls, writes', async () => { const v = p.getByRole('log').first(); await h.flick({ x: 200, y: 300 }, 0, 200); await wait(700); await h.tap(p.getByRole('textbox', { name: 'Message' })); await wait(200); await p.keyboard.type('hello'); await h.tap(h.role('button', 'Send')); await wait(2800); await h.shot(T + 'wrote') })
    await step('and forward', async () => { await p.goForward(); await wait(1200); await h.shot(T + 'forward') })
    if ((await h.menus()).length > 1) await step('Escape twice', async () => { await p.keyboard.press('Escape'); await wait(600); await p.keyboard.press('Escape'); await wait(800); console.log('  ', await K.scrolls(h, 200)) })
  })
  await run('delivery', 'track', async (h, p, step) => { await wait(5000); await h.tap(h.role('button', 'Chat')); await wait(900); await h.tap(h.role('button', 'Back')); await wait(2500); await h.shot(T + 'line') })
}
