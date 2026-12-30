const ONLY = process.env.P?.split(','), gl = !!process.env.GL
module.exports = async ({ open, ok, settle }) => {
  const C = []
  const add = (n, what, act, o = {}) => (!ONLY || ONLY.includes(n)) && C.push({ n, what, act, o })
  const K = '[data-k]'
  add('transfer', 'moved', async (p) => { await p.locator('[role=option]').nth(1).click(); await p.getByRole('button', { name: /^Add/ }).click(); await settle(p, 30) })
  add('transfer', 'filter typed', async (p) => { await p.locator(K + ' input[type=text],' + K + ' input:not([type])').first().click(); await p.keyboard.type('mi') })
  add('top', 'on its way up', async (p) => { await p.getByRole('button', { name: 'Back to top' }).click(); await settle(p, 60) }, { tall: true, y: 1500 })
  add('pdf', 'loading', async (p) => settle(p, 10), { quick: true })
  add('pdf', 'loading 80', async (p) => settle(p, 80), { quick: true })
  add('pdf', 'zooming', async (p) => { await p.locator(K).hover(); await p.keyboard.down('Control'); await p.mouse.wheel(0, -200); await p.keyboard.up('Control'); await settle(p, 40) }, { ready: 1500 })
  add('pdf', 'finding', async (p) => { await p.getByRole('button', { name: /Find/ }).click(); await settle(p, 200); await p.keyboard.type('har'); await settle(p, 120) }, { ready: 1500 })
  add('pdf', 'next', async (p) => { await p.getByRole('button', { name: /Next page/ }).click(); await settle(p, 40) }, { ready: 1500 })
  for (const ms of [20, 120, 600]) add('island', 'opening ' + ms, async (p) => { await p.getByRole('button', { name: /Pasta/ }).click(); await settle(p, ms) })
  add('island', 'closing', async (p) => { await p.getByRole('button', { name: /Pasta/ }).click(); await settle(p, 700); await p.keyboard.press('Escape'); await settle(p, 60) })
  add('confetti', 'in the air', async (p) => settle(p, 400), { quick: true })
  add('scatter', 'read, pointer down', async (p) => { const b = await p.locator('[data-k] [aria-roledescription], [data-k] .touch-pan-y').first().boundingBox(); await p.mouse.move(b.x + 200, b.y + 120); await p.mouse.down(); await p.mouse.move(b.x + 260, b.y + 130, { steps: 4 }) }, { up: true })
  add('theme', 'pressed', async (p) => { await p.getByText('Dark').click(); await settle(p, 40) })
  add('themec', 'pressed', async (p) => { await p.locator(K + ' button').click(); await settle(p, 40) })
  add('tabs', 'in the hand', async (p) => { const b = await p.getByRole('tab').first().boundingBox(); await p.mouse.move(b.x + 40, b.y + 10); await p.mouse.down(); await p.mouse.move(b.x + 200, b.y + 12, { steps: 8 }); await settle(p, 80) }, { up: true })
  add('tabs', 'asked to close', async (p) => { await p.getByRole('tab').first().focus(); await p.keyboard.press('Delete'); await settle(p, 50) }, { late: /items|"tab"/ })
  add('signin', 'under way', async (p) => { await p.getByRole('button', { name: /Google/ }).click(); await settle(p, 60) })
  add('signin', 'under way, fails', async (p) => { await p.getByRole('button', { name: /Google/ }).click(); await settle(p, 60) }, { s: { fail: true } })
  add('duration', 'in the hand', async (p) => { const b = await p.locator('[data-wheel]').nth(1).boundingBox(); await p.mouse.move(b.x + 20, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + 20, b.y + b.height / 2 - 60, { steps: 6 }) }, { up: true })
  add('duration', 'thrown', async (p) => { const b = await p.locator('[data-wheel]').nth(1).boundingBox(); await p.mouse.move(b.x + 20, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + 20, b.y + b.height / 2 - 60, { steps: 4 }); await p.mouse.up(); await settle(p, 30) })
  add('duration', 'intro', async (p) => settle(p, 100), { quick: true })
  add('thread', 'sending', async (p) => { await p.locator('textarea').first().click(); await p.keyboard.type('hello'); await p.getByRole('button', { name: 'Send' }).first().click(); await settle(p, 50) })
  add('thread', 'answer sending, fails', async (p) => { await p.getByRole('button', { name: /^Reply/ }).first().click(); await settle(p, 200); await p.keyboard.type('hello'); await p.keyboard.press('Control+Enter'); await settle(p, 50) }, { s: { fail: true } })
  for (const ms of [30, 150, 600]) add('thread', 'menu opening ' + ms, async (p) => { await p.getByRole('button', { name: /^More Ana/ }).first().click(); await settle(p, ms) })
  add('thread', 'loading more', async (p) => { await p.getByRole('button', { name: /More comments/ }).click(); await settle(p, 40) })
  add('mag', 'over', async (p) => { await p.locator(K).hover({ position: { x: 100, y: 80 } }); await settle(p, 60) })
  add('mag', 'put, keys', async (p) => { await p.locator(K + ' button').focus(); await p.keyboard.press('Enter'); await settle(p, 60); await p.keyboard.press('ArrowRight') })
  add('magrest', 'over', async (p) => { await p.locator(K).hover({ position: { x: 100, y: 80 } }); await settle(p, 60) })
  add('list', 'more on its way', async (p) => { await p.locator('[data-k] [data-slot=scroll-area-viewport]').evaluate((e) => (e.scrollTop = 1e6)); await settle(p, 100) })
  const p = await open('mid/Page', { nogl: !gl, quiet: true })
  let base = await p.evaluate(() => census())
  for (const { n, what, act, o } of C) for (const off of o.quick || ['pdf', 'island', 'confetti', 'scatter', 'thread', 'list'].includes(n) ? [false] : [false, true]) {
    p.errs.splice(0); await p.evaluate(() => { window.said = []; localStorage.clear() })
    await p.evaluate(([n, o]) => put({ names: [n], tall: true, s: o.s || {} }), [n, o]); if (!o.quick) await settle(p, o.ready || (n === 'duration' ? 3800 : 900)); if (o.y) { await p.evaluate((y) => scrollTo(0, y), o.y); await settle(p, 500) }
    try { await act(p) } catch (e) { console.log('ACT', n, what, e.message.slice(0, 300)) }
    const before = await p.evaluate(() => said.length)
    if (off) { await p.evaluate((s) => put({ s: { ...s, disabled: true } }), o.s || {}); await settle(p, 900); const said_ = await p.evaluate((b) => JSON.stringify(said.slice(b)), before); if (o.up) await p.mouse.up(); await settle(p, 600); const s2 = await p.evaluate((b) => JSON.stringify(said.slice(b)), before); console.log(`${n}, ${what}, DISABLED | said then ${said_}, after up ${s2}, active ${await p.evaluate(() => document.activeElement.tagName)}, lifted ${await p.locator('[data-lifted]').count()}`) }
    const mark = await p.evaluate(() => said.length)
    await p.evaluate(() => put({ names: [] })); await settle(p, 300); if (o.up) await p.mouse.up(); await settle(p, n === 'confetti' ? 4500 : 1700)
    const r = await p.evaluate(([m]) => ({ c: census(), late: JSON.stringify(said.slice(m)), act: document.activeElement.tagName + (document.activeElement.dataset.first ?? ''), y: scrollY }), [mark])
    const diff = []; for (const k of ['nodes', 'raf', 'to', 'iv', 'inert', 'body', 'html', 'overflow']) if (JSON.stringify(base[k]) !== JSON.stringify(r.c[k])) diff.push(`${k} ${base[k]}>${r.c[k]}`); for (const g of ['obs', 'lis']) for (const k of new Set([...Object.keys(base[g]), ...Object.keys(r.c[g])])) if (base[g][k] !== r.c[g][k]) diff.push(`${k} ${base[g][k]}>${r.c[g][k]}`)
    base = r.c; await p.mouse.move(400, 300); await p.evaluate(() => scrollTo(0, 0)); await settle(p, 80); await p.mouse.wheel(0, 300); await settle(p, 250); const y = await p.evaluate(() => scrollY); await p.evaluate(() => scrollTo(0, 0)); let pr = true; try { await p.locator('[data-press]').click({ timeout: 2000 }) } catch { pr = false }
    const cur = await p.evaluate(() => getComputedStyle(document.body).cursor + getComputedStyle(document.body).userSelect)
    console.log(`${n}, ${what}, ${off ? 'off, ' : ''}gone | diff ${diff.join(', ') || 'none'} | late ${r.late} | scrolls ${y > 100} presses ${pr} ${cur} act ${r.act} | errs ${p.errs.map((e) => e.slice(0, 200))}`)
  }
  await p.done()
}
