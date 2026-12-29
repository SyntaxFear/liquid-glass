const only = (process.env.P || 'Result,Gauge,Calls,Foot,Words,Turn,Candles').split(','), F = (process.env.F || 'Form,Bar,Side,Fold,Pop,Slides,Split,Box,Cell,Dlg,Item').split(',')
const W = (process.env.W || '1100').split(',').map(Number)
module.exports = async ({ open, ok, settle }) => {
  for (const part of only) for (const width of W) for (const f of F) {
    const p = await open(`f/${f}_${part}`, { nogl: true, width, height: 760, touch: width < 500, wait: 350, timeout: 4000 }), n = `${part} in ${f} ${width}`
    try {
      if (await p.locator('[data-open]').count()) { await p.locator('[data-open]').click(); await settle(p, 900) }
      const over = await p.evaluate(() => ({ page: document.documentElement.scrollWidth - innerWidth, part: (() => { const e = document.querySelector('[data-part]'); return e.scrollWidth - e.clientWidth })(), h: document.querySelector('[data-part]').getBoundingClientRect().height | 0 }))
      ok(`${n}: no wider`, over.page <= 0 && over.part <= 14 && over.h > 10, JSON.stringify(over))
      await p.locator('[data-before]').first().focus()
      const way = []; let there = false
      for (let i = 0; i < 24 && !there; i++) {
        await p.keyboard.press('Tab'); await settle(p, 40)
        const s = await p.evaluate(() => { const e = document.activeElement, r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + Math.min(r.height / 2, 200)); return { a: !!e.closest('[data-after]'), name: (e.getAttribute('aria-label') || e.innerText || e.tagName).slice(0, 18), seen: !!t && (e.contains(t) || t.contains(e) || !!t.closest('label')), y: r.y | 0, body: e === document.body } })
        way.push(s.name + (s.seen ? '' : '!hidden@' + s.y)); there = s.a; if (s.body) break
        if (part === 'Code' && await p.evaluate(() => document.activeElement.tagName === 'TEXTAREA')) { await p.keyboard.press('Escape') }
      }
      ok(`${n}: Tab goes through`, there && !way.some((x) => x.includes('!hidden')), way.join(' > '))
      const back = []; let b = false
      for (let i = 0; i < 24 && !b; i++) { await p.keyboard.press('Shift+Tab'); const s = await p.evaluate(() => { const e = document.activeElement; return { b: !!e.closest('[data-before]'), n: (e.getAttribute('aria-label') || e.innerText || e.tagName).slice(0, 14), body: e === document.body } }); back.push(s.n); b = s.b; if (s.body) break; if (part === 'Code' && await p.evaluate(() => document.activeElement.tagName === 'TEXTAREA')) await p.keyboard.press('Escape') }
      ok(`${n}: and back`, b, back.join(' < '))
      await p.locator('[data-after]').first().scrollIntoViewIfNeeded(); await p.locator('[data-after]').first().click(); ok(`${n}: what comes after can be pressed`, await p.evaluate(() => !!document.activeElement.closest('[data-after]')) || width < 500, '')
    } catch (e) { ok(`${n}: ran`, false, e.message.slice(0, 200)) }
    await p.done()
  }
}
