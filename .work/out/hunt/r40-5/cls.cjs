const C = ['', 'max-w-md', 'max-w-md mx-auto', 'w-full', 'w-full max-w-sm', 'w-64', 'w-1/2', 'mt-4', 'my-6', 'p-6', 'rounded-xl', 'shadow-none', 'text-sm', 'text-lg', 'font-semibold', 'text-neutral-500', 'bg-white', 'flex-1', 'grow', 'self-end', 'col-span-2', 'absolute top-4 right-4', 'sticky top-4', 'fixed bottom-4 inset-x-4', 'hidden sm:flex', 'hidden sm:block', 'sm:w-80', 'opacity-50', 'z-10', 'h-64', 'mx-auto']
module.exports = async ({ open }) => {
  for (const width of (process.env.W || '1280,390,320').split(',').map(Number)) for (const mode of (process.env.M || 'block').split(',')) {
    const p = await open('cls/All', { nogl: true, width, height: 900, quiet: true }); await p.evaluate((m) => window.mode(m), mode)
    const base = {}
    for (const c of C) {
      await p.evaluate((c) => window.cls(c), c); await p.waitForTimeout(350)
      const r = await p.evaluate(() => { const o = {}; for (const e of document.querySelectorAll('[data-k]')) { const el = [...e.children].find((x) => x.tagName !== 'STYLE' && x.tagName !== 'SCRIPT'); if (!el) { o[e.dataset.k] = 'GONE'; continue } const b = el.getBoundingClientRect(), a = e.getBoundingClientRect(); const s = getComputedStyle(el)
        let out = 0; for (const x of el.querySelectorAll('*')) { const q = x.getBoundingClientRect(); if (q.width && !x.closest('.sr-only,table,svg') && getComputedStyle(x).visibility !== 'hidden') { let cut = false; for (let y = x.parentElement; y && y !== el; y = y.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(y).overflowX)) cut = true; if (!cut) out = Math.max(out, q.right - b.right, b.left - q.left) } }
        o[e.dataset.k] = `${Math.round(b.width)}x${Math.round(b.height)}@${Math.round(b.left - a.left)},${Math.round(b.top - a.top)}${out > 8 ? '!out' + Math.round(out) : ''}${s.display === 'none' ? 'none' : ''}` } return [o, document.documentElement.scrollWidth, [...document.querySelectorAll('[data-bad]')].map((e) => e.textContent)] })
      if (!c) Object.assign(base, r[0]); if (r[2].length) console.log('BAD', r[2])
      console.log(`## ${width} ${mode} [${c}] page ${r[1]}`); console.log(Object.entries(r[0]).filter(([k, v]) => !c || k === 'ref' || v !== base[k]).map(([k, v]) => `${k} ${v}`).join(' | '))
    }
    await p.done()
  }
}
