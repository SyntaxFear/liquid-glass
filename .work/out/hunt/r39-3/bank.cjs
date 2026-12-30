const L = require('./lib39.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.T ?? 'light', ph = process.env.PH, o = ph ? { theme, width: 390, height: 844, touch: true } : { theme, width: 1280, height: 900 }
  const p = await open('cook/Bank', { ...o, nogl: !process.env.GL, wait: 1500 }); if (process.env.GL) await L.count(p)
  const hit = (l, x) => (ph ? l.tap(x) : l.click(x)), key = async (s) => { for (const c of s) { await hit(p.getByRole('button', { name: c === '.' ? /point|decimal/i : new RegExp('^' + c), exact: false }).first(), { force: true }); await settle(p, 60) } }
  console.log('  keys', await p.getByRole('button').evaluateAll((l) => l.map((b) => b.getAttribute('aria-label') || b.innerText)))
  await key('9999'); await settle(p, 1200); console.log('  ', await p.locator('[role=status]').first().innerText(), 'otp', await p.locator('input').evaluateAll((l) => l.map((i) => i.value)))
  await p.screenshot({ path: __dirname + `/bank-${theme}${ph ?? ''}-pin.png` })
  await key('12'); await hit(p.getByRole('button', { name: /delete/i })); await key('234'); await settle(p, 1500)
  ok('opens', await p.locator('[data-amount]').count()); console.log('  focus', await p.evaluate(() => document.activeElement.tagName))
  await p.screenshot({ path: __dirname + '/bank-open.png' })
  await key('045'); await key('.'); await key('.'); await key('678'); console.log('  amount', await p.locator('[data-amount]').innerText())
  await hit(p.getByRole('button', { name: 'Send' })); await settle(p, 1800); await key('7'); await hit(p.getByRole('button', { name: 'Send' })); await settle(p, 1600); console.log('  after', await p.locator('[data-amount]').innerText(), await p.locator('[data-sent]').allInnerTexts())
  if (!process.env.GL) { await hit(p.getByRole('button', { name: 'Lock' })); await settle(p, 600); console.log('  locked', await p.locator('[role=status]').first().innerText()); await key('12'); await hit(p.getByRole('button', { name: /delete/i })); await key('234'); await settle(p, 900); console.log('  again', await p.locator('[data-amount]').innerText()); return p.done() }
  await settle(p, 1500); console.log('  idle', await L.idle(p))
  await L.compare(open, p, 'cook/Bank', o, { open: true, sent: ['$45.67', '$7'] }, `bank-${theme}${ph ?? ''}`)
  await p.done()
}
