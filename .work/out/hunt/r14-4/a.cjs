// Everything that opens, at the edges: S=390x844 ROOM=box|page ONLY=re POS=tl,br KEYB=1 PIC=1
const KB = require('./kb.cjs')
const LIST = 'select,selectsearch,dropdown,menu,context,popover,popconfirm,popconfirmas,date,datetime,range,time,timecols,color,emoji,reaction,combobox,multi,tags,phone,search,split,filters,tooltip,hover,tour,lightbox,command,sheet,sheetsnap,sheetside,dialog'.split(',')
module.exports = async ({ open, wait }) => {
  const [W, H] = (process.env.S || '390x844').split('x').map(Number), room = process.env.ROOM || 'box', re = new RegExp(process.env.ONLY || '.'), t0 = Date.now()
  for (const what of LIST.filter((x) => re.test(x))) for (const pos of (process.env.POS || 'tl,br').split(',')) {
    const h = await open('edge', { touch: true, width: W, height: H, pg: `${what}~${pos}~${room}`, init: KB.init, gl: !!process.env.GL }), { p } = h
    try {
      await p.evaluate(([pos]) => { const e = document.querySelector('#here'), box = document.querySelector('#box'); const top = box ? box.getBoundingClientRect() : { top: 0, bottom: innerHeight }; const b = e.getBoundingClientRect(), by = pos[0] === 't' ? b.top - top.top - 4 : pos[0] === 'b' ? b.bottom - top.bottom + 4 : (b.top + b.bottom - top.top - top.bottom) / 2; (box ?? window).scrollBy(0, by) }, [pos])
      await wait(300)
      const trig = { combobox: '#here input:visible', multi: '#here input:visible', tags: '#here input:visible', search: '#here input:visible', phone: '#here button', split: '#here button >> nth=-1', reaction: '#here button >> nth=-1', filters: '#here button >> nth=-1', hover: '#here a', context: '#here [role=group]', date: '#here button >> nth=-1', datetime: '#here button >> nth=-1', range: '#here button >> nth=-1', time: '#here button >> nth=-1', timecols: '#here button >> nth=-1' }[what] || '#here button'
      const l = p.locator(trig).first()
      if (what === 'context' || what === 'tooltip' || what === 'hover') await h.hold(l, 700); else await h.tap(l)
      await wait(process.env.GL ? 3000 : 1100)
      if (what === 'tags') { await p.keyboard.type('a'); await wait(700) }
      const r = await p.evaluate(([W, H]) => {
        const vis = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }), R = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round) }
        const panes = [...document.querySelectorAll('[data-glass-popup],[role=dialog],[role=menu],[role=listbox],[role=alertdialog],[role=tooltip]')].filter(vis).filter((e, i, a) => !a.some((o) => o !== e && o.contains(e)))
        const out = panes.map((e) => { const b = R(e); return `${e.getAttribute('role') ?? 'popup'} ${b}${b[0] < 0 || b[1] < 0 || b[2] > W || b[3] > H ? ' OFF' : ''}` })
        const cut = panes.flatMap((e) => [...e.querySelectorAll('button,input,[role^=option],[role^=menuitem],h2,p')]).filter(vis).filter((e) => { const b = R(e); if (e.type === 'range' || b[2] - b[0] < 3) return false; return b[0] < -1 || b[2] > W + 1 }).map((e) => (e.getAttribute('aria-label') ?? e.textContent).slice(0, 14) + R(e))
        // what lies between a control and its pane's edge (not reachable by scrolling)
        const d = document.scrollingElement
        return { out, cut: cut.slice(0, 4), wide: d.scrollWidth - W, tall: document.querySelector('#box') ? d.scrollHeight - H : 0, f: document.activeElement.tagName }
      }, [W, H])
      console.log(`${what} ${pos}: ${r.out.join(' | ') || 'NOTHING'}${r.cut.length ? ' CUT ' + r.cut.join('; ') : ''}${r.wide > 0 ? ' WIDE ' + r.wide : ''}${r.tall > 0 ? ' TALL ' + r.tall : ''} ${r.f}${h.errs.length ? ' ERR ' + h.errs.slice(0, 2) : ''}`)
      if (process.env.PIC || !r.out.length || r.out.join().includes('OFF')) await h.shot(`p-${W}x${H}-${room}-${what}-${pos}`)
    } catch (e) { console.log(what, pos, 'NOT', e.message.slice(0, 160)); await h.shot(`p-${W}x${H}-${room}-${what}-${pos}`).catch(() => {}) }
    await h.close()
  }
  console.log('sec', (Date.now() - t0) / 1000)
}
