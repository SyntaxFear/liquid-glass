// By finger, in an app shell: a swipe in what is open, one on the page beside it, the phone turned, a tap on a row, closed.
const L = 'select,selectsearch,dropdown,menu,context,popover,popconfirm,date,datetime,range,time,timecols,color,emoji,reaction,combobox,multi,phone,split,filters,command,lightbox,tour,sheet,sheetside,sheetsnap,dialog'.split(',')
module.exports = async ({ open, wait }) => {
  const [W, H] = (process.env.S || '390x844').split('x').map(Number), re = new RegExp(process.env.ONLY || '.'), pos = process.env.POS || 'ml'
  for (const what of L.filter((x) => re.test(x))) {
    const h = await open('edge', { touch: true, width: W, height: H, pg: `${what}~${pos}~box` }), { p } = h, say = []
    const st = () => p.evaluate(() => { const vis = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }); const a = [...document.querySelectorAll('[data-glass-popup],[role=dialog],[role=menu],[role=listbox],[role=alertdialog]')].filter(vis).filter((e, i, l) => !l.some((o) => o !== e && o.contains(e))); const e = a.at(-1); const s = e && [e, ...e.querySelectorAll('*')].filter((x) => x.scrollTop > 0).map((x) => Math.round(x.scrollTop)); const b = e?.getBoundingClientRect(); const t = document.querySelector('#here button,#here input,#here [role=group]')?.getBoundingClientRect(); return { box: Math.round(document.querySelector('#box').scrollTop), pane: b && [b.left, b.top, b.right, b.bottom].map(Math.round).join(), off: b && (b.left < 0 || b.top < 0 || b.right > innerWidth || b.bottom > innerHeight), in: s?.join(), trig: t && Math.round(t.top) + '-' + Math.round(t.bottom), win: scrollY } })
    try {
      await p.evaluate(([pos]) => { const e = document.querySelector('#here'), box = document.querySelector('#box'), top = box.getBoundingClientRect(), b = e.getBoundingClientRect(); box.scrollBy(0, pos[0] === 't' ? b.top - top.top - 4 : pos[0] === 'b' ? b.bottom - top.bottom + 4 : (b.top + b.bottom - top.top - top.bottom) / 2) }, [pos]); await wait(300)
      const sel = { combobox: '#here input:visible', multi: '#here input:visible', filters: '#here button:has-text("Due")', context: '#here [role=group]' }[what] || (/date|range|time|split|reaction/.test(what) ? '#here button >> nth=-1' : '#here button'), l = p.locator(sel).first()
      const go = async () => { if (what === 'context') await h.hold(l, 700); else await h.tap(l); await wait(1200) }
      await go(); let s = await st(); say.push('open ' + JSON.stringify(s)); if (!s.pane) throw new Error('not open ' + say)
      const [a, b, c, d] = s.pane.split(',').map(Number)
      await h.flick({ x: (a + c) / 2, y: Math.min(d, H) - 40 }, 0, -Math.min(200, Math.min(d, H) - b - 50)); await wait(900); s = await st(); say.push('in ' + JSON.stringify(s))
      if (!s.pane) { await go() }
      // on the page beside it
      const side = b > H - d ? { x: W / 2, y: Math.max(60, b - 30) } : { x: W / 2, y: Math.min(H - 60, d + 40) }
      await h.flick(side, 0, side.y > H / 2 ? -60 : 60); await wait(900); s = await st(); say.push('page ' + JSON.stringify(s))
      if (!s.pane) await go()
      await p.setViewportSize({ width: H, height: W }); await wait(1200); s = await st(); say.push('turned ' + JSON.stringify(s)); if (process.env.PIC) await h.shot('c-' + what)
      await p.keyboard.press('Escape'); await wait(900); s = await st(); say.push('esc ' + JSON.stringify(s))
    } catch (e) { say.push('NOT ' + e.message.slice(0, 200)) }
    console.log(what + '\n  ' + say.join('\n  '), h.errs.join().slice(0, 200)); await h.close()
  }
}
