// What opens, where the page around moves, cuts, fades or lets presses through: at the same place as in a plain one, and pressed.
const SEL = { menu: '[role=menu]', tooltip: '[role=tooltip],[data-slot=tooltip-content]', dialog: '[role=dialog],[role=alertdialog]', sheet: '[data-slot=drawer-content],[role=dialog]', toast: '[data-glass-toast]' }
module.exports = async ({ open, ok, settle }) => {
  const plain = {}
  for (const c of ['', 'scale-95', 'rotate-1', 'opacity-80', 'blur-0 will-change-transform overflow-hidden rounded-3xl', 'pointer-events-none']) {
    const p = await open('box/O', { nogl: true, width: 800, height: 700 }); await p.evaluate((c) => { const b = document.getElementById('box'); b.className = 'relative ' + c; if (c.startsWith('pointer')) for (const e of b.querySelectorAll('button')) e.classList.add('pointer-events-auto') }, c)
    for (const k in SEL) {
      await p.evaluate((k) => window.go(k), k); await settle(p, 1100)
      const r = await p.evaluate(([s]) => { const e = [...document.querySelectorAll(s)].filter((x) => x.getBoundingClientRect().width).at(-1); if (!e) return null; const b = e.getBoundingClientRect(), inner = e.querySelector('button,[role=menuitem]'), i = inner?.getBoundingClientRect(); const hit = i && document.elementFromPoint(i.x + i.width / 2, i.y + i.height / 2); return { at: [b.x, b.y, b.width, b.height].map(Math.round), pressed: !inner || inner.contains(hit) } }, [SEL[k]])
      if (!c) { plain[k] = r; console.log(k, JSON.stringify(r)) } else { const d = r ? r.at.map((x, i) => Math.abs(x - plain[k].at[i])) : [999]; ok(`${c}: ${k}`, Math.max(...d) <= (/scale|rotate/.test(c) && /menu|tooltip/.test(k) ? 30 : 2) && r.pressed === plain[k].pressed, JSON.stringify(r)) }
      if (k !== 'toast') { await p.keyboard.press('Escape'); await p.evaluate(() => window.go('')); await settle(p, 500) }
    }
    await p.done()
  }
}
