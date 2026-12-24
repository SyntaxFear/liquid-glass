// geometry and look of everything at rest: T=<tree> W=<width> node try.cjs <tree> geo.cjs
const fs = require('fs'), T = process.argv[2], W = +(process.env.W || 900)
const [I, N] = (process.env.PART || '0/1').split('/').map(Number), all = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4)).filter((x, i) => (process.env.IDS ? process.env.IDS.split(',').includes(x) : Math.floor(i / 8) % N === I))
module.exports = async ({ open }) => {
  const groups = []; for (let i = 0; i < all.length; i += 8) groups.push(all.slice(i, i + 8)); const out = {}
  await Promise.all([0, 1, 2].map(async () => { for (let g; (g = groups.shift()); ) { const p = await open(g.join(), { nogl: true, reduced: true, width: W }); await p.waitForTimeout(700)
    Object.assign(out, await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-stage]')].map((s) => { const o = s.getBoundingClientRect(); return [s.dataset.stage, [...s.querySelectorAll('*')].filter((e) => !e.closest('svg') || e.tagName === 'svg').map((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return [e.tagName, (e.innerText || e.getAttribute('aria-label') || '').slice(0, 20), Math.round(r.x - o.x), Math.round(r.y - o.y), Math.round(r.width), Math.round(r.height), c.padding, c.outlineStyle, c.opacity].join('|') })] })))); await p.context().close() } }))
  fs.writeFileSync(`${__dirname}/geo-${T}-${W}-${I}.json`, JSON.stringify(out)); console.log(Object.keys(out).length, 'demos')
}
