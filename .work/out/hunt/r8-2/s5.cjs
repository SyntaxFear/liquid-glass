const K = require('./kit.cjs')
module.exports = async ({ open }) => {
 for (const at of (process.env.AT ?? 'null,undefined,full').split(',')) {
  const phone = at === 'undefined'
  console.log('=====', at, phone ? 'phone' : 'desk')
  const p = await open('Checkout', { theme: 'dark', nogl: true, at, ...(phone ? { touch: true, width: 390, height: 780 } : { height: 900 }) })
  p.setDefaultTimeout(6000)
  await K.listen(p)
  const j = (n, x) => console.log(n, JSON.stringify(x)), k = p.keyboard, w = (ms) => p.waitForTimeout(ms)
  const hit = (l) => phone ? l.tap() : l.click()
  const F = (n) => p.locator('[data-slot=field]', { has: p.locator('label', { hasText: new RegExp('^' + n) }) }).first()
  const next = p.getByRole('button', { name: 'Next' }), back = p.getByRole('button', { name: 'Back' })
  const vals = () => p.evaluate(() => window.f.getValues())
  const step = async (n, f) => { try { await f() } catch (e) { console.log('BROKE', n, e.message.split('\n').slice(0, 3).join(' ')) } }
  if (at !== 'full') {
    await hit(next); await w(700); j('1 fail', await K.pills(p)); j('focus', await K.focus(p)); j('live', await K.live(p))
    if (at === 'null') await K.ax(p)
    await step('name', async () => { await hit(F('Name').locator('input')); await k.type('Mina') })
    await step('email', async () => { await hit(F('Email').locator('input')); await k.type('mina'); await w(500); j('email', (await K.pills(p))[0]); await k.type('@example.com') })
    await step('phone', async () => { await hit(F('Phone').locator('input[type=tel]')); await k.type('555123456') })
    await step('street', async () => { await hit(F('Street').locator('textarea')); await k.type('Rustaveli 1') })
    await step('city', async () => { await hit(F('City').locator('input').first()); await k.type('Tbi'); await w(500); await hit(p.getByRole('option', { name: 'Tbilisi' })); await w(500) })
    await step('country', async () => { await hit(F('Country').getByRole('combobox')); await w(800); await hit(p.getByRole('option', { name: 'Georgia' })); await w(800) })
    j('1 left', await K.pills(p))
  }
  await hit(next); await w(800); j('step 2', await p.evaluate(() => [...document.querySelectorAll('[data-slot=field] label')].map((l) => l.textContent).join()))
  if (at !== 'full') {
    await hit(next); await w(700); j('2 fail', await K.pills(p)); j('focus', await K.focus(p))
    if (at === 'null') await K.ax(p)
    // back and forth with nothing done
    await hit(back); await w(500); j('back', await p.evaluate(() => [...document.querySelectorAll('[data-slot=field]')].map((f) => [...f.querySelectorAll('input:not([type=hidden]),textarea')].map((i) => i.value).join('/') + ' ' + (f.querySelector('[role=combobox]')?.textContent ?? '')))); await hit(next); await w(600)
    await step('delivery', async () => hit(F('Delivery').getByText('Courier')))
    await step('day', async () => { await hit(F('Day').getByRole('button')); await w(900); await hit(p.getByRole('gridcell', { name: /15/ }).first()); await w(700) })
    await step('time', async () => { await hit(F('Time').getByRole('button')); await w(900); await hit(p.getByRole('option').nth(2)); await w(700) })
    await step('stay', async () => { await hit(F('Stay').locator('[role=spinbutton],input').first()); await k.type('0304202703062027'); await w(500) })
    await step('gifts', async () => { await hit(F('Gifts').locator('input').first()); await w(700); await hit(p.getByRole('option', { name: 'Wrapping' })); await w(400); await k.press('Escape'); await w(500) })
    await step('quantity', async () => { await hit(F('Quantity').locator('input').first()); await k.type('12'); await k.press('Tab'); await w(500) })
    j('2 left', await K.pills(p)); await step('q', async () => { await hit(F('Quantity').getByRole('button', { name: 'Decrease' })); await F('Quantity').locator('input').first().fill('3'); await k.press('Tab') }); await w(500); j('2 left', await K.pills(p))
  }
  j('values', await vals())
  await hit(next); await w(800)
  const pay = p.locator('button[type=submit]')
  if (at !== 'full') {
    await hit(pay); await w(700); j('3 fail', await K.pills(p)); j('focus', await K.focus(p)); if (at === 'null') await K.ax(p)
    await step('card', async () => { await hit(F('Card').locator('input')); await k.type('4242424242424242', { delay: 20 }) })
    await step('pin', async () => { await hit(F('Code').locator('input')); await k.type('1234') })
    await step('pay', async () => hit(F('Pay by').getByText('Bank')))
    await step('note', async () => { await hit(F('Note').locator('textarea')); await k.type('This is much too long a note.'); await w(500); j('note', await K.pills(p)); for (let i = 0; i < 12; i++) await k.press('Backspace') })
    await step('rating', async () => hit(F('How was').getByRole('radio').nth(3)))
    await step('sign', async () => { const s = F('Signature'); await s.scrollIntoViewIfNeeded(); await hit(s.getByRole('button', { name: /Type/ })); await w(400); await k.type('Mina') })
    await step('terms', async () => hit(p.getByText('I accept')))
    await w(500); j('3 left', await K.pills(p))
  }
  // back twice, forth twice: is all still there?
  await hit(back); await w(500); await hit(back); await w(500); await hit(next); await w(600); await hit(next); await w(700)
  j('values', await vals()); await p.screenshot({ path: `s5-${at}-3.png`, fullPage: true })
  await p.evaluate(() => { window.answer = { card: 'The bank said no.' } }); await K.live(p)
  await hit(pay); await w(150); await pay.dblclick({ force: true, timeout: 1500 }).catch(() => {}); await w(1300); j('server', [await K.pills(p), await K.focus(p), await K.live(p), await p.evaluate(() => window.calls)])
  await p.evaluate(() => { window.answer = null }); await step('fix', async () => { await hit(F('Card').locator('input')); await k.press('End'); await k.press('Backspace'); await k.type('1'); await w(400); j('fixed', await K.pills(p)) })
  await hit(pay); await w(1500); j('paid', [await K.live(p), await p.evaluate(() => [window.calls, window.sent.at(-1)])])
  await hit(p.getByRole('button', { name: 'Reset' })); await w(900)
  j('reset, step 3 shows', await p.evaluate(() => [...document.querySelectorAll('[data-slot=field]')].map((f) => f.innerText.replace(/\s+/g, ' ').slice(0, 40) + ' = ' + [...f.querySelectorAll('input,textarea')].map((i) => (/radio|checkbox/.test(i.type) ? i.checked : i.value.slice(0, 24))).join('/'))))
  await hit(back); await w(500); j('step 2 shows', await p.evaluate(() => [...document.querySelectorAll('[data-slot=field]')].map((f) => f.innerText.replace(/\s+/g, ' ').slice(0, 60)))); j('values', await vals())
  await p.context().close()
 }
}
