// drags of a finger and a mouse in a sheet and a carousel: what moves
const T = [['glass-date-reel-basic', '[data-date-reel],[role=spinbutton]'], ['glass-color-picker-panel', '[data-slot=color-picker-area],[data-slot*=area]'], ['glass-color-picker-panel', 'input[type=range]'], ['glass-tab-bar-basic', '[role=tab][aria-selected=true]'], ['glass-chart-basic', '[role=slider],[tabindex="0"]'], ['split', '[role=separator]'], ['glass-rating-basic', '[role=radio],input'], ['glass-emoji-picker-reactions', 'button'], ['glass-marquee-basic', '[data-glass-marquee]'], ['glass-tree-view-move', '[role=treeitem]'], ['glass-item-basic', 'li,[data-slot=item]'], ['glass-data-table-detail', 'th'], ['glass-voice-input-hold', 'button'], ['glass-sortable-list-basic', '[data-sortable-handle]'], ['glass-image-cropper-basic', '[data-glass-stage]']]
module.exports = async ({ open }) => {
  const boxes = (process.env.BOXES || 'sheet,side,carousel').split(',')
  for (const box of boxes) for (const touch of (process.env.TOUCH ? [true] : [true, false])) for (const [n, sel] of T) {
    if (process.env.ONLY && !process.env.ONLY.split(',').some((o) => n.includes(o))) continue
    let p; try { p = await open('Box', { nogl: true, touch, width: 420, height: 900, wait: 1800, at: `${box}~${n}~${process.env.DIR || ''}` }) } catch (e) { console.log(box, n, 'OPEN', e.message.slice(0, 80)); continue }
    const r = await p.evaluate((s) => { const root = document.querySelector('[role=dialog]') ?? document.querySelector('[data-box]'); const e = [...root.querySelectorAll(s)].find((x) => { const r = x.getBoundingClientRect(); return r.width > 2 && r.top > 0 && r.bottom < innerHeight && r.left >= 0 && r.left < innerWidth }); if (!e) return null; const q = e.getBoundingClientRect(); return [q.x + Math.min(q.width, 400) / 2, q.y + q.height / 2, e.outerHTML.slice(0, 60)] }, sel)
    if (!r) { console.log(box, touch, n, sel, 'NOTHING'); await p.context().close(); continue }
    const c = await p.context().newCDPSession(p), out = []
    const move = () => p.evaluate(() => { const d = document.querySelector('[role=dialog]'); if (d) return d.getBoundingClientRect().x.toFixed() + '/' + d.getBoundingClientRect().y.toFixed(); return [...document.querySelectorAll('[data-box] *')].filter((e) => Math.abs(e.scrollLeft) > 0 && e.clientWidth > 250).map((e) => Math.round(e.scrollLeft)).join('+') || '0' })
    for (const [dx, dy, w] of [[box === 'side' ? 1 : -1, 0, 'across'], [0, 1, 'down']]) {
      const a = await move()
      const at = (type, k) => touch ? c.send('Input.dispatchTouchEvent', { type: { d: 'touchStart', m: 'touchMove', u: 'touchEnd' }[type], touchPoints: type === 'u' ? [] : [{ x: r[0] + dx * k, y: r[1] + dy * k }] }) : c.send('Input.dispatchMouseEvent', { type: { d: 'mousePressed', m: 'mouseMoved', u: 'mouseReleased' }[type], x: r[0] + dx * k, y: r[1] + dy * k, button: 'left', buttons: type === 'u' ? 0 : 1, clickCount: 1 })
      await at('d', 0); for (let k = 1; k <= 12; k++) { await at('m', k * 6); await p.waitForTimeout(12) } await p.waitForTimeout(60)
      const b = await move(); for (let k = 11; k >= 0; k--) { await at('m', k * 6); await p.waitForTimeout(8) } await p.waitForTimeout(150); await at('u', 0); await p.waitForTimeout(600)
      out.push(`${w} ${a === b ? '-' : a + ' > ' + b}`)
    }
    console.log(box, touch ? 'finger' : 'mouse', n, sel.slice(0, 20), out.join(' | ')); await p.context().close()
  }
}
