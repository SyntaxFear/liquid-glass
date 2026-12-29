const O = '/home/user/liquid-glass/.work/out/hunt/r29-1/'
const FR = (process.env.FR || 'plain,nav,head,sheet,side,dialog,popover,accordion,collapsible,carousel,resizable,scroll,sidebar,table,cardlink,form').split(',')
const parts = (process.env.ONLY || '').split(',').filter(Boolean), W = +(process.env.W || 1000)
const foc = (p) => p.evaluate(() => { const a = document.activeElement; const pt = a.closest('[data-part]') ? 'in' : a.dataset.b || (a === document.body ? 'BODY' : 'out'); return `${pt}:${a.tagName}${a.getAttribute('role') ? '/' + a.getAttribute('role') : ''} ${(a.getAttribute('aria-label') || a.innerText || a.value || '').slice(0, 18).replace(/\n/g, ' ')}` })
// widens? cut? then Tab from before to after, and back
module.exports = async ({ open, ok, settle }) => {
  for (const part of parts) for (const frame of FR) {
    const at = `${part} in ${frame}`; let p
    try {
      p = await open(`fr/All&part=${part}&frame=${frame}`, { nogl: true, width: W, height: 800, wait: 500, touch: !!process.env.TOUCH, timeout: 5000 })
      const trig = p.getByRole('button', { name: 'Open frame' }); if (await trig.count()) { await trig.click(); await settle(p, 700) }
      if (part === 'cookie-consent') { const c = p.getByRole('button', { name: 'Accept all' }); if (await c.count()) { await c.click({ timeout: 3000 }).catch(() => console.log(at, 'cookies: cannot press')); await settle(p, 300) } }
      const sw = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (sw > 0) ok(`${at}: page not wider`, false, `${sw}`)
      const box = await p.locator('[data-part]').evaluate((e) => { let o = []; const r = e.getBoundingClientRect(); for (const c of e.querySelectorAll('*')) { if (c.closest('[aria-hidden=true],.sr-only,canvas,svg,[inert],dialog,[popover]')) continue; const b = c.getBoundingClientRect(); if (b.width > 0 && b.height > 0 && (b.right > r.right + 3 || b.left < r.left - 3)) o.push(`${c.tagName}.${String(c.className).slice(0, 30)} ${Math.round(b.left - r.left)}..${Math.round(b.right - r.right)}`) } return `${Math.round(r.width)}x${Math.round(r.height)} ${o.slice(0, 2).join(' | ')}` })
      if (process.env.PIC) await p.screenshot({ path: O + `p-${part}-${frame}.png` })
      await p.locator('[data-b=before]').focus(); const way = []; let end = false
      for (let i = 0; i < 25; i++) { await p.keyboard.press('Tab'); const f = await foc(p); way.push(f); if (f.startsWith('after')) { end = true; break } }
      ok(`${at}: Tab goes through to after`, end, way.slice(-4).join(' > '))
      const back = []; let b2 = false; for (let i = 0; i < 25; i++) { await p.keyboard.press('Shift+Tab'); const f = await foc(p); back.push(f); if (f.startsWith('before')) { b2 = true; break } }
      ok(`${at}: Shift+Tab goes back`, b2, back.slice(-4).join(' > '))
      console.log('  ', at, box, '| tab', way.length, way.slice(0, 5).join(' > '))
    } catch (e) { ok(`${at}: ran`, false, e.message.slice(0, 300)) }
    await p?.done()
  }
}
