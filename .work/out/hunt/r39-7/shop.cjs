const { twin, idle, S, shot } = require('./lib7.cjs')
const LAST = ['green then red quickly','notice','looked and shut','end','less']
module.exports = async ({ open, ok }) => {
  const theme = process.env.TH ?? 'light', touch = !!process.env.TOUCH, P = process.env.P ?? 'a'
  const p = await open('shop/Shop', { theme, touch, width: touch ? 390 : 1280, height: touch ? 844 : 800, wait: 2800 })
  const tag = theme + (touch ? '-touch' : ''), b = (n) => p.getByRole('button', { name: n, exact: true }), hit = (l) => (touch ? l.tap() : l.click())
  const t = async (n, act) => { try { if (!(process.env.TW ?? 'LAST').split(',').some((x) => n.includes(x) || (x === 'LAST' && LAST.includes(n)))) { await act(); await p.waitForTimeout(700); return } await twin(p, `shop-${tag} ${n}`, act, { wait: 1800 }) } catch (e) { console.log('ERR', n, e.message.slice(0, 500)) } }
  const bar = () => p.evaluate(() => { const e = [...document.querySelectorAll('*')].find((e) => e.style?.getPropertyValue?.('--glass-scroll-progress')); return e?.style.getPropertyValue('--glass-scroll-progress') })
  if (P === 'a') {
    await shot(p, 'shop0-' + tag)
    await t('drag', async () => { const r = await p.locator('canvas').first().boundingBox(); const v = p.getByRole('slider').first(); const q = await v.boundingBox(); await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await p.mouse.down(); for (let i = 1; i < 9; i++) { await p.mouse.move(q.x + q.width / 2 + i * 9, q.y + q.height / 2); await p.waitForTimeout(40) } await p.waitForTimeout(200); await p.mouse.up(); await p.waitForTimeout(800) })
    console.log(JSON.stringify(await S(p)), await p.getByRole('slider').first().getAttribute('aria-valuetext'))
    await t('blue', async () => { await hit(p.getByRole('radio', { name: 'blue' })); await p.waitForTimeout(1200) })
    await t('green then red quickly', async () => { await hit(p.getByRole('radio', { name: 'green' })); await p.waitForTimeout(300); await hit(p.getByRole('radio', { name: 'red' })); await p.waitForTimeout(1200) })
    await t('play and stop', async () => { await hit(b('Turn by itself')); await p.waitForTimeout(1500); await hit(b('Stop turning')); await p.waitForTimeout(600) })
    await t('flip', () => hit(b('Turn over')))
    await t('notice', () => hit(b('Notice')))
    await shot(p, 'shop1-' + tag); console.log(JSON.stringify(await S(p)))
    await idle(p, ok, 'shop')
  }
  if (P === 'b') {
    await hit(p.getByRole('button', { name: /Colour card/ })); await p.waitForTimeout(1300); await shot(p, 'ql1-' + tag)
    await hit(p.getByRole('button', { name: /next/i })); await p.waitForTimeout(1300); await shot(p, 'ql2-' + tag)
    ok('says which', /3 of 3/.test(await p.getByRole('dialog').innerText()), await p.getByRole('dialog').innerText())
    await t('looked and shut', async () => { await p.keyboard.press('Escape'); await p.waitForTimeout(500) })
    console.log('focus', await p.evaluate(() => document.activeElement?.textContent))
  }
  if (P === 'c') {
    await t('one more paper', () => hit(b('Papers')))
    await t('scrolled half', async () => { await p.evaluate(() => scrollTo(0, 500)); await p.waitForTimeout(300) }); console.log('bar', await bar())
    await t('read more', () => hit(b('Read more'))); console.log('bar', await bar())
    await t('end', async () => { await p.evaluate(() => scrollTo(0, 1e6)); await p.waitForTimeout(400) }); console.log('bar', await bar())
    await t('less', async () => { await hit(b('Read more')); await p.waitForTimeout(300) }); console.log('bar', await bar(), await p.evaluate(() => scrollY / (document.documentElement.scrollHeight - innerHeight)))
    await shot(p, 'shop2-' + tag); await idle(p, ok, 'shop b')
  }
  await p.done()
}
