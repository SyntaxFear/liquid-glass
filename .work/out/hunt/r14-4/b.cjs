// Fields in what opens, in an app shell, with the keyboard open. S= , ONLY=, PIC=1
const KB = require('./kb.cjs')
module.exports = async ({ open, wait }) => {
  const [W, H] = (process.env.S || '390x844').split('x').map(Number), k = { 844: 336, 568: 253, 320: 170 }[H], re = new RegExp(process.env.ONLY || '.'), room = process.env.ROOM || 'box'
  const S = { combobox: ['#here input:visible'], multi: ['#here input:visible'], tags: ['#here input:visible'], search: ['#here input:visible'], phone: ['#here button', '[data-glass-popup] input'], selectsearch: ['#here button', '[data-glass-popup] input'], emoji: ['#here button', '[role=dialog] input'], popover: ['#here button', '[role=dialog] input'], color: ['#here button', '[role=dialog] input[type=text]:visible,[role=dialog] input:not([type]):visible'], datetime: ['#here button >> nth=-1', '[role=dialog] [role=spinbutton] >> nth=0'], command: ['#here button', '[role=dialog] input'], sheet: ['#here button', '[role=dialog] input >> nth=4', '[role=dialog] textarea'], sheetsnap: ['#here button', '[role=dialog] input >> nth=2'], sheetside: ['#here button', '[role=dialog] input >> nth=3'], dialog: ['#here button', '[role=dialog] input >> nth=3', '[role=dialog] textarea'], filters: ['#here button:has-text("Due")'] }
  for (const [what, steps] of Object.entries(S)) if (re.test(what)) for (const pos of (process.env.POS || 'br').split(',')) {
    const h = await open('edge', { touch: true, width: W, height: H, pg: `${what}~${pos}~${room}`, init: KB.init, gl: !!process.env.GL }), { p } = h
    try {
      await p.evaluate(([pos]) => { const e = document.querySelector('#here'), box = document.querySelector('#box'); const top = box ? box.getBoundingClientRect() : { top: 0, bottom: innerHeight }; const b = e.getBoundingClientRect(), by = pos[0] === 't' ? b.top - top.top - 4 : pos[0] === 'b' ? b.bottom - top.bottom + 4 : (b.top + b.bottom - top.top - top.bottom) / 2; (box ?? window).scrollBy(0, by) }, [pos]); await wait(300)
      let up = false
      for (const s of steps) {
        const l = p.locator(s).first(); await l.evaluate((e) => { const d = e.closest('[role=dialog]'); if (d) e.scrollIntoView({ block: 'nearest' }) }); await wait(200); await h.tap(l); await wait(process.env.GL ? 2500 : 900)
        const f = await p.evaluate(() => document.activeElement.matches('input,textarea,[contenteditable=true],[role=spinbutton]'))
        if (f && !up) { up = true; await p.evaluate((k) => kb(k), k); await wait(1100); if (what === 'tags') { await p.keyboard.type('a'); await wait(700) } }
        if (f) console.log(`${what} ${pos}:`, await p.evaluate(KB.said, k), h.errs.join().slice(0, 200))
      }
      if (!up) console.log(what, pos, 'no field')
      if (process.env.PIC) { await p.evaluate(KB.show, k); await h.shot(`k-${W}x${H}-${what}-${pos}`) }
    } catch (e) { console.log(what, pos, 'NOT', e.message.slice(0, 160)); await h.shot(`k-${W}x${H}-${what}-${pos}`).catch(() => {}) }
    await h.close()
  }
}
