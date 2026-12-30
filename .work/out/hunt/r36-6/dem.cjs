const C = { track: 'tracking-widest', wide: 'tracking-wide', caps: 'uppercase', plain: '', right: 'text-right', deco: 'italic underline tracking-widest', hero: 'text-3xl leading-loose', center: 'text-center font-bold', pre: 'whitespace-pre break-all', nowrap: 'whitespace-nowrap text-justify', turned: 'rotate-1 scale-95 overflow-hidden rounded-3xl', cms: 'cms', off: 'select-none cursor-pointer opacity-80' }
const cp = require('child_process'), fs = require('fs')
module.exports = async ({ open, settle }) => {
  for (const d of process.env.ONLY.split(',')) {
    const W = +(process.env.W || 700), H = +(process.env.H || 520), f = []
    const p = await open('dem/' + d, { nogl: !process.env.GL, width: W, height: H, theme: process.env.THEME || 'light', dir: process.env.DIRX || 'ltr', quiet: true })
    let base
    for (const k of (process.env.C || Object.keys(C).join()).split(',')) {
      await p.evaluate((c) => window.cls(c), C[k]); await settle(p, 500)
      if (k === 'plain' && process.env.PRE) await p.evaluate(process.env.PRE)
      const m = await p.evaluate(() => [...document.querySelectorAll('#w *')].filter((e) => !e.closest('svg') || e.tagName === 'svg').map((e) => { const r = e.getBoundingClientRect(); return [e.tagName + '.' + String(e.className?.baseVal ?? e.className).slice(0, 60) + '|' + [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('').slice(0, 20), r.x, r.y, r.width, r.height].map((v) => (typeof v === 'number' ? Math.round(v) : v)) }))
      if (k === 'plain') base = m; else if (m.length !== base.length) console.log(d, k, 'count', base.length, m.length)
      if (process.env.V && k !== 'plain') { let n = 0; m.forEach((r, i) => { const b = base[i]; if (b && n < +process.env.V && r[0].split('|')[1] && [1, 2, 3, 4].some((j) => Math.abs(r[j] - b[j]) > 2)) { n++; console.log(k, r[0], b.slice(1).join(), '>', r.slice(1).join()) } }) }
      const s = `${__dirname}/_${d}-${k}.png`; await p.screenshot({ path: s }); f.push(s)
    }
    cp.execFileSync('python3', [__dirname + '/sheet.py', `${__dirname}/${d}.png`, ...f], { env: { ...process.env, N: process.env.N || '4' } }); f.forEach((x) => fs.unlinkSync(x)); await p.done()
  }
}
