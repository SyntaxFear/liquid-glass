const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a', PHONE = !!process.env.PHONE
module.exports = async ({ open, ok }) => {
  const p = await open('radio/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', ...(PHONE ? { width: 390, height: 800, touch: true } : { width: 1280, height: 860 }) })
  const st = S(p, 'rd' + (PHONE ? 'p' : 'm') + PART), B = (name, x = true) => p.getByRole('button', { name, exact: x }), go = (l) => (PHONE ? l.tap() : l.click())
  const inn = async () => { await go(B('Continue with email')); await p.getByRole('heading', { name: 'Contacts' }).waitFor(); await p.waitForTimeout(1400) }
  if (PART === 'a') {
    await st('passkey fails', () => go(B('Continue with a passkey')), 1200)
    await st('email', inn)
    await st('sign out', () => go(B('Sign out')))
    await st('in again', async () => { await go(B('Continue with email', false)); await p.waitForTimeout(1800) }, 400)
    await st('word', async () => { const c = p.getByRole('slider', { name: /Countries/ }); const b = await c.boundingBox(); PHONE ? await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2) : await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 5 }) })
    await st('word by keys', async () => { await p.getByRole('slider', { name: /Countries/ }).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight') })
    await st('only', () => go(p.getByRole('button', { name: /^Only/ })))
    await st('month open', () => go(p.locator('button[aria-haspopup]', { hasText: /October/ }).first()))
    await st('november', () => go(p.getByRole('gridcell', { name: /November/ }).or(B(/November/, false)).last()))
    await st('clear month', async () => { await go(p.locator('button[aria-haspopup]', { hasText: /November/ }).first()); await p.waitForTimeout(600); await go(p.getByRole('dialog').getByRole('button', { name: 'Clear' })) })
    await st('zone', async () => { const c = p.getByRole('combobox', { name: 'Times in' }); await go(c); await c.fill('tokyo'); await p.waitForTimeout(500); await p.keyboard.press('Enter') })
  }
  if (PART === 'b') {
    await inn()
    await st('open card', () => go(p.getByRole('button', { name: /^JA0X0/ })))
    const pic = p.getByRole('button', { name: 'Magnify' })
    await st('lens', async () => { const b = await pic.boundingBox(); PHONE ? await p.touchscreen.tap(b.x + 120, b.y + b.height * 0.8) : await p.mouse.move(b.x + 120, b.y + b.height * 0.82, { steps: 5 }) })
    await st('lens put down and keys', async () => { await pic.focus(); await p.keyboard.press('Enter'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight') })
    await st('escape 1', () => p.keyboard.press('Escape'))
    await st('escape 2', () => p.keyboard.press('Escape'))
    await st('new contact', () => go(B('New contact')))
    await st('too early', () => go(B('Log it')))
    await st('zone typed', async () => { await p.getByRole('textbox', { name: 'Call sign' }).fill('TAKEN'); const c = p.getByRole('combobox', { name: 'Where they are' }); await go(c); await c.fill('brazil'); await p.waitForTimeout(500) })
    await st('zone taken', () => p.keyboard.press('Enter'))
    await st('sent, refused', () => go(B('Log it')), 1500)
    await st('repaired', async () => { await p.getByRole('textbox', { name: 'Call sign' }).fill('PY2XX'); const c = p.getByRole('combobox', { name: 'Where they are' }); await go(c); await c.fill('+13'); await p.waitForTimeout(500); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(400); await go(B('Log it')) }, 2000)
    await st('bell', () => go(p.getByRole('button', { name: /Notifications/ })))
    await st('bell shut', () => p.keyboard.press('Escape'))
  }
  if (PART === 'c') {
    await inn()
    await st('air', async () => { if (PHONE) { await go(p.getByRole('button', { name: 'Menu' })); await p.waitForTimeout(600) } await go(p.getByRole('link', { name: 'On the air' })) })
    await st('join fails', () => go(B('Join')), 1400)
    await st('join', () => go(B('Join')), 1600)
    await st('unmute', () => go(B('Mute').or(p.getByRole('button', { name: /icrophone|Mute/ })).first()))
    await st('log and back', async () => { if (PHONE) return; await go(p.getByRole('link', { name: 'Log', exact: true })); await p.waitForTimeout(700); await go(p.getByRole('link', { name: 'On the air' })) })
    await st('leave, stay', async () => { await go(B('Leave')); await p.waitForTimeout(700); await go(B('Stay')) })
    await st('dark', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }))
    await st('leave, yes', async () => { await go(B('Leave')); await p.waitForTimeout(700); await go(p.getByRole('alertdialog').getByRole('button', { name: 'Leave' })) })
    await st('bell', () => go(p.getByRole('button', { name: /Notifications/ })))
    await st('clear', () => go(p.getByRole('button', { name: 'Clear', exact: true }).first()))
    await st('esc', () => p.keyboard.press('Escape'))
  }
  if (PHONE) console.log('tree end')
  await p.done()
}
