const { finger, shot, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r53-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const phone = process.env.ONLY === 'phone', T = phone ? 'fp' : 'f'; let i = 0
  const p = await open('flat/App', { width: phone ? 390 : 1280, height: phone ? 844 : 860, touch: phone, wait: 700, quiet: true, nogl: !process.env.GL, timeout: 6000, theme: process.env.THEME ?? 'light' }), f = phone ? await finger(p) : null
  const step = async (n, fn, ms = 700) => { try { await fn() } catch (e) { ok('step ' + n, false, e.message.slice(0, 250)) } await settle(p, ms); await shot(p, T + ++i); console.log('#', i, n, '|', await foc(p), '| said', await said(p), '| wide', await wide(p)) }
  const press = (l) => phone ? f.on(l) : l.click(), btn = (name, exact) => p.getByRole('button', { name, exact }), dlg = p.getByRole('dialog')
  const go = async (n) => { if (phone) { await press(btn(/sidebar/i).first()); await settle(p, 800) } await press(btn(n).last()) }
  const stroke = async (sheet, pts) => { await sheet.scrollIntoViewIfNeeded(); const b = await sheet.boundingBox(), at = pts.map(([x, y]) => [b.x + b.width * x, b.y + b.height * y]); if (phone) { await f.T('touchStart', ...at[0]); for (let k = 1; k < at.length; k++) for (let j = 1; j <= 8; j++) { await f.T('touchMove', at[k-1][0] + (at[k][0]-at[k-1][0])*j/8, at[k-1][1] + (at[k][1]-at[k-1][1])*j/8); await f.wait(16) } await f.T('touchEnd') } else { await p.mouse.move(...at[0]); await p.mouse.down(); for (const a of at) await p.mouse.move(...a, { steps: 6 }); await p.mouse.up() } await settle(p, 300) }
  const part = process.env.PART ?? '1', pad = p.getByRole('dialog').getByRole('application')
  if (part === '1') {
    await step('at first', async () => {}, 0)
    await step('measured', async () => {}, 1300); console.log('  ', await p.getByRole('meter').evaluateAll((e) => e.map((x) => x.getAttribute('aria-label') + ' ' + x.getAttribute('aria-valuetext')).join(' ; ')))
    await step('spot 1', () => press(btn('Kitchen').first()), 900)
    await step('spot 3 while open', async () => { const b = await btn('Bedroom').first().boundingBox(); phone ? await f.tap(b.x + b.width / 2, b.y + b.height / 2) : await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2) }, 900)
    await step('escape', () => p.keyboard.press('Escape'), 700)
    await step('from the list', () => press(btn('Hall').last()), 900)
    await step('mark a fault', () => press(btn('Mark a fault')), 1300)
    await step('send early', () => press(btn('Keep it')), 900)
    await step('circle', () => stroke(pad, [[.5, .4], [.6, .5], [.5, .6], [.42, .5], [.5, .4]]))
    await step('words bad', async () => { await press(p.getByRole('textbox', { name: 'What' })); await p.keyboard.type('nothing') }, 300)
    await step('send', () => press(btn('Keep it')), 1300)
    await step('better, enter', async () => { await p.getByRole('textbox', { name: 'What' }).fill('A crack'); await p.keyboard.press('Enter') }, 1600)
    await step('measure again', () => press(btn('Measure again')), 1200)
    await step('second mark, reset', async () => { await press(btn('Bedroom').first()); await settle(p, 800); await press(btn('Mark a fault')); await settle(p, 1200); await stroke(pad, [[.8, .4], [.9, .5]]); await press(dlg.getByRole('button', { name: 'Reset' })) }, 900)
    await step('undo after reset', () => press(btn('Undo')), 700)
    await step('escape', () => p.keyboard.press('Escape'), 1000)
    await step('remove, undo', async () => { await press(btn('Remove').first()); await settle(p, 800); await shot(p, T + 'x'); await press(btn('Undo')) }, 900)
  }
  if (part === 'k') {
    const key = async (...k) => { for (const x of k) { await p.keyboard.press(x); await settle(p, 90) } }
    await step('measured', async () => {}, 900)
    await step('spot by key', async () => { await btn('Kitchen').first().focus(); await key('Enter') }, 900)
    await step('mark', async () => { console.log('   ', await foc(p)); await key('Enter') }, 1300)
    await step('room by key', async () => { await dlg.getByRole('button', { name: /^Room/ }).or(dlg.getByRole('combobox')).first().focus(); await key('Enter'); await settle(p, 500); await key('ArrowDown', 'Enter') }, 700)
    await step('draw by key', async () => { await pad.focus(); await key('Space', 'Shift+ArrowRight', 'Shift+ArrowDown', 'Space') }, 400)
    await step('words, enter', async () => { await key('Tab'); console.log('   ', await foc(p)); await p.keyboard.type('Drips'); await key('Enter') }, 1600)
    await step('hide the sidebar', () => key('Control+b'), 900)
    await step('keys', async () => { await key('Control+b'); await settle(p, 600); await btn(/^Keys/).focus(); await key('Enter') }, 700)
    await step('start, stop by key', async () => { await btn(/start/i).focus(); await key('Enter'); await settle(p, 900); console.log('   ', await foc(p)); await key('Enter') }, 700)
    await step('account by key', async () => { await btn(/^Account/).focus(); await key('Enter'); await settle(p, 600); await key('o') ; console.log('   ', await foc(p)); await key('Enter') }, 1000)
    await step('end by key', async () => { await key('Enter'); await settle(p, 500); await key('End'); console.log('   ', await foc(p)); await key('Enter') }, 1100)
    await step('not yet', () => key('Enter'), 900)
  }
  if (part === '2') {
    const show = (v) => p.evaluate((x) => window.show(x), v)
    await step('keys', () => go(/^Keys/), 1000)
    await step('start', () => press(btn(/start/i)), 1300)
    await step('k100', () => show('K-100'), 1500)
    await step('again same', () => show('K-100'), 600)
    await step('unknown', () => show('X-9'), 1300)
    await step('typed', async () => { await show(null); await press(p.getByRole('textbox')); await p.keyboard.type('K-200'); await p.keyboard.press('Enter') }, 900)
    await step('leave while on', () => go(/^What stays/), 1000)
    await step('tick two', async () => { await press(p.getByRole('option', { name: 'Curtains' })); await press(p.getByRole('option', { name: 'Mirror' })) })
    await step('filter', () => p.getByRole('textbox').first().fill('la'), 600)
    await step('tick lamp, add', async () => { await press(p.getByRole('option', { name: 'Lamp in the hall' })); await press(btn('Add')) }, 1100)
    await step('double back', async () => { const o = p.getByRole('option', { name: 'Fridge' }); if (phone) { await f.on(o); await settle(p, 100); await f.on(o) } else await o.dblclick() }, 1000)
    await step('protocol', () => go(/^Protocol/), 900)
    await step('download, leave', async () => { await press(btn('The protocol')); await settle(p, 250); await go(/^Keys/) }, 1000)
    await step('scan last', async () => { if (!(await btn(/stop/i).count())) await press(btn(/start/i)); await settle(p, 900); await show('K-300') }, 1600)
    await step('stop', () => press(btn(/^stop/i)), phone ? 5500 : 900)
    await step('protocol', () => go(/^Protocol/), 700)
    await step('download', () => press(btn('The protocol')), 1700)
    await step('settings by menu', async () => { if (phone) { await press(btn(/sidebar/i).first()); await settle(p, 800) } await press(btn(/^Account/)); await settle(p, 800); await shot(p, T + 'x'); await press(p.getByRole('menuitem', { name: 'Settings' })) }, 1200)
    await step('dark', () => press(p.getByRole('radio', { name: 'Dark' })), 900)
    await step('other account', async () => { if (phone) { await press(btn(/sidebar/i).first()); await settle(p, 800) } await press(btn(/^Account/)); await settle(p, 800); await press(p.getByRole('menuitemradio', { name: /Omar/ })) }, 1200)
    await step('end', async () => { await press(btn(/^Account/)); await settle(p, 800); await press(p.getByRole('menuitem', { name: 'End the handover' })) }, 1100)
    await step('end it', () => press(btn('End it')), 1100)
  }
  if (p.errs.length) console.log('ERRS', p.errs)
  await p.done()
}
