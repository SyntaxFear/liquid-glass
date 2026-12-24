// the bank: impatient. slide, fail, retry, throw the sheet away, rows, filters, Back, bar, turn
const K = require('./K.cjs')
module.exports = async ({ open, wait }) => { const W = +(process.env.W || 390), H = W === 390 ? 844 : 640, k = K.KB[H], h = await open('bank', { touch: true, width: W, height: H, notch: true, init: K.init, slow: +(process.env.SLOW ?? 6) }), p = h.p
  const S = async (n) => console.log(' ', n, await K.state(h), '|', (await h.log()).join(' ; '))
  const step = async (n, f) => { try { await f() } catch (e) { console.log('  NOT', n, e.message.slice(0, 160)); await h.shot(`b2-not-${n}`) } await S(n) }
  const fill = async () => { await h.tap(h.role('button', 'Transfer')); await wait(1300); await h.tap(p.locator('[role=dialog] input[role=combobox]').first()); await wait(300); await p.keyboard.type('mei', { delay: 40 }); await wait(700); await h.tap(p.locator('[role=option]').first()); await wait(700); const a = p.getByLabel('Amount', { exact: true }).last(); await h.tap(a); await wait(200); await p.keyboard.type('120'); await wait(200) }
  const slide = async (share, dy = 10, n = 12) => { const b = await p.getByRole('slider', { name: /Slide to|Not sent/ }).last().boundingBox(); await h.flick({ x: b.x + 24, y: b.y + b.height / 2 }, (b.width - 40) * share, dy, n, 16) }
  await p.evaluate(() => { window.fail = true })
  await step('fill', fill)
  await step('slide straight after typing, half', async () => { await slide(.5); await wait(900) })
  await step('slide, server fails', async () => { await slide(1); await wait(400); await h.shot('b2-sending'); await wait(2200); await h.shot('b2-failed') })
  await step('slide slanted down', async () => { await slide(1, 60, 8); await wait(900) })
  await step('slide again', async () => { await slide(1); await wait(2600); await h.shot('b2-done'); await wait(2000) })
  await step('page scrolls', async () => console.log('  ', await K.scrolls(h), await K.scrolls(h, 260)))
  await step('open, throw by the grabber', async () => { await h.tap(h.role('button', 'Transfer')); await wait(1000); const b = await p.locator('[role=dialog]').last().boundingBox(); await h.flick({ x: W / 2, y: b.y + 14 }, 0, 260, 6, 16); await wait(1200) })
  await step('open, close by the dim at once, open again', async () => { await h.tap(h.role('button', 'Transfer')); await wait(250); await h.tap({ x: W / 2, y: 60 }); await wait(150); await h.tap({ x: W - 70, y: 72 }); await wait(1500) })
  await step('Back with the sheet open', async () => { if (!(await h.menus()).length) { await h.tap(h.role('button', 'Transfer')); await wait(1200) } await p.evaluate(() => { history.pushState(null, '', '#home') }); await p.goBack().catch(() => {}); await wait(900) })
  await step('Escape (Android Back is a close request)', async () => { await p.keyboard.press('Escape'); await wait(900) })
  await step('history', async () => { await h.tap(p.getByRole('tab', { name: 'History' })); await wait(700); await h.flick({ x: 200, y: 500 }, 0, -300); await wait(900) })
  await step('back', async () => { await p.goBack(); await wait(700) }); await step('forward', async () => { await p.goForward(); await wait(700) })
  await step('row, sheet, close', async () => { await h.tap(p.getByRole('button', { name: /Yuki/ }).nth(2)); await wait(1300); await h.shot('b2-row'); await h.tap(h.role('button', 'Close')); await wait(900) })
  await step('swipe a row aside', async () => { const r = p.locator('li').filter({ hasText: 'Kwame' }).nth(3); await r.scrollIntoViewIfNeeded(); const b = await r.boundingBox(); await h.flick({ x: 300, y: b.y + 24 }, -120, 8); await wait(700); await h.shot('b2-swiped'); await K.scrolls(h, -80); await wait(400); await h.shot('b2-swiped2') })
  await step('all the way', async () => { const r = p.locator('li').filter({ hasText: 'Yuki' }).nth(3); const b = await r.boundingBox(); if (!b) throw new Error('row away'); await h.flick({ x: 340, y: b.y + 24 }, -300, 10); await wait(1200); await h.shot('b2-deleted') })
  console.log('ERR', h.errs); await h.close() }
