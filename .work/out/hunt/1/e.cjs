// overlays & misc: sheet long, dialog, tour long, filters, tree, sortable, floating, lightbox caption, submenu, textarea scroll at edge
process.env.BARS='1'
module.exports = async ({ open }) => {
  const long = 'Kişiselleştirilebilirlik ayarlarını görüntüleyin და გაასაჯაროებინებინათ სახელმწიფოებრიობა'
  const jobs = (process.env.IDS).split(',')
  const W = +process.env.W || 390, H = +process.env.H || 700
  const one = async (x) => { const [d, sel, how, leaf] = x.split('@'); let p; try { p = await open(d, { nogl: true, reduced: true, width: W, height: H })
    if (sel && sel !== '-') { const t = p.locator(sel).first(); await t.evaluate((e) => e.scrollIntoView({ block: 'center' })); if (how === 'right') await t.click({ button: 'right' }); else if (how === 'hover') await t.hover(); else await t.click(); await p.waitForTimeout(700) }
    const r = await p.evaluate(([leaf, long]) => { const nodes = [...document.querySelectorAll(leaf)].filter((e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && e.getBoundingClientRect().width > 4)
      const el = nodes[1] ?? nodes[0]; if (!el) return 'no ' + leaf
      const w = document.createTreeWalker(el, 4); let n, best; while ((n = w.nextNode())) if (n.data.trim() && (!best || n.data.length > best.data.length) && n.parentElement.checkVisibility({ visibilityProperty: true })) best = n
      if (!best) return 'no text'; best.data = long; best.parentElement.dataset.long = ''; return '' }, [leaf || '[role=menuitem],[role=option]', long])
    await p.waitForTimeout(500)
    const m = await p.evaluate(() => { const e = document.querySelector('[data-long]'); if (!e) return 'gone'
      const g = document.createRange(); g.selectNodeContents(e); const t = g.getBoundingClientRect(), b = e.getBoundingClientRect(), s = getComputedStyle(e)
      let cut = null; for (let k = e; k && k !== document.body; k = k.parentElement) { const q = getComputedStyle(k); if (/hidden|clip|auto|scroll/.test(q.overflowX)) { const c = k.getBoundingClientRect(); if (t.right > c.right + 1 || t.left < c.left - 1) { cut = `${k.tagName}.${(k.dataset.slot || k.getAttribute('role') || k.className + '').slice(0, 30)} ${q.textOverflow}`; break } } }
      const h = e.closest('[data-glass-popup],[role=dialog],[role=menu],[data-glass-host],button,li'), hr = h?.getBoundingClientRect()
      return `text ${t.left | 0}-${t.right | 0} ${t.height | 0}h lines, own ${b.left | 0}-${b.right | 0} ${s.textOverflow}/${s.whiteSpace}; holder ${hr ? (hr.left | 0) + '-' + (hr.right | 0) : ''}${hr && (hr.right > innerWidth + 1 || hr.left < -1) ? ' ** OUT OF WINDOW' : ''}${hr && t.right > hr.right + 1 && !cut ? ' ** TEXT OUT OF HOLDER' : ''} cut:${cut} pageX:${document.documentElement.scrollWidth - innerWidth}` })
    console.log(d, r || m); await p.screenshot({ path: `e-${d}.png` }) } catch (e) { console.log('SKIP', x, e.message.slice(0, 120).replace(/\n/g, ' ')) } finally { await p?.context().close() } }
  for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(one))
}
