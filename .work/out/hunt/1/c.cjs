process.env.BARS='1'
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs')
module.exports = async ({ open, browser }) => {
  const H = +process.env.H || 420, W = +process.env.W || 700, pics = []
  const one = async (x) => { const [d, sel, how, fill] = x.split('@'); let p; try { p = await open(d, { nogl: !process.env.GL, width: W, height: H, theme: process.env.THEME || 'light', dir: process.env.DIR || 'ltr', phone: false })
    if (sel !== '-') { const t = p.locator(sel || '[data-stage] [aria-haspopup]').first(); await t.evaluate((e) => e.scrollIntoView({ block: 'center' }))
      if (how === 'right') await t.click({ button: 'right' }); else if (how === 'hover') await t.hover(); else if (how === 'fill') { await t.click(); await p.keyboard.press('Control+End'); for (let i = 0; i < 24; i++) { await p.keyboard.type('line ' + i + ' of a longer text that goes on to the very end of the room it has'.slice(0, 20 + 50 * (i % 2))); await p.keyboard.press('Shift+Enter') } } else await t.click()
      await p.waitForTimeout(1700) }
    const n = await p.evaluate(() => { let n = 0; for (const b of document.querySelectorAll('[data-glass-scroll-bar],[data-slot=scroll-area-scrollbar]')) b.dataset.k = n++; return n })
    const box = await p.evaluate(() => { // boxes that scroll
      const out = []; let i = 0
      for (const e of document.querySelectorAll('*')) { if (e === document.documentElement || e === document.body) continue; const s = getComputedStyle(e); const y = /auto|scroll/.test(s.overflowY) && e.scrollHeight - e.clientHeight > 1, q = /auto|scroll/.test(s.overflowX) && e.scrollWidth - e.clientWidth > 1
        if (!(y || q) || !e.checkVisibility({ opacityProperty: true }) || e.clientWidth < 20) continue; e.dataset.sb = i++; out.push(e.dataset.sb) } return out })
    for (const b of box.slice(0, 5)) { const el = p.locator(`[data-sb="${b}"]`), r = await el.boundingBox(); if (!r) continue
      const cx = r.x + r.width / 2, cy = Math.max(4, Math.min(H - 6, r.y + r.height / 2)); await p.mouse.move(cx, cy); await p.waitForTimeout(500); if (process.env.WHEEL) { await p.mouse.wheel(0, 70); await p.waitForTimeout(250) }
      const got = await el.evaluate((e) => { const R = (k) => { const a = k.getBoundingClientRect(); return [a.left, a.top, a.right, a.bottom].map((v) => Math.round(v * 10) / 10) }
        const a = R(e), bars = [...document.querySelectorAll('[data-glass-scroll-bar],[data-slot=scroll-area-scrollbar]')].filter((k) => k.hasAttribute('data-visible') && k.checkVisibility({ opacityProperty: true })).map((k) => { const t = R(k.firstElementChild), m = [(t[0] + t[2]) / 2 + 4, (t[1] + t[3]) / 2], on = document.elementFromPoint(...m); return { bar: R(k), thumb: t, on: !!on && k.contains(on) } })
        const host = e.closest('[data-glass-host],[data-glass-popup]'); return { box: a, far: [e.scrollWidth - e.clientWidth, e.scrollHeight - e.clientHeight], tag: e.tagName + '.' + (e.dataset.slot || e.getAttribute('role') || ''), host: host && R(host), hr: host && getComputedStyle(host).borderRadius, bars } })
      console.log(d, got.tag, 'box', got.box.join(), 'far', got.far.join(), 'host', got.host?.join(), 'r', got.hr, '=>', got.bars.length ? got.bars.map((q) => `bar ${q.bar.join()} thumb ${q.thumb.join()} ${q.on ? '' : 'NOT ON TOP'}`).join(' ; ') : 'NO BAR')
      const f = `c-${d}-${b}.png`; await p.screenshot({ path: f }); pics.push([`${d} ${b}`, f])
    }
    if (!box.length) { console.log(d, 'nothing scrolls'); const f = `c-${d}-x.png`; await p.screenshot({ path: f }); pics.push([`${d} -`, f]) } } catch (e) { console.log('SKIP', x, e.message.slice(0, 160).replace(/\n/g, ' ')) } finally { await p?.context().close() } }
  const ids = process.env.IDS.split(',')
  for (let i = 0; i < ids.length; i += 4) await Promise.all(ids.slice(i, i + 4).map(one))
  if (pics.length) await L.montage(browser, process.env.OUT || 'c.png', 4, 480, pics.sort()); for (const [, f] of pics) fs.rmSync(f, { force: true })
}
