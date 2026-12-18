const { finger } = require('./touch.cjs')
module.exports = async ({ open }) => {
  const W = +(process.env.W || 390), theme = process.env.T || 'dark', D = __dirname + `/${process.env.ONLY || 'trip'}-${theme}-${W}-`, t0 = Date.now(), only = process.env.ONLY || 'trip'
  const o = { theme, width: W, height: W === 320 ? 640 : 844, touch: true, shape: 1, wait: +(process.env.WAIT || 4000), nogl: !!process.env.NOGL }
  const shot = (p, n) => p.screenshot({ path: D + n + '.png' }), say = (n, x) => console.log(n, x, ((Date.now() - t0) / 1000).toFixed(0) + 's')
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  if (only === 'trip') {
    const p = await open('Trip', o), f = await finger(p); await shot(p, '1'); say('wide', await wide(p))
    await f.tap(p.getByText('Expenses')); await p.waitForTimeout(2000); await shot(p, '2')
    let r = await p.getByText('Kwame Mensah').first().boundingBox(); await f.drag(W - 60, r.y + 15, -140, 4); await p.waitForTimeout(1800); await shot(p, '3')
    await f.tapAt(W - 48, r.y + 18); await p.waitForTimeout(2500); await shot(p, '4'); say('rows', await p.locator('#who').innerText().then((t) => t.replace(/\n+/g, ' | ')))
    await f.tap(p.getByText('Undo').last()).catch((e) => say('no', e.message.slice(0, 90))); await p.waitForTimeout(2500); say('rows', await p.locator('#who').innerText().then((t) => t.replace(/\n+/g, ' | '))); await shot(p, '5')
    await f.tap(p.locator('#book')); await p.waitForTimeout(900); await shot(p, '6'); await p.waitForTimeout(3000); await shot(p, '7'); say('wide', await wide(p))
    if (!process.env.SHORT) for (const t of ['What do I bring?', 'Datenschutzgrundverordnung', 'A doctor on the way']) { await f.tap(p.getByText(t).first()); await p.waitForTimeout(2200); await shot(p, 'acc-' + t.slice(0, 6).trim()) } say('wide', await wide(p))
  }
  if (only === 'when') {
    const p = await open('Trip', o), f = await finger(p); await f.tap(p.locator('#when')); await p.waitForTimeout(3500); await shot(p, '1')
    const day = () => p.locator('[data-day]').innerText()
    let [x, y] = await f.mid(p.locator('[data-reel=month]')); await f.drag(x, y, 0, -70); await p.waitForTimeout(1800); say('month', await day())
    ;[x, y] = await f.mid(p.locator('[data-reel=hour]')); await f.drag(x, y, 0, -70); await p.waitForTimeout(1800); say('hour', await day()); await shot(p, '2')
    await f.tap(p.getByRole('switch')); await p.waitForTimeout(1800); say('all day', await day()); await shot(p, '3')
    ;[x, y] = await f.mid(p.locator('[data-reel=day]')); await f.drag(x, y, 0, -70); await p.waitForTimeout(1800); say('day', await day())
    await f.tap(p.getByRole('switch')); await p.waitForTimeout(2200); say('hour back', await day()); await shot(p, '4')
    await f.tap(p.getByText('Save the day')); await p.waitForTimeout(2500)
    await f.tap(p.getByText('Show me')); await p.waitForTimeout(2500); await shot(p, 't1'); for (const i of [2, 3]) { await f.tap(p.getByRole('button', { name: /Next/ })); await p.waitForTimeout(3000); await shot(p, 't' + i) }
  }
  if (only === 'write') {
    const p = await open('Write', o), f = await finger(p); await shot(p, '1')
    const field = p.locator('[contenteditable]').first(); await f.tap(field); await p.keyboard.type('- '); await p.waitForTimeout(500); await f.tap(p.getByText('Send the report')); await p.waitForTimeout(1500); await shot(p, '2')
    await f.tap(p.locator('input').first()); await p.keyboard.type('Day one'); await f.tap(field); await p.keyboard.type('Bring water\nand a torch'); await p.waitForTimeout(500); await field.evaluate((e) => { const t = document.createTreeWalker(e, 4).nextNode(); getSelection().setBaseAndExtent(t, 0, t, 5) }); await p.waitForTimeout(2000); await shot(p, '3'); await f.tap(p.getByText('Send the report')); await p.waitForTimeout(1500); await shot(p, '4'); say('sent', await p.locator('#sent').innerText()); say('wide', await wide(p))
  }
  if (only === 'chat') {
    const p = await open('Chat', o), f = await finger(p); await shot(p, '1')
    await f.tap(p.locator('textarea').first()); await p.keyboard.type('/'); await p.waitForTimeout(2500); await shot(p, '2'); await f.tap(p.getByRole('option').first()); await p.waitForTimeout(1500); say('ran', await p.evaluate(() => [window.ran, document.querySelector('textarea').value].join())); await shot(p, '3')
    await p.locator('textarea').first().fill(''); await p.keyboard.type('Where do we sleep?'); await f.tap(p.getByRole('button', { name: 'Send' })); await p.waitForTimeout(2500); await shot(p, '4')
    const end = () => p.evaluate(() => { const b = document.querySelector('[data-slot=scroll-area-viewport]'); return Math.round(b.scrollHeight - b.clientHeight - b.scrollTop) }); say('end', await end())
    await f.drag(W / 2, 250, 0, 200); await p.waitForTimeout(1500); say('pulled up', await end()); await shot(p, '5'); await p.waitForTimeout(5000); say('later', await end())
    await f.tap(p.getByRole('button', { name: /latest|newest|end|down/i }).first()).catch(() => say('no button', '')); await p.waitForTimeout(2500); say('back', await end()); await shot(p, '6')
  }
  if (only === 'video') {
    const p = await open('Video', o), f = await finger(p); await shot(p, '1'); const v = p.locator('[data-glass-video]').first(); await f.tap(v); await p.waitForTimeout(1800); await shot(p, '2'); await p.waitForTimeout(3500); await shot(p, '3'); const [x, y] = await f.mid(v); await f.tapAt(x, y); await p.waitForTimeout(1500); await shot(p, '4')
    const b = v.locator('button:visible'); say('controls', await b.evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') ?? e.textContent).join(' | '))); await f.tap(v.locator('button[aria-label^=Options]')); await p.waitForTimeout(2500); await shot(p, '5')
  }
}
