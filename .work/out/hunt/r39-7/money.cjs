const { twin, idle, S, shot } = require('./lib7.cjs')
const LAST = ['quarter','notice','all off','after reading']
module.exports = async ({ open, ok }) => {
  const theme = process.env.TH ?? 'light', touch = !!process.env.TOUCH, P = process.env.P ?? 'a'
  const p = await open('money/Money', { theme, touch, width: touch ? 390 : 1280, height: touch ? 844 : 860, wait: 3500 })
  const tag = theme + (touch ? '-touch' : ''), b = (n) => p.getByRole('button', { name: n, exact: true }), hit = (l) => (touch ? l.tap() : l.click())
  const t = async (n, act) => { try { if (!(process.env.TW ?? 'LAST').split(',').some((x) => n.includes(x) || (x === 'LAST' && LAST.includes(n)))) { await act(); await p.waitForTimeout(700); return } await twin(p, `money-${tag} ${n}`, act, { wait: 2600 }) } catch (e) { console.log('ERR', n, e.message.slice(0, 500)) } }
  const box = (n) => p.getByRole('checkbox', { name: n, exact: true })
  if (P === 'a') {
    await shot(p, 'money0-' + tag)
    await t('year', () => hit(p.getByRole('radio', { name: 'Year' })))
    await t('quarter', async () => { await hit(p.getByRole('radio', { name: 'Half' })); await p.waitForTimeout(200); await hit(p.getByRole('radio', { name: 'Quarter' })) })
    await t('untick house', async () => { console.log(await p.getByRole('checkbox').evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') ?? e.name))); await hit(p.getByRole('checkbox', { name: /House/ })) })
    await t('rest', () => hit(b('Rest')))
    await t('notice', () => hit(b('Notice')))
    console.log(JSON.stringify(await S(p)), await p.getByRole('status').first().innerText())
    await shot(p, 'money1-' + tag)
    await idle(p, ok, 'money')
  } else {
    await t('colours', () => hit(b('Colours')))
    await t('food opens', () => hit(p.getByRole('treegrid').getByText('Food')))
    await t('all off', async () => { await hit(p.getByRole('checkbox').first()); await p.waitForTimeout(300); if ((await S(p)).picked.length) await hit(p.getByRole('checkbox').first()) }); await shot(p, 'money2-' + tag)
    await t('all on', () => hit(p.getByRole('checkbox').first()))
    // read a candle and a tile, then change what is under it
    const c = await p.getByRole('slider', { name: 'Price' }).or(p.locator('[aria-label="Price"]')).first().boundingBox()
    if (touch) await p.touchscreen.tap(c.x + c.width / 2, c.y + 90); else await p.mouse.move(c.x + c.width / 2, c.y + 90); await p.waitForTimeout(1200); await shot(p, 'money3-' + tag)
    const m = await p.locator('[aria-label="Spent"]').first().boundingBox(); if (touch) await p.touchscreen.tap(m.x + 80, m.y + 80); else await p.mouse.move(m.x + 80, m.y + 80, { steps: 4 }); await p.waitForTimeout(1200); await shot(p, 'money4-' + tag)
    await t('after reading', async () => {})
    await idle(p, ok, 'money b')
  }
  await p.done()
}
