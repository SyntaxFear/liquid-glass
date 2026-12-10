// every hero, every kind of control: the tap that follows a sideways slide does what a tap does with none before it
const fs = require('fs'), src = fs.readFileSync(__dirname + '/slant.cjs', 'utf8')
const all = eval(/const all = (.*)/.exec(src)[1]), CONTROLS = eval(/const CONTROLS = (.*)/.exec(src)[1])
module.exports = async ({ open, wait }) => {
  const [part, parts] = (process.env.PART || '0/1').split('/').map(Number), re = new RegExp(process.env.ONLY || '.'), jobs = all.filter((d) => re.test(d)).filter((_, i) => i % parts === part)
  const probe = async (id, i, slide) => {
    const h = await open(id, { touch: true })
    try {
      const n = await h.p.evaluate((q) => { const seen = new Set(); let i = 0; for (const e of document.querySelector('[data-stage]').querySelectorAll(q)) { const b = e.getBoundingClientRect(), k = [e.getAttribute('role'), e.tagName, e.type, String(e.className).slice(0, 60)].join(); if (!e.checkVisibility() || b.width < 8 || b.height < 8 || seen.has(k)) continue; seen.add(k); e.dataset.probe = i++ } ; window.C = []; addEventListener('click', (e) => { const r = { s: e.isTrusted, up: 0 }; C.push(r); e.__r = r }, true); addEventListener('click', (e) => e.__r && (e.__r.up = 1)); return i }, CONTROLS)
      if (i >= n) return null
      const at = await h.p.evaluate((i) => { const e = document.querySelector(`[data-probe="${i}"]`); const b0 = e.getBoundingClientRect(); scrollTo(0, scrollY + b0.top - 380); const b = e.getBoundingClientRect(); const x = b.left + b.width / 2, y = b.top + Math.min(b.height, 200) / 2, t = document.elementFromPoint(x, y); return { x, y, own: !!t && (e.contains(t) || t.contains(e)), name: `${e.getAttribute('role') ?? e.tagName} "${(e.getAttribute('aria-label') ?? e.textContent.trim()).slice(0, 18)}"` } }, i)
      if (at.x < 0 || at.x > 389 || !at.own) return { at, n, skip: true }
      await wait(150)
      if (slide) { const [dx, dy] = slide; await h.T('touchStart', [at]); for (let s = 1; s <= 10; s++) { await h.T('touchMove', [{ x: at.x + dx * s / 10, y: at.y + dy * s / 10 }]); await wait(14) } await h.T('touchEnd', []); await wait(slide[2] ?? 420) }
      const st = () => h.p.evaluate(() => { const l = [...document.querySelectorAll('body *')].map((e) => ['aria-checked', 'aria-selected', 'aria-pressed', 'aria-expanded', 'aria-current', 'data-open'].filter((n) => e.hasAttribute(n)).map((n) => n + '=' + e.getAttribute(n)).join() + (e.checked ? 'checked' : '')); return l.filter(Boolean).join('|') + document.querySelectorAll('[role=dialog],[role=menu],[role=listbox]').length })
      const y0 = await h.p.evaluate(() => (C.length = 0, scrollY)), a = await st()
      const now = await h.p.evaluate((i) => { const e = document.querySelector(`[data-probe="${i}"]`); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + Math.min(b.height, 200) / 2 } }, i) ?? at
      await h.T('touchStart', [now]); await wait(50); await h.T('touchEnd', []); await wait(650)
      const c = await h.p.evaluate(() => C), b = await st()
      return { at, n, c: c.filter((x) => x.s).map((x) => (x.up ? 'heard' : 'STOPPED')).join() || 'none', d: a !== b, errs: h.errs }
    } finally { await h.close() }
  }
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) { const id = jobs.shift(), out = []; try { for (let i = 0; i < 7; i++) { const base = await probe(id, i); if (!base) break; if (base.skip) continue; for (const s of [[80, 0], [-80, 0]]) { const r = await probe(id, i, s); if (r && !r.skip && (r.c !== base.c || r.d !== base.d)) out.push(`${base.at.name} slide ${s[0]}: clicks ${base.c} > ${r.c}, changes ${base.d} > ${r.d}`) } } } catch (e) { out.push('NOT ' + e.message.slice(0, 120)) } console.log(out.length ? 'LOOK' : 'ok  ', id, out.map((o) => '\n     ' + o).join('')) } }))
}
