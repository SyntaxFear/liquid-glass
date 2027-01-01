const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'tt' : 'tm'
  const p = await open('tram/App', { nogl: true, width: T ? 390 : 1100, height: T ? 844 : 860, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click(), c = await p.context().newCDPSession(p)
  const tab = (n) => go(p.getByRole('tab', { name: n }))
  const slide = async () => { const s = p.getByRole('slider').locator('visible=true').last(), r = await s.evaluate((e) => { let b = e; while (b && b.getBoundingClientRect().width < 150) b = b.parentElement; const q = b.getBoundingClientRect(); return [q.x, q.y, q.width, q.height] }); const X = r[0] + 24, Y = r[1] + r[3] / 2, E = r[0] + r[2] - 10; if (T) { const t = (type, x) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: Y }] }); await t('touchStart', X); for (let i = 1; i <= 10; i++) { await t('touchMove', X + (E - X) * i / 10); await settle(p, 16) } await t('touchEnd') } else { await p.mouse.move(X, Y); await p.mouse.down(); await p.mouse.move(E, Y, { steps: 10 }); await p.mouse.up() } }
  await pic(1); await step('doors', () => go(b('They shut')), 900); await step('read it', () => go(b('Read it')), 3000); await pic(2); await step('next page', () => go(p.getByRole('dialog').getByRole('button', { name: /Next/ }).first()), 1000); await pic(3); await step('have read', () => go(b('I have read it')), 1200); await pic(4)
  await step('log', () => go(b('The log')), 500); await step('lock while it comes', () => go(b('Pause')), 1000); await pic(5); await step('slide', slide, 1200); await pic(6); await step('code', () => p.keyboard.type('7777', { delay: 40 }), 1100); await pic(7); await step('again', () => p.keyboard.type('7777', { delay: 40 }), 1800); await pic(8)
  await step('go', () => go(b('Go')), 2200); await step('call while it drives', () => p.evaluate(() => { late(4); ring() }), 1300); await pic(9); await step('answer', () => go(b('Answer')), 2600); await pic(10)
  await step('say', () => tab('Say'), 700); await step('late', () => go(b(/You are late/)), 900); await pic(11); await step('say it', () => go(b('Say it in the tram')), 1000); await pic(12)
  await step('news', async () => { await tab('Drive'); await settle(p, 600); await go(b('Look')) }, 1200); await pic(13); await step('call over', () => p.evaluate(() => late(5)), 200); await step('lock over', () => p.evaluate(() => lock()), 1200); await pic(14); await step('slide', slide, 1000); await step('code', () => p.keyboard.type('7777', { delay: 40 }), 1800); await pic(15)
  await p.done()
}
