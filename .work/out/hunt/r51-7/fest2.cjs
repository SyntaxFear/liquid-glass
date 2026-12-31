const D = __dirname.replace(/\/t\/.*/, '')
const touch = process.env.TCH === '1'
module.exports = async ({ open, ok, settle }) => {
  const p = await open('fest/App', { nogl: true, width: touch ? 390 : 1000, height: 760, touch }); let n0 = 0
  const c = await p.context().newCDPSession(p)
  await p.evaluate(() => { window.print = () => window.L.push('print') })
  const pic = () => p.screenshot({ path: `${D}/f${++n0}.png` })
  const foc = () => p.evaluate(() => { const a = document.activeElement; return (a === document.body ? 'BODY' : `${a.tagName} ${(a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40)} ${a.getAttribute('aria-valuetext') ?? ''}`) + ` w${document.documentElement.scrollWidth} y${Math.round(scrollY)}` })
  const L = () => p.evaluate(() => (window.L ?? []).splice(0).join('|'))
  const step = async (n, f, ms = 800) => { try { await f() } catch (e) { ok(n, false, e.message.slice(0, 400)); await pic(); throw e } await settle(p, ms); await pic(); console.log(`f${n0}`, n, '=>', await foc(), '|', await L()) }
  const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 90) } }
  const B = (n, o = {}) => p.getByRole('button', { name: n, ...o }), hit = (l) => (touch ? l.tap() : l.click())
  const drag = async (x, y, x2, y2, n = 8) => { if (!touch) { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x2, y2, { steps: n }); await settle(p, 120); return p.mouse.up() } const s = (type, X, Y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y: Y }] }); await s('touchStart', x, y); for (let i = 1; i <= n; i++) { await s('touchMove', x + (x2 - x) * i / n, y + (y2 - y) * i / n); await settle(p, 16) } await s('touchEnd') }
  await step('story', () => hit(B(/Hall/).first()), 1200); await step('share story', () => hit(p.getByRole('dialog', { name: 'Stories' }).getByRole('button', { name: 'Share' }))); await step('ana', () => hit(B(/Ana/)), 1700); await settle(p, 1500)
  await step('second', async () => { if (!(await p.getByRole('textbox', { name: 'Code' }).count())) await k('ArrowRight') }, 800); await step('code', async () => { await hit(p.getByRole('textbox', { name: 'Code' })); await p.keyboard.type('a') ; await settle(p, 6000) })
  await step('too early', () => k('Enter')); await step('rest', async () => { await p.keyboard.type('b12'); await k('ArrowLeft', 'ArrowRight'); await p.keyboard.type('3'); await k('Enter') }, 1500)
  if (0) await step('back', () => hit(B('Back')))
  await step('back to page', () => hit(B('Back')))
  await step('story again', () => hit(B(/Hall/).first()), 300); await step('share shut', async () => { await hit(p.getByRole('dialog', { name: 'Stories' }).getByRole('button', { name: 'Share' })); await settle(p, 900); await k('Escape') }, 200); await step('ends by itself', async () => {}, 12000)
  await p.done()
}
