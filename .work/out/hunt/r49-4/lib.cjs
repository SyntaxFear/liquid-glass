exports.kit = async ({ open, ok, settle }, id, how, o = {}) => {
  const p = await open('g/All', { nogl: true, touch: true, width: 390, height: 760, wait: 500, ...o }); p.s = await p.context().newCDPSession(p)
  p.T = (type, x, y) => p.s.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x, y }] })
  p.w = (ms) => settle(p, ms)
  p.hold = async (x, y, ms = 600, after = 400) => { await p.T('touchStart', x, y); await p.w(ms); await p.T('touchEnd'); await p.w(after) }
  p.drag = async (x, y, dx, dy, { n = 12, gap = 16, rest = 0, after = 500 } = {}) => { await p.T('touchStart', x, y); for (let i = 1; i <= n; i++) { await p.T('touchMove', x + dx * i / n, y + dy * i / n); await p.w(gap) } if (rest) await p.w(rest); await p.T('touchEnd'); await p.w(after) }
  p.mid = async (l) => { const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2, b] }
  p.go = async (id, how) => { await p.evaluate(([a, b]) => show(a, b), [id, how]); await p.w(1200); if (how === 'Page') { await p.evaluate(() => { const r = document.querySelector('[data-inside]').getBoundingClientRect(); scrollTo(0, scrollY + r.top - 100) }); await p.w(500) } }
  p.shut = () => p.evaluate(() => shut.splice(0).join()); p.log = () => p.evaluate(() => L.splice(0).join(' | '))
  p.y = () => p.evaluate(() => Math.round(scrollY)); p.pic = (n) => p.screenshot({ path: __dirname + '/' + n + '.png' })
  p.scrollers = () => p.evaluate(() => [...document.querySelectorAll('*')].filter((e) => e.scrollTop || e.scrollLeft).map((e) => e.tagName + '.' + String(e.className).slice(0, 30) + ':' + Math.round(e.scrollTop) + ',' + Math.round(e.scrollLeft)).join(' '))
  p.at = (x, y) => p.evaluate(([x, y]) => { const h = document.elementFromPoint(x, y); return h ? h.tagName + ' ' + (h.closest('button,[role]')?.getAttribute('aria-label') || h.closest('button,[role]')?.innerText || h.innerText || '').slice(0, 40).replace(/\n/g, '/') : 'none' }, [x, y])
  p.inn = p.locator('[data-inside]'); if (id) await p.go(id, how); return p
}
/** Every control in it: tap, hold 450, tap twice quickly. Does the layer shut, the page scroll, a popup leave the window? */
exports.press = async (x, id, how, o = {}) => {
  const p = await exports.kit(x, id, how, o), out = []
  const q = '[data-inside] :is(button,a,input,textarea,[role=button],[role=slider],[role=checkbox],[role=radio],[role=treeitem],[role=gridcell],[role=combobox],[role=option],[role=spinbutton]):not([aria-hidden=true],[tabindex="-1"][aria-hidden])'
  const N = Math.min(await p.locator(q).count(), o.max ?? 12)
  for (const ms of [70, 450]) for (let i = 0; i < N; i++) {
    const l = p.locator(q).nth(i); if (!(await l.count()) || !(await l.isVisible())) continue
    await l.scrollIntoViewIfNeeded().catch(() => {}); await p.w(150)
    const b = await l.boundingBox(); if (!b) continue; const X = b.x + b.width / 2, Y = b.y + b.height / 2, was = await p.at(X, Y), y0 = await p.scrollers()
    await p.hold(X, Y, ms, 350); if (ms === 70 && o.twice !== false) await p.hold(X, Y, 70, 700)
    const pop = await p.evaluate(() => [...document.querySelectorAll('[role=dialog],[role=listbox],[role=menu]')].filter((e) => !e.querySelector('[data-inside]') && !e.closest('[data-inside]')).map((e) => { const r = e.getBoundingClientRect(); return `${e.getAttribute('role')} ${[r.left, r.top, r.right, r.bottom].map(Math.round)}${r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight ? ' OUT' : ''}` }).join(';'))
    const sh = await p.shut(), y1 = await p.scrollers(); out.push(`${ms}ms ${was}${pop ? ' opens ' + pop : ''}${sh ? ' SHUT ' + sh : ''}${y0 !== y1 ? ` scroll ${y0} -> ${y1}` : ''}`)
    if (sh) { await p.go(id, how) } else if (pop) { const n = await p.locator('[role=dialog],[role=listbox],[role=menu]').count(); await p.keyboard.press('Escape'); await p.w(500); const s2 = await p.shut(); if (s2) { out.push('   Escape shut the layer too ' + s2); await p.go(id, how) } }
  }
  const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (wide > 0) out.push('page wider by ' + wide)
  console.log(`\n== ${id} in ${how}\n  ` + out.join('\n  ')); if (o.pic) await p.pic(o.pic); await p.done()
}
/** Drags over it at three places, up, down, sideways, slow and flicked; tells what moved. */
exports.drags = async (x, id, how, o = {}) => {
  const p = await exports.kit(x, id, how, o), out = []
  const st = () => p.evaluate(() => { const d = document.querySelector('[data-inside]'), r = d?.getBoundingClientRect(); const f = [...(d?.querySelectorAll('input,textarea,[aria-valuetext],[aria-valuenow],[aria-pressed],[aria-checked],[aria-selected=true]') ?? [])].map((e) => e.getAttribute('aria-valuetext') ?? e.getAttribute('aria-valuenow') ?? e.getAttribute('aria-pressed') ?? e.getAttribute('aria-checked') ?? (e.getAttribute('aria-selected') ? e.innerText.slice(0, 12) : e.value)).join(','); return { y: Math.round(scrollY), top: r ? Math.round(r.top) : null, left: r ? Math.round(r.left) : null, sc: [...document.querySelectorAll('*')].filter((e) => e !== document.documentElement && (e.scrollTop || e.scrollLeft)).map((e) => Math.round(e.scrollTop) + '/' + Math.round(e.scrollLeft)).join(), f: f.slice(0, 160), n: document.querySelectorAll('[role=dialog],[role=listbox],[role=menu]').length } })
  for (const [fx, fy] of o.at ?? [[0.5, 0.3], [0.5, 0.7]]) for (const [nm, dx, dy, k] of [['up', 0, -160, { n: 20 }], ['down', 0, 160, { n: 20 }], ['flick up', 0, -120, { n: 4, gap: 12 }], ['left', -120, 0, { n: 16 }], ['right', 120, 0, { n: 16 }], ['flick right', 100, 5, { n: 4, gap: 12 }]]) {
    const b = await p.locator('[data-inside]').boundingBox(); if (!b) { out.push('gone'); break }
    const X = b.x + b.width * fx, Y = Math.max(80, Math.min(640, b.y + b.height * fy)), was = await p.at(X, Y), a = await st()
    await p.drag(X, Y, dx, dy, { ...k, after: 700 }); const c = await st(), sh = await p.shut()
    out.push(`${nm} @${fx},${fy} on ${was}: ` + Object.keys(c).filter((q) => c[q] !== a[q]).map((q) => `${q} ${a[q]}→${c[q]}`).join('; ') + (sh ? ' SHUT ' + sh : '')); if (sh) await p.go(id, how)
  }
  console.log(`\n== drags ${id} in ${how}\n  ` + out.join('\n  ')); if (o.pic) await p.pic(o.pic); await p.done()
}
