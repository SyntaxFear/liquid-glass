const D = __dirname + '/', T = process.argv[2], S = T === 'main' ? 'before' : 'after'
module.exports = async ({ open }) => {
  const step = async (n, f) => { try { await f() } catch (e) { console.log('!!', n, e.message.slice(0, 300)) } }
  await step('8.3', async () => { const p = await open('glass-accordion-tiles', { theme: 'dark', width: 640, height: 480 }); 
    console.log('text at', await p.evaluate(() => [...document.querySelectorAll('[data-glass-accordion-item] h3>button')].map((b) => { const r = document.createRange(); r.selectNodeContents(b); const q = r.getBoundingClientRect(); return [q.left, q.top, b.querySelector('svg').getBoundingClientRect().right].join() }).join(' | ')))
    await p.screenshot({ path: `${D}rest-tiles-${S}.png` }); await p.keyboard.press('Tab'); await p.waitForTimeout(600); await p.screenshot({ path: `${D}8.3-${S}.png` }); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(1200); await p.screenshot({ path: `${D}8.3b-${S}.png` }); await p.context().close() })
  await step('8.5', async () => { for (const theme of ['dark', 'light']) { const p = await open('glass-action-button-basic', { theme, dir: 'rtl', width: 560, height: 380 }); await p.screenshot({ path: `${D}8.5-${theme}-${S}.png` }); if (theme === 'dark') { await p.locator('[data-stage] button').first().click(); await p.waitForTimeout(700); await p.screenshot({ path: `${D}8.5b-${S}.png` }); await p.waitForTimeout(3000); await p.screenshot({ path: `${D}8.5c-${S}.png` }) } await p.context().close() } })
  await step('8.7', async () => { const p = await open('rtl', { theme: 'dark', dir: 'rtl', nogl: true, width: 620, height: 380 }); await p.screenshot({ path: `${D}8.7-${S}.png` }); await p.context().close() })
  await step('closing', async () => {
    const p = await open('closing', { theme: 'dark', nogl: true, width: 640, height: 480 })
    for (const k of ['banner', 'dialog', 'sheet', 'popover', 'confirm']) {
      await p.evaluate((k) => document.getElementById(k).click(), k); await p.waitForTimeout(900)
      const says = await p.evaluate((k) => new Promise((done) => { const words = () => { const el = [...document.querySelectorAll('[data-glass-banner],[role=dialog],[data-glass-popup]')].find((e) => e.offsetHeight > 0 && getComputedStyle(e).visibility !== 'hidden'); return el ? el.textContent.includes('nine photos') + ':' + Math.round(el.offsetHeight) : 'gone' }; const out = [words()]; document.getElementById(k).click(); const t = performance.now(); const f = () => { const w = words(); if (w !== out.at(-1)) out.push(Math.round(performance.now() - t) + 'ms ' + w); performance.now() - t < 1500 ? requestAnimationFrame(f) : done(out) }; requestAnimationFrame(f) }), k)
      console.log(k, says.slice(0, 5).join(' > '), '…', says.at(-1)); await p.waitForTimeout(200)
    }
    await p.context().close()
  })
}
