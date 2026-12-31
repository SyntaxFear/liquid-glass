const { finger, shot, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const phone = process.env.ONLY !== 'mouse', T = phone ? 'gp' : 'gm'; let i = 0
  const p = await open('game/App', { width: phone ? 390 : 1280, height: phone ? 844 : 860, touch: phone, wait: 1300, quiet: true, nogl: true }), f = phone ? await finger(p) : null
  const step = async (n, fn, ms = 700) => { try { await fn() } catch (e) { ok('step ' + n, false, e.message.slice(0, 250)) } await settle(p, ms); await shot(p, T + ++i); console.log('#', i, n, '|', await foc(p), '| said', await said(p), '| wide', await wide(p)) }
  const press = (l) => phone ? f.on(l) : l.click(), btn = (name, exact) => p.getByRole('button', { name, exact }), stick = (n) => p.getByRole('slider', { name: n })
  const mid = async (l) => { await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2, b] }
  const drag = async (a, b, o = {}) => { if (phone) return f.drag(a, b, o); await p.mouse.move(...a); await p.mouse.down(); for (let k = 1; k <= 10; k++) { await p.mouse.move(a[0] + (b[0] - a[0]) * k / 10, a[1] + (b[1] - a[1]) * k / 10); await settle(p, 16) } await settle(p, o.rest ?? 0); await p.mouse.up() }
  const push = async (n, dx, dy, rest) => { const [x, y] = await mid(stick(n)); await drag([x, y], [x + dx, y + dy], { rest }) }
  const go = async (n) => { await press(p.getByRole('tab', { name: n }).first()) }
  const where = () => p.evaluate(() => document.querySelector('.overflow-hidden > span.size-7')?.style.translate)
  if ((process.env.PART ?? '1') === '1') {
    await step('walk', () => push('Walk', 50, 10, 500)); console.log('  ', await where()); await settle(p, 500); console.log('  still', await where())
    await step('aim held', async () => { const [x, y] = await mid(stick('Aim')); if (phone) { await f.T('touchStart', x, y); await f.T('touchMove', x + 30, y - 33); await settle(p, 300); await shot(p, T + 'held'); await f.T('touchEnd') } else await push('Aim', 30, -33, 200) })
    await step('into the pond', () => push('Walk', 40, -30, 2400)); console.log('  ', await where())
    await step('from the start', () => press(btn('From the start')))
    await step('pause', () => press(btn('Pause'))); await push('Walk', 50, 0, 300); console.log('  paused', await where())
    await step('go on', () => press(btn('Go on'))); await push('Walk', -50, 0, 300); console.log('  ', await where())
    await step('two at once', async () => { if (!phone) return; const [a, b] = [await mid(stick('Walk')), await mid(stick('Aim'))], s = await p.context().newCDPSession(p), t = (type, pts) => s.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) }); await t('touchStart', [a]); await t('touchStart', [a, b]); await t('touchMove', [[a[0], a[1] + 40], [b[0] - 40, b[1]]]); await settle(p, 300); console.log('  both', await where(), await p.getByText('Aims').innerText()); await t('touchEnd', []) })
    await step('friends', () => go('Friends'), 1200)
    await step('add tamar', () => press(btn('Add Tamar'))); await step('add lena', () => press(btn('Add Lena')))
    await step('remove lena', () => press(btn('Add Lena')))
    await step('invite', () => press(btn('Invite')), 1200)
    await step('ivo fails', () => press(btn(/^I|^Ivo/).last()), 1200)
    await step('tamar', () => press(p.getByRole('dialog').getByText('Tamar', { exact: true })), 1700)
    await step('invite again, more friends', async () => { await press(btn('Invite')); await settle(p, 1100); await press(btn('Find more friends')) }, 1200)
    await step('back to play', () => go('Play'), 900); console.log('  ', await where()); await push('Walk', 0, 50, 300); console.log('  ', await where())
  } else {
    await step('saves', () => go('Saves'), 1200); const m = async () => console.log('  ', await p.locator('[role=meter]').getAttribute('aria-valuetext'))
    await m(); await step('delete', () => press(btn('Delete Replay of Sunday')), 900); await step('yes', () => press(btn('Delete', true).last()), 1100); await m()
    await step('undo', () => press(btn('Undo')), 1000); await m()
    await step('me', () => go('Me'), 1000)
    const stops = () => p.locator('[data-slot=gradient-panel], [aria-label="Try colours"]').first().locator('[role=slider]'); console.log('  sliders', await p.getByRole('slider').evaluateAll((a) => a.map((e) => e.getAttribute('aria-label') + '=' + (e.getAttribute('aria-valuetext') ?? e.value)).join(' | ')))
    await step('drag a stop', async () => { const s = p.getByRole('slider').first(); const [x, y] = await mid(s); await drag([x, y], [x + 80, y], { rest: 60 }) })
    await step('mix', async () => { const a = p.getByRole('slider', { name: /Saturation|area|Colou?r/i }).last(); const [x, y] = await mid(a); await drag([x, y], [x - 60, y + 20], { rest: 60 }) })
    await step('pond', () => press(btn(/Pond/).or(p.getByRole('radio', { name: 'Pond' })).first()))
    await step('change the card', () => press(btn('Change the card')), 1200)
    await step('picker', () => press(btn(/^Choose a gradient/)), 1000)
    await step('dusk', () => press(btn(/Dusk/).or(p.getByRole('radio', { name: 'Dusk' })).last()), 600)
    await step('close it', () => p.keyboard.press('Escape'), 800)
    await step('save fails', () => press(btn('Save', true)), 1200)
    await step('reset', () => press(btn('Reset')), 600)
    await step('picker again', () => press(btn(/^Choose a gradient/)), 900); await step('angle', async () => { const a = p.getByRole('textbox', { name: /ngle/ }).or(p.getByRole('spinbutton', { name: /ngle/ })).last(); await a.fill('45'); await p.keyboard.press('Enter') }, 500)
    await step('dark, shut', async () => { await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await p.keyboard.press('Escape') }, 900)
    await step('save', () => press(btn('Save', true)), 1500)
  }
  if (p.errs.length) console.log('ERRS', p.errs)
  await p.done()
}
