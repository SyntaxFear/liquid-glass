module.exports = async ({ open, ok, settle }) => {
  const CL = (process.env.CL || 'text-right,text-justify,italic,underline,tracking-widest,break-all,leading-loose,text-3xl,whitespace-pre,indent-8,cms').split(',')
  const read = () => Object.fromEntries([...document.querySelectorAll('[data-c]')].map((c) => { const r = c.getBoundingClientRect(); const over = [...c.querySelectorAll('*')].filter((e) => { const s = getComputedStyle(e); if (/canvas|svg|path/i.test(e.tagName) || e.closest('glass-canvas,svg,.sr-only,[aria-hidden]')) return 0; const has = [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()); if (!has || s.clip !== 'auto') return 0; const g = document.createRange(); g.selectNodeContents(e); const q = g.getBoundingClientRect(); return e.scrollWidth > e.clientWidth + 2 && s.display !== 'inline' && e.clientWidth > 1 || q.right > r.right + 3 || q.left < r.left - 3 }).map((e) => e.textContent.slice(0, 20)); return [c.dataset.c, { h: Math.round(c.scrollHeight), w: Math.round(c.scrollWidth), over }] }))
  for (const S of (process.env.SC || 'A,B').split(',')) {
    const p = await open(`hand/${S}`, { nogl: true, width: 1400, height: 1250, theme: process.env.TH, dir: process.env.RTL ? 'rtl' : 'ltr' })
    const base = await p.evaluate(read); console.log(JSON.stringify(base))
    if (process.env.PIC) await p.screenshot({ path: `${__dirname}/p-${S}-plain.png` })
    for (const c of CL) {
      await p.evaluate((c) => (document.getElementById('box').className = 'relative ' + c), c); await settle(p, 500)
      const now = await p.evaluate(read)
      for (const k in base) if (now[k].over.length > base[k].over.length || Math.abs(now[k].h - base[k].h) > 30) console.log(S, c, k, base[k].h, now[k].h, now[k].over.join('|'))
      if (process.env.PIC) await p.screenshot({ path: `${__dirname}/p-${S}-${c}.png` })
    }
    await p.done()
  }
}
