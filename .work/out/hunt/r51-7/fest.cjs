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
  await step('first', async () => {}); await step('scrolled', () => p.evaluate(() => scrollTo(0, 260)))
  await step('controls', () => hit(B('Controls')))
  await step('pull volume', async () => { const b = await p.getByRole('dialog').boundingBox(); await drag(b.x + 50, b.y + 170, b.x + 50, b.y + 110) })
  await step('escape pop', () => k('Escape')); await p.evaluate(() => scrollTo(0, 260))
  if (!(await p.getByRole('listbox').count())) await step('stay 2', () => hit(B('Stay')), 1200)
  await step('turn', async () => { const b = await p.getByRole('listbox').first().boundingBox(); await drag(b.x + b.width / 2, b.y + b.height / 2 + 40, b.x + b.width / 2, b.y + b.height / 2 + 4) }, 1300)
  await step('escape', () => k('Escape')); await step('arabic while scrolled', async () => { await hit(B(/Language/)); await settle(p, 500); await hit(p.getByRole('menuitemradio', { name: /العربية/ })) }, 1000)
  await step('german', async () => { await hit(B(/Language/)); await settle(p, 500); await hit(p.getByRole('menuitemradio', { name: /Deutsch/ })) }, 1000)
  await step('top, look', async () => { await p.evaluate(() => scrollTo(0, 0)); await settle(p, 400); await hit(B(/Ticket.pass/)) }, 1000)
  await step('share in it', () => hit(B('Share').last())); await step('print', () => hit(B('Print')), 1000)
  await step('next is pdf', () => hit(B('Next')), 2000)
  if (!touch) await step('pdf keys', async () => { const r = p.getByRole('region', { name: 'Programme' }); await r.focus(); await k('PageDown', '+', '+', '+', '+'); await settle(p, 700); await k('ArrowRight', 'ArrowRight') }, 1200)
  if (!(await p.getByRole('slider', { name: 'Money' }).count())) await step('next is charts', () => hit(B('Next', { exact: true }).last()), 1200)
  await step('read', async () => { const b = await p.getByRole('slider', { name: 'Money' }).boundingBox(); if (touch) await p.touchscreen.tap(b.x + 8, b.y + b.height / 2); else { await p.getByRole('slider', { name: 'Money' }).focus(); await k('ArrowRight', 'ArrowRight') } })
  await step('esc', () => k('Escape')); await step('esc2', () => k('Escape'))
  await step('story', () => hit(B(/Hall/).first()), 1200); await step('share story', () => hit(p.getByRole('dialog', { name: 'Stories' }).getByRole('button', { name: 'Share' }))); await step('ana', () => hit(B(/Ana/)), 1700); await settle(p, 1500)
  await step('second', async () => { if (!(await p.getByLabel('Code').count())) await k('ArrowRight') }, 800); await step('code', async () => { await hit(p.getByLabel('Code')); await p.keyboard.type('a') ; await settle(p, 6000) })
  await step('too early', () => k('Enter')); await step('rest', async () => { await p.keyboard.type('b12'); await k('ArrowLeft', 'ArrowRight'); await p.keyboard.type('3'); await k('Enter') }, 1500)
  await step('back', () => hit(B('Back')))
  await p.done()
}
