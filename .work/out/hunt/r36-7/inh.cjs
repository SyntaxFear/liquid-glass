process.env.DIR = __dirname; const lib = require('../../../tools/scenes.cjs')
const only = (process.env.ONLY || 'user,joy,code,codew,lead,lyr,org,mag,lock,calc,hot,tilt,json').split(',')
lib.run('main', ['parts', 'inh'], async ({ open, ok, settle }) => {
  for (const k of only) { const p = await open('inh/' + k, { nogl: true, width: 1500, height: 1000, dir: process.env.RTL ? 'rtl' : 'ltr' }); await settle(p, 400)
    const r = await p.evaluate(() => { const read = (m) => { const root = m.querySelector('[data-in]').firstElementChild, o = root.getBoundingClientRect(); return [...root.querySelectorAll('*')].map((e) => { const b = e.getBoundingClientRect(), s = getComputedStyle(e); return [e.tagName + '.' + (typeof e.className === 'string' ? e.className.slice(0, 40) : '') + ' «' + (e.childNodes[0]?.data ?? '').slice(0, 20) + '»', b.x - o.x, b.y - o.y, b.width, b.height, e.scrollWidth - e.clientWidth] }).concat([['ROOT', 0, 0, o.width, o.height, 0]]) }
      const mods = [...document.querySelectorAll('[data-mod]')], base = read(mods[0]); return mods.slice(1).map((m) => { const a = read(m), d = []; if (a.length !== base.length) d.push('COUNT ' + a.length + '/' + base.length); a.forEach((x, i) => { const y = base[i]; if (y && [1, 2, 3, 4].some((j) => Math.abs(x[j] - y[j]) > 1.5)) d.push(x[0] + ' ' + [1, 2, 3, 4].map((j) => Math.round(y[j]) + '>' + Math.round(x[j])).join(' ')) }); return [m.dataset.mod, d.length, d.slice(0, 2), d.at(-1)] }) })
    console.log('##', k); for (const [m, n, f, l] of r) if (n) console.log(m, n, '\n   ', f.join('\n    '), '\n    …', l)
    await p.screenshot({ path: `${__dirname}/i-${k}.png`, fullPage: true }); await p.done() }
})
