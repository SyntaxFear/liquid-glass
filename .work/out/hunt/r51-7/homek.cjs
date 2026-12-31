const D = __dirname.replace(/\/t\/.*/, '')
module.exports = async ({ open, ok, settle }) => {
  let n0 = 0
  const mk = (p) => { const pic = () => p.screenshot({ path: `${D}/k${++n0}.png` })
    const foc = () => p.evaluate(() => { const a = document.activeElement; return (a === document.body ? 'BODY' : `${a.tagName} ${(a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40)} ${a.getAttribute('aria-valuetext') ?? a.getAttribute('aria-pressed') ?? ''}`) + ` y${Math.round(scrollY)}` })
    const L = () => p.evaluate(() => (window.L ?? []).splice(0).join('|'))
    return async (n, f, ms = 800) => { try { await f() } catch (e) { ok(n, false, e.message.slice(0, 400)); await pic(); throw e } await settle(p, ms); await pic(); console.log(`k${n0}`, n, '=>', await foc(), '|', await L()) } }
  const p = await open('home/App', { nogl: true, width: 390, height: 760, touch: true })
  const c = await p.context().newCDPSession(p)
  const drag = async (x, y, x2, y2, n = 8) => { const s = (type, X, Y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y: Y }] }); await s('touchStart', x, y); for (let i = 1; i <= n; i++) { await s('touchMove', x + (x2 - x) * i / n, y + (y2 - y) * i / n); await settle(p, 16) } await s('touchEnd') }
  let step = mk(p)
  await step('finger pulls Hall', () => drag(156, 460, 156, 370))
  await step('finger along page over slider sideways', () => drag(156, 400, 100, 402))
  await step('scroll below', () => drag(195, 640, 195, 300), 900)
  await p.done()
  const q = await open('home/App', { nogl: true, width: 1280, height: 800 }); step = mk(q); const B = (n, o = {}) => q.getByRole('button', { name: n, ...o })
  const k = async (...a) => { for (const x of a) { await q.keyboard.press(x); await settle(q, 90) } }
  await step('mouse pulls Hall', async () => { const b = await q.locator('[role=slider],input[type=range]').nth(1).evaluate((e) => { let x = e; while (x && x.getBoundingClientRect().height < 80) x = x.parentElement; const r = x.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }); await q.mouse.move(b.x + b.w / 2, b.y + b.h - 10); await q.mouse.down(); await q.mouse.move(b.x + b.w / 2, b.y + 40, { steps: 6 }); await q.mouse.up() })
  await step('keys', () => k('ArrowUp', 'PageUp', 'End', 'ArrowDown'))
  await step('tab to group', () => k('Tab', 'Space'))
  await step('to manual', () => k('Tab', 'Tab', 'Enter'), 1800)
  await step('in the pdf', () => k('PageDown', 'PageDown'), 900)
  await step('find in sheet', async () => { await k('Control+f'); await q.keyboard.type('zzz'); await k('Enter') })
  await step('escape find', () => k('Escape')); await step('escape sheet', () => k('Escape'))
  await step('timer', () => k('Tab', 'Enter'), 1300); await step('typed 1 0', async () => { await q.keyboard.type('1'); await k('ArrowRight'); await q.keyboard.type('30') }, 1200)
  await step('submit by keys', () => k('Tab', 'Tab', 'Enter'), 2000)
  await step('stop it', async () => { await k('Enter'); await settle(q, 900); await B('Stop').focus(); await k('Enter') }, 1000)
  await step('guest pass', async () => { await B('Guest pass').focus(); await k('Enter') }, 1200); await step('enter with none', () => k('Tab', 'Tab', 'Enter')); await step('shift back, space', async () => { await k('ArrowUp', 'ArrowDown', 'ArrowDown') }, 1000); await step('make', async () => { await B('Make it').focus(); await k('Enter') })
  await step('end', async () => { await B('End it').focus(); await k('Enter') }); await step('renew', () => k('Enter'))
  await step('add', async () => { await B('Add').focus(); await k('Enter') }); await step('typed', async () => { await q.keyboard.type('Attic'); await k('Tab'); await q.keyboard.type('gg12ab'); await k('Enter') }); await step('more', async () => { await q.keyboard.type('CD'); await k('Enter') }, 400); await step('shut in the middle', () => k('Escape'), 1500)
  await step('sankey tab', async () => { await q.getByRole('tab', { name: 'Home' }).focus(); await k('ArrowRight') }); await step('sankey', async () => { await k('Shift+Tab', 'Shift+Tab', 'ArrowRight', 'ArrowRight') }); await step('radar', () => k('Tab', 'ArrowRight', 'ArrowRight'))
  await q.done()
}
