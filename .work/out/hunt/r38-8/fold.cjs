module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'Plain Long Search Shrinks Text User Scaled Zoomed').split(' ')) for (const dir of ['ltr', 'rtl']) {
    const p = await open(`fold/${s}`, { nogl: true, width: 1300, height: 400, dir, wait: 500, quiet: true }); const bad = [], turns = []; let last
    const W = []; for (let w = 1300; w >= 740; w -= 20) W.push(w); W.push(...[...W].reverse())
    for (const w of W) { await p.setViewportSize({ width: w, height: 400 }); await settle(p, 60)
      const r = await p.evaluate(() => { const row = document.querySelector('header .grid'); const f = row.hasAttribute('data-folded'), R = row.getBoundingClientRect()
        const parts = [...row.children].flatMap((c) => [c, ...c.children]).filter((e) => e.checkVisibility()).map((e) => [e, e.getBoundingClientRect()]).filter(([, b]) => b.width)
        const top = [...row.children].filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect()).filter((b) => b.width).sort((a, b) => a.left - b.left)
        const links = [...row.querySelectorAll('[data-glass-navbar-link],a')].filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect())
        return { f, out: parts.filter(([, b]) => b.left < R.left - 3 || b.right > R.right + 3).map(([e]) => e.tagName + e.className.slice?.(0, 30)), lap: top.some((b, i) => i && b.left < top[i - 1].right - 1), clip: [...row.querySelectorAll('span.truncate')].some((e) => e.scrollWidth > e.clientWidth + 1) } })
      if (r.f !== last) { turns.push(`${w}:${r.f ? 'fold' : 'open'}`); last = r.f }
      if (r.out.length || r.lap) bad.push(`${w} ${JSON.stringify(r)}`) }
    ok(`${s} ${dir}: whole at every width`, !bad.length, bad.slice(0, 2).join(' | ')); console.log('   ', s, dir, turns.join(' ')); await p.done()
  }
}
