// Every component in every place: scrolled up with the finger on each part, tapped and held on each spot of a grid; does the layer stay, does the page scroll, does a scroll fire anything?
module.exports = async (x) => { const { ok, settle } = x, L = require('./lib.cjs')(x), K = (process.env.K || '').split(','), F = (process.env.F || 'App,Sh,Di,Po').split(',')
 for (const k of K) for (const f of F) { const p = await L.go(f + k); const box = p.locator('[data-comp]'); const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(`${f}${k}: no wider than the window`, wide <= 0, wide)
  const scr = () => p.evaluate(() => { const c = document.querySelector('[data-comp]'); let e = c, s = []; while (e) { if (e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY)) s.push(Math.round(e.scrollTop)); e = e.parentElement } return s.join() + '|' + Math.round(scrollY) })
  const [cx, cy, r] = await L.mid(box); const a = await scr()
  // scroll with the finger on it at four points
  for (const fx of [0.2, 0.5, 0.8]) { const y = Math.min(r.y + r.height * 0.6, 520); await L.drag(p, r.x + r.width * fx, y, 0, -120, 8, 16, 500) }
  const h = await L.heard(p), b = await scr(); console.log(`   ${f}${k} scroll ${a} -> ${b} heard ${h} layer ${await L.layer(p)}`)
  ok(`${f}${k}: a scroll keeps the layer`, await L.layer(p) === 1); ok(`${f}${k}: a scroll fires nothing`, h === '[]', h)
  if (await L.layer(p)) { const { list } = await p.evaluate(() => { const c = document.querySelector('[data-comp]'); return { list: [...c.querySelectorAll('button,a,[role=slider],[role=tab],[role=radio]')].length } }); const ctl = box.locator('button,a[href],[role=slider],[role=tab],[role=radio]')
   for (let i = 0; i < Math.min(list, 14); i++) for (const ms of [60, 350, 700]) { const l = ctl.nth(i); if (!(await L.layer(p))) break; if (!(await l.count()) || !(await l.isVisible())) continue; await l.scrollIntoViewIfNeeded().catch(() => {}); await settle(p, 120); const q = await l.boundingBox(); if (!q) continue; const name = await l.evaluate((e) => (e.getAttribute('aria-label') || e.textContent || e.tagName).slice(0, 30)); await L.hold(p, q.x + q.width / 2, q.y + q.height / 2, ms, 250); const open = await L.layer(p); if (!open) { ok(`${f}${k}: ${name} pressed ${ms}: the layer stays`, false, await L.heard(p)) } }
   console.log(`   heard ${await L.heard(p)}`) }
  ok(`${f}${k}: still there`, await L.layer(p) === 1); await p.done() } }
