const { page } = require('./util.cjs')
const path = require('path')
module.exports = async ({ browser, url }) => {
  for (const gl of [1]) for (const d of ['plain']) {
    const p = await page(browser, url, d, { gl }); p.setDefaultTimeout(60000); await p.waitForTimeout(3000)
    await p.locator('[data-glass-item-more]').nth(1).click(); await p.waitForTimeout(gl ? 3000 : 700)
    if (d === 'plain') await p.screenshot({ path: path.join(__dirname, `menu-${process.argv[2]}-${gl}-open.png`) })
    await p.evaluate(() => { window.film = []; const t0 = performance.now(); let last = ''; const f = () => { const m = document.querySelector('[role=menu]'); let s = 'none'; if (m) { const r = m.getBoundingClientRect(), c = getComputedStyle(m); s = [c.display, c.position, c.visibility, 'op' + (+c.opacity).toFixed(2), Math.round(r.x) + ',' + Math.round(r.y) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height), 'pop' + m.matches(':popover-open'), m.hasAttribute('data-ending-style') ? 'ending' : '', m.closest('[data-folded]') ? 'IN GHOST' : m.parentElement?.tagName, m.isConnected].join(' ') } if (s !== last) window.film.push(Math.round(performance.now() - t0) + 'ms ' + s); last = s; if (performance.now() - t0 < 6000) requestAnimationFrame(f) }; document.addEventListener('click', () => { window.film.push('CLICK rows ' + document.querySelectorAll('[data-glass-item-row]').length); f() }, { once: true, capture: true }) })
    const m = p.locator('[role=menuitem]').filter({ hasText: 'Delete' }); await m.hover(); await p.waitForTimeout(300)
    const shot = p.waitForTimeout(60)
    await p.mouse.down(); await p.mouse.up(); await shot
    if (d === 'plain') await p.screenshot({ path: path.join(__dirname, `menu-${process.argv[2]}-${gl}-after.png`) }).catch(() => {})
    await p.waitForTimeout(6500); console.log('rows', await p.evaluate(() => document.querySelectorAll('[data-glass-item-row]').length)); console.log('##', d, 'gl' + gl, '\n  ' + (await p.evaluate(() => window.film)).join('\n  '), p.errs); await p.context().close()
  }
}
