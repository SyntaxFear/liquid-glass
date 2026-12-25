const D = (p, sel) => p.locator(sel).first()
module.exports = async ({ open, ok }) => {
  const want = (process.env.ONLY || '').split(',').filter(Boolean), on = (n) => !want.length || want.includes(n)
  const theme = process.env.THEME || 'light', shot = (p, n) => p.screenshot({ path: `${__dirname}/${n}-${theme}.png` })
  const go = async (n, demo, fn, o = {}) => { if (!on(n)) return; const p = await open(demo, { theme, ...o }); try { await fn(p) } catch (e) { ok(n, false, e.message.slice(0, 200)) } await p.context().close() }
  const nogl = !process.env.GL
  await go('code', 'glass-code-block-fold', async (p) => {
    const b = p.locator('button[aria-expanded]').first(); console.log(await b.innerText(), (await b.boundingBox()).width)
    await b.click(); await p.waitForTimeout(80); await shot(p, 'code-mid'); await p.waitForTimeout(700); await shot(p, 'code'); console.log(await b.ariaSnapshot(), (await b.boundingBox()).width)
  }, { nogl })
  await go('cal', 'glass-calendar-basic', async (p) => {
    const t = p.locator('button[aria-expanded]').first(), next = p.locator('[aria-label="Next month"],[aria-label^=Next]').first()
    console.log(await t.ariaSnapshot()); await next.click(); await p.waitForTimeout(70); await shot(p, 'cal-mid'); await p.waitForTimeout(700); console.log(await t.ariaSnapshot()); await t.click(); await p.waitForTimeout(700); console.log(await t.ariaSnapshot()); await shot(p, 'cal')
  }, { nogl })
  await go('event', 'glass-event-calendar-basic', async (p) => {
    const h = p.locator('h2').first(); await p.evaluate(() => { const h = document.querySelector('h2'); window.heard = []; new MutationObserver(() => window.heard.push(h.innerText)).observe(h, { childList: true, subtree: true, characterData: true }) })
    const box = () => h.evaluate((e) => [e.offsetHeight, e.scrollWidth, document.scrollingElement.scrollWidth])
    console.log(await h.ariaSnapshot(), await box()); for (let i = 0; i < 5; i++) { await p.getByRole('button', { name: /^Previous/ }).first().click(); await p.waitForTimeout(250) } await p.waitForTimeout(600); console.log(await h.ariaSnapshot(), await box(), await p.evaluate(() => window.heard)); await shot(p, 'event')
    await h.selectText(); console.log('copied', JSON.stringify(await p.evaluate(() => getSelection().toString())))
  }, { nogl, width: 1000, height: 900 })
  await go('audio', 'glass-audio-player-basic', async (p) => {
    const b = p.locator('button', { hasText: '×' }).first(), w = []; for (let i = 0; i < 5; i++) { w.push([await b.innerText(), await b.evaluate((e) => e.offsetWidth)]); await b.click(); await p.waitForTimeout(450) } console.log(JSON.stringify(w)); ok('one width', new Set(w.map((x) => x[1])).size === 1); await shot(p, 'audio')
  }, { nogl })
  await go('item', 'glass-item-basic', async (p) => {
    const rows = p.locator('[data-glass-item-press]'); await shot(p, 'item'); await rows.last().click(); await p.waitForTimeout(100); await shot(p, 'item-mid'); await p.waitForTimeout(700); await shot(p, 'item-end')
  }, { nogl })
  await go('table', 'glass-data-table-long', async (p) => {
    const f = await p.evaluate(async () => { const n = [...document.querySelectorAll('nav a, nav button')].find((e) => e.textContent.trim().endsWith('2') || /next/i.test(e.getAttribute('aria-label') || '')); if (!n) return 'no pages'; const b = [...document.querySelectorAll('tbody')].pop(); const out = []; n.click(); for (let i = 0; i < 14; i++) { await new Promise(requestAnimationFrame); out.push(b.rows[0].innerText.slice(0, 12).replace(/\s+/g, ' ') + '/' + (+getComputedStyle(b).opacity).toFixed(2)) } return out }); console.log(f)
  }, { nogl })
  await go('table2', 'glass-data-table-basic', async (p) => { console.log(await p.evaluate(async () => { const n = [...document.querySelectorAll('nav a, nav button')].find((e) => /next/i.test(e.getAttribute('aria-label') || '')); if (!n) return 'no pages'; const b = [...document.querySelectorAll('tbody')].pop(); const out = []; n.click(); for (let i = 0; i < 12; i++) { await new Promise(requestAnimationFrame); out.push((+getComputedStyle(b).opacity).toFixed(2)) } return out })) }, { nogl })
  await go('sign', 'glass-signature-pad-basic', async (p) => {
    const b = p.getByRole('button', { name: /type/i }).first(); console.log(await b.ariaSnapshot()); console.log(await b.evaluate(async (b) => { b.click(); const out = []; for (let i = 0; i < 12; i++) { await new Promise(requestAnimationFrame); const f = document.querySelector('input[autocomplete=name]'); out.push(f && (+getComputedStyle(f).opacity).toFixed(2)) } return out }))
    await p.waitForTimeout(500); await shot(p, 'sign')
  }, { nogl })
  await go('crop', 'glass-image-cropper-aspects', async (p) => { console.log(await p.evaluate(async () => { const pick = [...document.querySelectorAll('button,[role=radio],[role=tab]')].filter((e) => /free|1:1|square/i.test(e.textContent)); const out = []; for (const e of pick.slice(0, 2).concat(pick[0])) { e.click(); for (let i = 0; i < 10; i++) { await new Promise(requestAnimationFrame); const g = document.querySelector('[role=slider][aria-label=Top], [role=slider][aria-label^=Top]'); out.push(g ? (+getComputedStyle(g).opacity).toFixed(2) : '-') } out.push('|'); await new Promise((r) => setTimeout(r, 300)) } return out.join(' ') })) }, { nogl })
  await go('tour', 'glass-tour-basic', async (p) => { await p.locator('[data-stage] button').first().click(); await p.waitForTimeout(900); for (let i = 0; i < 6; i++) { const n = p.locator('[data-glass-tour-next]'); if (!(await n.count())) break; console.log(await n.ariaSnapshot(), await n.evaluate((e) => e.offsetWidth)); if (i === 2) await shot(p, 'tour'); if (/Done|Finish|Got/i.test(await n.innerText())) break; await n.click(); await p.waitForTimeout(900) } }, { nogl })
  await go('video', 'glass-video-player-basic', async (p) => { await p.mouse.move(450, 300); await p.keyboard.press('Tab'); const m = p.getByRole('button', { name: /^(Mute|Unmute)/ }).first(); await m.click(); await p.waitForTimeout(60); await shot(p, 'video-mid'); await p.waitForTimeout(500); await shot(p, 'video') }, { nogl })
  await go('banner', 'glass-banner-messages', async (p) => { const b = p.getByRole('button', { name: /pause|play/i }).first(); await b.click(); await p.waitForTimeout(500); console.log(await b.ariaSnapshot(), await b.evaluate((e) => e.querySelectorAll('[data-glass-in]').length)) }, { nogl })
}
