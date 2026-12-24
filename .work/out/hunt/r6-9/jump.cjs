// A search result: sel(id).scrollIntoView({ behavior: 'smooth' }), five times each, and who wrote the scroll meanwhile.
module.exports = async ({ ok, page }) => { const p = await page(), N = +process.env.N || 4
  await p.evaluate(() => { window.sel = (id) => document.querySelector(`[data-id="${id}"]`); window.WR = []
    const d = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop'), s = Element.prototype.scrollTo
    Object.defineProperty(Element.prototype, 'scrollTop', { get: d.get, set(v) { if (window.REC) WR.push('set ' + Math.round(d.get.call(this)) + '→' + Math.round(v)); d.set.call(this, v) } })
    Element.prototype.scrollTo = function (...a) { if (window.REC && this === b()) WR.push('to ' + Math.round(a[0].top)); return s.apply(this, a) } })
  const from = { end: 0, middle: 600 }
  const what = { 'nothing happens': () => {}, 'an answer is written': null, 'a message comes': () => A.say('Hello there'), 'one above grows': () => A.upd(3, { text: 'x '.repeat(500) }), 'one between grows': () => A.upd(40, { text: 'x '.repeat(500) }), 'older ones come': 'older' }
  for (const [f, d] of Object.entries(from)) for (const [n, act] of Object.entries(what)) { const at = [], logs = []
    for (let i = 0; i < N; i++) { const r = await p.evaluate(async ([d, n]) => { mount({ n: 80, start: 200, older: n === 'older ones come' ? 20 : 0, wait: 50 }); await w(900); if (n === 'an answer is written') { A.answer(LONG, { trace: false }); await w(1400) } if (d) await up(d)
        const id = n === 'older ones come' ? 201 : 210; WR = []; REC = true; sel(id).scrollIntoView({ block: 'center', behavior: 'smooth' }); await w(120); if (n === 'a message comes') A.say('Hello'); if (n === 'one above grows') A.upd(203, { text: 'x '.repeat(500) }); if (n === 'one between grows') A.upd(250, { text: 'x '.repeat(500) }); if (n === 'older ones come') { await w(300) }
        await w(2500); REC = false; const v = Math.round(y(sel(id))); A.stop?.(); return [v, WR.slice(0, 6).join(', ')] }, [d, n]); at.push(r[0]); logs.push(r[1]) }
    ok(`from the ${f}, ${n}: stands at ${at.join(', ')} of 478`, at.every((v) => v > -30 && v < 470), logs.find(Boolean)?.slice(0, 200)) } }
