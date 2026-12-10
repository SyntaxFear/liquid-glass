const { page } = require('../r6-1/util.cjs')
module.exports = async ({ browser, url }) => { for (const delay of [60]) for (const strict of [1, 0]) { const p = await page(browser, url, 'trans-phone', { strict })
  const f = p.locator('[data-stage] input:not([type=hidden]):visible').first(); await f.click()
  await f.evaluate((i) => { window.film = []; let last; const t = () => { const n = JSON.stringify([i.isConnected, i.value, window.v]); if (n !== last) window.film.push(Math.round(performance.now()) + ' ' + n); last = n; requestAnimationFrame(t) }; t() })
  await p.keyboard.type('+995555123456', { delay }); await p.waitForTimeout(+process.env.W||2500); console.log('##', delay, strict, (await p.evaluate(() => window.film)).slice(-5).join(' | ')); console.log(await p.evaluate(()=>[document.querySelector("[data-hits]")?.textContent.slice(0,20),document.querySelector("[data-pending]")?.dataset.pending].join(" pending ")));await p.context().close() } }
