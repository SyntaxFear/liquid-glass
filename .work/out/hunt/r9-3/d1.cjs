// the delivery
const K = require('./K.cjs')
module.exports = async ({ open, wait }) => { const W = +(process.env.W || 390), H = W === 390 ? 844 : 640, k = K.KB[H], T = `d1-${W}-`, h = await open('delivery', { touch: true, width: W, height: H, notch: true, init: K.init, slow: +(process.env.SLOW ?? 6) }), p = h.p
  const S = async (n) => console.log(' ', n, (await K.state(h)).slice(0, 300), '|', (await h.log()).join(' ; '))
  const step = async (n, f) => { try { await f() } catch (e) { console.log('  NOT', n, e.message.slice(0, 160).replace(/\n/g, ' ')); await h.shot(`${T}not-${n}`) } await S(n) }
  const only = new RegExp(process.env.ONLY || '.')
  await step('search', async () => { await h.tap(p.getByRole('combobox', { name: 'Search dishes' })); await wait(500); await K.up(h, k, T + 'search'); await p.keyboard.type('kh', { delay: 60 }); await wait(1300); await h.shot(T + 'search2'); await h.tap(p.getByRole('option').nth(1)); await wait(900); await K.down(h); await p.evaluate(() => document.activeElement.blur()); await wait(500); await h.shot(T + 'search3') })
  await step('chip and plus, fast', async () => { await h.tap(p.getByRole('button', { name: 'Georgian' })); await wait(120); await h.tap(p.getByRole('button', { name: 'Georgian' })); await wait(300); const b = p.getByRole('button', { name: 'Add Lobio in a clay pot' }); await h.tap(b); await wait(60); await h.tap({ x: 40, y: 20 }); await wait(500); const inc = p.getByRole('button', { name: 'Increase' }).nth(0); for (let i = 0; i < 5; i++) { await h.tap(inc); await wait(40) } await wait(500); await h.shot(T + 'plus') })
  await step('to the cart', async () => { await h.flick({ x: 60, y: 450 }, 0, -400, 8, 12); await wait(1500); await h.shot(T + 'foot'); await h.tap(p.getByRole('button', { name: /^Cart/ })); await wait(1300); await h.shot(T + 'cart') })
  await step('address', async () => { await h.tap(h.role('button', 'Add the address')); await wait(1300); await h.shot(T + 'addr') })
  await step('save empty', async () => { await K.up(h, k); await h.tap(h.role('button', 'Save')); await wait(1200); await K.up(h, k, T + 'addr-err') })
  const type = async (label, text) => { const f = p.getByLabel(label, { exact: true }).last(); await f.evaluate((e) => e.scrollIntoView({ block: 'nearest' })); await wait(250); await h.tap(f); await wait(300); await p.keyboard.type(text, { delay: 30 }); await wait(300) }
  await step('name', () => type('Name', 'Nino')); await step('phone', () => type('Phone', '555123456'))
  await step('city', async () => { await type('City', 'bat'); await wait(500); await h.shot(T + 'city'); await h.tap(p.getByRole('option').first()); await wait(600) })
  await step('street', async () => { await type('Street and house', 'x'); await K.up(h, k, T + 'street') })
  await step('save, server says no', async () => { await h.tap(h.role('button', 'Save')); await wait(250); await h.shot(T + 'saving'); await wait(1800); await K.up(h, k, T + 'no') })
  await step('street again, Enter', async () => { await p.keyboard.type(' Marjanishvili 4', { delay: 20 }); await p.keyboard.press('Enter'); await wait(2600); await K.down(h); await wait(500); await h.shot(T + 'addressed') })
  await step('order', async () => { await h.tap(h.role('button', 'Order')); await wait(1500); await h.shot(T + 'track') })
  await step('live', async () => { await wait(4500); await h.shot(T + 'track2'); console.log('  ', await K.scrolls(h, -100)) })
  await step('chat', async () => { await h.tap(h.role('button', 'Chat')); await wait(1200); await h.shot(T + 'chat') })
  await step('write', async () => { await h.tap(p.getByRole('textbox', { name: 'Message' })); await wait(300); await K.up(h, k, T + 'chat-kb'); await p.keyboard.type('Please ring twice, the bell is weak and my phone is in the other room', { delay: 15 }); await h.tap(h.role('button', 'Send')); await wait(1000); await h.shot(T + 'chat-typing'); await wait(2500); await h.shot(T + 'chat-answer') })
  await step('Back, Back', async () => { await K.down(h); await p.goBack(); await wait(900); await h.shot(T + 'back'); await p.goBack(); await wait(900) })
  await step('scroll', async () => console.log('  ', await K.scrolls(h)))
  console.log('ERR', h.errs); await h.close() }
