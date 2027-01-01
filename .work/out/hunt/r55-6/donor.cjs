const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, settle } = x, p = await open('donor/Donor', { nogl: true, width: 390, height: 844, touch: true }), c = await p.context().newCDPSession(p)
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'dn'), t = (type, ...q) => c.send('Input.dispatchTouchEvent', { type, touchPoints: q.length ? [{ x: q[0], y: q[1] }] : [] })
  const stroke = async (a) => { await t('touchStart', ...a[0]); for (const q of a.slice(1)) { await t('touchMove', ...q); await settle(p, 25) } await t('touchEnd') }
  await p.evaluate(() => scrollTo(0, 900)); await settle(p, 600)
  const paste = (n, s) => p.getByRole('textbox', { name: n, exact: true }).evaluate((e, s) => { e.focus(); const d = new DataTransfer(); d.setData('text/plain', s); if (e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true }))) document.execCommand('insertText', false, s) }, s)
  await step('open', async () => { await p.evaluate(() => scrollTo(0, 0)); await settle(p, 300); await b('New donor').tap() }, 900)
  await step('paste number', () => paste('Donor number', 'ge29-1234 5678\n')); await step('paste date', () => paste('Born', '7/2/1990')); await pic(1)
  const r = await p.getByRole('application').boundingBox()
  await step('draw down in the sheet', () => stroke([[r.x + 60, r.y + 10], [r.x + 62, r.y + 40], [r.x + 70, r.y + 80], [r.x + 80, r.y + 120], [r.x + 82, r.y + 150]]), 700); await pic(2)
  await settle(p, 400); await step('badge', () => p.getByRole('button', { name: /gradient/ }).tap(), 900); await pic(3)
  await step('drop', async () => { const s = await p.getByRole('slider', { name: /Color stop 2/ }).boundingBox(); await stroke([[s.x + 10, s.y + 10], [s.x - 20, s.y + 12], [s.x - 60, s.y + 30], [s.x - 80, s.y + 60]]) }, 700); await pic(4)
  await step('remove/add', async () => { await settle(p, 300); await b('Add a color').tap() }, 400); await step('outside', () => p.touchscreen.tap(30, 60), 800); await pic(5)
  await step('ml', async () => { for (const k of ['4', '5', '0']) await p.locator(`[data-glass-key="${k}"]`).tap() }, 300)
  await step('save', () => b('Save').tap(), 1200); await pic(6)
  await step('date fix', async () => { const f = p.getByRole('textbox', { name: 'Born', exact: true }); if (await f.count()) { await f.fill('07/02/1990'); await settle(p, 200); await b('Save').tap() } }, 1200); await pic(7)
  await step('again', async () => { if (!(await p.getByRole('dialog').count())) await b('New donor').tap() }, 900); await pic(8)
  await step('draw, reset', async () => { const r = await p.getByRole('application').boundingBox(); await stroke([[r.x + 60, r.y + 50], [r.x + 90, r.y + 60], [r.x + 130, r.y + 70]]); await settle(p, 500); await p.getByRole('textbox', { name: 'Donor number' }).fill('GE11'); await b('Reset').tap() }, 700); await pic(9)
  await p.done()
}
