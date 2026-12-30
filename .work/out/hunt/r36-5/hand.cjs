const HAND = { plain: {}, right: { css: '#w{text-align:right}' }, just: { css: '#w{text-align:justify}' }, ital: { css: '#w{font-style:italic}' }, under: { css: '#w{text-decoration:underline}' }, wide: { css: '#w{letter-spacing:.1em}' }, brk: { css: '#w{word-break:break-all}' }, loose: { css: '#w{line-height:2}' }, big: { css: '#w{font-size:1.875rem;line-height:1.2}' }, pre: { css: '#w{white-space:pre}' }, html18: { css: 'html{font-size:18px}' },
  sum: { css: '#w{text-align:right;font-style:italic;letter-spacing:.05em;line-height:2;font-size:22px;opacity:.95;transform:scale(.95);border-radius:24px;isolation:isolate}' },
  dark: { css: '' },
  cms: { css: '@layer base{p{margin:0 0 1em}ul,ol{list-style:disc;padding-left:1.5em;margin:1em 0}li{margin:.4em 0}a{color:#06c;text-decoration:underline}button{font-weight:700}img,svg{max-width:100%;height:auto}h2,h3,h4{margin:1em 0 .5em;line-height:1.3}table{margin:1em 0;border:1px solid #ccc}th,td{border:1px solid #ccc;padding:8px}dl{margin:1em 0}dt{font-weight:700}dd{margin:0 0 .5em 1.5em}label{font-weight:700;display:block;margin-bottom:.3em}input{border:1px solid #999;padding:6px}}' } }
const S = (process.env.ONLY || '').split(',').filter(Boolean), H = (process.env.H || Object.keys(HAND).filter((k) => k !== 'dark').join(',')).split(',')
const { execSync } = require('child_process')
module.exports = async ({ open, ok }) => {
  for (const s of S) {
    const p = await open('hand/' + s, { nogl: !process.env.GL, theme: process.env.THEME || 'light', quiet: true, width: +(process.env.WI || 760), wait: 500 })
    let base
    for (const h of H) {
      await p.evaluate((w) => { window.W = w; window.mount(false) }, HAND[h]); await p.waitForTimeout(120)
      await p.evaluate(() => window.mount(true)); await p.waitForTimeout(700)
      if (process.env.ACT) { const a = p.locator(process.env.ACT).first(); await a.click(); await p.waitForTimeout(800) }
      const m = await p.evaluate(() => { const top = document.querySelector('#w').getBoundingClientRect(); const out = []; for (const e of document.querySelectorAll('#w *')) { const r = e.getBoundingClientRect(); if (!r.width || ['STYLE', 'path', 'PATH'].includes(e.tagName) || e.closest('.sr-only')) continue; const c = getComputedStyle(e); const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()); out.push({ k: e.tagName + ':' + (own ? e.textContent.trim().slice(0, 24) : ''), x: r.x - top.x, y: r.y - top.y, w: r.width, h: r.height, cut: own && e.scrollWidth > e.clientWidth + 1 && c.display !== 'inline' && c.overflow !== 'visible' }) } return { out, page: document.documentElement.scrollWidth } })
      if (h === 'plain') base = m
      else { const d = m.out.length === base.out.length ? m.out.map((e, i) => { const b = base.out[i]; return { k: e.k, d: ['x', 'y', 'w', 'h'].map((q) => Math.round(e[q] - b[q])), cut: e.cut && !b.cut } }).filter((e) => e.cut || e.d.some((v) => Math.abs(v) > 1)) : 'other elements ' + m.out.length + ' / ' + base.out.length
        console.log(s, h, typeof d === 'string' ? d : d.length + '/' + m.out.length, 'page', m.page, typeof d === 'string' ? '' : d.filter((e) => e.k.split(':')[1] || e.cut).slice(0, +(process.env.N || 5)).map((e) => e.k + ' ' + e.d.join(',') + (e.cut ? ' CUT' : '')).join(' | ')) }
      if (process.env.PIC) await p.screenshot({ path: `${__dirname}/${s}-${h}${process.env.TAG || ''}.png` })
    }
    await p.done()
  }
}
