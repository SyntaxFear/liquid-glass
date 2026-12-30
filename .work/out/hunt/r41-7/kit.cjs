const REF = { equalizer: 'ref80', like: 'refbtn', likeicon: 'refbtn', likesoft: 'refbtn', quick: 'refbtn' }
module.exports = async ({ open }) => {
  const at = (process.env.AT || 'block').split(','), seen = {}
  const p = await open('kit/One', { nogl: true, width: 1280, height: 900, quiet: true })
  for (const a of at) for (const c of await p.evaluate(() => window.C)) for (const [i, width] of [1280, 768, 390, 768, 1280].entries()) {
    await p.setViewportSize({ width, height: 900 })
    const r = await p.evaluate(async ([c, a, i]) => { if (!i) window.put(c, a); const f = () => new Promise((d) => requestAnimationFrame(() => requestAnimationFrame(d))); await f(); await new Promise((d) => setTimeout(d, 70))
      return { page: document.documentElement.scrollWidth - innerWidth, k: Object.fromEntries([...document.querySelectorAll('[data-k]')].map((s) => { const h = s.querySelector('[data-host]') ?? s, e = h.firstElementChild, b = e.getBoundingClientRect(), q = h.getBoundingClientRect(), g = getComputedStyle(e)
        return [s.dataset.k, { w: Math.round(b.width), h: Math.round(b.height), l: Math.round(b.left - q.left), r: Math.round(q.right - b.right), pos: g.position, none: g.display === 'none', q: Math.round(q.width) }] })) } }, [c, a, i])
    if (r.page > 0 && a !== "cell") (seen[`${a} | ${c} | PAGE wider`] ??= []).push(`${width}:+${r.page}`)
    for (const [k, v] of Object.entries(r.k)) { if (k.startsWith('ref')) continue; const f = r.k[REF[k] || 'ref'], out = []
      if (v.pos !== f.pos && !(v.pos === 'relative' && f.pos === 'static')) out.push(`pos ${v.pos}/${f.pos}`)
      if (v.none !== f.none) out.push(`none ${v.none}/${f.none}`)
      if (!v.none) { if (Math.abs(v.l - f.l) > 2 && REF[k] !== 'refbtn') out.push(`l ${v.l}/${f.l}`); if (Math.abs(v.r - f.r) > 2 && REF[k] !== 'refbtn') out.push(`r ${v.r}/${f.r}`); if (REF[k] === 'refbtn' && (v.l < Math.min(0, f.l) - 2 || v.r < Math.min(0, f.r) - 2)) out.push(`out l${v.l} r${v.r}/${f.l} ${f.r}`); if (v.w < 30 || v.h < 20) out.push(`size ${v.w}x${v.h}/${f.w}x${f.h}`) }
      if (out.length) (seen[`${a} | ${c} | ${out.join(', ')}`] ??= []).push(`${k}@${width}${i > 2 ? 'up' : ''}`)
    } }
  for (const [k, v] of Object.entries(seen)) console.log(k, '<-', v.join(' '))
  await p.done() }
