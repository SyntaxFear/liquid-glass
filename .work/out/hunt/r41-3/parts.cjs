const fs=require('fs')
module.exports = async ({ open }) => { const out = {}
 for (const width of (process.env.W || '1280,768,390').split(',').map(Number)) { const p = await open('parts/One', { nogl: true, width, height: 900, quiet: true })
  const cls = await p.evaluate(() => window.classes)
  for (const [box, list] of (process.env.B||'block,place,row,col,grid').split(',').map((b) => [b, cls[b] ?? (b==='col'||b==='grid' ? cls.row : [''])])) for (const c of list) {
   await p.evaluate(([c, b]) => window.put(c, b), [c, box]); await p.waitForTimeout(260)
   out[`${width}|${box}|${c}`] = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-k]')].map((b) => { const e = b.firstElementChild, q = e.getBoundingClientRect(), o = b.getBoundingClientRect(), fx = getComputedStyle(e).position === 'fixed'; const L = fx ? 0 : o.left, R = fx ? innerWidth : o.right, T = fx ? 0 : o.top; let over = 0; for (const x of e.querySelectorAll('*')) { if (x.closest('.sr-only,svg,[aria-hidden],canvas') || !x.checkVisibility()) continue; const t = x.getBoundingClientRect(); if (t.width > 1 && t.right - q.right > over) over = Math.round(t.right - q.right) } return [b.dataset.k, [Math.round(q.left - L), Math.round(R - q.right), Math.round(q.top - T), Math.round(q.width), Math.round(q.height), getComputedStyle(e).display, over]] })))
  } await p.done() }
 fs.writeFileSync(__dirname + '/parts.json', JSON.stringify(out)) }
