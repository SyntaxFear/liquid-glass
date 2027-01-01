const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a', PHONE = !!process.env.PHONE
module.exports = async ({ open, ok }) => {
  const p = await open('ski/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', ...(PHONE ? { width: 390, height: 800, touch: true } : { width: 1280, height: 860 }) })
  await p.context().grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {})
  const st = S(p, 'sk' + (PHONE ? 'p' : 'm') + PART), B = (name, x = true) => p.getByRole('button', { name, exact: x }), go = (l) => (PHONE ? l.tap() : l.click()), D = p.getByRole('dialog')
  const nav = async (n) => { if (PHONE) { await go(B('Menu')); await p.waitForTimeout(700) } await go(p.getByRole('link', { name: n }).last()); await p.waitForTimeout(500) }
  const signIn = async () => { await go(B('Sign in')); await p.waitForTimeout(700); await go(D.getByRole('button', { name: /email/ })); await p.waitForTimeout(1700) }
  if (PART === 'a') {
    await st('first', async () => {}, 600)
    await st('eagle', () => go(B('Eagle').first()))
    await st('time goes by', () => p.waitForTimeout(4200))
    await st('from eagle to fir', () => go(B('Fir').first()))
    await st('below: lake', async () => { await p.keyboard.press('Escape'); await p.waitForTimeout(500); await go(B('Lake').last()) })
    await st('meet here', () => go(D.getByRole('button', { name: 'Meet here' })), 1100)
    await st('kari fails', () => go(B('Kari Moe')), 1400)
    await st('nils', () => go(B('Nils Aas')), 1600)
    await st('snow link', () => go(p.getByRole('link', { name: 'Snow' })))
    await st('tell', () => go(B('Tell somebody')), 1100)
    await st('copy', () => go(D.getByRole('button', { name: 'Copy link' })), 700)
    await st('close', () => go(D.getByRole('button', { name: 'Close' })))
    await st('dark', () => p.evaluate(() => (document.documentElement.dataset.theme = 'dark')))
  }
  if (PART === 'b') {
    await st('pass', () => nav('Buy a pass'))
    await st('passkey fails', () => go(p.getByRole('button', { name: /passkey/ })), 1300)
    await st('email', () => go(p.getByRole('button', { name: /email/ })), 1300)
    await st('too early', () => go(p.getByRole('button', { name: /Buy for/ })))
    await st('half a number', async () => { await go(p.getByLabel('Number of your key card')); await p.keyboard.type('SF-1234-56'); await go(p.getByRole('button', { name: /Buy for/ })) })
    await st('whole, wrong person', async () => { await go(p.getByLabel('Number of your key card')); await p.keyboard.press('End'); await p.keyboard.type('78'); await go(p.getByRole('button', { name: /From/ })); await p.waitForTimeout(600); await go(p.getByRole('gridcell', { name: /^Feb/ }).or(p.getByRole('button', { name: /^Feb/ })).first()); await p.waitForTimeout(600); await go(p.getByRole('button', { name: /Buy for/ })) }, 1500)
    await st('right', async () => { await p.keyboard.press('End'); await p.keyboard.press('Backspace'); await p.keyboard.type('9'); await go(p.getByRole('button', { name: /Buy for/ })) }, 1200)
    await st('mine', async () => {}, 1200)
    await st('gate', () => go(B('Go through the gate')))
    await st('out', () => go(B('Come out again')))
    await st('glass', () => go(p.getByText('Glass', { exact: true })))
    await st('share', () => go(B('Share')), 1100)
    await st('print', () => go(D.getByRole('button', { name: 'Print' })), 900)
    await st('give back', async () => { await go(B('Give it back')); await p.waitForTimeout(600); await go(B('Give back')) }, 1700)
    await st('back to buy', () => nav('Buy a pass'), 900)
    await st('sign out, in', async () => { await go(B('Sign out')); await p.waitForTimeout(400); await signIn() })
  }
  await p.done()
}
