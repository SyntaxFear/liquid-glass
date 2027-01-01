const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a', PHONE = !!process.env.PHONE
module.exports = async ({ open, ok }) => {
  const p = await open('pharm/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', ...(PHONE ? { width: 390, height: 800, touch: true } : { width: 1280, height: 860 }) })
  const st = S(p, 'ph' + (PHONE ? 'p' : 'm') + PART), B = (name, x = true) => p.getByRole('button', { name, exact: x }), go = (l) => (PHONE ? l.tap() : l.click()), D = p.getByRole('dialog')
  const nav = (n) => go(p.getByRole('tab', { name: n }).or(p.getByRole('radio', { name: n })).first()), month = async (b, re) => { await go(b); await p.waitForTimeout(700); await go(p.getByRole('gridcell', { name: re }).or(p.getByRole('button', { name: re })).last()); await p.waitForTimeout(600) }
  if (PART !== 'a') { await go(p.getByRole('button', { name: /Key card/ })); await p.waitForTimeout(1300) }
  if (PART === 'a') {
    await st('phone is not known', () => go(B('Phone')), 1300)
    await st('key', () => go(p.getByRole('button', { name: /Key card/ })), 1400)
    await st('too early', () => go(B('Book in')))
    await st('start', () => go(p.getByRole('button', { name: /start|scan/i }).first()), 2500)
    await st('until', () => month(p.getByRole('button', { name: /Good until/ }), /^Mar/))
    await st('book', () => go(B('Book in')), 1500)
    await st('many, again', async () => { await go(p.getByRole('switch')); await go(p.getByRole('button', { name: /start|again/i }).first()) }, 5500)
    await st('stop', () => go(B('Stop the camera')), 900)
    await st('type a wrong one', async () => { await go(p.getByLabel('Code', { exact: true }).first()); await p.keyboard.press('Control+a'); await p.keyboard.type('1112223334445'); await month(p.getByRole('button', { name: /Good until/ }), /^December/); await go(p.getByRole('button', { name: /^Book/ })) }, 1500)
    await st('open one', () => go(p.getByRole('button', { name: /Cough/ }).first()), 1000)
    await st('until in the sheet', () => month(D.getByRole('button', { name: /Good until/ }), /^Jul/))
    await st('batch', async () => { await go(D.getByLabel('Batch')); await p.keyboard.type('ab12') })
    await st('esc', () => p.keyboard.press('Escape'), 900)
  }
  if (PART === 'b') {
    await st('out', () => nav('Out'))
    await st('tell', () => go(B('Tell her')), 1000)
    await st('copy', () => go(B('Copy the number')), 700)
    await st('message', () => go(B('Message')), 1400)
    await st('handed out', async () => { await go(p.getByRole('button', { name: /^Slip/ }).or(p.getByRole('combobox')).first()); await p.waitForTimeout(600); await go(p.getByRole('option', { name: 'Handed out' })) })
    await st('log', () => nav('Log'), 800)
    await st('news', () => p.waitForTimeout(7000))
    await st('older', () => go(B('Show more').or(p.getByRole('button', { name: /more/i })).last()), 1500)
    await st('bring', () => go(p.getByRole('button', { name: /new$/ })), 800)
    await st('mine', () => go(p.getByRole('radio', { name: 'Mine' }).or(p.getByRole('tab', { name: 'Mine' })).first()), 800)
    await st('all', () => go(p.getByRole('radio', { name: 'All' }).or(p.getByRole('tab', { name: 'All' })).first()), 800)
    await st('else', () => nav('Else'), 1200)
    await st('south', () => go(B('South').last()), 1300)
    await st('east', () => go(B('East').last()), 1300)
    await st('away and back', async () => { await nav('In'); await p.waitForTimeout(600); await nav('Else') }, 1100)
    await st('dark', () => p.evaluate(() => (document.documentElement.dataset.theme = 'dark')))
  }
  await p.done()
}
