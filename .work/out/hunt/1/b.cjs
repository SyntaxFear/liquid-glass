process.env.BARS='1'
module.exports = async ({ open }) => {
  const H = +process.env.H || 360, W = +process.env.W || 700
  const one = async (x) => { const [d, sel, how] = x.split('@'); let p; try { p = await open(d, { nogl: true, reduced: true, width: W, height: H })
    const t = p.locator(sel || '[data-stage] [aria-haspopup]').first()
    await t.evaluate((e) => e.scrollIntoView({ block: 'center' }))
    if (how === 'right') await t.click({ button: 'right' }); else if (how === 'hover') await t.hover(); else await t.click()
    await p.waitForTimeout(900)
    const r = await p.evaluate(() => { const out = []
      for (const e of document.querySelectorAll('[data-glass-popup],[role=dialog],[role=alertdialog],[role=menu],[role=tooltip],[data-slot$=content]')) { if (e.parentElement.closest('[data-glass-popup],[role=dialog]') || !e.checkVisibility({ opacityProperty: true })) continue
        if (e.closest('[data-stage]') && !e.matches('[data-glass-popup]')) continue
        const b = e.getBoundingClientRect(); if (b.width < 20) continue
        const s = [...e.querySelectorAll('*')].filter((k) => /auto|scroll/.test(getComputedStyle(k).overflowY) && k.scrollHeight - k.clientHeight > 1).map((k) => k.clientHeight + '/' + k.scrollHeight)
        out.push(`${e.dataset.slot || e.getAttribute('role')} top${b.top | 0} bottom${b.bottom | 0} left${b.left | 0} right${b.right | 0} ${b.top < 0 || b.bottom > innerHeight + 1 ? '** OUT' : ''}${b.left < -1 || b.right > innerWidth + 1 ? '** OUTX' : ''} scrolls:${s.join() || '-'}`) }
      return [...new Set(out)] })
    console.log(d, `(${W}x${H})`, r.join(' | ') || 'nothing'); if (process.env.PIC) await p.screenshot({ path: `b-${d}-${W}x${H}.png` }) } catch (e) { console.log('SKIP', x, e.message.slice(0, 160).replace(/\n/g, ' ')) } finally { await p?.context().close() } }
  const ids = process.env.IDS.split(',')
  for (let i = 0; i < ids.length; i += 5) await Promise.all(ids.slice(i, i + 5).map(one))
}
