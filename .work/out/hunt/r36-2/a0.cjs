// Step 1: each part under classes and rules of its page: what moves in it, against the plain page.
const fs = require('fs')
const CLASSES = ['text-center', 'text-right', 'text-justify', 'italic', 'underline', 'line-through', 'tracking-widest', 'break-all', 'leading-loose', 'text-3xl', 'whitespace-pre', 'whitespace-nowrap', 'uppercase', 'indent-8', 'scale-95', 'rotate-1', 'select-none']
const CMS = `p{margin:0 0 1em;line-height:1.7} ul{margin:1em 0;padding-left:2em;list-style:disc} li{margin:.4em 0} a{text-decoration:underline;color:#06c} button{font:inherit} img,svg,canvas,video{max-width:100%;height:auto} table{width:100%;border-collapse:collapse;margin:1em 0} td,th{border:1px solid #ccc;padding:8px} h1,h2,h3{margin:1em 0 .5em;font-weight:700} label{display:block;margin-bottom:6px} input{border:1px solid #999;padding:4px}`
const RULES = { cms: `@layer base{${CMS}}`, html18: 'html{font-size:18px}' }
const ALL = process.env.C ? process.env.C.split(',') : [...CLASSES, ...Object.keys(RULES)]
const read = () => { const root = document.querySelector('[data-place]').firstElementChild, o = root.getBoundingClientRect(), out = []
  const all = [root, ...root.querySelectorAll('*')].filter((e) => !e.closest('[aria-hidden=true] table, .sr-only') && !/^(path|g|circle|canvas|STYLE)$/i.test(e.tagName))
  for (const e of all) { const cs = getComputedStyle(e); if (cs.position !== 'static' && cs.clipPath !== 'none') continue
    const text = [...e.childNodes].filter((n) => n.nodeType === 3 && n.data.trim()); let r = e.getBoundingClientRect(), t = ''
    if (text.length) { const g = document.createRange(); g.setStartBefore(text[0]); g.setEndAfter(text[text.length - 1]); r = g.getBoundingClientRect(); t = text.map((n) => n.data).join('').trim().slice(0, 24) }
    if (!r.width || r.width < 2) continue
    out.push({ k: `${e.tagName.toLowerCase()} "${t}"`, x: r.x - o.x, y: r.y - o.y, w: r.width, h: r.height, cut: t && e.scrollWidth > e.clientWidth + 1 && cs.overflowX !== 'visible' }) }
  return { w: o.width, h: o.height, out } }

module.exports = async ({ open }) => {
  for (const S of (process.env.ONLY ?? 'VirtualList').split(',')) {
    const p = await open(`a/${S}`, { nogl: true, width: 1000, height: 900, quiet: true })
    const plain = await p.evaluate(read), shots = [['plain', await p.locator('[data-place]').screenshot()]]
    for (const c of ALL) {
      await p.evaluate(([c, rule]) => { mount(false); document.getElementById('root').className = rule ? '' : c; document.getElementById('hand')?.remove(); if (rule) { const s = document.createElement('style'); s.id = 'hand'; s.textContent = rule; document.head.prepend(s) } }, [c, RULES[c]])
      await p.waitForTimeout(60); await p.evaluate(() => mount(true)); await p.waitForTimeout(650)
      const now = await p.evaluate(read), moved = []
      for (let i = 0; i < Math.max(plain.out.length, now.out.length); i++) { const [a, b] = [plain.out[i], now.out[i]]; if (!a || !b || a.k.toLowerCase() !== b.k.toLowerCase()) { moved.push(`other tree at ${i}: ${a?.k} | ${b?.k}`); break } const d = ['x', 'y', 'w', 'h'].filter((k) => Math.abs(a[k] - b[k]) > 1.5).map((k) => `${k} ${Math.round(a[k])}>${Math.round(b[k])}`); if (d.length || a.cut !== b.cut) moved.push(`${a.k} ${d.join(' ')}${b.cut && !a.cut ? ' CUT' : ''}`) }
      console.log(`${S} ${c}: ${Math.round(plain.w)}x${Math.round(plain.h)} > ${Math.round(now.w)}x${Math.round(now.h)}; ${moved.length} moved${moved.length ? ': ' + moved.filter((m) => /"."|"..|other/.test(m)).slice(0, 5).join(' ; ').slice(0, 420) : ''}`)
      shots.push([c, await p.locator('[data-place]').screenshot()])
    }
    // one sheet
    const s = await p.context().newPage(); await s.setViewportSize({ width: 1500, height: 900 })
    await s.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font:12px sans-serif">${shots.map(([n, b]) => `<div>${n}<img style="max-width:100%" src="data:image/png;base64,${b.toString('base64')}"></div>`).join('')}`)
    await s.screenshot({ path: `${process.env.DIR}/sheet-${S}.png`, fullPage: true }); await p.done()
  }
}
Object.assign(module.exports, { read, RULES, ALL })
