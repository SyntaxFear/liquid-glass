const lib = require('../../../tools/scenes.cjs'); process.env.DIR = __dirname
const keys = (process.env.K || 'font short user quick vlist follow followsoft thread story header stick share result stack sankey').split(' ')
lib.run('main', ['lay'], async ({ open, ok, settle }) => { for (const k of keys) for (const width of [390, 1000]) {
  const p = await open('lay/L_' + k, { nogl: true, width, height: 900, wait: 700 }); await p.locator('[data-show]').click(); await settle(p, 500)
  const r = await p.evaluate(() => { const out = []; for (const s of document.querySelectorAll('[data-lay]')) { const n = s.dataset.lay, W = innerWidth; let far = null, m = 0
    const clipped = (e) => { for (let a = e.parentElement; a && a !== s; a = a.parentElement) { const c = getComputedStyle(a); if (c.overflowX !== 'visible' || c.clipPath !== 'none') return true } return false }
    for (const e of s.querySelectorAll('*')) { const c = getComputedStyle(e), b = e.getBoundingClientRect(); if (!b.width || !b.height || c.visibility === 'hidden' || e.closest('.sr-only,canvas,[popover],dialog') || c.position === 'fixed') continue; if (b.right > W - 15 && b.right > m && !clipped(e)) { m = b.right; far = e.tagName + '.' + (e.dataset.slot || String(e.className?.baseVal ?? e.className).slice(0, 40)) + ' ' + Math.round(b.right) } }
    const box = n === 'hidden' ? s.querySelector('div > div') : s.firstElementChild, t = s.querySelector('[data-text]'); const kids = box ? (['plain', 'sticky', 'textc', 'hidden'].includes(n) && n !== 'plain' ? [...box.children] : n === 'plain' ? [...s.children] : n === 'cell' ? [...s.querySelectorAll('td:last-child > *')] : [...box.children].filter((e) => !e.dataset.text && e.tagName !== 'P')) : []
    const z = kids.filter((e) => getComputedStyle(e).position !== 'fixed').map((e) => { const b = e.getBoundingClientRect(); return Math.round(b.width) + 'x' + Math.round(b.height) + '@' + Math.round(b.left) }).join(' ')
    out.push(`${n}: ${z}${t ? ' text ' + Math.round(t.getBoundingClientRect().width) : ''}${far ? '  OUT ' + far : ''}`) }
    return [out.join('\n'), document.documentElement.scrollWidth] })
  console.log(`== ${k} ${width} scrollWidth ${r[1]}\n${r[0]}`); if (process.env.PIC) await p.screenshot({ path: `${__dirname}/l-${k}-${width}.png`, fullPage: true }); await p.done() } })
