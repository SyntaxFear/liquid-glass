const L = process.env.L ? process.env.L.split('|') : ['', 'md:absolute md:top-4 md:right-4 md:w-80', 'hidden md:block', 'w-full md:w-1/2', 'md:w-80', 'w-64', 'mx-4', 'mx-4 md:mx-0', 'my-6 mx-auto', 'ml-auto', 'mx-auto max-w-sm', 'w-full max-w-md mx-auto', 'fixed inset-x-4 bottom-4 md:static', 'md:fixed md:inset-x-4 md:bottom-4', 'max-md:fixed max-md:inset-x-4 max-md:bottom-4', 'absolute inset-0', 'self-end', 'flex-1 min-w-0']
module.exports = async ({ open, ok }) => {
  const read = (p) => p.evaluate(() => ({ wide: document.documentElement.scrollWidth - document.documentElement.clientWidth, bad: [...document.querySelectorAll('[data-bad]')].map((e) => e.textContent), all: Object.fromEntries([...document.querySelectorAll('[data-k]')].map((e) => { const x = e.querySelector('[data-c]'); if (!x) return [e.dataset.k, null]; const b = x.getBoundingClientRect(), q = (x.closest('td') ?? e).getBoundingClientRect(), s = getComputedStyle(x), fx = s.position === 'fixed'; return [e.dataset.k, { w: Math.round(b.width), h: Math.round(b.height), l: Math.round(b.x - (fx ? 0 : q.x)), r: Math.round((fx ? innerWidth : q.right) - b.right), t: Math.round(b.y - (fx ? 0 : q.y)), pos: s.position, none: s.display === 'none', m: s.margin }] })) }))
  const W = (process.env.W ?? '1280').split(',').map(Number), P = (process.env.P ?? 'block').split(',')
  for (const width of W) { const p = await open('cls/All', { nogl: true, width, height: 900, quiet: true, wait: 1500 })
    const n = (await read(p)).all; await p.evaluate((n) => window.nat(n), n)
    const out = {}
    for (const place of P) for (const c of L) { await p.evaluate(([c, w]) => window.cls(c, w), [c, place]); await p.waitForTimeout(110); const r = await read(p)
      if (r.bad.length) console.log('BAD', place, c, r.bad)
      for (const k in r.all) { if (k.startsWith('ref:')) continue; const e = r.all[k], f = r.all['ref:' + k]; if (!e || !f) { ;(out[k + ' nothing'] ??= []).push(`${place}:${c}`); continue }
        const say = (m) => (out[`${k} ${m}`] ??= []).push(`${place}:${c || '-'}`)
        if (e.none !== f.none) say(`none ${e.none}/${f.none}`); if (e.none || f.none) continue
        if (e.pos !== f.pos && !(e.pos === 'relative' && f.pos === 'static')) say(`pos ${e.pos}/${f.pos}`)
        if (Math.abs(e.l - f.l) > 1 || Math.abs(e.r - f.r) > 1) say(`l${e.l} r${e.r} w${e.w} / l${f.l} r${f.r} w${f.w}`)
        if (e.h < 4 || e.w < 20) say('flat'); if (r.wide > 0) (out['WIDE ' + r.wide] ??= []).includes(`${place}:${c}`) || out['WIDE ' + r.wide].push(`${place}:${c}`) } }
    console.log('=====', width); for (const m of Object.keys(out)) console.log(m, ' <- ', out[m].join(' | ')); await p.done() }
  ok('ran', true)
}
