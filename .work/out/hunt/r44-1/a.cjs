const { slow, theme, idle, until, log } = require('./h.cjs')
const B = '[role=group][aria-label="Live activities"] button[data-glass-host]'
module.exports = async ({ open, ok, settle }) => {
  const O = process.env.ONLY ?? 'islfontick'
  const dlg = (p) => p.locator('[role=dialog]').count()
  const boxes = (p) => p.evaluate((q) => [...document.querySelectorAll(q)].map((e) => Math.round(e.getBoundingClientRect().width)).join(), B)
  if (O.includes('isl')) for (const mode of (process.env.M ?? 'now,frame,trans,defer,ms').split(',')) for (const rate of [+(process.env.R ?? 4)]) {
    const p = await open('a/Island', { nogl: mode !== 'now', width: 390, touch: mode === 'frame' }); await p.evaluate((m) => { window.mode = m }, mode); const t = `${mode} x${rate}: `
    await slow(p, rate); const was = await boxes(p), pill = p.locator(B).first(), drop = p.locator(B).nth(1)
    await pill.click(); ok(t + 'opens', await until(p, () => document.querySelectorAll('[role=dialog]').length === 1)); await settle(p, 900)
    ok(t + 'focus in', await p.evaluate(() => !!document.activeElement.closest('[role=dialog]')), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 80)))
    await p.getByRole('button', { name: 'More' }).click(); await p.getByRole('button', { name: 'More' }).click(); await settle(p, 200); ok(t + 'counts', /18 minutes/.test(await p.locator('[role=dialog]').innerText()))
    await p.keyboard.press('Escape'); await settle(p, 70); await pill.click({ force: true }); await settle(p, 1500); console.log(t, 'escape, press', await dlg(p), await log(p))
    if (await dlg(p)) { await p.keyboard.press('Escape'); await settle(p, 1200) } ok(t + 'shut', !(await dlg(p)))
    for (let i = 0; i < 6; i++) { await p.mouse.click(...(await (i % 2 ? drop : pill).evaluate((e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }))); await settle(p, 90) }
    await settle(p, 1500); const l = await log(p); const n = await dlg(p); console.log(t, 'six', n, l); ok(t + 'as told', n === (l && !l.trim().endsWith('null]') ? 1 : 0))
    if (n) { await p.keyboard.press('Escape'); await settle(p, 1200) }
    await pill.click(); await settle(p, 120); await theme(p, 'dark'); await p.setViewportSize({ width: 700, height: 760 }); await settle(p, 100); await p.evaluate(() => window.setOn(['song'])); const T0 = Date.now(); await until(p, () => !document.querySelector('[role=dialog]') && document.querySelectorAll('[role=group][aria-label="Live activities"] button[data-glass-host]').length === 1); console.log('took', Date.now() - T0)
    ok(t + 'ended while opening: shut, the song is the pill', !(await dlg(p)) && (await p.locator(B).count()) === 1, `${await dlg(p)} ${await boxes(p)}`)
    await p.evaluate(() => window.setOn(['timer', 'song'])); await settle(p, 60); await p.evaluate(() => window.setOn([])); await settle(p, 60); await p.evaluate(() => window.setOn(['timer', 'song'])); await settle(p, 1500); await p.setViewportSize({ width: 390, height: 760 }); await settle(p, 500); console.log(was, await boxes(p))
    ok(t + 'still', (await idle(p)) < 3, (await settle(p, 1500), await idle(p)))
    if (mode === 'now') await p.screenshot({ path: `${__dirname}/i-${rate}.png`, clip: { x: 0, y: 0, width: 390, height: 120 } })
    await pill.click(); await settle(p, 100); await p.evaluate(() => window.mount(false)); await settle(p, 500); ok(t + 'gone whole', !(await dlg(p)) && !(await p.evaluate(() => document.body.style.overflow)) && !p.errs.length, JSON.stringify([await dlg(p), await p.evaluate(() => document.body.getAttribute('style') + document.body.innerHTML.slice(0, 600)), p.errs])); await p.evaluate(() => window.mount(true)); await settle(p, 900); ok(t + 'back', (await p.locator(B).count()) === 2)
    await p.done()
  }
  if (O.includes('lazy')) { const p = await open('a/IslandLazy', { wait: 1800 }); await p.locator(B).first().click(); await settle(p, 1000); await p.screenshot({ path: `${__dirname}/lazy.png`, clip: { x: 200, y: 0, width: 600, height: 350 } }); ok('lazy', (await dlg(p)) === 1); await p.done()
    const r = await open('a/Island', { reduced: true }); await r.locator(B).first().click(); await settle(r, 60); await r.keyboard.press('Escape'); await settle(r, 60); await r.locator(B).nth(1).click(); await settle(r, 700); ok('reduced', (await dlg(r)) === 1); await r.done() }
  if (O.includes('font')) for (const mode of (process.env.M ?? 'now,frame,trans,defer,ms').split(',')) {
    const p = await open('a/Font', { nogl: process.env.GL !== '1', width: 420, height: 700, touch: mode === 'frame' }), t = `font ${mode}: `; await p.evaluate((m) => { window.mode = m }, mode); await slow(p, +(process.env.R ?? 4)); console.log(await log(p))
    const f = p.getByRole('combobox', { name: 'Font' }); await f.click(); await p.keyboard.press('Control+A'); await p.keyboard.type('playfair', { delay: 45 }); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 30); await p.getByText('Send').click(); await settle(p, 900)
    const l = await log(p); ok(t + 'chosen and sent', (await f.inputValue()) === 'Playfair Display' && l.endsWith('["sent","Playfair Display"]') === (mode !== 'ms') , `${await f.inputValue()} ${l}`)
    await f.click(); await settle(p, 150); await p.keyboard.press('Escape'); await settle(p, 60); await p.keyboard.press('ArrowDown'); await settle(p, 1200); console.log(t, 'open', await p.getByRole('listbox').count(), await log(p)); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 1000); console.log(t, await f.inputValue(), await log(p), await f.evaluate((e) => getComputedStyle(e).fontFamily.slice(0, 40)))
    await f.click(); await settle(p, 900); await theme(p, 'dark'); await p.evaluate(() => window.setFonts([])); await settle(p, 200); await p.evaluate(() => window.setFonts(window.FONTS)); await settle(p, 900); await p.screenshot({ path: `${__dirname}/f-${mode}.png` }); ok(t + 'the text is whole', !!(await f.inputValue()), await f.inputValue()); await p.keyboard.press('Escape'); await settle(p, 900); ok(t + 'still', (await idle(p)) < 3 && !(await p.getByRole('listbox').count())); await p.done()
  }
  if (O.includes('font')) { const p = await open('a/FontLater', { nogl: true, wait: 300 }); const f = p.getByRole('combobox'); console.log('later', await f.inputValue()); await f.click(); await settle(p, 1300); console.log(await p.getByRole('option').count(), await f.inputValue()); await settle(p, 1200); console.log(await p.getByRole('option').count(), await f.inputValue()); await p.keyboard.press('Escape'); await settle(p, 600); ok('fonts that come later: the chosen one has its name', (await f.inputValue()) === 'Rubik', await f.inputValue() + await log(p)); await p.done() }
  if (O.includes('tick')) {
    const p = await open('a/Ticket', { width: 390 }); await slow(p, 4); const S = () => p.evaluate(() => document.querySelector('article,[role=article]').innerText.replace(/\s+/g, ' ') + ' | ' + [...document.querySelectorAll('[role=status]')].map((e) => e.textContent))
    for (const s of ['used', 'valid', 'expired', 'valid', 'used']) { await p.evaluate((s) => window.set({ status: s }), s); await settle(p, 80) } await settle(p, 500); console.log(await S()); await settle(p, 2300); console.log(await S()); await p.evaluate(() => window.set({ status: 'valid', code: undefined, number: undefined })); await settle(p, 200); console.log(await S()); await p.evaluate(() => window.set({ code: 'x/2', number: 'A-2' })); await settle(p, 900); console.log(await S()); ok('still', (await idle(p)) < 3); await p.done()
    for (const th of ['light', 'dark']) { const q = await open('a/TicketDemo', { width: th === 'dark' ? 390 : 900, height: 1300, theme: th, wait: 2500 }); await q.screenshot({ path: `${__dirname}/tick-${th}.png` }); ok('no wider', await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await q.done() }
  }
}
