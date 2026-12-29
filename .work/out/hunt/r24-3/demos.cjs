const foc = (p) => p.evaluate(() => { const e = document.activeElement; return `${e.tagName}:${(e.getAttribute('aria-label') ?? e.textContent).trim().slice(0, 40)}` })
const S = {
  'page-header-basic': async (p, press, snap) => { await p.evaluate(() => { document.querySelector('[aria-label="The page"]').scrollTop = 260 }); await p.waitForTimeout(700); await snap('a'); await press(p.getByText('Book', { exact: true })); await press(p.getByText('Trips').first()); await p.waitForTimeout(700); await snap('b') },
  'page-header-plain': async (p, press, snap) => { await press(p.getByText('Norway').first()); await p.waitForTimeout(500); await snap('a'); await press(p.getByText('Norway').first()); await press(p.getByText('Japan').first()); await p.waitForTimeout(500); await snap('b') },
  'scroll-progress-basic': async (p, press, snap) => { await p.evaluate(() => { document.querySelector('[aria-label="The story"]').scrollTop = 700 }); await p.waitForTimeout(400); await snap('a'); await p.evaluate(() => { document.querySelector('[aria-label="The story"]').scrollTop = 1e5 }); await p.waitForTimeout(400); await snap('b') },
  'scroll-progress-article': async (p, press, snap) => { await p.evaluate(() => { document.querySelector('[aria-label="The recipe"]').scrollTop = 120 }); await p.waitForTimeout(400); await snap('a') },
  'sign-in-buttons-basic': async (p, press, snap) => { await press(p.getByText('Continue with a passkey')); await p.waitForTimeout(500); await snap('a'); await p.waitForTimeout(1500); await snap('b'); await press(p.getByText('Continue with work')); await p.waitForTimeout(1900); console.log('  errors left', await p.getByText('There is no passkey').count(), await foc(p)) },
  'sign-in-buttons-glass': async (p, press, snap) => { await press(p.getByRole('button', { name: /^Phone/ })); await p.waitForTimeout(500); await snap('a'); await p.waitForTimeout(1500); await snap('b') },
  'result-page-basic': async (p, press, snap) => { await press(p.getByText('Do not wait')); await p.waitForTimeout(900); await snap('a'); console.log('  ', await foc(p)); await press(p.getByRole('button', { name: 'Once more' })); await p.waitForTimeout(3800); await snap('b'); console.log('  ', await foc(p)) },
  'result-page-panel': async (p, press, snap) => { await press(p.getByText('Use another card')); await p.waitForTimeout(900); await snap('a'); await press(p.getByRole('button', { name: 'Start again' })); await p.waitForTimeout(700) },
  'onboarding-checklist-basic': async (p, press, snap) => { for (const t of ['Choose a station', 'Invite', 'New trip']) { await press(p.getByText(t, { exact: true })); await p.waitForTimeout(700); console.log('  ', await foc(p)); if (t[0] !== 'C') await snap(t[0] === 'I' ? 'a' : 'b') } },
  'onboarding-checklist-corner': async (p, press, snap) => { await press(p.getByText('Set up your shop')); await p.waitForTimeout(700); await snap('a'); await press(p.getByText('Set up your shop')); await p.waitForTimeout(700); await press(p.getByLabel('Dismiss')); await p.waitForTimeout(500); await press(p.getByText('Show the first steps')); await p.waitForTimeout(900); await snap('b') },
}
module.exports = async ({ open, ok }) => {
  const n = Object.keys(S), [a, b] = process.env.R.split('-').map(Number)
  for (const d of n.slice(a, b)) for (const phone of [false, true]) {
    const p = await open('glass-' + d, phone ? { nogl: !!process.env.NG, phone, theme: 'dark' } : { nogl: !!process.env.NG, width: 800, height: 620 }); let left = 1
    try { await S[d](p, (l) => (phone ? l.tap() : l.click()), (s) => p.screenshot({ path: `${__dirname}/d-${d}-${+phone}${s}.png` })) } catch (e) { left = 0; console.log(e.message.slice(0, 300)) }
    ok(d + (phone ? ' phone' : ''), left); await p.context().close()
  }
}
