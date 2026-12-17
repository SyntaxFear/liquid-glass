// every hero, every kind of control: a finger scrolls the page slanted (dx = SL * dy)
const fs = require('fs')
const all = [...new Set([...fs.readFileSync('/home/user/liquid-glass/src/docs/content.ts', 'utf8').matchAll(/\bhero: '([\w-]+)'/g)].map((m) => m[1]))]
const CONTROLS = 'button,input,textarea,select,a[href],[role=slider],[role=switch],[role=combobox],[role=option],[role=radio],[role=tab],[role=gridcell],[role=treeitem],[role=separator][tabindex],[tabindex="0"],[aria-expanded],canvas,li,tr,.cursor-grab,[class*=touch-]'
const state = (again) => {
  const now = new Map([...document.querySelectorAll('[data-stage] :not([role=progressbar])')].map((e) => { const s = ['aria-checked', 'aria-selected', 'aria-pressed', 'aria-expanded', 'aria-valuenow', 'aria-valuetext', 'aria-current', 'data-open'].filter((n) => e.hasAttribute(n)).map((n) => `${n}=${e.getAttribute(n)}`); if (typeof e.value === 'string' && e.tagName !== 'BUTTON') s.push('value=' + e.value); if (e.checked) s.push('checked'); return [e, s.join()] }))
  const words = [...document.querySelectorAll('[data-stage] :is([data-sortable-row],[data-event-value],[role=treeitem],li,tr)')].map((e) => (e.getAttribute('aria-label') ?? e.textContent).slice(0, 40)).join('/')
  if (!again) { window.words = words; return void (window.was = now) }
  if (words !== window.words) return ['ORDER']
  return [...now].filter(([e, s]) => window.was.has(e) && window.was.get(e) !== s).slice(0, 2).map(([e, s]) => `${e.getAttribute('role') ?? e.tagName} "${(e.getAttribute('aria-label') ?? e.textContent.trim()).slice(0, 16)}" ${window.was.get(e)} > ${s}`)
}
module.exports = async ({ open, wait }) => {
  const [part, parts] = (process.env.PART || '0/1').split('/').map(Number), re = new RegExp(process.env.ONLY || '.'), W = 820, H = 1180, pen = !!process.env.PEN
  const jobs = all.filter((d) => re.test(d)).filter((_, i) => i % parts === part), SL = [0.2]
  const one = async (id) => {
    const h = await open(id, { touch: true, width: W, height: H, pen }), bad = [], Y = Math.round(H * 0.62)
    const draw = async ({ x, y }, sl) => { await h.T('touchStart', [{ x, y }]); for (let s = 1; s <= 12; s++) { await h.T('touchMove', [{ x: x + sl * s * 12 + 0.01, y: y - s * 12 }]); await wait(12) } await h.T('touchEnd', []); for (let l = -1, k = 0; k < 12; k++) { await wait(100); const y = await h.p.evaluate(() => scrollY); if (y === l && k > 1) break; l = y } }
    await draw({ x: 8, y: Y }, 0)
    const n = await h.p.evaluate((q) => { const seen = new Set(); let i = 0; for (const e of document.querySelector('[data-stage]').querySelectorAll(q)) { const b = e.getBoundingClientRect(), k = [e.getAttribute('role'), e.tagName, e.type, String(e.className).slice(0, 60)].join(); if (!e.checkVisibility() || b.width < 8 || b.height < 8 || seen.has(k)) continue; seen.add(k); e.dataset.probe = i++ } addEventListener('scroll', (e) => { if (e.target !== document) window.inner++ }, true); return i }, CONTROLS)
    for (let i = 0; i < Math.min(n, 16); i++) for (const sl of SL) {
      const at = await h.p.evaluate(([i, Y, sl]) => { const e = document.querySelector(`[data-probe="${i}"]`); if (!e) return null; const mid = () => { const b = e.getBoundingClientRect(); return { x: b.left + b.width * (sl < 0 ? 0.7 : 0.3), y: b.top + Math.min(b.height, 200) / 2 } }; scrollTo(0, scrollY + mid().y - Y); return { ...mid(), from: scrollY, name: `${e.getAttribute('role') ?? e.tagName} "${(e.getAttribute('aria-label') ?? e.textContent.trim()).slice(0, 18)}"` } }, [i, Y, sl])
      if (!at || at.x < 0 || at.x > W - 1) continue
      await wait(100); await h.p.evaluate(() => { window.inner = 0 }); await h.p.evaluate(state); await draw(at, sl)
      const o = await h.p.evaluate(state, true), { to, inner } = await h.p.evaluate(() => ({ to: scrollY, inner: window.inner }))
      if (to - at.from < 70 && !inner) bad.push(`${at.name} [${sl}] HOLDS (${Math.round(to - at.from)})`)
      if (o.length) bad.push(`${at.name} [${sl}] CHANGES ${o.join(' ; ')} (page ${Math.round(to - at.from)})`)
    }
    if (h.errs.length) bad.push('ERR ' + h.errs.join(' | '))
    await h.close(); console.log(bad.length ? 'BAD' : 'ok ', id, n, bad.map((b) => '\n     ' + b).join(''))
  }
  await Promise.all([0, 1].map(async () => { while (jobs.length) { const id = jobs.shift(); await one(id).catch((e) => console.log('NOT', id, e.message.slice(0, 160))) } }))
}
