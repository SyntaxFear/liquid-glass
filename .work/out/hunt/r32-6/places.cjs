const fs = require('fs'), path = require('path'), L = require('../../../tools/lib.cjs')
// C= components, P= places, ON=1 from the start, OUT= name of the sheet
module.exports = async ({ open, ok, settle, browser }) => {
  const shots = [], dir = path.join(__dirname, 'pic'); fs.mkdirSync(dir, { recursive: true })
  const E = process.env, W = +(E.W || 700)
  for (const c of E.C.split(',')) for (const p0 of E.P.split(',')) {
    const [p, w] = p0.split(':'), o = { nogl: !E.GL, width: W, height: +(E.H || 640), theme: E.TH || 'light', touch: !!E.TOUCH, dir: E.D || 'ltr', wait: E.GL ? 1500 : 500 }
    let pg; try {
      pg = await open(`pl/Any&c=${c}&p=${p}${w ? '&w=' + w : ''}${E.ON ? '&on=1' : ''}${E.Q || ''}`, o)
      if (!E.ON) { const go = pg.locator('[data-go]').first(); if (await go.count()) { await go.click(); await settle(pg, 900) } }
      const r = await pg.evaluate(() => {
        const box = document.querySelector('[data-mine]')?.getBoundingClientRect(), out = [], root = document.querySelector('[data-mine]')
        const clip = (el) => { for (let a = el; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflowX !== 'visible' && s.overflowX !== 'clip') return true } return false }
        for (const el of root?.querySelectorAll('*') ?? []) { const s = getComputedStyle(el), b = el.getBoundingClientRect(); if (!b.width || s.visibility === 'hidden' || el.closest('.sr-only,[aria-hidden=true],svg,canvas') || el.closest('[popover],dialog') !== root.closest('[popover],dialog')) continue
          if ((b.right > box.right + 9 || b.left < box.left - 15) && !clip(el.parentElement)) out.push(`out ${el.tagName} ${(el.className?.baseVal ?? el.className).slice(0, 40)} ${Math.round(b.left - box.left)}..${Math.round(b.right - box.right)}`)
          if (el.scrollWidth > el.clientWidth + 1 && s.overflowX !== 'visible' && s.display !== 'inline' && el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) out.push(`cut "${el.textContent.slice(0, 30)}" ${el.clientWidth}/${el.scrollWidth}`) }
        return { page: document.documentElement.scrollWidth - document.documentElement.clientWidth, w: Math.round(box?.width ?? 0), h: Math.round(box?.height ?? 0), out: out.slice(0, 5) }
      })
      console.log(`${c} ${p0}`, JSON.stringify(r)); if (r.page > 0) ok(`${c} in ${p0}: page not wider`, false, String(r.page))
      const f = path.join(dir, `${c}-${p0.replace(':', '')}.png`); await pg.screenshot({ path: f }); shots.push([`${c} ${p0}`, f])
    } catch (e) { ok(`${c} ${p0}`, false, e.message.slice(0, 200)) }
    await pg?.done()
  }
  await L.montage(browser, path.join(dir, `_${E.OUT}.png`), +(E.COLS || 4), +(E.CW || 460), shots)
  for (const [, f] of shots) fs.rmSync(f)
}
