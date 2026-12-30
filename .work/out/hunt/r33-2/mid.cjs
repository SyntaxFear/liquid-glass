// 3. Taken away, turned off or left by the window in the middle.
const { wrap, live } = require('./watch.cjs')
module.exports = async ({ open, browser, ok }) => {
  wrap(browser)
  const only = process.env.ONLY?.split(',')
  const at = async (p, sel, fx = 0.5, fy = 0.5) => { const b = await p.locator(sel).first().boundingBox(); return [b.x + b.width * fx, b.y + b.height * fy] }
  const drag = (sel, dx, dy, steps = 5, wait = 0) => async (p) => { const [x, y] = await at(p, sel); await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= steps; i++) { await p.mouse.move(x + (dx * i) / steps, y + (dy * i) / steps); if (wait) await p.waitForTimeout(wait) } }
  const EQ = '#box [data-drawer-no-drag]', V = '#box [role=slider]', M = '#box [role=application]', R = '#box button[aria-haspopup]'
  const flick = (sel, dx, dy) => async (p) => { await drag(sel, dx, dy, 6, 12)(p); await p.mouse.up() }
  const click = (sel) => async (p) => { await p.locator(sel).first().click({ noWaitAfter: true }) }
  const CASES = [
    ['equalizer', 'drag', drag(EQ, 0, -40), { disabled: true }],
    ['viewer-360', 'drag', drag(V, 90, 0), { disabled: true }],
    ['viewer-360', 'flick', flick(V, 160, 0), { disabled: true }],
    ['viewer-auto', 'turning', async () => {}, { disabled: true }],
    ['map', 'drag', drag(M, 90, 30), { fixed: true }],
    ['map', 'flick', flick(M, 160, 30), { fixed: true }],
    ['map', 'zoom button', click('#box [aria-label="Zoom in"]'), { fixed: true }],
    ['flip-card', 'turning', async (p) => { await click('#box [aria-label="Turn over"]')(p); await p.waitForTimeout(60) }, null],
    ['coupon', 'asking', click('#box button:has-text("Apply")'), { expires: '2020-01-01' }],
    ['activity-feed', 'loading more', click('#box button:has-text("Load more")'), { onLoadMore: null }],
    ['activity-feed', 'unfolding', async (p) => { await click('#box button:has-text("others")')(p); await p.waitForTimeout(40) }, null],
    ['tree-table', 'fetching', click('#box [data-glass-row=far] [data-glass-tree-words]'), null],
    ['tree-table', 'folding', async (p) => { await click('#box [data-glass-row=travel] [data-glass-tree-words]')(p); await p.waitForTimeout(40) }, null],
    ['radial-menu', 'held 100 ms', async (p) => { await drag(R, 0, 0, 1)(p); await p.waitForTimeout(100) }, { disabled: true }],
    ['radial-menu', 'pull', async (p) => { await drag(R, 60, 0, 5, 20)(p); await p.waitForTimeout(60) }, { disabled: true }],
    ['radial-menu', 'open', async (p) => { await click(R)(p); await p.waitForTimeout(60) }, { disabled: true }],
    ['cookie-consent', 'choosing', async (p) => { await click('button:has-text("Choose")')(p); await p.waitForTimeout(60) }, null],
    ['cookie-consent', 'going', async (p) => { await click('button:has-text("Accept all")')(p); await p.waitForTimeout(60) }, null],
    ['dock', 'grown', async (p) => { const [x, y] = await at(p, '#box [data-glass-dock-tile]'); await p.mouse.move(x, y); await p.mouse.move(x + 20, y); await p.waitForTimeout(60) }, { itemOff: true }],
    ['dock', 'hopping', async (p) => { await click('#box [aria-label=Notes]')(p); await p.waitForTimeout(200) }, { itemOff: true }],
    ['seat-picker', 'shaking', async (p) => { await click('[data-seat=A2]')(p); await click('[data-seat=B1]')(p); await p.waitForTimeout(40) }, { disabled: true }],
    ['footer', 'unfolding', async (p) => { await click('#box button:has-text("Trips")')(p); await p.waitForTimeout(40) }, null],
    ['page-header', 'half gone', async (p) => { await p.evaluate(() => scrollTo(0, 300)); await p.waitForTimeout(60) }, { sticky: false }],
  ].filter(([w]) => !only || only.includes(w))
  const jobs = []
  for (const c of CASES) for (const how of ['gone', 'off', 'blur']) { if (how === 'off' && !c[3]) continue; jobs.push([...c, how]) }
  const run = async ([what, name, act, off, how]) => {
    const p = await open('kit/Rig', { nogl: !process.env.GL, wait: 60, width: what === 'footer' ? 500 : 1000 })
    await p.evaluate((what) => rig({ what }), what); await p.waitForTimeout(process.env.GL ? 1800 : 900)
    await act(p)
    if (how === 'gone') await p.evaluate(() => { window.cut = (window.log ??= []).length; rig({ show: false }) })
    if (how === 'off') await p.evaluate((more) => { rig({ more }); }, off), await p.waitForTimeout(50), await p.evaluate(() => { window.cut = (window.log ??= []).length })
    if (how === 'blur') await p.evaluate(() => { window.cut = (window.log ??= []).length; window.dispatchEvent(new Event('blur')); document.dispatchEvent(new Event('visibilitychange')) })
    await p.waitForTimeout(50); const [x] = [0]; await p.mouse.move(300, 420); await p.mouse.move(320, 430); await p.waitForTimeout(700)
    await p.mouse.up(); await p.waitForTimeout(700)
    const after = await p.evaluate(() => log.slice(cut))
    // Can the page be pressed and scrolled?
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(100)
    let pressed = false; await p.evaluate(() => { document.querySelector('#before').onclick = () => (window.pressed = true) }); const [bx, by] = await at(p, '#before'); await p.mouse.click(bx, by); pressed = await p.evaluate(() => !!window.pressed)
    await p.mouse.wheel(0, 200); await p.waitForTimeout(250); const y = await p.evaluate(() => scrollY)
    const cur = await p.evaluate(() => [getComputedStyle(document.body).cursor, document.body.style.cssText, document.documentElement.style.cssText, document.querySelectorAll('[data-held]').length].join('|'))
    const l = await live(p)
    const bad = !pressed || !y || l.raf > 0 || (how !== 'blur' && after.length > 0) || p.errs.length || !cur.startsWith('auto|||0')
    ok(`${what}, ${name}, ${how}`, !bad, `after: ${after.slice(0, 5).join(' ')}${after.length > 5 ? ' …' + after.length : ''} pressed ${pressed} y ${y} raf ${l.raf} ${cur}`)
    await p.done()
  }
  const PAR = process.env.GL ? 1 : 6; for (let i = 0; i < jobs.length; i += PAR) await Promise.all(jobs.filter((j) => !process.env.GL || j[4] !== 'blur').slice(i, i + PAR).map((j) => run(j).catch((e) => ok(`${j[0]} ${j[1]} ${j[4]} ran`, false, e.message.slice(0, 300)))))
}
