// every page, two widths, light or dark; errors, what runs out of the page, sideways scrolling
module.exports = async ({ open }) => {
  const S = process.env.S ? JSON.parse(process.env.S) : [['shop','list'],['shop','product'],['shop','checkout'],['stay','find'],['stay','home'],['stay','trips'],['club','feed'],['club','profile'],['club','settings']]
  for (const [d, pg] of S) for (const touch of [false, true]) { const theme = process.env.TH || 'light'
    const h = await open(d, { pg, touch, theme, gl: !!process.env.GL })
    const w = await h.p.evaluate(() => { const W = document.documentElement.clientWidth; const out = []; for (const e of document.querySelectorAll('#root *')) { const r = e.getBoundingClientRect(); if (r.width && r.right > W + 2 && e.checkVisibility({ opacityProperty: true }) && !e.closest('[data-glass-carousel],svg,[class*=overflow-x]')) out.push(e.tagName + '.' + String(e.className).slice(0, 60) + ' ' + Math.round(r.right)) } return { sw: document.documentElement.scrollWidth - W, out: out.slice(0, 4), h: document.documentElement.scrollHeight } })
    console.log(d, pg, touch ? 'phone' : 'desk', JSON.stringify(w), h.errs.join('\n   '))
    await h.p.screenshot({ path: `${__dirname}/a-${d}-${pg}-${touch ? 'p' : 'd'}-${theme}.png`, fullPage: !process.env.GL, timeout: 40000 }).catch((e) => console.log(e.message.split('\n')[0])); await h.close() } }
