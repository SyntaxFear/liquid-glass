const { twin, idle, S, shot } = require('./lib7.cjs')
const LAST = ['zoom','copy','notice','trip shuts','looked','no seconds']
module.exports = async ({ open, ok }) => {
  const theme = process.env.TH ?? 'light', touch = !!process.env.TOUCH, P = process.env.P ?? 'a'
  const p = await open('desk/Desk', { theme, touch, width: touch ? 390 : 1280, height: touch ? 844 : 860, wait: 4000, quiet: true })
  const tag = theme + (touch ? '-touch' : ''), b = (n) => p.getByRole('button', { name: n, exact: true }), hit = (l) => (touch ? l.tap() : l.click())
  const t = async (n, act) => { try { if (!(process.env.TW ?? 'LAST').split(',').some((x) => n.includes(x) || (x === 'LAST' && LAST.includes(n)))) { await act(); await p.waitForTimeout(700); return } await twin(p, `desk-${tag} ${n}`, act, { wait: 2800 }) } catch (e) { console.log('ERR', n, e.message.slice(0, 500)) } }
  if (P === 'a') {
    await shot(p, 'desk0-' + tag)
    await t('next sheet', async () => { await hit(b('Next page').or(b('Next sheet')).or(b('Next')).first()); await p.waitForTimeout(900) }); console.log(JSON.stringify(await S(p)))
    await t('zoom', async () => { const v = p.getByRole('region', { name: 'Guide.pdf' }).or(p.locator('[aria-label="Guide.pdf"]')).first(); console.log(await p.getByRole('button').evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') ?? e.textContent).join('|'))); await p.evaluate(() => window.put({ zoom: 1.5 })) })
    await t('fit page', () => p.evaluate(() => window.put({ zoom: 'page' })))
    await t('copy', () => hit(b('again')))
    await t('lost and back', async () => { await hit(b('gone')); await p.waitForTimeout(1200); await shot(p, 'desk-lost-' + tag); await hit(b('guide')) })
    await t('notice', () => hit(b('Notice')))
    await shot(p, 'desk1-' + tag); await idle(p, ok, 'desk')
  } else {
    await t('old opens', () => hit(p.getByText('Old', { exact: true })))
    await t('trip shuts', () => hit(p.getByText('Trip', { exact: true })))
    await t('charge', () => hit(b('Charge')))
    await t('looked', async () => { await hit(p.getByRole('button', { name: /Notes/ })); await p.waitForTimeout(1200); await shot(p, 'desk-ql-' + tag); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(1000); await shot(p, 'desk-ql2-' + tag); await p.keyboard.press('Escape'); await p.waitForTimeout(600) })
    await hit(b('Seconds')); await p.mouse.move(2, 2); await p.waitForTimeout(3000); const { count } = require('./lib7.cjs'); await count(p); await p.waitForTimeout(1000); const d = await p.evaluate(async () => { D.d = D.t = 0; const who = {}; const f = WebGL2RenderingContext.prototype.drawArrays; const seen = []; for (let i = 0; i < 40; i++) { const a = D.d; await new Promise((r) => setTimeout(r, 100)); seen.push(D.d - a) } return { ...D, seen: seen.join() } }); console.log('seconds ticking, 4 s', JSON.stringify(d))
    await t('no seconds', () => hit(b('Seconds')))
    await shot(p, 'desk2-' + tag); await idle(p, ok, 'desk b')
  }
  await p.done()
}
