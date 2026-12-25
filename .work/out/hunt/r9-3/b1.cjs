// the bank: a transfer, with the keyboard, both phones
const K = require('./K.cjs')
module.exports = async ({ open, wait }) => { for (const [W, H] of [[360, 640], [390, 844]]) { const k = K.KB[H], h = await open('bank', { touch: true, width: W, height: H, notch: true, init: K.init, slow: 6 }), S = async (n) => console.log(' ', n, await K.state(h), (await h.log()).join(' ; ')); console.log('==', W, H)
  const step = async (n, f) => { try { await f() } catch (e) { console.log('  NOT', n, e.message.slice(0, 160)); await h.shot(`b1-not-${W}-${n}`) } await S(n) }
  await step('open', async () => { await h.tap(h.role('button', 'Transfer')); await wait(1500) }); await h.shot(`b1-${W}-sheet`)
  await step('to', async () => { await h.tap(h.p.locator('[role=dialog] input[role=combobox]').first()); await wait(400); await K.up(h, k, `b1-${W}-to`); await h.p.keyboard.type('mei', { delay: 60 }); await wait(900); await h.shot(`b1-${W}-to2`); await h.tap(h.p.locator('[role=option]').first()); await wait(900) })
  await step('amount', async () => { await h.tap(h.p.locator('[role=dialog] input[inputmode=decimal], [role=dialog] input[inputmode=numeric]').first()); await wait(500); await K.up(h, k, `b1-${W}-amount`); await h.p.keyboard.type('125'); await wait(200) })
  await step('kb away', async () => { await K.down(h) })
  await step('note', async () => { const n = h.p.getByPlaceholder('For the tickets'); await n.scrollIntoViewIfNeeded(); await wait(300); await h.tap(n); await wait(400); await K.up(h, k, `b1-${W}-note`); await h.p.keyboard.type('for the train'); await K.down(h) })
  await step('date', async () => { const n = h.role('button', /Choose a date/); await h.p.getByRole('button', { name: /Choose a date/ }).scrollIntoViewIfNeeded(); await wait(300); await h.tap(h.p.getByRole('button', { name: /Choose a date/ })); await wait(1300); await h.shot(`b1-${W}-date`); await h.tap(h.p.getByRole('gridcell', { name: /30/ }).last()); await wait(900) }); await h.shot(`b1-${W}-filled`)
  await step('half slide', async () => { const b = await h.p.locator('[role=dialog] [data-slot*=slide], [role=dialog] input[type=range]').last().boundingBox(); h.slide = b; console.log('  slide', JSON.stringify(b)); await h.flick({ x: b.x + 24, y: b.y + b.height / 2 }, b.width * .5, 6, 10, 16); await wait(900) })
  await step('slide', async () => { const b = h.slide; await h.flick({ x: b.x + 24, y: b.y + b.height / 2 }, b.width - 30, 14, 14, 16); await wait(600); await h.shot(`b1-${W}-sending`); await wait(3500) }); await h.shot(`b1-${W}-sent`)
  await step('page', async () => console.log('  ', await K.scrolls(h)))
  console.log('ERR', h.errs); await h.close() } }
