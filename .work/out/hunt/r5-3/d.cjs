const { pg, type, L } = require('./util.cjs')
const only = process.env.S ? process.env.S.split(',') : null
module.exports = async ({ browser, url }) => {
  const step = async (n, f) => { if (only && !only.includes(n)) return; L('==', n); try { await f() } catch (e) { L('!!', n, e.message.slice(0, 600)) } }
  // where every chip and the input is seen, over the frames after an act; the largest first jump of one that stays
  await step('chips', async () => { for (const dir of ['ltr', 'rtl']) { const p = await pg(browser, url, 'host', { dir })
    const film = (h, act) => p.evaluate(async ([h, act]) => {
      const box = document.querySelector(`[data-h=${h}]`), root = box.closest('[data-glass-host]') ?? box
      const all = () => new Map([...root.querySelectorAll('[data-glass-chip],input')].filter((e) => !e.closest('[inert]')).map((e) => { const r = e.getBoundingClientRect(); return [e, { x: getComputedStyle(e).direction === 'rtl' ? r.right : r.left, y: r.top, n: e.tagName === 'INPUT' ? 'input' : e.textContent }] }))
      const a = all(), H0 = root.getBoundingClientRect(), u0 = document.querySelector('[data-h=under]').getBoundingClientRect().top; const g = window.__act; await g()
      await new Promise(requestAnimationFrame); const out = []; const b = all(), H1 = root.getBoundingClientRect(), u1 = document.querySelector('[data-h=under]').getBoundingClientRect().top
      for (const [e, was] of a) { const now = b.get(e); if (now && Math.abs(now.x - was.x) + Math.abs(now.y - was.y) > 12) out.push(`${now.n} jumps ${Math.round(now.x - was.x)},${Math.round(now.y - was.y)}`) }
      await new Promise((r) => setTimeout(r, 900)); const c = all(), H2 = root.getBoundingClientRect()
      const edge = [...c.values()].filter((v) => v.y < H2.top || v.y > H2.bottom).map((v) => v.n)
      return `${out.join('; ') || 'calm'} | h ${Math.round(H0.height)}>${Math.round(H1.height)}>${Math.round(H2.height)} under first ${Math.round(u1 - u0)} left ${root.querySelectorAll('[inert]').length} ${edge.length ? 'OUTSIDE ' + edge : ''} | ${[...c.values()].map((v) => v.n + '@' + Math.round(v.x)).join(' ')}` }, [h, act])
    for (const c of ['w-full', 'w-full max-w-60', 'w-fit']) for (const h of ['multi', 'tags', 'filters']) for (const act of ['rm', 'none', 'last', 'cross2', 'add']) { if (h === 'filters' && (act === 'last' || act === 'add' || c !== 'w-full')) continue
      await p.go(`chips&c=${encodeURIComponent(c)}`)
      try { if (act === 'last') { await p.locator(`[data-h=${h}]`).evaluate((e) => (e.closest('[data-glass-host]') ?? e).querySelector('input').focus()); await p.keyboard.press('Backspace'); await p.waitForTimeout(100); await p.evaluate(() => (window.__act = async () => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true })))) }
      else if (act === 'cross2') await p.evaluate((h) => (window.__act = async () => { const b = document.querySelector(`[data-h=${h}]`), r = b.closest('[data-glass-host]') ?? b; r.querySelectorAll('[data-glass-chip]')[1].querySelectorAll('button')[0 + (r.querySelectorAll('[data-glass-chip]')[1].querySelectorAll('button').length - 1)].click() }), h)
      else if (act === 'add') { if (h === 'multi') continue; await p.locator(`[data-h=tags]`).evaluate((e) => (e.closest('[data-glass-host]') ?? e).querySelector('input').focus()); await p.keyboard.type('fivehundred'); await p.evaluate(() => (window.__act = async () => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })))) }
      else await p.evaluate((id) => (window.__act = async () => document.getElementById(id).click()), act)
      L(dir, c, h, act, await film(h, act)) } catch (e) { L('!!', dir, c, h, act, e.message.slice(0, 200)) } }
    L(p.errs); await p.done() } })
}
