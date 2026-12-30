module.exports = async ({ open, ok }) => {
  for (const width of [360, 700, 1280]) {
    const p = await open('w/All', { nogl: true, width, wait: 2500 })
    const r = await p.evaluate(() => { const o = {}; for (const c of document.querySelectorAll('[data-cell]')) { const e = [...c.children].find((x) => x.tagName !== 'STYLE'), a = c.getBoundingClientRect(), b = e.getBoundingClientRect(); o[c.dataset.cell] = [Math.round(b.left - a.left), Math.round(a.right - b.right), Math.round(b.width)] } return o })
    console.log('##', width, 'page', await p.evaluate(() => document.documentElement.scrollWidth))
    const out = {}
    for (const [k, v] of Object.entries(r)) { const [g, c, n] = k.split('|'); if (n === 'div') continue; const d = r[`${g}|${c}|div`]; if (v[1] < Math.min(0, d[1]) - 1 || v[0] < Math.min(0, d[0]) - 1 || (n !== 'paper' && v[2] < 60) || (/mx-auto/.test(c) && !/lg:|md:/.test(c) && Math.abs(v[0] - v[1]) > 2)) (out[`${g} ${c} div ${d}`] ??= []).push(`${n} ${v}`) }
    for (const [k, v] of Object.entries(out)) console.log(k, '→', v.join(' ; ')); await p.done()
  }
}
