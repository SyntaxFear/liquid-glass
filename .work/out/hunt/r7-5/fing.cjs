module.exports = async ({ open, wait }) => {
  const only = process.env.ONLY && new RegExp(process.env.ONLY)
  const step = async (h, n, f, ms = 700) => { try { await f() } catch (e) { console.log('   !', n, e.message.slice(0, 160).replace(/\n/g, ' ')) } await wait(ms); const l = await h.log(); console.log('  ', n, '| log', JSON.stringify(l.length > 6 ? [...l.slice(0, 2), '…', ...l.slice(-3)] : l), '| y', await h.p.evaluate(() => Math.round(scrollY)), h.errs.length ? '| ERR ' + h.errs.splice(0).join(' ; ').slice(0, 300) : '') }
  if (!only || only.test('two')) {
    const h = await open('fingers', { touch: true })
    const box = async (t, sel = '*') => { const b = await h.p.locator(`[data-t=${t}] ${sel}`).first().boundingBox(); return (fx, fy = 0.5) => ({ x: b.x + b.width * fx, y: b.y + b.height * fy }) }
    // first finger drags, a second lands beside, first goes on and is lifted, then the second
    const two = async (a, b, c) => { await h.T('touchStart', [{ ...a, id: 1 }]); for (let i = 1; i <= 4; i++) { await h.T('touchMove', [{ x: a.x + (b.x - a.x) * i / 8, y: a.y, id: 1 }]); await wait(16) } await h.T('touchStart', [{ x: (a.x + b.x) / 2, y: a.y, id: 1 }, { ...c, id: 2 }]); await wait(60); for (let i = 5; i <= 8; i++) { await h.T('touchMove', [{ x: a.x + (b.x - a.x) * i / 8, y: a.y, id: 1 }, { x: c.x + 3 * i, y: c.y, id: 2 }]); await wait(16) } await h.T('touchEnd', [{ x: c.x + 24, y: c.y, id: 2 }]); await wait(40); await h.T('touchEnd', []) }
    let at = await box('slider', '.cursor-grab')
    await step(h, 'slider, a second finger', () => two(at(0.2), at(0.6), at(0.9))); await step(h, 'then a tap', () => h.tap(at(0.3)))
    at = await box('switch', '[role=switch]'); await step(h, 'switch, a second finger', () => two(at(0.2), at(0.9), at(0.5))); await step(h, 'then a tap', () => h.tap(at(0.5)))
    const mid = await h.mid(h.p.getByText('Ana')); await step(h, 'item, a second finger', () => two({ x: 320, y: mid.y }, { x: 230, y: mid.y }, { x: 200, y: mid.y + 5 }), 1200); await h.shot('item2'); await step(h, 'then a tap on Beka', () => h.tap(h.p.getByText('Beka'))); await step(h, 'again on Beka', () => h.tap(h.p.getByText('Beka')))
    at = await box('tabs', '[role=tablist]'); await step(h, 'tabs, a second finger', () => two(at(0.15), at(0.8), at(0.5, 0.6))); await step(h, 'then a tap on One', () => h.tap(at(0.15)))
    at = await box('slide', 'input'); const s = await h.p.locator('[data-t=slide]').boundingBox(); const sl = (f) => ({ x: s.x + 24 + (s.width - 48) * f, y: s.y + s.height / 2 })
    await step(h, 'slide half with a second finger', () => two(sl(0), sl(0.5), sl(0.95))); await step(h, 'slide whole', () => h.flick(sl(0), s.width, 0, 12), 1200)
    await step(h, 'number: hold plus 900', () => h.hold(h.p.locator('[data-t=number] button').last(), 900)); await step(h, 'number: two fingers on both', async () => { const p = await h.mid(h.p.locator('[data-t=number] button').last()), m = await h.mid(h.p.locator('[data-t=number] button').first()); await h.T('touchStart', [{ ...p, id: 1 }]); await wait(40); await h.T('touchStart', [{ ...p, id: 1 }, { ...m, id: 2 }]); await wait(60); await h.T('touchEnd', [{ ...m, id: 2 }]); await h.T('touchEnd', []) }, 1500); await step(h, 'number quiet?', async () => {}, 900)
    await step(h, 'number: hold, then scroll off', () => h.flick(h.p.locator('[data-t=number] button').last(), 0, -90, 6, 16, 600), 1200); await step(h, 'quiet?', async () => {}, 900)
    await h.close()
  }
  if (!only || only.test('sheet')) {
    const h = await open('sheet', { touch: true }), st = async () => console.log('     ', await h.p.evaluate(() => JSON.stringify({ open: !!document.querySelector('[role=dialog]')?.checkVisibility(), top: document.querySelector('[role=dialog]')?.getBoundingClientRect().top, scr: [...document.querySelectorAll('[role=dialog], [role=dialog] *')].map((e) => e.scrollTop).filter(Boolean) })))
    await step(h, 'open', () => h.tap(h.role('button', 'Open')), 900); await st(); await step(h, 'draw up inside', () => h.flick({ x: 195, y: 600 }, 0, -300), 900); await st(); await step(h, 'draw down 150 inside', () => h.flick({ x: 195, y: 400 }, 0, 150), 900); await st(); await step(h, 'draw down 420 fast, past the top', () => h.flick({ x: 195, y: 380 }, 0, 420), 900); await st(); await step(h, 'draw down at the top', () => h.flick({ x: 195, y: 400 }, 0, 260), 900); await st()
    if (!(await h.menus()).length) await step(h, 'open', () => h.tap(h.role('button', 'Open')), 900)
    await step(h, 'pulled with two fingers', async () => { const y = 120; await h.T('touchStart', [{ x: 195, y, id: 1 }]); for (let i = 1; i <= 5; i++) { await h.T('touchMove', [{ x: 195, y: y + i * 12, id: 1 }]); await wait(16) } await h.T('touchStart', [{ x: 195, y: y + 60, id: 1 }, { x: 100, y: 400, id: 2 }]); await wait(50); await h.T('touchEnd', [{ x: 100, y: 400, id: 2 }]); await wait(50); await h.T('touchEnd', []) }, 1200); await st(); await h.shot('sheet2'); await h.close()
  }
  if (!only || only.test('look')) for (const theme of ['light', 'dark']) {
    const h = await open('look', { gl: true, theme, width: 900, height: 700 }); console.log('  look heights', await h.p.evaluate(() => [...document.querySelectorAll('[data-stage] button')].map((b) => `${b.innerText.split('\n')[0]}=${Math.round(b.offsetWidth)}x${b.offsetHeight}`).join(' | ')))
    await h.p.getByRole('button', { name: 'All rows' }).click(); await wait(2500); await h.p.getByRole('menuitem', { name: 'Loading' }).click({ timeout: 30000 }); await wait(1200); await h.shot('look-' + theme); console.log('  ', h.errs.join(' ; ').slice(0, 400)); await h.close()
  }
}
