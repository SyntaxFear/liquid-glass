const { page } = require('../r6-1/util.cjs')
module.exports = async ({ browser, url }) => { for (const k of ['phone', 'prompt', 'rich']) for (const d of ['late100', 'late400', 'late800', 'act', 'nav']) { if (process.env.ONLY && !(d+'-'+k).startsWith(process.env.ONLY)) continue
  const p = await page(browser, url, d + '-' + k, { strict: +(process.env.STRICT ?? 1) })
  const f = p.locator('[data-stage] input:not([type=hidden]):visible,[data-stage] textarea:visible,[data-stage] [contenteditable]:visible').first()
  const read = () => f.evaluate((i) => [i.value ?? i.textContent, window.v]); await f.click()
  await p.evaluate((s) => { const i = document.querySelector('[data-stage] input:not([type=hidden]),[data-stage] textarea,[data-stage] [contenteditable]'); window.film = []; let last; const t = () => { const n = JSON.stringify([i.value ?? i.textContent, window.v]); if (n !== last) window.film.push(Math.round(performance.now()) + ' ' + n); last = n; requestAnimationFrame(t) }; t() })
  await p.keyboard.type(k === 'phone' ? '+995555123456' : 'hello world', { delay: 60 }); const a = await read(); await p.waitForTimeout(2500); console.log('##', d + '-' + k, JSON.stringify([a, await read()]), p.errs.join(' ')); if (process.env.V) console.log((await p.evaluate(() => window.film)).join('\n')); await p.context().close() } }
