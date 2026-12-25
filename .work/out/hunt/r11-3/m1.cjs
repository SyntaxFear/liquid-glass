// B=card,panel… T=light,dark S=sm|l GL=1: pictures of every component in that box, and which are cut or of another size than on the page
const fs = require('fs')
const W = { }
module.exports = async ({ open, browser }) => {
  const src = fs.readFileSync(__dirname + '/things.tsx', 'utf8'); const kinds = {}
  const p0 = await open('Check', { nogl: true, wait: 100 }); const all = await p0.evaluate(() => window.__things); await p0.context().close()
  const want = (process.env.S || 'sm').split('')
  const names = process.env.ONLY ? process.env.ONLY.split('.') : all.filter(([, k]) => want.includes(k)).map(([n]) => n)
  for (const b of process.env.B.split(',')) for (const theme of (process.env.T || 'light').split(',')) {
    const w = +process.env.W || (want.includes('l') ? 640 : 420), cols = +process.env.C || (want.includes('l') ? 2 : 3)
    const p = await open('Box', { nogl: !process.env.GL, theme, width: w * cols + 22 * (cols - 1) + 40, height: +process.env.H || 900, at: encodeURIComponent(`${b}|${names.join('.')}|${w}|${cols}`), wait: process.env.GL ? +process.env.WAIT || 9000 : 2500 })
    const file = `${process.env.OUT || 'g'}-${b}-${theme}${process.env.S || 'sm'}`
    await p.screenshot({ path: file + '.png', fullPage: true, timeout: 90000 })
    const out = await p.evaluate(() => [...document.querySelectorAll('[data-of]')].map((s) => {
      const c = s.querySelector('[data-cell]'), n = s.dataset.of, R = (e) => e.getBoundingClientRect(); if (!c) return n + ' GONE'
      const els = [...c.querySelectorAll('*')].filter((e) => { const r = R(e); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[aria-hidden=true]') && !e.closest('.sr-only') && !e.closest('svg') })
      const say = []; const sec = R(s)
      const mine = new Set(els); let worst = 0, who
      for (const e of els) { const r = R(e); let l = r.left, t = r.top, ri = r.right, bo = r.bottom
        for (let a = e.parentElement; a && a !== s.parentElement; a = a.parentElement) { const cs = getComputedStyle(a); if (c.contains(a) && a !== c) { if (/hidden|clip|auto|scroll/.test(cs.overflowX + cs.overflowY)) { break } continue }
          if (/hidden|clip|auto|scroll/.test(cs.overflowX)) { const q = R(a); const d = Math.max(q.left - l, ri - q.right); if (d > worst) worst = d, who = 'x ' + e.tagName + '.' + String(e.className).slice(0, 30) + ' by ' + String(a.className).slice(0, 40) }
          if (/hidden|clip/.test(cs.overflowY)) { const q = R(a); const d = Math.max(q.top - t, bo - q.bottom); if (d > worst) worst = d, who = 'y ' + e.tagName + ' by ' + String(a.className).slice(0, 40) } }
        const d = Math.max(ri - sec.right, sec.left - l); if (d > worst) worst = d, who = 'out ' + e.tagName + '.' + String(e.className).slice(0, 40) }
      const f = els[0] && R(els[0]); return `${n}\t${f ? Math.round(f.width) + 'x' + Math.round(f.height) : '-'}\t${worst > 2 ? 'CUT ' + Math.round(worst) + ' ' + who : ''}` }))
    fs.writeFileSync(file + '.txt', out.join('\n')); console.log('==', file, p.errs.length, 'errs\n' + out.filter((x) => /CUT|GONE/.test(x)).join('\n'))
    await p.context().close()
  }
}
