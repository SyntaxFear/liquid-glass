// B=plain,card… [ONLY=a.b] : press, drag, focus and keys of every component inside that box -> u-<box>.json (compare with cmp.cjs)
const fs = require('fs')
const SKIP = new Set('action-bar.navbar.navigation-menu.tab-bar.table-of-contents.command.top-loading-bar.sweep.spinner.skeleton.status-dot.badge.kbd.separator.qr-code.avatar.stat.number-ticker.progress.progress-circle.aspect-ratio.marquee.card.tour.toast.event-calendar.message-scroller.questionnaire.kanban.data-table.chart'.split('.'))
const inPage = () => {
  const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && +s.opacity > 0.05 }
  const POP = '[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[role=tooltip],[data-glass-popup],[data-slot=hover-card-content]'
  const cell = (n) => document.querySelector(`[data-cell="${n}"]`)
  const foc = (n) => { const c = cell(n); return c ? [...c.querySelectorAll('button,a[href],input:not([type=hidden]),textarea,select,[tabindex],[contenteditable=true]')].filter((e) => e.tabIndex >= 0 && !e.disabled && e.getBoundingClientRect().width > 0 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[inert]')) : [] }
  const pops = () => [...document.querySelectorAll(POP)].filter(vis)
  const name = (e) => !e || e === document.body ? '-' : `${e.tagName}:${(e.getAttribute('aria-label') || e.textContent || e.value || '').trim().slice(0, 18)}`
  const U = window.U = {
    n: (n) => foc(n).length,
    prep: (n, i) => { const e = foc(n)[i]; if (!e) return null; e.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' }); U.was = new Set(pops()); U.el = e; const r = e.getBoundingClientRect(); U.home = { x: r.x, y: r.y, w: r.width, h: r.height }; return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, name: name(e), tag: e.tagName, role: e.getAttribute('role'), type: e.type } },
    sig: (n) => { const c = cell(n); if (!c || !document.body.contains(c)) return 'GONE'
      const a = [...c.querySelectorAll('*')].filter((e) => !e.closest(POP) || e.closest(POP).contains(c)).map((e) => ['aria-checked', 'aria-selected', 'aria-expanded', 'aria-pressed', 'aria-valuenow', 'aria-current', 'data-selected'].map((k) => e.getAttribute(k)).concat(/INPUT|TEXTAREA|SELECT/.test(e.tagName) && e.type !== 'hidden' ? [e.value, e.checked] : []).filter((x) => x !== null).join('/')).filter(Boolean).join(' ')
      const act = document.activeElement, f = foc(n).indexOf(act); return { a, f: f >= 0 ? f : c.contains(act) ? 'in ' + name(act) : 'out ' + name(act), hits: (window.__hits ?? []).join(',') } },
    opened: () => { const p = pops().filter((e) => !U.was.has(e)).filter((e, _, all) => !all.some((o) => o !== e && o.contains(e))); if (!p.length) return null
      return p.map((e) => { const r = e.getBoundingClientRect(), h = U.el.getBoundingClientRect(), at = (x, y) => { const t = document.elementFromPoint(x, y); return !!t && (e.contains(t) || t.contains(e) && getComputedStyle(e).pointerEvents === 'none') }; const inn = (v, a, b) => Math.max(a, Math.min(b, v))
        const pts = [[.5, .5], [.2, .15], [.8, .85], [.5, .9]].map(([a, b]) => [r.left + r.width * a, r.top + r.height * b]).filter(([x, y]) => x > 0 && y > 0 && x < innerWidth && y < innerHeight)
        const gap = Math.round(Math.max(0, h.top - r.bottom, r.top - h.bottom) + Math.max(0, h.left - r.right, r.left - h.right))
        return `${e.getAttribute('role') ?? 'pop'} ${Math.round(r.width)}x${Math.round(r.height)} gap ${gap} front ${pts.filter(([x, y]) => at(x, y)).length}/${pts.length} off ${Math.round(Math.max(0, -r.left, -r.top, r.right - innerWidth, r.bottom - innerHeight))}` }).join(' + ') },
    closed: () => pops().filter((e) => !U.was.has(e)).length,
    rings: () => { const m = new Map(); for (let e = U.el; e && e !== document.body; e = e.parentElement) for (const x of e === U.el || e === U.el.parentElement ? [e, ...[...e.querySelectorAll('*')].slice(0, 60)] : [e]) for (const ps of [null, '::before', '::after']) { const s = getComputedStyle(x, ps); if (ps && s.content === 'none') continue; m.set((ps ?? '') + '|' + idx(x), [x, s.outlineStyle === 'none' ? '' : `${s.outlineWidth} ${s.outlineOffset} ${s.outlineColor}`, s.boxShadow]) } return m },
    blurry: () => { document.activeElement?.blur?.(); U.before = U.rings() },
    ring: () => { U.el.focus(); return new Promise((ok) => setTimeout(() => { const now = U.rings(), out = []
      for (const [k, [x, o, b]] of now) { const w = U.before.get(k); if (!w || (w[1] === o && w[2] === b)) continue
        let grow = 0, inside = false; if (w[1] !== o && o) { const [a, c] = o.split(' ').map(parseFloat); grow = a + c } else if (w[2] !== b) { const g = [...b.matchAll(/0px 0px 0px (-?[\d.]+)px( inset)?/g)]; grow = Math.max(0, ...g.filter((q) => !q[2]).map((q) => +q[1])); inside = g.some((q) => q[2]) }
        const r = x.getBoundingClientRect(); let cut = 0, by = ''
        for (let a = x.parentElement; a && a !== document.documentElement; a = a.parentElement) { const s = getComputedStyle(a), q = a.getBoundingClientRect(); if (s.display === 'contents') continue; const cx = /hidden|clip|auto|scroll/.test(s.overflowX), cy = /hidden|clip|auto|scroll/.test(s.overflowY); const m = s.overflowX === 'clip' ? parseFloat(s.overflowClipMargin) || 0 : 0; const d = Math.max(cx ? Math.max(q.left - m - (r.left - grow), r.right + grow - q.right - m) : 0, cy ? Math.max(q.top - m - (r.top - grow), r.bottom + grow - q.bottom - m) : 0); if (d > cut + .3) { cut = d; by = String(a.className).slice(0, 50) } if (s.position === 'fixed') break }
        out.push(`${inside ? 'in' : 'out'}${grow}${cut > .6 ? ' CUT ' + cut.toFixed(1) + ' by ' + by : ''}`) }
      ok(out.length ? [...new Set(out)].join(';') : 'NO RING') }, 260)) },
  }
  const ids = new WeakMap(); let c = 0; const idx = (e) => (ids.has(e) || ids.set(e, ++c), ids.get(e))
}
module.exports = async ({ open }) => {
  const p0 = await open('Check', { nogl: true, wait: 100 }); const all = await p0.evaluate(() => window.__things); await p0.context().close()
  const names = process.env.ONLY ? process.env.ONLY.split('.') : all.map(([n]) => n).filter((n) => !SKIP.has(n))
  for (const b of process.env.B.split(',')) {
    const res = {}, todo = [...names], t0 = Date.now()
    const worker = async () => { let p, n
      const load = async (n) => { if (p) await p.context().close(); p = await open(b === 'ev' ? 'Event' : 'Box', { nogl: true, width: 1000, height: 1000, at: b === 'ev' ? 'day~' + n : encodeURIComponent(`${b}|${n}|${+process.env.W || 460}|1`), wait: 500 }); if (b === 'hover') { await p.hover('#hc'); await p.waitForTimeout(700) } if (b === 'ev') { await p.getByRole('button', { name: /Boat/ }).first().click(); await p.waitForTimeout(700) } await p.evaluate(inPage) }
      while ((n = todo.shift())) { const r = res[n] = {}
        try { await load(n); const count = Math.min(await p.evaluate((n) => U.n(n), n), +process.env.F || 3)
          for (let i = 0; i < count; i++) { const q = r[i] = {}, S = () => p.evaluate((n) => U.sig(n), n)
            let g = await p.evaluate(([n, i]) => U.prep(n, i), [n, i]); if (!g) { q.none = 1; break } q.name = g.name
            const again = async () => { if (await S() === 'GONE') { q.gone = (q.gone ?? '') + ' ' + step; await load(n); g = await p.evaluate(([n, i]) => U.prep(n, i), [n, i]) } }
            let step = 'ring'; await p.keyboard.press('Shift'); await p.evaluate(() => U.blurry()); q.ring = await p.evaluate(() => U.ring())
            step = 'click'; await p.mouse.move(5, 5); await p.mouse.click(g.x, g.y); await p.waitForTimeout(650); q.click = await S(); q.open = await p.evaluate(() => U.opened())
            if (q.open) { await p.keyboard.press('Escape'); await p.waitForTimeout(500); q.esc = await S(); q.left = await p.evaluate(() => U.closed()); step = 'esc' } await again()
            await p.evaluate(() => { U.el.isConnected && U.el.focus() })
            for (const k of ['ArrowRight', 'ArrowDown', 'Home', 'End', 'a', 'Enter', 'Space']) { if (/^(Enter)$/.test(k) && 'A' === g.tag) continue; step = k; await p.keyboard.press(k); await p.waitForTimeout(/Enter|Space|Down/.test(k) ? 380 : 90); q[k] = await S(); const o = await p.evaluate(() => U.opened()); if (o) { q[k + ' open'] = o; await p.keyboard.press('Escape'); await p.waitForTimeout(450); q[k + ' esc'] = await S(); q[k + ' left'] = await p.evaluate(() => U.closed()) } await again(); await p.evaluate(() => { U.el.isConnected && U.el.focus() }) }
            step = 'drag'; g = (await p.evaluate(([n, i]) => U.prep(n, i), [n, i])) ?? g; const x = g.x - Math.min(g.w / 4, 60); await p.mouse.move(x, g.y); await p.mouse.down(); await p.mouse.move(x + 20, g.y + 1, { steps: 4 }); await p.mouse.move(x + 30, g.y + 3, { steps: 4 }); q.lifted = await p.evaluate(() => !!document.querySelector('[data-lifted],[data-held],[data-dragging]')); await p.mouse.up(); await p.waitForTimeout(350); q.drag = await S(); if (await p.evaluate(() => U.opened())) { await p.keyboard.press('Escape'); await p.waitForTimeout(400) } await again() }
        } catch (e) { r.err = e.message.slice(0, 200) } if (p?.errs.length) r.errs = p.errs.splice(0) }
      await p?.context().close() }
    await Promise.all([1, 2, 3].map(worker)); fs.writeFileSync(`u-${b}${process.env.TAG || ''}.json`, JSON.stringify(res, null, 1)); console.log('==', b, Object.keys(res).length, Math.round((Date.now() - t0) / 1000) + 's')
  }
}
