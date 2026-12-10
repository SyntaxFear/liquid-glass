// every hero, every kind of control: long press; double tap; press, drag off it and let go: what is left behind
const fs = require('fs'), src = fs.readFileSync(__dirname + '/slant.cjs', 'utf8')
const all = eval(/const all = (.*)/.exec(src)[1]), CONTROLS = eval(/const CONTROLS = (.*)/.exec(src)[1])
module.exports = async ({ open, wait }) => {
  const [part, parts] = (process.env.PART || '0/1').split('/').map(Number), re = new RegExp(process.env.ONLY || '.'), jobs = all.filter((d) => re.test(d)).filter((_, i) => i % parts === part), W = +(process.env.W || 360)
  const st = () => { const m = new Map(); for (const e of document.querySelectorAll('body *')) { const s = ['aria-checked', 'aria-selected', 'aria-pressed', 'aria-expanded', 'data-open', 'data-held', 'data-dragging', 'data-moving', 'aria-valuetext'].filter((n) => e.hasAttribute(n)).map((n) => n + '=' + e.getAttribute(n)).join(); const v = typeof e.value === 'string' && e.tagName === 'INPUT' ? 'v=' + e.value + (e.checked ? 'C' : '') : ''; if (s || v) m.set(e, s + v) } return m }
  const one = async (id, i, how) => {
    const h = await open(id, { touch: true, width: W, height: W === 360 ? 640 : 844 })
    try {
      const at = await h.p.evaluate(([q, i, W, f]) => { window.st = eval(f); const seen = new Set(); let n = 0; for (const e of document.querySelector('[data-stage]').querySelectorAll(q)) { const b = e.getBoundingClientRect(), k = [e.getAttribute('role'), e.tagName, e.type, String(e.className).slice(0, 60)].join(); if (!e.checkVisibility() || b.width < 8 || b.height < 8 || seen.has(k)) continue; seen.add(k); if (n++ !== i) continue; scrollTo(0, scrollY + b.top - 280); const c = e.getBoundingClientRect(), x = c.left + c.width / 2, y = c.top + Math.min(c.height, 200) / 2, t = document.elementFromPoint(x, y); window.was = st(); return { x, y, own: x > 0 && x < W && !!t && (e.contains(t) || t.contains(e)), name: `${e.getAttribute('role') ?? e.tagName} "${(e.getAttribute('aria-label') ?? e.textContent.trim()).slice(0, 18)}"` } } return null }, [CONTROLS, i, W, '(' + st + ')'])
      if (!at) return null; if (!at.own) return ''
      await h.T('touchStart', [at])
      if (how === 'long') { await wait(900); await h.T('touchEnd', []) }
      if (how === 'double') { await wait(40); await h.T('touchEnd', []); await wait(110); await h.T('touchStart', [at]); await wait(40); await h.T('touchEnd', []) }
      if (how === 'off') { for (let s = 1; s <= 10; s++) { await h.T('touchMove', [{ x: at.x + (at.x > W / 2 ? -1 : 1) * s * 15, y: at.y + s * 6 }]); await wait(14) } await h.T('touchEnd', []) }
      await wait(1100)
      const r = await h.p.evaluate(() => { const now = st(), d = []; for (const [e, s] of now) if (was.get(e) !== s && d.length < 2) d.push(`${e.getAttribute('role') ?? e.tagName} "${(e.getAttribute('aria-label') ?? e.textContent.trim()).slice(0, 14)}" ${was.get(e)} > ${s}`); return { d, sel: String(getSelection()).slice(0, 30), zoom: visualViewport.scale, wide: document.documentElement.scrollWidth - innerWidth } })
      return `${at.name} ${how}: ${r.d.join(' ; ')}${r.sel ? ' SELECTED "' + r.sel.replace(/\n/g, '|') + '"' : ''}${r.zoom !== 1 ? ' ZOOM ' + r.zoom : ''}${r.wide > 0 ? ' WIDE ' + r.wide : ''}${h.errs.length ? ' ERR ' + h.errs.join(' | ') : ''}`
    } finally { await h.close() }
  }
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) { const id = jobs.shift(), out = []; for (const how of ['long', 'double', 'off']) for (let i = 0; i < 4; i++) { const r = await one(id, i, how).catch((e) => 'NOT ' + how + e.message.slice(0, 100)); if (r === null) break; if (r && !/: $/.test(r)) out.push(r) } console.log(id + out.map((o) => '\n     ' + o).join('')) } }))
}
