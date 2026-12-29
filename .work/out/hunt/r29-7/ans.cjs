const O = __dirname + '/'
const foc = (p) => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : `${e.tagName} ${e.getAttribute('role') ?? ''} ${e.getAttribute('aria-label') ?? e.textContent?.slice(0, 30) ?? ''}` })
const log = (p) => p.evaluate(() => { const l = window.log.slice(); window.log.length = 0; return l.join(' | ') })
const only = (process.env.ONLY ?? '').split(',')
module.exports = async ({ open, ok, settle: s }) => {
  const S = async (n, f, o = {}) => { if (only[0] && !only.includes(n)) return; const p = await open('ans/' + n, { nogl: true, width: 1100, height: 820, timeout: 6000, ...o }); p.b = (name) => p.getByRole('button', { name }).first(); try { await f(p) } catch (e) { ok(n + ' ran', false, e.message.slice(0, 300)) } await p.done() }
  const see = async (p, w) => console.log('  ', w, '·', await foc(p), '·', await log(p))
  await S('Org', async (p) => {
    const c = (id) => p.locator(`[data-card=${id}]`)
    await c('lena').click(); await s(p, 700); await see(p, 'opened'); await p.keyboard.press('Escape'); await s(p, 700); await see(p, 'shut')
    await c('lena').click(); await s(p, 700); ok('Org: opens again', await p.getByRole('dialog').isVisible()); await p.b('Add under').click(); await s(p, 900); await see(p, 'added'); ok('Org: new one there', await c('new1').isVisible())
    await p.screenshot({ path: O + 'org1.png' })
    await p.keyboard.press('ArrowDown'); await see(p, 'down'); await p.keyboard.press('Enter'); await s(p, 700); await see(p, 'enter'); await p.b('Let go').click(); await s(p, 900); await see(p, 'let go')
    await c('kai').click(); await s(p, 600); await p.b('To Lena').click(); await s(p, 700); await p.keyboard.press('Escape'); await s(p, 700); await see(p, 'moved'); await p.screenshot({ path: O + 'org2.png' })
    await p.getByLabel('after').click(); await s(p, 200); await see(p, 'after')
  })
  await S('OrgOwn', async (p) => { await p.locator('[data-card=lena]').click(); await s(p, 900); await p.keyboard.press('Escape'); await s(p, 900); await see(p, 'shut'); await p.locator('[data-card=lena]').click(); await s(p, 900); await see(p, 'again'); })
  const txt = (p, q) => p.locator(q).last().innerText()
  await S('Grad', async (p) => {
    const inp = p.locator('main button').first(); await inp.click(); await s(p, 900); await see(p, 'open')
    await p.b('Add a color').click(); await s(p, 300); await see(p, 'added'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await s(p, 500); await see(p, 'moved'); await p.screenshot({ path: O + 'gr1.png' })
    const sl = p.getByRole('slider', { name: 'Color stop 2' }), b = await sl.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + 60, b.y + 5, { steps: 8 }); await s(p, 200); await see(p, 'dragging'); await p.mouse.up(); await s(p, 500); await see(p, 'dropped')
    const pr = p.getByRole('group', { name: /Presets/i }).getByRole('button'); console.log('   presets', await pr.count()); await pr.last().click(); await s(p, 400); await see(p, 'preset'); console.log('   ', await txt(p, '#v')); await p.keyboard.press('Tab'); await see(p, 'tab'); await p.b('Remove').click().catch(() => {}); await s(p, 300); await see(p, 'removed'); await p.screenshot({ path: O + 'gr2.png' })
    await p.keyboard.press('Escape'); await s(p, 700); await see(p, 'shut'); await p.getByLabel('after').click(); await see(p, 'after')
  })
  await S('Layers', async (p) => {
    await p.getByRole('slider', { name: 'Color stop 3' }).focus(); await s(p, 200); await p.b('sea').click(); await s(p, 400); await see(p, 'sea'); console.log('   stops', await p.getByRole('slider', { name: /stop/ }).count()); await p.screenshot({ path: O + 'gl1.png' })
    await p.getByRole('slider', { name: 'Color stop 1' }).focus(); await p.keyboard.press('ArrowRight'); await s(p, 300); await see(p, 'right'); const hex = p.getByRole('textbox').first(); await hex.fill('#00ffaa'); await p.keyboard.press('Enter'); await s(p, 300); await see(p, 'hex')
    await p.b('sky').click(); await s(p, 400); await see(p, 'sky'); await p.screenshot({ path: O + 'gl2.png' }); await hex.fill('#112233'); await p.keyboard.press('Enter'); await s(p, 300); await see(p, 'hex on sky')
  })
  const drag = async (p, label, dx, end = 0) => { const n = await p.locator('main rect[data-mark=bar]').evaluateAll((l) => l.map((e) => e.getBoundingClientRect().toJSON())); const b = n[label]; const x = b.x + (end ? b.width - 3 : b.width / 2 - 4), y = b.y + b.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx, y, { steps: 6 }); await s(p, 150); await p.mouse.up(); await s(p, 600) }
  await S('Gantt', async (p) => {
    await p.getByLabel('before').click(); await drag(p, 2, -150); await see(p, 'windows first'); await p.screenshot({ path: O + 'ga1.png' }); await p.b('Undo').click(); await s(p, 500); await see(p, 'undone'); console.log('   at', await txt(p, '#at'))
    await p.getByLabel('before').click(); await p.locator('main [role=slider]').first().focus(); await see(p, 'tab in'); for (const k of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'Space', 'ArrowLeft', 'ArrowLeft', 'ArrowLeft', 'Space', 'ArrowDown', 'Space', 'Shift+ArrowRight', 'Escape', 'Space', 'ArrowRight', 'Tab']) { await p.keyboard.press(k); await s(p, 300); await see(p, k) } await p.screenshot({ path: O + 'ga2.png' })
    await p.getByLabel('after').click(); await see(p, 'after')
  })
  await S('GanttServer', async (p) => { await drag(p, 2, 70); await see(p, 'moved, refused'); const x = () => p.locator('main rect[data-mark=bar]').nth(2).evaluate((e) => Math.round(e.getBoundingClientRect().x)); console.log('   x', await x()); await s(p, 900); console.log('   x', await x()); await drag(p, 2, 70); await s(p, 700); await see(p, 'again'); console.log('   x', await x()); await drag(p, 1, 40, 1); await see(p, 'roof longer'); await p.b('Key').click(); await s(p, 500); await see(p, 'key'); await p.screenshot({ path: O + 'ga3.png' }) })
  await S('Seats', async (p) => {
    const c = (id) => p.locator(`[data-seat=${id}]`), v = () => txt(p, '#v')
    await c('B2').click(); await s(p, 200); await c('B3').click(); await s(p, 800); await see(p, 'two: dialog'); await p.b('More').click(); await s(p, 800); await see(p, 'more'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Space'); await s(p, 300); await see(p, 'by key'); await c('A1').click(); await s(p, 200); await c('A2').click(); await s(p, 300); await see(p, 'a fifth'); console.log('   ', await v(), p.url().slice(-20))
    await p.screenshot({ path: O + 'se1.png' }); await p.getByRole('button', { name: 'Book', exact: true }).click(); await s(p, 400); await see(p, 'booked'); console.log('   taken', await p.locator('[data-seat][aria-disabled=true],[data-seat]:disabled').count(), await v()); await c('C1').click(); await c('C2').click(); await s(p, 800); await p.b('Book them').click(); await s(p, 900); await see(p, 'booked in the dialog'); await p.keyboard.press('Tab'); await see(p, 'tab'); await p.screenshot({ path: O + 'se2.png' })
    await p.b('Other day').click(); await s(p, 400); await c('A1').click(); await s(p, 300); await see(p, 'other day'); console.log('   ', await v()); await p.keyboard.press('Tab'); await see(p, 'tab'); await p.keyboard.press('Shift+Tab'); await see(p, 'back')
  })
  await S('Map', async (p) => {
    const pin = (n) => p.locator('main').getByRole('button', { name: n }).first(), names = () => p.locator('main button').evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') ?? e.textContent).join())
    await pin('Pier House').click(); await s(p, 1000); await see(p, 'pin: sheet'); await p.screenshot({ path: O + 'ma1.png' }); await p.keyboard.press('Escape'); await s(p, 900); await see(p, 'shut'); await pin('Pier House').click(); await s(p, 1000); ok('Map: opens again', await p.getByRole('dialog').isVisible()); await p.b('Leave out').click(); await s(p, 1000); await see(p, 'left out'); console.log('   ', await names())
    await p.getByLabel('filter').fill('gar'); await s(p, 600); console.log('   gar', await names()); await pin('Garden Rooms').click(); await s(p, 900); await see(p, 'garden'); await p.keyboard.press('Escape'); await s(p, 900); await p.getByLabel('filter').fill(''); await s(p, 600); console.log('   all', await names()); await p.screenshot({ path: O + 'ma2.png' })
    await p.getByLabel('filter').click(); for (let i = 0; i < 6; i++) { await p.keyboard.press('Tab'); await see(p, 'tab') } await p.getByLabel('after').click(); await see(p, 'after')
  })
  await S('Sign', async (p) => {
    const says = () => p.getByRole('dialog').innerText().then((t) => t.replace(/\s+/g, ' ')).catch(() => 'no dialog'); const go = async (n, w) => { await p.getByRole('dialog').getByRole('button', { name: n }).click(); await s(p, 200); const mid = await says(); await s(p, 1300); await see(p, w); console.log('     mid:', mid, '\n     then:', await says()) }
    await p.b('Sign in').click(); await s(p, 900); await go('Passkey', 'refused'); await p.screenshot({ path: O + 'si1.png' }); await go('Email', 'step'); await p.getByLabel('code').fill('12'); await p.b('Back').click(); await s(p, 400); await see(p, 'back'); console.log('    ', await says()); await p.keyboard.press('Escape'); await s(p, 800); await see(p, 'shut'); await p.b('Sign in').click(); await s(p, 900); console.log('    ', await says())
    await p.getByRole('dialog').getByRole('button', { name: 'Work' }).click(); await s(p, 200); await p.keyboard.press('Escape'); await s(p, 1500); await see(p, 'work, then Escape in the middle'); console.log('    ', await txt(p, 'main')); await p.b('Sign out').click(); await s(p, 300); await p.b('Sign in').click(); await s(p, 900); await go('Work', 'work'); await p.screenshot({ path: O + 'si2.png' })
  })
  await S('Zones', async (p) => {
    const box = p.locator('input[role=combobox]'); const pick = async (t) => { await box.click(); await s(p, 300); await p.keyboard.type(t); await s(p, 600); await p.keyboard.press('Enter'); await s(p, 600); await see(p, t); console.log('     field', JSON.stringify(await box.inputValue()), '·', (await txt(p, 'main')).replace(/\s+/g, ' ')) }
    await pick('tokyo'); await pick('lisbon'); await p.screenshot({ path: O + 'zo1.png' }); await pick('tokyo'); await p.b('Remove Europe/Lisbon').click(); await s(p, 300); await pick('denver'); await p.keyboard.press('Tab'); await see(p, 'tab'); await p.getByLabel('after').click(); await s(p, 400); console.log('     field', await box.inputValue())
  })
  await S('ZonesKey', async (p) => {
    const box = p.locator('input[role=combobox]'); for (const [t, a] of [['tokyo', 'Yes'], ['lisbon', 'No'], ['lisbon', 'Yes'], ['denver', 'Yes']]) { await box.click(); await s(p, 300); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.type(t); await s(p, 600); await p.keyboard.press('Enter'); await s(p, 900); const d = await p.getByRole('dialog').isVisible().catch(() => false); if (d) await p.getByRole('dialog').getByRole('button', { name: a }).click(); await s(p, 900); await see(p, t + ' ' + a + ' dialog ' + d); console.log('     field', JSON.stringify(await box.inputValue()), await p.locator('#list').textContent()) }
    await p.keyboard.press('Tab'); await see(p, 'tab')
  })
  await S('Board', async (p) => {
    const r = (n) => p.getByRole('button', { name: n }).first(); await r(/Kwame/).click(); await s(p, 800); await see(p, 'dialog'); await p.keyboard.press('Escape'); await s(p, 800); await see(p, 'shut'); await r(/Kwame/).click(); await s(p, 800); await p.b('Remove').click(); await s(p, 1000); await see(p, 'removed'); console.log('    ', (await txt(p, 'main')).replace(/\s+/g, ' ').slice(0, 300)); await r(/Mina/).click(); await s(p, 800); await p.b('Remove').click(); await s(p, 1000); await see(p, 'me gone'); await r(/Yuki/).click(); await s(p, 800); await p.b('Remove').click(); await s(p, 1000); await see(p, 'two left'); await p.screenshot({ path: O + 'le1.png' }); await p.getByLabel('after').click(); await see(p, 'after')
  })
}
